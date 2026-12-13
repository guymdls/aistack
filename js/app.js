/* ==========================================================================
   AIStack — 7-Layer AI Ecosystem, Lifecycle & Workload Data Paths
   Classic Vanilla JS (Zero ES modules · HTTP/HTTPS & file:// compatible)
   Dual-Visual Workspace:
     - 3D Cutaway Models + Interactive Callout Pins (window.ATLAS_ANNOTATE)
     - Animated Interactive SVG Data-Path Diagrams (window.ATLAS_DIAGRAM_ENGINE)
   ========================================================================== */

(function () {
  'use strict';

  var VALID_LABEL_MODES = { full: true, pins: true, off: true };
  var VALID_TABS = { arch: true, matrix: true, specs: true, refs: true };

  /* ------------------------------------------------------------------------
     APPLICATION STATE
     ------------------------------------------------------------------------ */
  var state = {
    browseMode: 'carousel',        // 'carousel' | 'grid'
    activeCategory: 'all',
    searchQuery: '',

    activePlateId: null,
    activeDatasheetTab: 'arch',    // 'arch' | 'matrix' | 'specs' | 'refs'
    active3DTraceStep: null,       // 1-based index for 3D trace card selection
    plateSpeed: new Map(),         // plateId -> 0.5 | 1 | 1.5

    labelMode: 'full',             // 'full' | 'pins' | 'off'
    stageLockedPart: null,
    modalLockedPart: null,

    modalPlateId: null,
    modalSpeed: 1
  };

  /* Indexes & Controllers */
  var dataStore = null;
  var plateMap = new Map();
  var categoryMap = new Map();
  var reverseInternalMap = new Map();
  var searchIndexMap = new Map();

  var stageRecord = null;
  var modalRecord = null;
  var stageAnnoCtl = null;
  var modalAnnoCtl = null;
  var stageImgLoadToken = 0;
  var modalImgLoadToken = 0;

  var gridPreviewHandles = [];
  var activeWalkthrough = null;    // { key, pause }

  var toastTimer = null;
  var lastFocusedElement = null;
  var initialStepPending = null;   // { plateId, step }
  var lastPrimerId = null;

  var dom = {};

  /* ------------------------------------------------------------------------
     UTILITY HELPERS
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRichText(value, opts) {
    var html = escapeHtml(value)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
    if (opts && opts.noLinkify) return html;
    return window.SuiteKit ? window.SuiteKit.linkify(html) : html;
  }

  function sanitizeColor(color, fallback) {
    var safeFallback = fallback || '#7C3AED';
    if (typeof color !== 'string') return safeFallback;
    var trimmed = color.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed) || /^rgba?\([0-9.,\s%]+\)$/.test(trimmed)) {
      return trimmed;
    }
    return safeFallback;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      dom.toast.hidden = true;
    }, 2600);
  }

  function getCategory(catId) {
    return categoryMap.get(catId) || categoryMap.get('all') || {
      id: 'all',
      code: 'ALL',
      name: 'All Plates',
      shortName: 'All Plates',
      color: '#7C3AED'
    };
  }

  function getPlateSpeed(plateId) {
    return state.plateSpeed.has(plateId) ? state.plateSpeed.get(plateId) : 1;
  }

  function hasRawDiagramDef(plateId) {
    return !!(window.ATLAS_DIAGRAMS && window.ATLAS_DIAGRAMS[plateId]);
  }

  function hasDiagramFor(plateId) {
    return !!(
      window.ATLAS_DIAGRAM_ENGINE &&
      typeof window.ATLAS_DIAGRAM_ENGINE.mount === 'function' &&
      typeof window.ATLAS_DIAGRAM_ENGINE.has === 'function' &&
      window.ATLAS_DIAGRAM_ENGINE.has(plateId)
    );
  }

  function is3DPlate(plate) {
    if (!plate) return false;
    return plate.visualType === '3d' || (!!plate.imagePath && !hasRawDiagramDef(plate.id));
  }

  function hasReferenceTable(plate) {
    return !!(plate && plate.referenceTable && Array.isArray(plate.referenceTable.rows) && plate.referenceTable.rows.length > 0);
  }

  function getDiagramSteps(plateId) {
    var d = window.ATLAS_DIAGRAMS && window.ATLAS_DIAGRAMS[plateId];
    return (d && Array.isArray(d.steps)) ? d.steps : [];
  }

  function getPlateTraceSteps(plate) {
    if (!plate) return [];
    if (!is3DPlate(plate)) {
      return getDiagramSteps(plate.id).slice(1);
    }
    if (Array.isArray(plate.traceSteps) && plate.traceSteps.length) {
      return plate.traceSteps;
    }
    if (Array.isArray(plate.steps) && plate.steps.length) {
      var first = plate.steps[0];
      if (first && typeof first.title === 'string' && /^overview/i.test(first.title.trim())) {
        return plate.steps.slice(1);
      }
      return plate.steps;
    }
    if (Array.isArray(plate.phases) && plate.phases.length) {
      return plate.phases;
    }
    return [];
  }

  function getLabelsFor(plateId) {
    if (!window.ATLAS_LABELS || !plateId) return null;
    var entry = window.ATLAS_LABELS[plateId];
    return (entry && Array.isArray(entry.items) && entry.items.length) ? entry : null;
  }

  /* ------------------------------------------------------------------------
     SINGLE-ACTIVE WALKTHROUGH COORDINATOR
     ------------------------------------------------------------------------ */
  function claimWalkthrough(key, pauseFn) {
    if (activeWalkthrough && activeWalkthrough.key !== key) {
      try { activeWalkthrough.pause(); } catch (err) { /* noop */ }
    }
    activeWalkthrough = { key: key, pause: pauseFn };
  }

  function releaseWalkthrough(key) {
    if (activeWalkthrough && activeWalkthrough.key === key) {
      activeWalkthrough = null;
    }
  }

  function pauseAllWalkthroughs() {
    if (!activeWalkthrough) return;
    var prev = activeWalkthrough;
    activeWalkthrough = null;
    try { prev.pause(); } catch (err) { /* noop */ }
  }

  /* ------------------------------------------------------------------------
     DATA INDEXING & FILTERING
     ------------------------------------------------------------------------ */
  function buildIndexes() {
    plateMap.clear();
    categoryMap.clear();
    reverseInternalMap.clear();
    searchIndexMap.clear();

    (dataStore.categories || []).forEach(function (cat) {
      if (cat && cat.id) categoryMap.set(cat.id, cat);
    });

    (dataStore.plates || []).forEach(function (plate) {
      if (!plate || !plate.id) return;
      plateMap.set(plate.id, plate);
      reverseInternalMap.set(plate.id, []);
    });

    (dataStore.plates || []).forEach(function (plate) {
      if (!plate || !plate.id) return;

      /* Build reverse index only for internal AIStack cross-links */
      (plate.connections || []).forEach(function (conn) {
        if (!conn || conn.externalUrl || !conn.targetId) return;
        if (plateMap.has(conn.targetId)) {
          reverseInternalMap.get(conn.targetId).push({
            sourceId: plate.id,
            relation: conn.relation || 'Connects with this plate'
          });
        }
      });

      var cat = getCategory(plate.categoryId);
      var steps = getDiagramSteps(plate.id);
      var traceSteps = getPlateTraceSteps(plate);
      var labelEntry = getLabelsFor(plate.id);

      var chunks = [
        plate.id,
        plate.number,
        plate.categoryId,
        cat ? cat.name : '',
        cat ? cat.code : '',
        plate.category,
        plate.acronym,
        plate.shortName,
        plate.title,
        plate.subtitle,
        plate.visualType || (is3DPlate(plate) ? '3d cutaway' : 'svg diagram'),
        Array.isArray(plate.aliases) ? plate.aliases.join(' ') : '',
        plate.whatItDoes,
        plate.principle,
        plate.example,
        plate.rationale,
        Array.isArray(plate.fields) ? plate.fields.join(' ') : ''
      ];

      (plate.keyMetrics || []).forEach(function (m) {
        if (m) chunks.push(m.label, m.value);
      });
      (plate.specs || []).forEach(function (s) {
        if (s) chunks.push(s.label, s.value);
      });
      (plate.submodules || []).forEach(function (sub) {
        if (sub) chunks.push(sub.name, sub.role);
      });
      (plate.connections || []).forEach(function (conn) {
        if (!conn) return;
        chunks.push(conn.targetId, conn.targetAcronym, conn.targetTitle, conn.externalApp, conn.relation);
      });
      steps.forEach(function (st) {
        if (st) chunks.push(st.title, st.text);
      });
      traceSteps.forEach(function (st) {
        if (st) chunks.push(st.title, st.text, st.desc, st.description);
      });

      if (hasReferenceTable(plate)) {
        var rt = plate.referenceTable;
        chunks.push(rt.title || '');
        if (Array.isArray(rt.columns)) chunks.push(rt.columns.join(' '));
        rt.rows.forEach(function (row) {
          if (Array.isArray(row)) {
            chunks.push(row.join(' '));
          } else if (row && typeof row === 'object') {
            Object.keys(row).forEach(function (k) { chunks.push(row[k]); });
          }
        });
      }

      if (labelEntry) {
        labelEntry.items.forEach(function (it) {
          if (it) chunks.push(it.label, it.sub);
        });
      }

      searchIndexMap.set(plate.id, chunks.filter(Boolean).join(' ').toLowerCase());
    });
  }

  function matchesQuery(plate, query) {
    var trimmed = (query || '').trim().toLowerCase();
    if (!trimmed) return true;
    var haystack = searchIndexMap.get(plate.id) || '';
    var tokens = trimmed.split(/\s+/).filter(Boolean);
    return tokens.every(function (tok) {
      return haystack.indexOf(tok) !== -1;
    });
  }

  function getFilteredPlates(options) {
    var opts = options || {};
    var cat = opts.ignoreCategory ? 'all' : state.activeCategory;
    var q = opts.ignoreSearch ? '' : state.searchQuery;

    return dataStore.plates.filter(function (plate) {
      if (cat !== 'all' && plate.categoryId !== cat) return false;
      return matchesQuery(plate, q);
    });
  }

  /* ------------------------------------------------------------------------
     URL QUERY SYNCHRONIZATION
     ?plate=<id>&mode=carousel|grid&cat=<category>&q=<query>
     ------------------------------------------------------------------------ */
  function syncUrlState() {
    if (!window.history || typeof window.history.replaceState !== 'function') return;
    if (window.location && window.location.protocol === 'file:') return;
    try {
      var params = new URLSearchParams();
      if (state.browseMode === 'carousel' && state.activePlateId) {
        params.set('plate', state.activePlateId);
      }
      params.set('mode', state.browseMode);
      if (state.activeCategory !== 'all') {
        params.set('cat', state.activeCategory);
      }
      if (state.searchQuery.trim()) {
        params.set('q', state.searchQuery.trim());
      }
      var curParams = new URLSearchParams(window.location.search || '');
      if (curParams.get('journey')) params.set('journey', curParams.get('journey'));
      if (curParams.get('j')) params.set('j', curParams.get('j'));
      var qs = params.toString();
      var nextUrl = window.location.pathname + (qs ? ('?' + qs) : '');
      window.history.replaceState(null, '', nextUrl);
    } catch (err) {
      /* ignore restricted history environments */
    }
  }

  /* ------------------------------------------------------------------------
     HEADER, DYNAMIC PLATE COUNTS, CATEGORY PILLS & FILTER BAR
     ------------------------------------------------------------------------ */
  function hydrateStaticCounts() {
    var plates = Array.isArray(dataStore.plates) ? dataStore.plates : [];
    var total = plates.length;

    if (dom.brandPlateBadge) {
      dom.brandPlateBadge.textContent = total + (total === 1 ? ' PLATE' : ' PLATES');
    }

    if (dom.footerPlateMeta && total > 0) {
      var firstNum = plates[0].number || 'A01';
      var lastNum = plates[total - 1].number || ('A' + pad2(total));
      var range = total > 1 ? (' (' + firstNum + '\u2013' + lastNum + ')') : (' (' + firstNum + ')');
      dom.footerPlateMeta.textContent =
        '7-Layer AI Ecosystem, Lifecycle & Workload Data Paths \u00B7 ' +
        total + ' Interactive ' + (total === 1 ? 'Plate' : 'Plates') + range;
    }
  }

  function renderCategoryPills() {
    if (!dom.categoryPills) return;
    var searchMatches = getFilteredPlates({ ignoreCategory: true });

    dom.categoryPills.innerHTML = (dataStore.categories || []).map(function (cat) {
      var count = cat.id === 'all'
        ? searchMatches.length
        : searchMatches.filter(function (p) { return p.categoryId === cat.id; }).length;
      var active = state.activeCategory === cat.id;
      var color = sanitizeColor(cat.color, '#7C3AED');
      return (
        '<button type="button" class="cat-pill' + (active ? ' is-active' : '') + '" ' +
          'role="tab" aria-selected="' + (active ? 'true' : 'false') + '" ' +
          'data-cat-id="' + escapeHtml(cat.id) + '" ' +
          'style="--cat-color:' + color + '" ' +
          'title="' + escapeHtml(cat.description || cat.name) + '">' +
          (cat.id !== 'all' ? '<span class="cat-pill-dot" aria-hidden="true"></span>' : '') +
          '<span>' + escapeHtml(cat.shortName || cat.name) + '</span>' +
          '<span class="cat-pill-count">' + count + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function updateBrowseModeUI() {
    document.querySelectorAll('[data-browse-mode]').forEach(function (btn) {
      var active = btn.getAttribute('data-browse-mode') === state.browseMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function updateFilterStatus(matchCount) {
    var total = dataStore.plates.length;
    var hasSearch = state.searchQuery.trim().length > 0;
    var hasFilter = state.activeCategory !== 'all' || hasSearch;

    if (dom.searchClearBtn) dom.searchClearBtn.hidden = !hasSearch;
    if (dom.searchKbd) dom.searchKbd.hidden = hasSearch;
    if (dom.resetFiltersBtn) dom.resetFiltersBtn.hidden = !hasFilter;

    if (dom.resultCounter) {
      dom.resultCounter.textContent = hasFilter
        ? (matchCount + ' / ' + total + ' plates')
        : (total + (total === 1 ? ' plate' : ' plates'));
    }
  }

  /* ------------------------------------------------------------------------
     3D CUTAWAY & INTERACTIVE PIN ANNOTATIONS (STAGE & MODAL)
     ------------------------------------------------------------------------ */
  function destroyStageAnnotations() {
    if (stageAnnoCtl) {
      try { stageAnnoCtl.destroy(); } catch (err) { /* noop */ }
      stageAnnoCtl = null;
    }
    state.stageLockedPart = null;
  }

  function destroyModalAnnotations() {
    if (modalAnnoCtl) {
      try { modalAnnoCtl.destroy(); } catch (err) { /* noop */ }
      modalAnnoCtl = null;
    }
    state.modalLockedPart = null;
  }

  function syncLabelModeButtons(containerEl) {
    if (!containerEl) return;
    var btns = containerEl.querySelectorAll('[data-label-mode]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-label-mode') === state.labelMode;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function setLabelMode(mode) {
    if (!VALID_LABEL_MODES[mode]) return;
    state.labelMode = mode;
    syncLabelModeButtons(dom.stageLabelsControl);
    syncLabelModeButtons(dom.modalLabelsControl);
    if (stageAnnoCtl && typeof stageAnnoCtl.setMode === 'function') {
      stageAnnoCtl.setMode(mode);
    }
    if (modalAnnoCtl && typeof modalAnnoCtl.setMode === 'function') {
      modalAnnoCtl.setMode(mode);
    }
  }

  function renderPartsChips(chipsHostEl, stripEl, items, isModal) {
    if (!chipsHostEl || !stripEl) return;
    if (!items || !items.length) {
      stripEl.hidden = true;
      chipsHostEl.innerHTML = '';
      return;
    }
    stripEl.hidden = false;
    chipsHostEl.innerHTML = items.map(function (it) {
      var tip = it.label + (it.sub ? ' \u2014 ' + it.sub : '');
      return (
        '<button type="button" class="part-chip" data-part-n="' + escapeHtml(it.n) + '" ' +
          'data-part-scope="' + (isModal ? 'modal' : 'stage') + '" ' +
          'title="' + escapeHtml(tip) + '">' +
          '<span class="part-chip-num">' + escapeHtml(it.n) + '</span>' +
          '<span class="part-chip-label">' + escapeHtml(it.label) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function setChipHighlight(chipsHostEl, activeN, lockedN) {
    if (!chipsHostEl) return;
    var chips = chipsHostEl.querySelectorAll('.part-chip');
    for (var i = 0; i < chips.length; i++) {
      var n = chips[i].getAttribute('data-part-n');
      var isAct = activeN != null && String(activeN) === String(n);
      var isLock = lockedN != null && String(lockedN) === String(n);
      chips[i].classList.toggle('is-active', isAct || isLock);
      chips[i].classList.toggle('is-locked', isLock);
    }
  }

  function mount3DVisualInto(opts) {
    var plate = opts.plate;
    var isModal = !!opts.isModal;
    var hostEl = opts.hostEl;
    var imgEl = opts.imgEl;
    var fallbackEl = opts.fallbackEl;
    var labelsControlEl = opts.labelsControlEl;
    var partsStripEl = opts.partsStripEl;
    var partsChipsEl = opts.partsChipsEl;

    if (!plate || !hostEl || !imgEl) return;

    if (isModal) {
      destroyModalAnnotations();
      modalImgLoadToken++;
    } else {
      destroyStageAnnotations();
      stageImgLoadToken++;
    }
    var myToken = isModal ? modalImgLoadToken : stageImgLoadToken;

    function isStale() {
      return (isModal ? modalImgLoadToken : stageImgLoadToken) !== myToken;
    }

    function showFallback() {
      if (isStale()) return;
      imgEl.hidden = true;
      if (fallbackEl) fallbackEl.hidden = false;
      if (labelsControlEl) labelsControlEl.hidden = true;
      if (partsStripEl) partsStripEl.hidden = true;
      if (partsChipsEl) partsChipsEl.innerHTML = '';

      if (!isModal) {
        if (dom.placeholderCode) {
          dom.placeholderCode.textContent = (plate.number ? plate.number + ' \u00B7 ' : '') + '3D CUTAWAY MODEL';
        }
        if (dom.placeholderTitle) dom.placeholderTitle.textContent = plate.title || 'Illustration Pending';
        if (dom.placeholderDesc) {
          dom.placeholderDesc.textContent =
            'The 16:9 3D cutaway model for ' + (plate.shortName || plate.acronym || plate.id) +
            ' will display here once loaded. All architectural specifications, reference matrices, and cross-links remain available below.';
        }
      } else if (dom.modalFallbackTitle) {
        dom.modalFallbackTitle.textContent = plate.title || 'Illustration Pending';
      }
    }

    function attachAnnotations() {
      if (isStale()) return;
      imgEl.hidden = false;
      if (fallbackEl) fallbackEl.hidden = true;

      var hasLabels = !!(
        window.ATLAS_ANNOTATE &&
        typeof window.ATLAS_ANNOTATE.has === 'function' &&
        window.ATLAS_ANNOTATE.has(plate.id)
      );

      if (!hasLabels) {
        if (labelsControlEl) labelsControlEl.hidden = true;
        if (partsStripEl) partsStripEl.hidden = true;
        if (partsChipsEl) partsChipsEl.innerHTML = '';
        return;
      }

      if (labelsControlEl) {
        labelsControlEl.hidden = false;
        syncLabelModeButtons(labelsControlEl);
      }

      try {
        var ctl = window.ATLAS_ANNOTATE.mount(hostEl, plate.id, {
          img: imgEl,
          mode: state.labelMode,
          autoCompact: true,
          compactBelow: 520,
          onHover: function (n) {
            var locked = isModal ? state.modalLockedPart : state.stageLockedPart;
            if (n != null) {
              setChipHighlight(partsChipsEl, n, locked);
            } else if (locked != null) {
              ctl.highlight(locked);
              setChipHighlight(partsChipsEl, locked, locked);
            } else {
              setChipHighlight(partsChipsEl, null, null);
            }
          }
        });

        if (isModal) {
          modalAnnoCtl = ctl;
        } else {
          stageAnnoCtl = ctl;
        }

        var items = ctl && typeof ctl.getItems === 'function' ? ctl.getItems() : [];
        renderPartsChips(partsChipsEl, partsStripEl, items, isModal);
        window.requestAnimationFrame(function () {
          if (ctl && typeof ctl.refresh === 'function') ctl.refresh();
        });
      } catch (err) {
        console.error('[AIStack] Failed to mount 3D callout labels for ' + plate.id + ':', err);
        if (labelsControlEl) labelsControlEl.hidden = true;
        if (partsStripEl) partsStripEl.hidden = true;
      }
    }

    if (!plate.imagePath) {
      imgEl.removeAttribute('src');
      showFallback();
      return;
    }

    imgEl.onload = function () {
      if (isStale()) return;
      attachAnnotations();
    };
    imgEl.onerror = function () {
      if (isStale()) return;
      showFallback();
    };

    imgEl.hidden = false;
    if (fallbackEl) fallbackEl.hidden = true;
    imgEl.alt = (plate.title || '3D Cutaway Model') + (plate.acronym ? ' (' + plate.acronym + ')' : '');

    if (imgEl.getAttribute('src') === plate.imagePath && imgEl.complete) {
      if (imgEl.naturalWidth > 0) {
        attachAnnotations();
      } else {
        showFallback();
      }
    } else {
      imgEl.src = plate.imagePath;
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        attachAnnotations();
      }
    }
  }

  function bindPartChipEvents(chipsHostEl, isModal) {
    if (!chipsHostEl) return;

    chipsHostEl.addEventListener('mouseover', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var n = btn.getAttribute('data-part-n');
      var ctl = isModal ? modalAnnoCtl : stageAnnoCtl;
      var locked = isModal ? state.modalLockedPart : state.stageLockedPart;
      if (ctl) ctl.highlight(n);
      setChipHighlight(chipsHostEl, n, locked);
    });

    chipsHostEl.addEventListener('mouseout', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var ctl = isModal ? modalAnnoCtl : stageAnnoCtl;
      var locked = isModal ? state.modalLockedPart : state.stageLockedPart;
      if (locked != null) {
        if (ctl) ctl.highlight(locked);
        setChipHighlight(chipsHostEl, locked, locked);
      } else {
        if (ctl) ctl.highlight(null);
        setChipHighlight(chipsHostEl, null, null);
      }
    });

    chipsHostEl.addEventListener('focusin', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var n = btn.getAttribute('data-part-n');
      var ctl = isModal ? modalAnnoCtl : stageAnnoCtl;
      var locked = isModal ? state.modalLockedPart : state.stageLockedPart;
      if (ctl) ctl.highlight(n);
      setChipHighlight(chipsHostEl, n, locked);
    });

    chipsHostEl.addEventListener('focusout', function () {
      var ctl = isModal ? modalAnnoCtl : stageAnnoCtl;
      var locked = isModal ? state.modalLockedPart : state.stageLockedPart;
      if (ctl) ctl.highlight(locked);
      setChipHighlight(chipsHostEl, locked, locked);
    });

    chipsHostEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var n = btn.getAttribute('data-part-n');
      var ctl = isModal ? modalAnnoCtl : stageAnnoCtl;
      var currentLocked = isModal ? state.modalLockedPart : state.stageLockedPart;
      var nextLocked = (currentLocked != null && String(currentLocked) === String(n)) ? null : n;
      if (isModal) {
        state.modalLockedPart = nextLocked;
      } else {
        state.stageLockedPart = nextLocked;
      }
      if (ctl) ctl.highlight(nextLocked);
      setChipHighlight(chipsHostEl, nextLocked, nextLocked);
    });
  }

  /* ------------------------------------------------------------------------
     DIAGRAM MOUNTING & WALKTHROUGH BAR CONTROLLER (SVG PLATES)
     ------------------------------------------------------------------------ */
  function formatStepBadge(index, totalSteps, firstTitle) {
    if (totalSteps <= 0) return 'OVERVIEW';
    var hasOverviewZero = typeof firstTitle === 'string' && /^overview/i.test(firstTitle.trim());
    if (hasOverviewZero) {
      var n = Math.max(0, totalSteps - 1);
      if (index === 0) return n > 0 ? ('OVERVIEW \u00B7 ' + n + ' STEPS') : 'OVERVIEW';
      return 'STEP ' + index + ' / ' + n;
    }
    return 'STEP ' + (index + 1) + ' / ' + totalSteps;
  }

  function renderStepPills(container, steps, activeIdx) {
    if (!container) return;
    if (!steps || steps.length <= 1) {
      container.innerHTML = '';
      return;
    }
    container.innerHTML = steps.map(function (st, idx) {
      var isOverview = idx === 0 && /^overview/i.test(String(st.title || '').trim());
      var label = isOverview ? 'All' : String(idx);
      var title = (isOverview ? 'Overview' : ('Step ' + idx)) + (st.title ? (' \u2014 ' + st.title) : '');
      var active = idx === activeIdx;
      return (
        '<button type="button" class="wt-step-pill' + (active ? ' is-active' : '') + '" ' +
          'role="tab" aria-selected="' + (active ? 'true' : 'false') + '" ' +
          'data-step-goto="' + idx + '" title="' + escapeHtml(title) + '">' +
          escapeHtml(label) +
        '</button>'
      );
    }).join('');
  }

  function updateWalkthroughUI(barEl, info) {
    if (!barEl) return;
    var playBtn = barEl.querySelector('.wt-play');
    var prevBtn = barEl.querySelector('.wt-prev');
    var nextBtn = barEl.querySelector('.wt-next');
    var stepsWrap = barEl.querySelector('.wt-step-pills');
    var badgeEl = barEl.querySelector('.wt-step-badge');
    var titleEl = barEl.querySelector('.wt-caption-title');
    var textEl = barEl.querySelector('.wt-caption-text');

    if (playBtn) {
      var playing = !!info.playing;
      playBtn.classList.toggle('is-playing', playing);
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      playBtn.innerHTML = playing ? '&#10074;&#10074; Pause' : '&#9654; Play walkthrough';
      playBtn.disabled = !!info.disabled;
    }
    if (prevBtn) prevBtn.disabled = !!info.disabled;
    if (nextBtn) nextBtn.disabled = !!info.disabled;
    if (badgeEl) badgeEl.textContent = info.stepBadge || 'OVERVIEW';
    if (titleEl) titleEl.textContent = info.title || 'Overview';
    if (textEl) textEl.innerHTML = formatRichText(info.text || '');

    renderStepPills(stepsWrap, info.steps, info.stepIndex);

    barEl.querySelectorAll('.speed-btn').forEach(function (btn) {
      var spd = Number(btn.getAttribute('data-stage-wt-speed') || btn.getAttribute('data-modal-wt-speed'));
      var active = spd === info.speed;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncStageTraceHighlight(stepIdx) {
    if (dom.stageResetOverviewBtn) {
      var activePlate = plateMap.get(state.activePlateId);
      dom.stageResetOverviewBtn.hidden = is3DPlate(activePlate) || !(stepIdx > 0);
    }
    if (!dom.dsPanelArch) return;
    dom.dsPanelArch.querySelectorAll('.trace-step-card').forEach(function (card) {
      var cardStep = Number(card.getAttribute('data-trace-step'));
      card.classList.toggle('is-active', cardStep === stepIdx);
    });
  }

  function destroyDiagramRecord(record, playbackKey) {
    if (!record) return;
    releaseWalkthrough(playbackKey);
    if (record.ctl && typeof record.ctl.destroy === 'function') {
      try { record.ctl.destroy(); } catch (err) { /* noop */ }
      record.ctl = null;
    }
  }

  function mountDiagramInto(opts) {
    var plate = plateMap.get(opts.plateId);
    var record = {
      plateId: opts.plateId,
      ctl: null,
      wtState: {
        playing: false,
        stepIndex: 0,
        steps: [],
        speed: opts.speed || 1,
        disabled: false
      }
    };

    if (!opts.host || !plate) return record;
    opts.host.innerHTML = '';

    if (!hasDiagramFor(plate.id)) {
      opts.host.innerHTML =
        '<div class="ai-error-banner">' +
          '<strong>DIAGRAM NOT FOUND</strong> \u2014 Diagram definition <code>' + escapeHtml(plate.id) + '</code> is unavailable.' +
        '</div>';
      return record;
    }

    var startStep = (opts.initialStep !== null && opts.initialStep !== undefined && !isNaN(opts.initialStep))
      ? Math.max(0, Math.floor(opts.initialStep))
      : 0;

    function syncBar(idx, stepObj) {
      var allSteps = (record.ctl && typeof record.ctl.getSteps === 'function')
        ? record.ctl.getSteps()
        : getDiagramSteps(plate.id);
      var total = record.ctl ? (record.ctl.stepCount || allSteps.length) : allSteps.length;
      var st = stepObj || allSteps[idx] || {};
      var firstTitle = allSteps[0] ? allSteps[0].title : 'Overview';

      record.wtState.stepIndex = idx;
      record.wtState.steps = allSteps;
      record.wtState.disabled = total <= 1;

      updateWalkthroughUI(opts.walkthroughBar, {
        playing: record.wtState.playing,
        stepIndex: idx,
        steps: allSteps,
        stepBadge: formatStepBadge(idx, total, firstTitle),
        title: st.title || (idx === 0 ? 'Overview' : ('Step ' + idx)),
        text: st.text || plate.subtitle || '',
        speed: record.wtState.speed,
        disabled: total <= 1
      });

      if (opts.onStepChange) opts.onStepChange(idx);
    }

    try {
      var ctl = window.ATLAS_DIAGRAM_ENGINE.mount(opts.host, plate.id, {
        autoplay: false,
        speed: record.wtState.speed,
        step: startStep,
        showCaption: false,
        controls: false,
        fit: 'width',
        onStep: function (idx, stepObj) {
          syncBar(idx, stepObj);
        },
        onPlayState: function (isPlaying) {
          record.wtState.playing = !!isPlaying;
          if (isPlaying) {
            claimWalkthrough(opts.playbackKey, function () {
              if (record.ctl && typeof record.ctl.pause === 'function') {
                record.ctl.pause();
              }
            });
          } else {
            releaseWalkthrough(opts.playbackKey);
          }
          var curIdx = (ctl && typeof ctl.getStep === 'function') ? ctl.getStep() : record.wtState.stepIndex;
          syncBar(curIdx);
        },
        onNodeClick: function () {
          /* diagram-engine jumps to the matching step and invokes onStep */
        }
      });

      record.ctl = ctl;
      var curIdx = typeof ctl.getStep === 'function' ? ctl.getStep() : startStep;
      syncBar(curIdx);
    } catch (err) {
      console.error('[AIStack] Failed to mount diagram for ' + plate.id + ':', err);
    }

    return record;
  }

  function runWalkthroughAction(record, playbackKey, barEl, action, payload) {
    if (!record || !record.ctl) return;
    var ctl = record.ctl;

    if (action === 'playToggle') {
      if (typeof ctl.isPlaying === 'function' && ctl.isPlaying()) {
        ctl.pause();
      } else {
        claimWalkthrough(playbackKey, function () {
          if (record.ctl && typeof record.ctl.pause === 'function') record.ctl.pause();
        });
        ctl.play();
      }
    } else if (action === 'next') {
      if (typeof ctl.next === 'function') ctl.next();
    } else if (action === 'prev') {
      if (typeof ctl.prev === 'function') ctl.prev();
    } else if (action === 'goto') {
      var targetStep = Number(payload);
      if (Number.isFinite(targetStep) && typeof ctl.goTo === 'function') {
        ctl.goTo(targetStep);
      }
    } else if (action === 'speed') {
      var spd = Number(payload) || 1;
      record.wtState.speed = spd;
      if (typeof ctl.setSpeed === 'function') ctl.setSpeed(spd);
      if (barEl) {
        barEl.querySelectorAll('.speed-btn').forEach(function (b) {
          var s = Number(b.getAttribute('data-stage-wt-speed') || b.getAttribute('data-modal-wt-speed'));
          b.classList.toggle('is-active', s === spd);
          b.setAttribute('aria-pressed', s === spd ? 'true' : 'false');
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     MODE A: SCROLLABLE FILMSTRIP, DUAL STAGE & TECHNICAL DATASHEET
     ------------------------------------------------------------------------ */
  function destroyStageDiagram() {
    if (!stageRecord) return;
    destroyDiagramRecord(stageRecord, 'stage');
    stageRecord = null;
  }

  function updateFilmstripScrollButtons() {
    var track = dom.filmstripTrack;
    if (!track || !dom.filmstripPrev || !dom.filmstripNext) return;
    var maxScroll = track.scrollWidth - track.clientWidth;
    dom.filmstripPrev.disabled = track.scrollLeft <= 2;
    dom.filmstripNext.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
  }

  function scrollActiveFilmstripItemIntoView() {
    if (!dom.filmstripTrack) return;
    var activeBtn = dom.filmstripTrack.querySelector('.filmstrip-item.is-active');
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      try {
        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      } catch (e) {
        activeBtn.scrollIntoView();
      }
    }
    window.requestAnimationFrame(updateFilmstripScrollButtons);
  }

  function renderFilmstrip(matches) {
    if (!dom.filmstripTrack) return;

    dom.filmstripTrack.innerHTML = matches.map(function (plate) {
      var isActive = plate.id === state.activePlateId;
      var cat = getCategory(plate.categoryId);
      var catColor = sanitizeColor(cat.color, '#7C3AED');
      var plate3D = is3DPlate(plate);
      return (
        '<button type="button" class="filmstrip-item' + (isActive ? ' is-active' : '') + '" ' +
          'role="tab" aria-selected="' + (isActive ? 'true' : 'false') + '" ' +
          'data-plate-id="' + escapeHtml(plate.id) + '" ' +
          'style="--chip-color:' + catColor + '" ' +
          'title="' + escapeHtml(plate.number + ' \u00B7 ' + plate.title) + '">' +
          '<span class="filmstrip-top">' +
            '<span class="filmstrip-num"><span class="filmstrip-dot" aria-hidden="true"></span>' + escapeHtml(plate.number) + '</span>' +
            '<span class="filmstrip-type-tag' + (plate3D ? '' : ' is-svg') + '">' + (plate3D ? '3D' : 'SVG') + '</span>' +
          '</span>' +
          '<span class="filmstrip-label">' + escapeHtml(plate.shortName || plate.acronym) + '</span>' +
          '<span class="filmstrip-sub">' + escapeHtml(plate.acronym) + '</span>' +
        '</button>'
      );
    }).join('');

    scrollActiveFilmstripItemIntoView();
  }

  function updateDatasheetTabsUI() {
    if (!dom.datasheetTabs) return;
    dom.datasheetTabs.querySelectorAll('[data-ds-tab]').forEach(function (btn) {
      var active = btn.getAttribute('data-ds-tab') === state.activeDatasheetTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (dom.dsPanelArch) dom.dsPanelArch.hidden = state.activeDatasheetTab !== 'arch';
    if (dom.dsPanelMatrix) dom.dsPanelMatrix.hidden = state.activeDatasheetTab !== 'matrix';
    if (dom.dsPanelSpecs) dom.dsPanelSpecs.hidden = state.activeDatasheetTab !== 'specs';
    if (dom.dsPanelRefs) dom.dsPanelRefs.hidden = state.activeDatasheetTab !== 'refs';
  }

  function buildReferenceMatrixHtml(plate) {
    if (!hasReferenceTable(plate)) {
      return '<div class="ds-empty-note">No structured reference matrix is defined for this plate.</div>';
    }

    var rt = plate.referenceTable;
    var cols = Array.isArray(rt.columns) && rt.columns.length
      ? rt.columns
      : ['Layer / Domain', 'Component / Protocol', 'Tier / Scope', 'Engineering Semantics'];

    var html =
      '<div class="matrix-table-header">' +
        '<h3 class="matrix-table-title">' + formatRichText(rt.title || 'Engineering Reference Matrix') + '</h3>' +
        '<div class="matrix-table-meta">' +
          '<span class="acronym-pill">' + escapeHtml(plate.number + ' \u00B7 ' + (plate.acronym || '')) + '</span>' +
          '<span class="result-counter">' + escapeHtml(rt.rows.length) + (rt.rows.length === 1 ? ' entry' : ' entries') + '</span>' +
        '</div>' +
      '</div>';

    html += '<div class="matrix-table-scroll"><table class="ref-matrix-table"><thead><tr>';
    for (var c = 0; c < cols.length; c++) {
      html += '<th scope="col">' + formatRichText(cols[c]) + '</th>';
    }
    html += '</tr></thead><tbody>';

    for (var r = 0; r < rt.rows.length; r++) {
      var rawRow = rt.rows[r];
      var cells = [];
      if (Array.isArray(rawRow)) {
        cells = rawRow;
      } else if (rawRow && typeof rawRow === 'object') {
        for (var k = 0; k < cols.length; k++) {
          var key = cols[k];
          cells.push(rawRow[key] != null ? rawRow[key] : rawRow[key.toLowerCase()]);
        }
      }

      html += '<tr>';
      for (var ci = 0; ci < cols.length; ci++) {
        var rawVal = cells[ci] != null ? String(cells[ci]) : '';
        var hasTicks = rawVal.indexOf('`') !== -1;
        if (ci === 0) {
          html += '<td class="rm-col-key">' + formatRichText(rawVal) + '</td>';
        } else if (ci === 1) {
          if (!hasTicks && rawVal.length <= 28) {
            html += '<td class="rm-col-primary"><span class="rm-pill-primary">' + formatRichText(rawVal) + '</span></td>';
          } else {
            html += '<td class="rm-col-primary rm-col-wrap">' + formatRichText(rawVal) + '</td>';
          }
        } else if (ci === 2 && cols.length >= 4) {
          if (!hasTicks && rawVal.length <= 24) {
            html += '<td class="rm-col-meta"><span class="rm-pill-meta">' + formatRichText(rawVal) + '</span></td>';
          } else {
            html += '<td class="rm-col-meta rm-col-wrap">' + formatRichText(rawVal) + '</td>';
          }
        } else {
          html += '<td class="rm-col-desc">' + formatRichText(rawVal) + '</td>';
        }
      }
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
  }

  function buildConnectionsHtml(plate, isModal) {
    var allConns = Array.isArray(plate.connections) ? plate.connections : [];
    var directInternal = allConns.filter(function (c) { return !c.externalUrl && plateMap.has(c.targetId); });
    var externalConns = allConns.filter(function (c) { return !!c.externalUrl; });
    var reverseInternal = (reverseInternalMap.get(plate.id) || []).filter(function (rev) {
      return !directInternal.some(function (dc) { return dc.targetId === rev.sourceId; });
    });

    var internalCards = [];
    directInternal.forEach(function (conn) {
      var target = plateMap.get(conn.targetId);
      if (!target) return;
      var attr = isModal ? 'data-modal-jump' : 'data-jump-plate';
      internalCards.push(
        '<button type="button" class="conn-card" ' + attr + '="' + escapeHtml(target.id) + '" style="--conn-accent:#7C3AED" title="Open ' + escapeHtml(target.title) + '">' +
          '<div class="conn-card-main">' +
            '<div class="conn-card-top">' +
              '<span class="conn-arrow" aria-hidden="true">&rarr;</span>' +
              '<span class="conn-target">' + escapeHtml(target.number + ' \u00B7 ' + target.acronym) + '</span>' +
              '<span class="conn-app-badge is-internal">AIStack</span>' +
            '</div>' +
            '<span class="conn-relation">' + escapeHtml(conn.relation || target.title) + '</span>' +
          '</div>' +
        '</button>'
      );
    });

    reverseInternal.forEach(function (rev) {
      var src = plateMap.get(rev.sourceId);
      if (!src) return;
      var attr = isModal ? 'data-modal-jump' : 'data-jump-plate';
      internalCards.push(
        '<button type="button" class="conn-card" ' + attr + '="' + escapeHtml(src.id) + '" style="--conn-accent:#6D28D9" title="Open ' + escapeHtml(src.title) + '">' +
          '<div class="conn-card-main">' +
            '<div class="conn-card-top">' +
              '<span class="conn-arrow" aria-hidden="true">&larr;</span>' +
              '<span class="conn-target">' + escapeHtml(src.number + ' \u00B7 ' + src.acronym) + '</span>' +
              '<span class="conn-app-badge is-internal">AIStack</span>' +
            '</div>' +
            '<span class="conn-relation">' + escapeHtml(rev.relation || src.title) + '</span>' +
          '</div>' +
        '</button>'
      );
    });

    var externalCards = externalConns.map(function (conn) {
      var cAccent = sanitizeColor(conn.accentColor, '#2563EB');
      var targetLabel = (conn.targetNumber ? (conn.targetNumber + ' ') : '') + (conn.targetAcronym || conn.targetId);
      var appLabel = conn.externalApp || 'ArchStack';
      return (
        '<a class="conn-card is-external" href="' + escapeHtml(conn.externalUrl) + '" target="_blank" rel="noopener noreferrer" style="--conn-accent:' + cAccent + '" title="Open ' + escapeHtml(conn.targetTitle || targetLabel) + ' in ' + escapeHtml(appLabel) + '">' +
          '<div class="conn-card-main">' +
            '<div class="conn-card-top">' +
              '<span class="conn-arrow" aria-hidden="true">&#8599;</span>' +
              '<span class="conn-target">' + escapeHtml(targetLabel) + '</span>' +
              '<span class="conn-app-badge">' + escapeHtml(appLabel) + ' &#8599;</span>' +
            '</div>' +
            '<span class="conn-relation">' + escapeHtml(conn.relation || conn.targetTitle || '') + '</span>' +
          '</div>' +
        '</a>'
      );
    });

    return {
      internalCount: internalCards.length,
      externalCount: externalCards.length,
      html:
        '<div class="connections-split">' +
          '<div class="connections-group">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>IN-APP AISTACK PLATES (' + internalCards.length + ')</span>' +
            '<div class="connections-list">' +
              (internalCards.length ? internalCards.join('') : '<p class="conn-empty">No peer AIStack links.</p>') +
            '</div>' +
          '</div>' +
          '<div class="connections-group is-suite-links">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>SUITE DEEP-LINKS \u00B7 HARDWARE, SPECS &amp; I/O (' + externalCards.length + ')</span>' +
            '<div class="connections-list">' +
              (externalCards.length ? externalCards.join('') : '<p class="conn-empty">No external suite links.</p>') +
            '</div>' +
          '</div>' +
        '</div>'
    };
  }

  function update3DTraceFocus(plate, stepNum) {
    if (!dom.dsPanelArch) return;
    var traceSteps = getPlateTraceSteps(plate);
    if (!traceSteps.length) return;

    var nextStep = (state.active3DTraceStep === stepNum) ? null : stepNum;
    state.active3DTraceStep = nextStep;

    dom.dsPanelArch.querySelectorAll('.trace-step-card').forEach(function (card) {
      var n = Number(card.getAttribute('data-trace-step'));
      card.classList.toggle('is-active', nextStep !== null && n === nextStep);
    });

    var banner = dom.dsPanelArch.querySelector('.trace-focus-banner');
    if (banner) {
      if (nextStep !== null && traceSteps[nextStep - 1]) {
        var st = traceSteps[nextStep - 1];
        var descText = st.text || st.desc || st.description || '';
        banner.hidden = false;
        banner.innerHTML =
          '<span class="trace-focus-badge">STAGE ' + pad2(nextStep) + '</span>' +
          '<strong class="trace-focus-title">' + escapeHtml(st.title || ('Stage ' + nextStep)) + '</strong>' +
          '<p class="trace-focus-text">' + formatRichText(descText) + '</p>';

        /* Optional pin sync if the trace step maps to a numbered 3D callout pin */
        var pinTarget = st.pin != null ? st.pin : (st.partN != null ? st.partN : null);
        if (pinTarget != null && stageAnnoCtl && typeof stageAnnoCtl.highlight === 'function') {
          state.stageLockedPart = pinTarget;
          stageAnnoCtl.highlight(pinTarget);
          setChipHighlight(dom.stagePartsChips, pinTarget, pinTarget);
        }
      } else {
        banner.hidden = true;
        banner.innerHTML = '';
      }
    }
  }

  function renderStageDatasheet(plate) {
    var plate3D = is3DPlate(plate);
    var traceSteps = getPlateTraceSteps(plate);
    var activeStepIdx = plate3D
      ? (state.active3DTraceStep || 0)
      : ((stageRecord && stageRecord.wtState) ? stageRecord.wtState.stepIndex : 0);

    var hasMatrix = hasReferenceTable(plate);

    /* Show/hide Reference Matrix tab dynamically */
    if (dom.dsTabMatrix) {
      dom.dsTabMatrix.hidden = !hasMatrix;
    }
    if (dom.dsMatrixCount) {
      dom.dsMatrixCount.textContent = hasMatrix ? String(plate.referenceTable.rows.length) : '0';
    }
    if (!hasMatrix && state.activeDatasheetTab === 'matrix') {
      state.activeDatasheetTab = 'arch';
    }

    /* Tab 1: Architecture & Trace */
    if (dom.dsPanelArch) {
      var narrativeHeading = plate3D ? 'ARCHITECTURAL OVERVIEW' : 'ARCHITECTURAL DATA PATH';
      var narrativeBody = plate.whatItDoes || plate.principle || '';
      var exampleHeading = plate3D ? 'PRODUCTION SYSTEM EXAMPLE' : 'PRODUCTION CLUSTER EXAMPLE';

      var traceHtml = '';
      if (traceSteps.length > 0) {
        var traceLabel = plate3D
          ? ('ARCHITECTURAL PHASES (' + traceSteps.length + ' STAGES)')
          : ('INTERACTIVE DATA-PATH TRACE (' + traceSteps.length + ' STAGES)');
        var traceHint = plate3D
          ? 'Click any stage to highlight &amp; focus its engineering detail'
          : 'Click any stage to isolate it on the diagram above';

        traceHtml =
          '<div class="trace-section">' +
            '<div class="trace-header-row">' +
              '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' + traceLabel + '</span>' +
              '<span class="trace-hint">' + traceHint + '</span>' +
            '</div>' +
            '<div class="trace-steps-grid">' +
              traceSteps.map(function (st, idx) {
                var stepNum = idx + 1;
                var isOn = activeStepIdx === stepNum;
                var desc = st.text || st.desc || st.description || '';
                return (
                  '<button type="button" class="trace-step-card' + (isOn ? ' is-active' : '') + '" data-trace-step="' + stepNum + '">' +
                    '<span class="trace-step-num">STAGE ' + pad2(stepNum) + '</span>' +
                    '<span class="trace-step-title">' + escapeHtml(st.title || ('Stage ' + stepNum)) + '</span>' +
                    '<p class="trace-step-desc">' + formatRichText(desc, { noLinkify: true }) + '</p>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
            (plate3D ? '<div class="trace-focus-banner" hidden></div>' : '') +
          '</div>';
      } else if (hasMatrix) {
        traceHtml =
          '<div class="matrix-cta-bar">' +
            '<div class="matrix-cta-copy">' +
              '<span class="label-square" aria-hidden="true"></span>' +
              '<strong>' + escapeHtml(plate.referenceTable.title || 'Reference Matrix') + '</strong>' +
              '<span>&middot; ' + escapeHtml(plate.referenceTable.rows.length) + ' structured engineering entries</span>' +
            '</div>' +
            '<button type="button" class="matrix-cta-btn" data-open-tab="matrix">Open Reference Matrix &rarr;</button>' +
          '</div>';
      }

      dom.dsPanelArch.innerHTML =
        '<div class="narrative-grid">' +
          '<div class="narrative-box">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' + narrativeHeading + '</span>' +
            '<p class="narrative-text">' + formatRichText(narrativeBody) + '</p>' +
          '</div>' +
          '<div class="narrative-box is-example">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' + exampleHeading + '</span>' +
            '<p class="narrative-text">' + formatRichText(plate.example || '') + '</p>' +
          '</div>' +
        '</div>' +
        traceHtml;
    }

    /* Tab 2: Reference Matrix (when plate.referenceTable is present) */
    if (dom.dsPanelMatrix) {
      dom.dsPanelMatrix.innerHTML = hasMatrix ? buildReferenceMatrixHtml(plate) : '';
    }

    /* Tab 3: Bottlenecks & Specs */
    if (dom.dsPanelSpecs) {
      var specs = Array.isArray(plate.specs) ? plate.specs : [];
      var specsHtml = specs.length > 0
        ? '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>ARCHITECTURE SPECIFICATIONS &amp; HARDWARE CEILINGS</span>' +
          '<div class="spec-strip">' +
            specs.map(function (s) {
              return (
                '<div class="spec-cell">' +
                  '<span class="spec-label">' + escapeHtml(s.label) + '</span>' +
                  '<span class="spec-value">' + formatRichText(s.value) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>'
        : '';

      var metrics = Array.isArray(plate.keyMetrics) ? plate.keyMetrics : [];
      var metricsHtml = metrics.length > 0
        ? '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>ROOFLINE &amp; SYSTEM PROFILE</span>' +
          '<div class="metrics-profile-grid">' +
            metrics.map(function (m) {
              return (
                '<div class="metric-profile-card">' +
                  '<span class="metric-profile-label">' + escapeHtml(m.label) + '</span>' +
                  '<span class="metric-profile-value">' + formatRichText(m.value) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>'
        : '';

      var fields = Array.isArray(plate.fields) ? plate.fields : [];
      var fieldsHtml = fields.length > 0
        ? '<div class="fields-block">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>SYSTEMS DISCIPLINES</span>' +
            '<div class="field-tags-list">' +
              fields.map(function (f) {
                return '<span class="field-tag">' + escapeHtml(f) + '</span>';
              }).join('') +
            '</div>' +
          '</div>'
        : '';

      var noteLabel = plate3D ? '3D CUTAWAY DESIGN NOTE' : 'DIAGRAM DESIGN NOTE';
      dom.dsPanelSpecs.innerHTML =
        specsHtml +
        metricsHtml +
        '<div class="specs-meta-row">' +
          '<div class="rationale-block">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' + noteLabel + '</span>' +
            '<p class="rationale-text">' + formatRichText(plate.rationale || '') + '</p>' +
          '</div>' +
          fieldsHtml +
        '</div>';
    }

    /* Tab 4: Submodules & Cross-Refs */
    var submodules = Array.isArray(plate.submodules) ? plate.submodules : [];
    var connInfo = buildConnectionsHtml(plate, false);

    if (dom.dsRefsCount) {
      dom.dsRefsCount.textContent = submodules.length + ' \u00B7 ' + (connInfo.internalCount + connInfo.externalCount);
    }

    if (dom.dsPanelRefs) {
      var submodulesHtml = submodules.length > 0
        ? '<div>' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' +
              (plate3D ? '3D MODEL SUBMODULES' : 'EXECUTION SUBMODULES') + ' (' + submodules.length + ')</span>' +
            '<div class="submodules-grid">' +
              submodules.map(function (sub) {
                var subColor = sanitizeColor(sub.color, '#7C3AED');
                return (
                  '<div class="submodule-chip">' +
                    '<span class="submodule-dot" style="--sub-color:' + subColor + '" aria-hidden="true"></span>' +
                    '<div class="submodule-copy">' +
                      '<span class="submodule-name">' + escapeHtml(sub.name) + '</span>' +
                      '<span class="submodule-role">' + formatRichText(sub.role) + '</span>' +
                    '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        : '';

      dom.dsPanelRefs.innerHTML =
        '<div class="submodules-panel-grid">' +
          submodulesHtml +
          connInfo.html +
        '</div>';
    }

    updateDatasheetTabsUI();

    if (dom.skContinueSlot && window.SuiteKit) {
      window.SuiteKit.mountContinue(dom.skContinueSlot, 'aistack', plate.id);
      dom.skContinueSlot.hidden = !dom.skContinueSlot.innerHTML.trim();
    }
  }

  function renderActivePlateStage(matches) {
    var idx = matches.findIndex(function (p) { return p.id === state.activePlateId; });
    var plate = idx !== -1 ? matches[idx] : matches[0];
    if (!plate) return;

    var actualIdx = idx !== -1 ? idx : 0;
    state.activePlateId = plate.id;
    state.active3DTraceStep = null;

    var cat = getCategory(plate.categoryId);
    var catColor = sanitizeColor(cat.color, '#7C3AED');
    var plate3D = is3DPlate(plate);

    if (dom.stageBadges) {
      dom.stageBadges.innerHTML =
        '<span class="plate-pill">' + escapeHtml(plate.number) + '</span>' +
        '<span class="acronym-pill">' + escapeHtml(plate.acronym) + '</span>' +
        '<span class="cat-badge" style="--cat-color:' + catColor + '">' +
          '<span class="cat-badge-dot" aria-hidden="true"></span>' +
          escapeHtml(cat.name) +
        '</span>' +
        (plate.category ? '<span class="plate-category-crumb">' + escapeHtml(plate.category) + '</span>' : '');
    }

    if (dom.stageTitle) dom.stageTitle.textContent = plate.title || '';
    if (dom.stageSubtitle) dom.stageSubtitle.textContent = plate.subtitle || '';

    if (dom.stageCounter) {
      dom.stageCounter.textContent = pad2(actualIdx + 1) + ' / ' + pad2(matches.length);
    }
    if (dom.stagePrevBtn) dom.stagePrevBtn.disabled = matches.length <= 1;
    if (dom.stageNextBtn) dom.stageNextBtn.disabled = matches.length <= 1;

    /* Filmstrip active highlight & auto-scroll */
    if (dom.filmstripTrack) {
      dom.filmstripTrack.querySelectorAll('.filmstrip-item').forEach(function (btn) {
        var active = btn.getAttribute('data-plate-id') === plate.id;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      scrollActiveFilmstripItemIntoView();
    }

    /* Resolve any queued initial step from URL */
    var stepToUse = 0;
    if (initialStepPending && initialStepPending.plateId === plate.id) {
      stepToUse = initialStepPending.step;
      initialStepPending = null;
    }

    /* Tear down previous visual cleanly */
    pauseAllWalkthroughs();
    destroyStageDiagram();
    destroyStageAnnotations();

    /* Toggle Dual Visual Stage: 3D Cutaway vs Interactive SVG Diagram */
    if (plate3D) {
      if (dom.stagePaneTag) {
        dom.stagePaneTag.textContent = '3D CUTAWAY MODEL';
        dom.stagePaneTag.classList.add('is-3d');
      }
      if (dom.stageToolbarHint) {
        dom.stageToolbarHint.textContent = 'Hover numbered pins or chips below to inspect \u00B7 Click chip to lock';
      }
      if (dom.stageResetOverviewBtn) dom.stageResetOverviewBtn.hidden = true;
      if (dom.stage3dWrap) dom.stage3dWrap.hidden = false;
      if (dom.stageDiagramPane) dom.stageDiagramPane.hidden = true;
      if (dom.stageWalkthroughBar) dom.stageWalkthroughBar.hidden = true;

      renderStageDatasheet(plate);

      mount3DVisualInto({
        plate: plate,
        isModal: false,
        hostEl: dom.stageArtHost,
        imgEl: dom.stageArtImg,
        fallbackEl: dom.stageArtFallback,
        labelsControlEl: dom.stageLabelsControl,
        partsStripEl: dom.stagePartsStrip,
        partsChipsEl: dom.stagePartsChips
      });
    } else {
      if (dom.stagePaneTag) {
        dom.stagePaneTag.textContent = 'INTERACTIVE DATA-PATH DIAGRAM';
        dom.stagePaneTag.classList.remove('is-3d');
      }
      if (dom.stageToolbarHint) {
        dom.stageToolbarHint.textContent = 'Click any block in the diagram to isolate & trace its stage';
      }
      if (dom.stageLabelsControl) dom.stageLabelsControl.hidden = true;
      if (dom.stage3dWrap) dom.stage3dWrap.hidden = true;
      if (dom.stageDiagramPane) dom.stageDiagramPane.hidden = false;
      if (dom.stageWalkthroughBar) dom.stageWalkthroughBar.hidden = false;

      renderStageDatasheet(plate);

      stageRecord = mountDiagramInto({
        plateId: plate.id,
        host: dom.stageDiagramHost,
        walkthroughBar: dom.stageWalkthroughBar,
        playbackKey: 'stage',
        speed: getPlateSpeed(plate.id),
        initialStep: stepToUse,
        onStepChange: syncStageTraceHighlight
      });
    }

    syncUrlState();
  }

  /* ------------------------------------------------------------------------
     MODE B: 3-COLUMN COMPACT CARD GRID (3D THUMBNAILS + LIVE SVG PREVIEWS)
     ------------------------------------------------------------------------ */
  function destroyGridPreviews() {
    while (gridPreviewHandles.length > 0) {
      var h = gridPreviewHandles.pop();
      if (h && typeof h.destroy === 'function') {
        try { h.destroy(); } catch (err) { /* noop */ }
      }
    }
  }

  function renderCardGrid(matches) {
    if (!dom.cardGridContainer) return;
    destroyGridPreviews();

    var activeCat = getCategory(state.activeCategory);
    var count3D = matches.filter(is3DPlate).length;
    var countSVG = matches.length - count3D;

    if (dom.gridDeckKicker) dom.gridDeckKicker.textContent = (activeCat.code || 'ALL') + ' PLATES';
    if (dom.gridDeckTitle) {
      dom.gridDeckTitle.textContent = state.activeCategory === 'all'
        ? '7-Layer AI Ecosystem, Lifecycle & Workload Data Paths'
        : activeCat.name;
    }
    if (dom.gridDeckCount) {
      if (count3D > 0 && countSVG > 0) {
        dom.gridDeckCount.textContent =
          matches.length + ' plates (' + count3D + ' 3D \u00B7 ' + countSVG + ' SVG)';
      } else {
        dom.gridDeckCount.textContent =
          matches.length + (matches.length === 1 ? ' interactive plate' : ' interactive plates');
      }
    }

    dom.cardGridContainer.innerHTML = matches.map(function (plate) {
      var isCurrent = plate.id === state.activePlateId;
      var cat = getCategory(plate.categoryId);
      var catColor = sanitizeColor(cat.color, '#7C3AED');
      var plate3D = is3DPlate(plate);
      var steps = getDiagramSteps(plate.id);
      var stepCount = Math.max(0, steps.length - 1);
      var metrics = Array.isArray(plate.keyMetrics) ? plate.keyMetrics.slice(0, 3) : [];
      var connTotal = Array.isArray(plate.connections) ? plate.connections.length : 0;

      var metricsHtml = metrics.length > 0
        ? '<div class="summary-metrics">' +
            metrics.map(function (m) {
              return (
                '<div class="summary-metric-row">' +
                  '<span class="summary-metric-label">' + escapeHtml(m.label) + '</span>' +
                  '<span class="summary-metric-val">' + escapeHtml(m.value) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>'
        : '';

      var visualBadgeHtml = plate3D
        ? '<span class="thumb-step-pill is-3d">3D Cutaway</span>'
        : '<span class="thumb-step-pill">' + stepCount + ' Trace Steps</span>';

      var previewHtml = '';
      if (plate3D) {
        if (plate.imagePath) {
          previewHtml =
            '<div class="card-3d-preview">' +
              '<img src="' + escapeHtml(plate.imagePath) + '" alt="' + escapeHtml(plate.title || '') + '" loading="eager" decoding="async" ' +
                'onerror="this.hidden=true;if(this.nextElementSibling)this.nextElementSibling.hidden=false;">' +
              '<div class="card-thumb-fallback" hidden><span>' + escapeHtml(plate.number || '') + '</span><span>3D CUTAWAY PENDING</span></div>' +
            '</div>';
        } else {
          previewHtml =
            '<div class="card-3d-preview">' +
              '<div class="card-thumb-fallback"><span>' + escapeHtml(plate.number || '') + '</span><span>3D CUTAWAY PENDING</span></div>' +
            '</div>';
        }
      } else {
        previewHtml = '<div class="card-svg-preview" data-preview-id="' + escapeHtml(plate.id) + '"></div>';
      }

      var footerMeta = plate3D
        ? (connTotal + ' cross-links &middot; 3D Cutaway')
        : (connTotal + ' cross-links &middot; Interactive SVG');
      var footerCta = plate3D ? 'Inspect 3D Plate &rarr;' : 'Inspect Data Path &rarr;';

      return (
        '<article class="summary-card' + (isCurrent ? ' is-current-plate' : '') + '" ' +
          'data-grid-plate="' + escapeHtml(plate.id) + '" tabindex="0" role="button" ' +
          'aria-label="Inspect ' + escapeHtml(plate.number + ' ' + plate.title) + '">' +
          '<div class="summary-thumb">' +
            '<div class="summary-thumb-bar">' +
              '<div class="thumb-left-badges">' +
                '<span class="plate-pill">' + escapeHtml(plate.number) + '</span>' +
                '<span class="acronym-pill">' + escapeHtml(plate.acronym) + '</span>' +
              '</div>' +
              visualBadgeHtml +
            '</div>' +
            previewHtml +
          '</div>' +
          '<div class="summary-body">' +
            '<div class="summary-cat-row">' +
              '<span class="cat-badge" style="--cat-color:' + catColor + '">' +
                '<span class="cat-badge-dot" aria-hidden="true"></span>' +
                escapeHtml(cat.shortName || cat.name) +
              '</span>' +
            '</div>' +
            '<h2 class="summary-title">' + escapeHtml(plate.title) + '</h2>' +
            '<p class="summary-desc">' + escapeHtml(plate.subtitle) + '</p>' +
            metricsHtml +
          '</div>' +
          '<div class="summary-footer">' +
            '<span class="summary-refs-meta">' + footerMeta + '</span>' +
            '<span class="summary-inspect-cta">' + footerCta + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    /* Mount crisp read-only SVG overview previews inside diagram cards */
    dom.cardGridContainer.querySelectorAll('[data-preview-id]').forEach(function (host) {
      var plateId = host.getAttribute('data-preview-id');
      if (!plateId || !hasDiagramFor(plateId)) return;
      try {
        var handle = window.ATLAS_DIAGRAM_ENGINE.mount(host, plateId, {
          autoplay: false,
          step: 0,
          showCaption: false,
          controls: false,
          showTitle: false,
          onNodeClick: false,
          fit: 'width'
        });
        gridPreviewHandles.push(handle);
      } catch (err) {
        console.error('[AIStack] Preview render error for ' + plateId + ':', err);
      }
    });
  }

  /* ------------------------------------------------------------------------
     MAIN WORKSPACE ORCHESTRATOR
     ------------------------------------------------------------------------ */
  function syncPrimer() {
    if (!dom.skPrimerSlot || !window.SuiteKit) return;
    var primerId = (state.activeCategory === 'all' || state.activeCategory === 'ecosystem')
      ? 'ai-ecosystem'
      : 'ai-workloads';
    if (primerId === lastPrimerId) return;
    lastPrimerId = primerId;
    window.SuiteKit.mountPrimer(dom.skPrimerSlot, primerId, { defaultCollapsed: false });
  }

  function renderWorkspace() {
    var matches = getFilteredPlates();

    renderCategoryPills();
    updateBrowseModeUI();
    updateFilterStatus(matches.length);
    syncPrimer();

    if (matches.length === 0) {
      pauseAllWalkthroughs();
      destroyStageDiagram();
      destroyStageAnnotations();
      destroyGridPreviews();
      if (dom.emptyState) dom.emptyState.hidden = false;
      if (dom.carouselWorkspace) dom.carouselWorkspace.hidden = true;
      if (dom.gridWorkspace) dom.gridWorkspace.hidden = true;
      syncUrlState();
      return;
    }

    if (dom.emptyState) dom.emptyState.hidden = true;

    var activeValid = matches.some(function (p) { return p.id === state.activePlateId; });
    if (!activeValid) {
      state.activePlateId = matches[0].id;
    }

    if (state.browseMode === 'carousel') {
      destroyGridPreviews();
      if (dom.gridWorkspace) dom.gridWorkspace.hidden = true;
      if (dom.carouselWorkspace) dom.carouselWorkspace.hidden = false;
      renderFilmstrip(matches);
      renderActivePlateStage(matches);
    } else {
      pauseAllWalkthroughs();
      destroyStageDiagram();
      destroyStageAnnotations();
      if (dom.carouselWorkspace) dom.carouselWorkspace.hidden = true;
      if (dom.gridWorkspace) dom.gridWorkspace.hidden = false;
      renderCardGrid(matches);
      syncUrlState();
    }
  }

  /* ------------------------------------------------------------------------
     NAVIGATION & FILTER ACTIONS
     ------------------------------------------------------------------------ */
  function selectPlate(plateId, options) {
    var opts = options || {};
    var plate = plateMap.get(plateId);
    if (!plate) return;

    var matches = getFilteredPlates();
    var inMatches = matches.some(function (p) { return p.id === plateId; });
    if (!inMatches) {
      state.activeCategory = 'all';
      state.searchQuery = '';
      if (dom.searchInput) dom.searchInput.value = '';
      if (!opts.silent) {
        showToast('Cleared active filter to open ' + plate.number + ' \u00B7 ' + (plate.shortName || plate.acronym));
      }
    }

    state.activePlateId = plateId;
    if (opts.step !== undefined && opts.step !== null) {
      initialStepPending = { plateId: plateId, step: opts.step };
    }
    if (opts.switchToCarousel !== false) {
      state.browseMode = 'carousel';
    }

    renderWorkspace();

    if (opts.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function stepActivePlate(delta) {
    var matches = getFilteredPlates();
    if (matches.length <= 1) return;
    var idx = matches.findIndex(function (p) { return p.id === state.activePlateId; });
    var cur = idx === -1 ? 0 : idx;
    var nextIdx = (cur + delta + matches.length) % matches.length;
    state.activePlateId = matches[nextIdx].id;
    renderActivePlateStage(matches);
  }

  function setBrowseMode(mode) {
    if (mode !== 'carousel' && mode !== 'grid') return;
    if (state.browseMode === mode) return;
    state.browseMode = mode;
    renderWorkspace();
  }

  function setCategoryFilter(catId) {
    state.activeCategory = categoryMap.has(catId) ? catId : 'all';
    renderWorkspace();
  }

  function resetAllFilters(silent) {
    state.activeCategory = 'all';
    state.searchQuery = '';
    if (dom.searchInput) dom.searchInput.value = '';
    renderWorkspace();
    if (!silent) showToast('Showing all ' + dataStore.plates.length + ' AIStack plates');
  }

  /* ------------------------------------------------------------------------
     FULLSCREEN DUAL INSPECTOR MODAL (3D CUTAWAY + SVG DIAGRAM)
     ------------------------------------------------------------------------ */
  function destroyModalDiagram() {
    if (!modalRecord) return;
    destroyDiagramRecord(modalRecord, 'modal');
    modalRecord = null;
  }

  function renderModalContent(plate, initialStep) {
    var cat = getCategory(plate.categoryId);
    var catColor = sanitizeColor(cat.color, '#7C3AED');
    var allPlates = dataStore.plates;
    var plateIdx = allPlates.findIndex(function (p) { return p.id === plate.id; });
    var plate3D = is3DPlate(plate);

    if (dom.modalBadges) {
      dom.modalBadges.innerHTML =
        '<span class="plate-pill">' + escapeHtml(plate.number) + '</span>' +
        '<span class="acronym-pill">' + escapeHtml(plate.acronym) + '</span>' +
        '<span class="cat-badge" style="--cat-color:' + catColor + '">' +
          '<span class="cat-badge-dot" aria-hidden="true"></span>' +
          escapeHtml(cat.name) +
        '</span>';
    }
    if (dom.modalTitle) dom.modalTitle.textContent = plate.title || '';
    if (dom.modalSubtitle) dom.modalSubtitle.textContent = plate.subtitle || '';
    if (dom.modalStepIndex) {
      dom.modalStepIndex.textContent = pad2(plateIdx + 1) + ' / ' + pad2(allPlates.length);
    }

    destroyModalDiagram();
    destroyModalAnnotations();

    if (plate3D) {
      if (dom.modalPaneTag) {
        dom.modalPaneTag.textContent = '3D CUTAWAY MODEL';
        dom.modalPaneTag.classList.add('is-3d');
      }
      if (dom.modal3dWrap) dom.modal3dWrap.hidden = false;
      if (dom.modalDiagramPane) dom.modalDiagramPane.hidden = true;
      if (dom.modalWalkthroughBar) dom.modalWalkthroughBar.hidden = true;

      mount3DVisualInto({
        plate: plate,
        isModal: true,
        hostEl: dom.modalArtHost,
        imgEl: dom.modalArtImg,
        fallbackEl: dom.modalArtFallback,
        labelsControlEl: dom.modalLabelsControl,
        partsStripEl: dom.modalPartsStrip,
        partsChipsEl: dom.modalPartsChips
      });
    } else {
      if (dom.modalPaneTag) {
        dom.modalPaneTag.textContent = 'INTERACTIVE DATA-PATH DIAGRAM';
        dom.modalPaneTag.classList.remove('is-3d');
      }
      if (dom.modalLabelsControl) dom.modalLabelsControl.hidden = true;
      if (dom.modal3dWrap) dom.modal3dWrap.hidden = true;
      if (dom.modalDiagramPane) dom.modalDiagramPane.hidden = false;
      if (dom.modalWalkthroughBar) dom.modalWalkthroughBar.hidden = false;

      modalRecord = mountDiagramInto({
        plateId: plate.id,
        host: dom.modalDiagramHost,
        walkthroughBar: dom.modalWalkthroughBar,
        playbackKey: 'modal',
        speed: state.modalSpeed,
        initialStep: initialStep
      });
    }

    if (dom.modalDatasheet) {
      var specs = Array.isArray(plate.specs) ? plate.specs : [];
      var specsHtml = specs.length > 0
        ? '<div class="spec-strip">' +
            specs.map(function (s) {
              return (
                '<div class="spec-cell">' +
                  '<span class="spec-label">' + escapeHtml(s.label) + '</span>' +
                  '<span class="spec-value">' + formatRichText(s.value) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>'
        : '';

      var matrixHtml = hasReferenceTable(plate)
        ? '<div class="modal-matrix-block">' + buildReferenceMatrixHtml(plate) + '</div>'
        : '';

      var narrativeHeading = plate3D ? 'ARCHITECTURAL OVERVIEW' : 'ARCHITECTURAL DATA PATH';
      var exampleHeading = plate3D ? 'PRODUCTION SYSTEM EXAMPLE' : 'PRODUCTION CLUSTER EXAMPLE';
      var connInfo = buildConnectionsHtml(plate, true);

      dom.modalDatasheet.innerHTML =
        specsHtml +
        '<div class="narrative-grid">' +
          '<div class="narrative-box">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' + narrativeHeading + '</span>' +
            '<p class="narrative-text">' + formatRichText(plate.whatItDoes || plate.principle || '') + '</p>' +
          '</div>' +
          '<div class="narrative-box is-example">' +
            '<span class="tech-section-label"><span class="label-square" aria-hidden="true"></span>' + exampleHeading + '</span>' +
            '<p class="narrative-text">' + formatRichText(plate.example || '') + '</p>' +
          '</div>' +
        '</div>' +
        matrixHtml +
        connInfo.html;
    }
  }

  function openInspectorModal(plateId, options) {
    var opts = options || {};
    var plate = plateMap.get(plateId);
    if (!plate || !dom.modal) return;

    pauseAllWalkthroughs();
    if (dom.modal.hidden) lastFocusedElement = document.activeElement;

    state.modalPlateId = plate.id;
    state.modalSpeed = getPlateSpeed(plate.id);

    dom.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (dom.modalBody) dom.modalBody.scrollTop = 0;

    renderModalContent(plate, opts.step !== undefined ? opts.step : 0);

    if (dom.modalCloseBtn) dom.modalCloseBtn.focus();
  }

  function stepModalPlate(delta) {
    if (!state.modalPlateId || !dataStore.plates.length) return;
    var idx = dataStore.plates.findIndex(function (p) { return p.id === state.modalPlateId; });
    if (idx === -1) return;
    var nextPlate = dataStore.plates[(idx + delta + dataStore.plates.length) % dataStore.plates.length];
    state.modalPlateId = nextPlate.id;
    renderModalContent(nextPlate, 0);
    if (dom.modalBody) dom.modalBody.scrollTop = 0;
  }

  function closeInspectorModal() {
    if (!dom.modal || dom.modal.hidden) return;
    destroyModalDiagram();
    destroyModalAnnotations();
    dom.modal.hidden = true;
    state.modalPlateId = null;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  /* ------------------------------------------------------------------------
     EVENT BINDINGS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    /* Brand Home Reset */
    if (dom.brandHomeLink) {
      dom.brandHomeLink.addEventListener('click', function (evt) {
        evt.preventDefault();
        state.browseMode = 'carousel';
        state.activeCategory = 'all';
        state.searchQuery = '';
        if (dom.searchInput) dom.searchInput.value = '';
        state.activePlateId = dataStore.plates[0].id;
        renderWorkspace();
      });
    }

    /* Browse Mode Switch */
    document.querySelectorAll('[data-browse-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setBrowseMode(btn.getAttribute('data-browse-mode'));
      });
    });

    /* Category Pills */
    if (dom.categoryPills) {
      dom.categoryPills.addEventListener('click', function (evt) {
        var btn = evt.target.closest('[data-cat-id]');
        if (btn) setCategoryFilter(btn.getAttribute('data-cat-id'));
      });
    }

    /* Search Input */
    if (dom.searchInput) {
      dom.searchInput.addEventListener('input', function () {
        state.searchQuery = dom.searchInput.value;
        renderWorkspace();
      });
    }
    if (dom.searchClearBtn) {
      dom.searchClearBtn.addEventListener('click', function () {
        state.searchQuery = '';
        if (dom.searchInput) {
          dom.searchInput.value = '';
          dom.searchInput.focus();
        }
        renderWorkspace();
      });
    }

    if (dom.resetFiltersBtn) {
      dom.resetFiltersBtn.addEventListener('click', function () { resetAllFilters(false); });
    }
    if (dom.emptyResetBtn) {
      dom.emptyResetBtn.addEventListener('click', function () { resetAllFilters(false); });
    }

    /* Filmstrip Plate Selection & Scroll Arrows */
    if (dom.filmstripTrack) {
      dom.filmstripTrack.addEventListener('click', function (evt) {
        var item = evt.target.closest('[data-plate-id]');
        if (!item) return;
        var id = item.getAttribute('data-plate-id');
        if (id && id !== state.activePlateId) {
          state.activePlateId = id;
          renderActivePlateStage(getFilteredPlates());
        }
      });
      dom.filmstripTrack.addEventListener('scroll', updateFilmstripScrollButtons, { passive: true });
    }
    if (dom.filmstripPrev) {
      dom.filmstripPrev.addEventListener('click', function () {
        if (!dom.filmstripTrack) return;
        dom.filmstripTrack.scrollBy({ left: -360, behavior: 'smooth' });
      });
    }
    if (dom.filmstripNext) {
      dom.filmstripNext.addEventListener('click', function () {
        if (!dom.filmstripTrack) return;
        dom.filmstripTrack.scrollBy({ left: 360, behavior: 'smooth' });
      });
    }
    window.addEventListener('resize', updateFilmstripScrollButtons, { passive: true });

    /* Stage Stepper & Toolbar */
    if (dom.stagePrevBtn) dom.stagePrevBtn.addEventListener('click', function () { stepActivePlate(-1); });
    if (dom.stageNextBtn) dom.stageNextBtn.addEventListener('click', function () { stepActivePlate(1); });

    /* 3D Labels Mode Toggle (Stage & Modal) */
    if (dom.stageLabelsControl) {
      dom.stageLabelsControl.addEventListener('click', function (evt) {
        var btn = evt.target.closest('[data-label-mode]');
        if (btn) setLabelMode(btn.getAttribute('data-label-mode'));
      });
    }
    if (dom.modalLabelsControl) {
      dom.modalLabelsControl.addEventListener('click', function (evt) {
        var btn = evt.target.closest('[data-label-mode]');
        if (btn) setLabelMode(btn.getAttribute('data-label-mode'));
      });
    }

    /* Bidirectional Hover & Click-to-Lock Labeled Parts Chips */
    bindPartChipEvents(dom.stagePartsChips, false);
    bindPartChipEvents(dom.modalPartsChips, true);

    if (dom.stageResetOverviewBtn) {
      dom.stageResetOverviewBtn.addEventListener('click', function () {
        runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'goto', 0);
      });
    }

    if (dom.stageExpandBtn) {
      dom.stageExpandBtn.addEventListener('click', function () {
        if (!state.activePlateId) return;
        var curStep = (stageRecord && stageRecord.ctl && typeof stageRecord.ctl.getStep === 'function')
          ? stageRecord.ctl.getStep()
          : 0;
        openInspectorModal(state.activePlateId, { step: curStep });
      });
    }

    /* Stage Walkthrough Controls */
    if (dom.stageWtPrev) {
      dom.stageWtPrev.addEventListener('click', function () {
        runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'prev');
      });
    }
    if (dom.stageWtPlay) {
      dom.stageWtPlay.addEventListener('click', function () {
        runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'playToggle');
      });
    }
    if (dom.stageWtNext) {
      dom.stageWtNext.addEventListener('click', function () {
        runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'next');
      });
    }
    if (dom.stageWtSteps) {
      dom.stageWtSteps.addEventListener('click', function (evt) {
        var pill = evt.target.closest('[data-step-goto]');
        if (!pill) return;
        runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'goto', pill.getAttribute('data-step-goto'));
      });
    }
    if (dom.stageWtSpeedPills) {
      dom.stageWtSpeedPills.addEventListener('click', function (evt) {
        var btn = evt.target.closest('[data-stage-wt-speed]');
        if (!btn || !state.activePlateId) return;
        var spd = Number(btn.getAttribute('data-stage-wt-speed')) || 1;
        state.plateSpeed.set(state.activePlateId, spd);
        runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'speed', spd);
      });
    }

    /* Datasheet Tabs & Interactions */
    if (dom.datasheetTabs) {
      dom.datasheetTabs.addEventListener('click', function (evt) {
        var tab = evt.target.closest('[data-ds-tab]');
        if (!tab) return;
        var tabKey = tab.getAttribute('data-ds-tab');
        if (VALID_TABS[tabKey]) {
          state.activeDatasheetTab = tabKey;
          updateDatasheetTabsUI();
        }
      });
    }

    if (dom.stageDatasheet) {
      dom.stageDatasheet.addEventListener('click', function (evt) {
        var openTabBtn = evt.target.closest('[data-open-tab]');
        if (openTabBtn) {
          var targetTab = openTabBtn.getAttribute('data-open-tab');
          if (VALID_TABS[targetTab]) {
            state.activeDatasheetTab = targetTab;
            updateDatasheetTabsUI();
          }
          return;
        }
        var traceCard = evt.target.closest('[data-trace-step]');
        if (traceCard) {
          var stepIdx = Number(traceCard.getAttribute('data-trace-step'));
          var activePlate = plateMap.get(state.activePlateId);
          if (is3DPlate(activePlate)) {
            update3DTraceFocus(activePlate, stepIdx);
          } else {
            runWalkthroughAction(stageRecord, 'stage', dom.stageWalkthroughBar, 'goto', stepIdx);
          }
          return;
        }
        var jumpBtn = evt.target.closest('[data-jump-plate]');
        if (jumpBtn) {
          selectPlate(jumpBtn.getAttribute('data-jump-plate'), { switchToCarousel: true, scrollTop: true });
        }
      });
    }

    /* Card Grid Activation */
    if (dom.cardGridContainer) {
      dom.cardGridContainer.addEventListener('click', function (evt) {
        var card = evt.target.closest('[data-grid-plate]');
        if (!card) return;
        selectPlate(card.getAttribute('data-grid-plate'), { switchToCarousel: true, scrollTop: true });
      });
      dom.cardGridContainer.addEventListener('keydown', function (evt) {
        if (evt.key !== 'Enter' && evt.key !== ' ') return;
        var card = evt.target.closest('[data-grid-plate]');
        if (!card) return;
        evt.preventDefault();
        selectPlate(card.getAttribute('data-grid-plate'), { switchToCarousel: true, scrollTop: true });
      });
    }

    /* Fullscreen Modal Controls */
    if (dom.modalBackdrop) dom.modalBackdrop.addEventListener('click', closeInspectorModal);
    if (dom.modalCloseBtn) dom.modalCloseBtn.addEventListener('click', closeInspectorModal);
    if (dom.modalPrevBtn) dom.modalPrevBtn.addEventListener('click', function () { stepModalPlate(-1); });
    if (dom.modalNextBtn) dom.modalNextBtn.addEventListener('click', function () { stepModalPlate(1); });

    if (dom.modalWtPrev) {
      dom.modalWtPrev.addEventListener('click', function () {
        runWalkthroughAction(modalRecord, 'modal', dom.modalWalkthroughBar, 'prev');
      });
    }
    if (dom.modalWtPlay) {
      dom.modalWtPlay.addEventListener('click', function () {
        runWalkthroughAction(modalRecord, 'modal', dom.modalWalkthroughBar, 'playToggle');
      });
    }
    if (dom.modalWtNext) {
      dom.modalWtNext.addEventListener('click', function () {
        runWalkthroughAction(modalRecord, 'modal', dom.modalWalkthroughBar, 'next');
      });
    }
    if (dom.modalWtSteps) {
      dom.modalWtSteps.addEventListener('click', function (evt) {
        var pill = evt.target.closest('[data-step-goto]');
        if (!pill) return;
        runWalkthroughAction(modalRecord, 'modal', dom.modalWalkthroughBar, 'goto', pill.getAttribute('data-step-goto'));
      });
    }
    if (dom.modalWtSpeedPills) {
      dom.modalWtSpeedPills.addEventListener('click', function (evt) {
        var btn = evt.target.closest('[data-modal-wt-speed]');
        if (!btn) return;
        var spd = Number(btn.getAttribute('data-modal-wt-speed')) || 1;
        state.modalSpeed = spd;
        runWalkthroughAction(modalRecord, 'modal', dom.modalWalkthroughBar, 'speed', spd);
      });
    }

    if (dom.modalDatasheet) {
      dom.modalDatasheet.addEventListener('click', function (evt) {
        var btn = evt.target.closest('[data-modal-jump]');
        if (!btn) return;
        var targetId = btn.getAttribute('data-modal-jump');
        if (targetId && plateMap.has(targetId)) {
          state.modalPlateId = targetId;
          renderModalContent(plateMap.get(targetId), 0);
          if (dom.modalBody) dom.modalBody.scrollTop = 0;
        }
      });
    }

    /* Global Keyboard Navigation */
    document.addEventListener('keydown', function (evt) {
      if (document.querySelector('.sk-drawer.is-open')) return;
      var modalOpen = dom.modal && !dom.modal.hidden;
      if (evt.key === 'Escape' && modalOpen) {
        evt.preventDefault();
        closeInspectorModal();
        return;
      }

      var activeTag = document.activeElement ? document.activeElement.tagName : '';
      var isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      if (isTyping) return;

      if (modalOpen) {
        if (evt.key === 'ArrowLeft') { evt.preventDefault(); stepModalPlate(-1); }
        else if (evt.key === 'ArrowRight') { evt.preventDefault(); stepModalPlate(1); }
        return;
      }

      if (evt.key === '/' && !evt.ctrlKey && !evt.metaKey && !evt.altKey) {
        evt.preventDefault();
        if (dom.searchInput) {
          dom.searchInput.focus();
          dom.searchInput.select();
        }
        return;
      }

      if (state.browseMode === 'carousel') {
        if (evt.key === 'ArrowLeft') { evt.preventDefault(); stepActivePlate(-1); }
        else if (evt.key === 'ArrowRight') { evt.preventDefault(); stepActivePlate(1); }
      }
    });

    window.addEventListener('beforeunload', function () {
      pauseAllWalkthroughs();
      destroyStageDiagram();
      destroyStageAnnotations();
      destroyModalDiagram();
      destroyModalAnnotations();
      destroyGridPreviews();
    });
  }

  /* ------------------------------------------------------------------------
     INITIAL URL PARAMETERS
     ?plate=<id>&mode=carousel|grid&cat=<category>&q=<query>&tab=arch|matrix|specs|refs
     ------------------------------------------------------------------------ */
  function applyInitialUrlState() {
    var params = null;
    try {
      params = new URLSearchParams(window.location.search || '');
    } catch (err) {
      params = null;
    }

    if (params) {
      var modeParam = (params.get('mode') || '').trim().toLowerCase();
      if (modeParam === 'grid' || modeParam === 'carousel') {
        state.browseMode = modeParam;
      }

      var catParam = (params.get('cat') || params.get('category') || '').trim().toLowerCase();
      if (catParam && categoryMap.has(catParam)) {
        state.activeCategory = catParam;
      }

      var qParam = (params.get('q') || '').trim();
      if (qParam) {
        state.searchQuery = qParam;
        if (dom.searchInput) dom.searchInput.value = qParam;
      }

      var tabParam = (params.get('tab') || '').trim().toLowerCase();
      if (tabParam && VALID_TABS[tabParam]) {
        state.activeDatasheetTab = tabParam;
      }

      var plateParam = (params.get('plate') || params.get('open') || '').trim();
      if (plateParam && plateMap.has(plateParam)) {
        state.activePlateId = plateParam;
        var target = plateMap.get(plateParam);
        if (state.activeCategory !== 'all' && target.categoryId !== state.activeCategory) {
          state.activeCategory = 'all';
        }

        var stepRaw = params.get('step');
        if (stepRaw !== null && stepRaw !== '') {
          var stepNum = Number(stepRaw);
          if (Number.isFinite(stepNum)) {
            initialStepPending = { plateId: plateParam, step: Math.max(0, Math.floor(stepNum)) };
          }
        }
      }
    }

    /* Hash fallback (#ai-rag-pipeline) */
    if (!state.activePlateId && window.location.hash) {
      var hashId = window.location.hash.replace(/^#/, '').trim();
      if (plateMap.has(hashId)) {
        state.activePlateId = hashId;
      }
    }

    renderWorkspace();
  }

  /* ------------------------------------------------------------------------
     DOM CACHE & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function cacheDom() {
    dom.brandHomeLink = document.getElementById('brand-home-link');
    dom.brandPlateBadge = document.getElementById('brand-plate-badge');
    dom.categoryPills = document.getElementById('category-filter-pills');
    dom.searchInput = document.getElementById('workload-search');
    dom.searchClearBtn = document.getElementById('search-clear-btn');
    dom.searchKbd = document.getElementById('search-kbd');
    dom.resultCounter = document.getElementById('result-counter');
    dom.resetFiltersBtn = document.getElementById('reset-filters-btn');

    dom.emptyState = document.getElementById('empty-state');
    dom.emptyResetBtn = document.getElementById('empty-reset-btn');
    dom.carouselWorkspace = document.getElementById('carousel-workspace');
    dom.gridWorkspace = document.getElementById('grid-workspace');
    dom.gridDeckKicker = document.getElementById('grid-deck-kicker');
    dom.gridDeckTitle = document.getElementById('grid-deck-title');
    dom.gridDeckCount = document.getElementById('grid-deck-count');
    dom.cardGridContainer = document.getElementById('card-grid-container');

    dom.filmstripPrev = document.getElementById('filmstrip-prev');
    dom.filmstripTrack = document.getElementById('filmstrip-track');
    dom.filmstripNext = document.getElementById('filmstrip-next');
    dom.stageBadges = document.getElementById('stage-badges');
    dom.stageTitle = document.getElementById('stage-title');
    dom.stageSubtitle = document.getElementById('stage-subtitle');
    dom.stagePrevBtn = document.getElementById('stage-prev-btn');
    dom.stageCounter = document.getElementById('stage-counter');
    dom.stageNextBtn = document.getElementById('stage-next-btn');

    dom.stagePaneTag = document.getElementById('stage-pane-tag');
    dom.stageToolbarHint = document.getElementById('stage-toolbar-hint');
    dom.stageLabelsControl = document.getElementById('stage-labels-control');
    dom.stageResetOverviewBtn = document.getElementById('stage-reset-overview-btn');
    dom.stageExpandBtn = document.getElementById('stage-expand-btn');

    dom.stage3dWrap = document.getElementById('stage-3d-wrap');
    dom.stageArtHost = document.getElementById('stage-art-host');
    dom.stageArtImg = document.getElementById('stage-art-img');
    dom.stageArtFallback = document.getElementById('stage-art-fallback');
    dom.placeholderCode = document.getElementById('placeholder-code');
    dom.placeholderTitle = document.getElementById('placeholder-title');
    dom.placeholderDesc = document.getElementById('placeholder-desc');
    dom.stagePartsStrip = document.getElementById('stage-parts-strip');
    dom.stagePartsChips = document.getElementById('stage-parts-chips');

    dom.stageDiagramPane = document.getElementById('stage-diagram-pane');
    dom.stageDiagramHost = document.getElementById('stage-diagram-host');
    dom.stageWalkthroughBar = document.getElementById('stage-walkthrough-bar');
    dom.stageWtPrev = document.getElementById('stage-wt-prev');
    dom.stageWtPlay = document.getElementById('stage-wt-play');
    dom.stageWtNext = document.getElementById('stage-wt-next');
    dom.stageWtSteps = document.getElementById('stage-wt-steps');
    dom.stageWtSpeedPills = document.getElementById('stage-wt-speed-pills');

    dom.stageDatasheet = document.getElementById('stage-datasheet');
    dom.datasheetTabs = document.getElementById('datasheet-tabs');
    dom.dsTabMatrix = document.getElementById('ds-tab-matrix');
    dom.dsMatrixCount = document.getElementById('ds-matrix-count');
    dom.dsRefsCount = document.getElementById('ds-refs-count');
    dom.dsPanelArch = document.getElementById('ds-panel-arch');
    dom.dsPanelMatrix = document.getElementById('ds-panel-matrix');
    dom.dsPanelSpecs = document.getElementById('ds-panel-specs');
    dom.dsPanelRefs = document.getElementById('ds-panel-refs');
    dom.skPrimerSlot = document.getElementById('sk-primer-slot');
    dom.skContinueSlot = document.getElementById('sk-continue-slot');

    dom.modal = document.getElementById('inspector-modal');
    dom.modalBackdrop = document.getElementById('modal-backdrop');
    dom.modalBody = document.getElementById('modal-body');
    dom.modalBadges = document.getElementById('modal-badges');
    dom.modalTitle = document.getElementById('modal-plate-title');
    dom.modalSubtitle = document.getElementById('modal-plate-subtitle');
    dom.modalPrevBtn = document.getElementById('modal-prev-btn');
    dom.modalStepIndex = document.getElementById('modal-step-index');
    dom.modalNextBtn = document.getElementById('modal-next-btn');
    dom.modalCloseBtn = document.getElementById('modal-close-btn');

    dom.modalPaneTag = document.getElementById('modal-pane-tag');
    dom.modalLabelsControl = document.getElementById('modal-labels-control');
    dom.modal3dWrap = document.getElementById('modal-3d-wrap');
    dom.modalArtHost = document.getElementById('modal-art-host');
    dom.modalArtImg = document.getElementById('modal-art-img');
    dom.modalArtFallback = document.getElementById('modal-art-fallback');
    dom.modalFallbackTitle = document.getElementById('modal-fallback-title');
    dom.modalPartsStrip = document.getElementById('modal-parts-strip');
    dom.modalPartsChips = document.getElementById('modal-parts-chips');

    dom.modalDiagramPane = document.getElementById('modal-diagram-pane');
    dom.modalDiagramHost = document.getElementById('modal-diagram-host');
    dom.modalWalkthroughBar = document.getElementById('modal-walkthrough-bar');
    dom.modalWtPrev = document.getElementById('modal-wt-prev');
    dom.modalWtPlay = document.getElementById('modal-wt-play');
    dom.modalWtNext = document.getElementById('modal-wt-next');
    dom.modalWtSteps = document.getElementById('modal-wt-steps');
    dom.modalWtSpeedPills = document.getElementById('modal-wt-speed-pills');
    dom.modalDatasheet = document.getElementById('modal-datasheet');

    dom.footerPlateMeta = document.getElementById('footer-plate-meta');
    dom.toast = document.getElementById('ai-toast');
  }

  function init() {
    cacheDom();

    var hdrRight = document.querySelector('.header-right');
    if (hdrRight && window.SuiteKit) window.SuiteKit.mountHeaderTools(hdrRight);

    if (!window.AISTACK_DATA || !Array.isArray(window.AISTACK_DATA.plates)) {
      var ws = document.getElementById('main-workspace');
      if (ws) {
        ws.innerHTML =
          '<div class="container"><div class="ai-error-banner">' +
            '<strong>DATA MODULE NOT LOADED</strong> \u2014 Ensure <code>js/ai-data.js</code> is present alongside <code>index.html</code>.' +
          '</div></div>';
      }
      return;
    }

    dataStore = window.AISTACK_DATA;
    hydrateStaticCounts();
    buildIndexes();
    bindEvents();
    applyInitialUrlState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
