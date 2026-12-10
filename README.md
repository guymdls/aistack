# AIStack — AI Workload Architectures & Data Paths

Interactive systems architecture explorer mapping frontier AI workloads onto modern compute, memory, interconnect, and NVMe storage data paths. Built with zero build steps or external frameworks — works directly over static hosting (GitHub Pages) or `file://`.

## Interactive Workload Plates (`A01`–`A06`)

| Code | Category | Workload Plate | Diagram ID |
| :--- | :--- | :--- | :--- |
| **A01** | Training & Post-Training | Frontier Distributed Pre-Training — TP, PP, FSDP & RDMA Collectives | `ai-pretraining-3d` |
| **A02** | Inference & Serving | LLM Serving — Compute-Bound Prefill vs Memory-Bound Decode, KV-Cache & MoE | `ai-inference-prefill-decode` |
| **A03** | Retrieval & Vector Search | Retrieval-Augmented Generation (RAG) Heterogeneous System Pipeline | `ai-rag-pipeline` |
| **A04** | Retrieval & Vector Search | Vector Database & Billion-Scale ANN Search (HNSW, DiskANN, PQ & CXL) | `ai-vector-db` |
| **A05** | Training & Post-Training | Post-Training — SFT, LoRA / QLoRA & RLHF / GRPO Reasoning Loops | `ai-finetuning-rlhf` |
| **A06** | Training & Post-Training | Multimodal Data Ingestion, Tokenization & Fault-Tolerant Checkpointing | `ai-data-checkpoint-pipeline` |

## Key Features

- **Interactive Animated SVG Data-Path Diagrams:** Step-by-step Play/Pause walkthroughs, Back/Next controls, direct stage jump pills, `0.5×` / `1×` / `1.5×` playback speed, clickable diagram block highlighting, and distraction-free fullscreen modal inspection.
- **Carousel Stage & 3-Column Card Grid:** Switch seamlessly between focused single-workload inspection and an overview card deck with live vector diagram previews and key Roofline/bottleneck/memory-tier metrics.
- **3-Tab Technical Datasheet:** Inspect architectural narratives, production cluster examples, synchronized stage traces, specification ceilings, execution submodules, in-app peer jumps, and direct hardware deep-links to ArchStack.
- **URL State Synchronization:** Bookmark or share any workload, view mode, or category filter via `?plate=<id>&mode=carousel|grid&cat=all|training|inference|retrieval`.

## Companion Suite

- **Portfolio:** [Guy Medalsi](https://guymdls.github.io/)
- **Hardware & Interconnect Explorer:** [ArchStack](https://guymdls.github.io/archstack/)
- **Industry Specifications Explorer:** [SpecLab](https://guymdls.github.io/speclab/)
- **Interactive 3D Enterprise SSD:** [NVMe 3D Lab](https://guymdls.github.io/ssd-3d/)

## Local Preview

Open `index.html` directly in a browser, or run any local static server:

```bash
python3 -m http.server 8080
```
