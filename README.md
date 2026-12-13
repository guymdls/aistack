# AIStack — 7-Layer AI Ecosystem, Lifecycle & Workload Data Paths

Interactive dual-visual systems architecture explorer pairing **6 labeled 3D Cutaway Models** (`A01`–`A06`) with **6 animated interactive SVG Workload Data-Path Diagrams** (`A07`–`A12`). Built with zero build steps or external frameworks — works directly over static hosting (GitHub Pages) or `file://`.

## Interactive Plate Catalog (`A01`–`A12`)

### 3D Cutaway Models & Engineering Reference Matrices (`A01`–`A06`)

| Code | Category | 3D Cutaway Plate | Plate ID |
| :--- | :--- | :--- | :--- |
| **A01** | 7-Layer Stack & Lifecycle | The 7-Layer Modern AI Stack & Cross-Cutting MLPerf / Telemetry Rail | `ai-7layer-stack` |
| **A02** | 7-Layer Stack & Lifecycle | The 6-Phase End-to-End AI Lifecycle & Production Flywheel | `ai-lifecycle-phases` |
| **A03** | 7-Layer Stack & Lifecycle | Layers 1–3 & 5: PyTorch, CUDA Kernels, NCCL Collectives & Cluster Orchestration | `ai-cuda-pytorch-cluster` |
| **A04** | Training & Post-Training | Core Data Flow 1: Training-to-Checkpoint Storage Loop (PyTorch DCP, Orbax & safetensors) | `ai-checkpoint-storage-loop` |
| **A05** | Inference & Serving | Core Data Flow 2: Prompt-to-Token Serving Path (vLLM, PagedAttention, Dynamo & KV Tiering) | `ai-vllm-serving-path` |
| **A06** | 7-Layer Stack & Lifecycle | Core Data Flow 3: MLPerf Benchmarking (Training v6.1, Inference, Storage v3.0) & Telemetry | `ai-mlperf-observability` |

### Animated Interactive SVG Workload Data-Path Diagrams (`A07`–`A12`)

| Code | Category | Workload Data-Path Plate | Plate ID |
| :--- | :--- | :--- | :--- |
| **A07** | Training & Post-Training | Frontier Distributed Pre-Training — TP, PP, FSDP & RDMA Collectives | `ai-pretraining-3d` |
| **A08** | Inference & Serving | LLM Serving — Compute-Bound Prefill vs Memory-Bound Decode, KV-Cache & MoE | `ai-inference-prefill-decode` |
| **A09** | Retrieval & Vector Search | Retrieval-Augmented Generation (RAG) Heterogeneous System Pipeline | `ai-rag-pipeline` |
| **A10** | Retrieval & Vector Search | Vector Database & Billion-Scale ANN Search (HNSW, DiskANN, PQ & CXL) | `ai-vector-db` |
| **A11** | Training & Post-Training | Post-Training — SFT, LoRA / QLoRA & RLHF / GRPO Reasoning Loops | `ai-finetuning-rlhf` |
| **A12** | Training & Post-Training | Multimodal Data Ingestion, Tokenization & Fault-Tolerant Checkpointing | `ai-data-checkpoint-pipeline` |

## Key Features

- **Dual-Visual Stage (3D Cutaways + Animated SVG Diagrams):**
  - **3D Cutaway Plates (`A01`–`A06`):** High-resolution 16:9 3D architectural cutaways with interactive numbered component callout pins, `LABELS: On | Numbers | Off` toggles, bidirectional hover and click-to-lock `LABELED PARTS` chips, and fullscreen lightbox inspection.
  - **Interactive SVG Data-Path Plates (`A07`–`A12`):** Step-by-step Play/Pause walkthroughs, Back/Next controls, direct stage jump pills, `0.5×` / `1×` / `1.5×` playback speed, clickable diagram block highlighting, and fullscreen inspector support.
- **Scrollable Filmstrip & 3-Column Card Grid:** Navigate all 12 plates effortlessly via an arrow-controlled horizontal filmstrip or switch to a 3-column overview card deck combining crisp 3D cutaway thumbnails and live SVG mini-previews.
- **Technical Datasheet & Engineering Reference Matrices:** Inspect architectural overviews, production cluster examples, structured 4-column **Reference Matrix** tables (on `A01`–`A06`), synchronized trace stages, hardware specification ceilings, submodules, in-app cross-jumps, and suite deep-links.
- **URL State Synchronization:** Bookmark or share any plate, view mode, category filter, search query, or datasheet tab via `?plate=<id>&mode=carousel|grid&cat=all|ecosystem|training|inference|retrieval&tab=arch|matrix|specs|refs`.

## Companion Suite

- **Portfolio:** [Guy Medalsi](https://guymdls.github.io/)
- **Hardware & Interconnect Explorer:** [ArchStack](https://guymdls.github.io/archstack/)
- **Industry Specifications Explorer:** [SpecLab](https://guymdls.github.io/speclab/)
- **AI-to-NAND I/O Journey Simulator:** [IOPath](https://guymdls.github.io/iopath/)
- **Interactive 3D Enterprise SSD:** [NVMe 3D Lab](https://guymdls.github.io/ssd-3d/)

## Local Preview

Open `index.html` directly in a browser, or run any local static server:

```bash
python3 -m http.server 8080
```
