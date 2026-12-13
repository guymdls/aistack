/* ==========================================================================
   AIStack — AI Ecosystem Stack, Lifecycle & Workload Data Paths
   Standalone Plate Catalog (A01 – A12) · Classic Browser Script
   6 3D Architectural Cutaway Plates (A01–A06) + 6 Interactive SVG Plates (A07–A12)
   Zero ES modules · Works cleanly over HTTP/HTTPS and file://
   ========================================================================== */

(function () {
  'use strict';

  var ARCHSTACK_BASE = 'https://guymdls.github.io/archstack/?plate=';
  var IOPATH_BASE = 'https://guymdls.github.io/iopath/?s=';

  window.AISTACK_DATA = {
    meta: {
      name: 'AIStack',
      subtitle: 'AI Ecosystem Stack, Lifecycle & Workload Data Paths',
      version: '2.0',
      accent: '#7C3AED',
      accentHover: '#6D28D9',
      accentSoft: '#F5F3FF',
      suiteLinks: [
        { label: 'Guy Medalsi', href: 'https://guymdls.github.io/', back: true },
        { label: 'ArchStack', href: 'https://guymdls.github.io/archstack/' },
        { label: 'IOPath', href: 'https://guymdls.github.io/iopath/' },
        { label: 'SpecLab', href: 'https://guymdls.github.io/speclab/' },
        { label: 'NVMe 3D Lab', href: 'https://guymdls.github.io/ssd-3d/' }
      ]
    },

    categories: [
      {
        id: 'all',
        code: 'ALL',
        name: 'All Workloads',
        shortName: 'All Workloads',
        description: 'Complete 7-layer AI ecosystem stack, 6-phase lifecycle, core data flows, and interactive hardware stress profiles across training, inference, retrieval, and persistence.',
        color: '#7C3AED'
      },
      {
        id: 'ecosystem',
        code: 'STACK',
        name: '7-Layer Stack & Lifecycle',
        shortName: 'Stack & Lifecycle',
        description: 'End-to-end 7-layer AI systems architecture, 6-phase model lifecycle flywheel, CUDA/PyTorch cluster execution, and MLPerf benchmarking & observability.',
        color: '#6D28D9'
      },
      {
        id: 'training',
        code: 'TRAIN',
        name: 'Training & Post-Training',
        shortName: 'Training & Post-Training',
        description: 'Distributed 4D pre-training, async checkpoint-to-storage loops, parameter-efficient QLoRA adaptation, RLHF / GRPO reasoning loops, and multimodal data pipelines.',
        color: '#7C3AED'
      },
      {
        id: 'inference',
        code: 'INFER',
        name: 'Inference & Serving',
        shortName: 'Inference & Serving',
        description: 'Prompt-to-token serving paths with vLLM, SGLang, Dynamo, disaggregated compute-bound prefill vs memory-bandwidth-bound decode, and PagedAttention KV-cache tiering.',
        color: '#4F46E5'
      },
      {
        id: 'retrieval',
        code: 'RETR',
        name: 'Retrieval & Vector Search',
        shortName: 'Retrieval & Vector Search',
        description: 'Heterogeneous RAG orchestration and billion-scale ANN vector search spanning DDR5, CXL 3.1 DRAM pools, and high-IOPS NVMe eSSDs.',
        color: '#0284C7'
      }
    ],

    plates: [
      /* --------------------------------------------------------------------
         A01 — The 7-Layer Modern AI Stack & Cross-Cutting MLPerf / Telemetry Rail
         -------------------------------------------------------------------- */
      {
        id: 'ai-7layer-stack',
        number: 'A01',
        categoryId: 'ecosystem',
        category: '7-Layer Modern AI Architecture & 5-Term Map',
        acronym: '7-LAYER STACK',
        shortName: '7-Layer Stack',
        title: 'The 7-Layer Modern AI Stack & Cross-Cutting MLPerf / Telemetry Rail',
        subtitle: 'Bottom-to-Top Blueprint Mapping Hardware (L1) Through Kernels, Orchestration, Storage/Checkpoints, PyTorch, vLLM Serving & Agents (L7) Alongside MLPerf Auditing',
        visualType: '3d',
        imagePath: 'assets/images/ai-01-7layer-stack.png',
        aliases: [
          '7-Layer AI Stack', 'AI Ecosystem', 'Modern AI Stack', 'CUDA', 'ROCm', 'XLA', 'cuBLAS',
          'cuDNN', 'CUTLASS', 'FlashAttention', 'FlashInfer', 'Transformer Engine', 'Triton',
          'NCCL', 'RCCL', 'NVSHMEM', 'RDMA', 'GDS', 'SPDK', 'Slurm', 'Kubernetes', 'DRA',
          'GPU Operator', 'Kueue', 'Ray', 'KubeRay', 'Lustre', 'WEKA', 'VAST', 'GPFS', 'S3',
          'GCS', 'Spark', 'Ray Data', 'Airflow', 'Dagster', 'tiktoken', 'SentencePiece',
          'PyTorch DCP', 'Orbax', 'safetensors', 'GGUF', 'HF Hub', 'MLflow', 'Milvus', 'Qdrant',
          'pgvector', 'FAISS', 'DiskANN', 'PyTorch', 'libtorch', 'ATen', 'torch.compile', 'FSDP2',
          'DTensor', 'JAX', 'Megatron-LM', 'DeepSpeed', 'TorchTitan', 'PEFT', 'LoRA', 'TRL',
          'Axolotl', 'VeRL', 'OpenRLHF', 'AWQ', 'GPTQ', 'FP8', 'NVFP4', 'MXFP4', 'ONNX Runtime',
          'AOTInductor', 'vLLM', 'PagedAttention', 'SGLang', 'RadixAttention', 'TensorRT-LLM',
          'llama.cpp', 'Ollama', 'LMCache', 'Mooncake', 'NIXL', 'NVIDIA Dynamo', 'llm-d',
          'KServe', 'LangGraph', 'LlamaIndex', 'CrewAI', 'GitHub Copilot SDK', 'MCP', 'Outlines',
          'xGrammar', 'NeMo Guardrails', 'LiteLLM', 'Envoy AI Gateway', 'MLPerf', 'lm-eval-harness',
          'SWE-bench', 'AILuminate', 'Nsight', 'DCGM', 'Prometheus', 'Grafana', 'W&B', 'OpenTelemetry'
        ],
        accentColor: '#6D28D9',
        keyMetrics: [
          { label: 'Architecture Span', value: '7 Vertical Layers + Cross-Cutting Rail' },
          { label: '5 Anchor Pillars', value: 'CUDA · PyTorch · Checkpoints · vLLM · MLPerf' },
          { label: 'Hardware Foundation', value: 'HBM/HBF/CXL · NVLink/UALink · 800G IB/RoCEv2' }
        ],
        whatItDoes: 'Modern frontier AI operates as a tightly coupled seven-layer systems hierarchy bounded on the side by a continuous benchmarking and observability rail. At Layer 1 (`L1`), physical compute (`NVIDIA Hopper`/`Blackwell`/`Rubin`, `AMD MI300X`/`MI350`, `Google TPU`, `AWS Trainium`), tiered memory (`HBM`, `DRAM`, `CXL`, `HBF`), `NVMe eSSD` / `NVMe-oF` flash pools, scale-up fabrics (`NVLink`, `NVSwitch`, `UALink`), and scale-out networks (`InfiniBand`, `RoCEv2`) set raw physical ceilings. Layer 2 (`L2`) translates bare hardware into programmable execution via `CUDA`, `ROCm`, and `XLA` runtimes, fused math/attention kernels (`cuBLAS`, `cuDNN`, `CUTLASS`, `FlashAttention`, `FlashInfer`, `Transformer Engine`, `Triton`), collective libraries (`NCCL`, `RCCL`, `NVSHMEM`), and CPU-bypass I/O (`RDMA`, `GDS`, `SPDK`). Layer 3 (`L3`) schedules GPU pods using `Slurm`, `Kubernetes` with `DRA`, `GPU Operator`, and `Kueue` gang scheduling, or `Ray` / `KubeRay`. Layer 4 (`L4`) anchors data, checkpoints, and registries across `Lustre`, `WEKA`, `VAST`, `GPFS`, `S3`, `GCS`, ETL engines (`Spark`, `Ray Data`, `Airflow`, `Dagster`), tokenizers (`tiktoken`, `SentencePiece`), checkpoint formats (`PyTorch DCP`, `Orbax`, `safetensors`, `GGUF`), registries (`HF Hub`, `MLflow`), and vector stores (`Milvus`, `Qdrant`, `pgvector`, `FAISS`, `DiskANN`). Layer 5 (`L5`) authors and trains models in `PyTorch` (`libtorch`, `ATen`, `torch.compile`, `FSDP2`, `DTensor`), `JAX`, `Megatron-LM`, `DeepSpeed`, `TorchTitan`, post-training stacks (`PEFT`, `LoRA`, `TRL`, `Axolotl`, `VeRL`, `OpenRLHF`), and quantization/export toolchains (`AWQ`, `GPTQ`, `FP8`, `NVFP4`, `MXFP4`, `ONNX Runtime`, `AOTInductor`). Layer 6 (`L6`) serves tokens at low latency via `vLLM` `PagedAttention`, `SGLang` `RadixAttention`, `TensorRT-LLM`, `llama.cpp` / `Ollama`, tiered KV fabrics (`LMCache`, `Mooncake`, `NIXL`), and distributed routers (`NVIDIA Dynamo`, `llm-d`, `KServe`, `Triton`). Layer 7 (`L7`) wraps models into agentic products using `LangGraph`, `LlamaIndex`, `CrewAI`, `GitHub Copilot SDK`, `MCP`, constrained decoding (`Outlines`, `xGrammar`), `NeMo Guardrails`, and `LiteLLM` / `Envoy AI Gateway`. Cutting vertically across all seven layers, the Verification & Telemetry Rail audits end-to-end throughput via `MLPerf` (`Training v6.1`, `Inference`, `Storage v3.0`), capability/safety harnesses (`lm-eval-harness`, `SWE-bench`, `AILuminate`), and profilers (`Nsight`, `DCGM`, `Prometheus`, `Grafana`, `W&B`, `OpenTelemetry`).',
        example: 'An enterprise AI platform deploys a 2,048-GPU Blackwell cluster orchestrated by `Kubernetes` (`DRA` + `Kueue` gang scheduling) for serving and `Slurm` for pre-training (`L3`). Training jobs authored in `PyTorch` `FSDP2` + `TorchTitan` (`L5`) compile into `Triton`, `FlashAttention`, and `Transformer Engine` `NVFP4`/`FP8` `CUDA` kernels (`L2`) running across `NVLink`/`NVSwitch` and 800G `InfiniBand` (`L1`), while streaming `Ray Data` shards and persisting async `PyTorch DCP` checkpoints to `WEKA`/`VAST` NVMe flash (`L4`). Once validated by `lm-eval-harness` and `SWE-bench`, weights export to `safetensors` in `MLflow`/`HF Hub`, deploy onto `vLLM` + `NVIDIA Dynamo` (`L6`) with `LMCache`/`NIXL` KV tiering, power `LangGraph` + `MCP` coding agents behind `Envoy AI Gateway` (`L7`), and undergo quarterly `MLPerf` Training v6.1, Inference, and Storage v3.0 regression audits monitored in `DCGM`, `Prometheus`, `Grafana`, and `OpenTelemetry`.',
        rationale: 'A seven-tier exploded 3D cutaway tower with an adjacent vertical MLPerf and telemetry rail visually anchors how the five flagship terms (CUDA, PyTorch, Checkpoints, vLLM, and MLPerf) occupy distinct layers rather than competing as interchangeable tools.',
        fields: [
          'Parallel & AI Computing',
          'Systems Software',
          'Storage Systems',
          'Computer Architecture'
        ],
        specs: [
          { label: 'Bottom-to-Top Layers', value: 'L1 Hardware → L2 Kernels → L3 Orchestration → L4 Data/Ckpt → L5 Train → L6 Serve → L7 Apps' },
          { label: '5-Term Anchor Mapping', value: 'CUDA (L2) · Checkpoints (L4) · PyTorch (L5) · vLLM (L6) · MLPerf (Cross-Cutting Rail)' },
          { label: 'Memory & Storage Span', value: 'HBM / DRAM / CXL / HBF ↔ NVMe eSSD / NVMe-oF (Lustre, WEKA, VAST, GPFS, S3)' },
          { label: 'Verification & Telemetry', value: 'MLPerf (Train v6.1 / Infer / Storage v3.0) · Nsight · DCGM · Prometheus · OpenTelemetry' }
        ],
        referenceTable: {
          title: '7-Layer Modern AI Stack & 5-Term Anchor Mapping (CUDA, PyTorch, Checkpoints, vLLM & MLPerf)',
          columns: ['Layer / Role', 'Anchor Technologies', 'Lifecycle Phase', 'Primary System Responsibility'],
          rows: [
            [
              'L1 · Physical Hardware',
              'Hopper/Blackwell/Rubin, MI300X/MI350, TPU, Trainium, HBM/DRAM/CXL/HBF, NVMe eSSD/NVMe-oF, NVLink/NVSwitch/UALink, IB/RoCEv2',
              'All Phases (1–6)',
              'Provides raw Tensor FLOPS, HBM bandwidth, coherent/flash capacity, and low-latency scale-up and scale-out fabrics.'
            ],
            [
              'L2 · Execution, Kernels & Comms (CUDA Anchor)',
              '`CUDA`, `ROCm`, `XLA`, `cuBLAS`/`cuDNN`/`CUTLASS`, `FlashAttention`/`FlashInfer`, `Transformer Engine`, `Triton`, `NCCL`/`RCCL`/`NVSHMEM`, `RDMA`/`GDS`/`SPDK`',
              'Phases 2, 3, 5 (Train & Serve)',
              'Compiles tensor math into fused GPU kernels, executes multi-GPU collectives, and moves data via CPU-bypass RDMA/GDS.'
            ],
            [
              'L3 · Cluster Orchestration',
              '`Slurm`, `Kubernetes` (`DRA`, `GPU Operator`, `Kueue` gang scheduling), `Ray` / `KubeRay`',
              'Phases 1–5',
              'Allocates topology-aware GPU islands, enforces all-or-nothing gang scheduling, and automates failover and autoscaling.'
            ],
            [
              'L4 · Data, Checkpoints & Registries (Checkpoints Anchor)',
              '`Lustre`/`WEKA`/`VAST`/`GPFS`, `S3`/`GCS`, `Spark`/`Ray Data`/`Airflow`/`Dagster`, `tiktoken`/`SentencePiece`, `PyTorch DCP`/`Orbax`, `safetensors`/`GGUF`, `HF Hub`/`MLflow`, `Milvus`/`Qdrant`/`pgvector`/`FAISS`/`DiskANN`',
              'Phases 1, 2, 4, 5 (Bridge)',
              'Feeds tokenized datasets, snapshots fault-tolerant training state, stores immutable serving weights, and serves vector indexes.'
            ],
            [
              'L5 · Training & Post-Training (PyTorch Anchor)',
              '`PyTorch` (`libtorch`/`ATen`/`torch.compile`/`FSDP2`/`DTensor`), `JAX`, `Megatron-LM`/`DeepSpeed`/`TorchTitan`, `PEFT`/`LoRA`/`TRL`/`Axolotl`/`VeRL`/`OpenRLHF`, `AWQ`/`GPTQ`/`FP8`/`NVFP4`/`MXFP4`, `ONNX Runtime`/`AOTInductor`',
              'Phases 2, 3, 4',
              'Defines model graphs, orchestrates distributed 4D training and RL alignment, and quantizes weights for deployment.'
            ],
            [
              'L6 · Inference Engines & Serving (vLLM Anchor)',
              '`vLLM` `PagedAttention`, `SGLang` `RadixAttention`, `TensorRT-LLM`, `llama.cpp`/`Ollama`, `LMCache`/`Mooncake`/`NIXL`, `NVIDIA Dynamo`/`llm-d`/`KServe`/`Triton`',
              'Phases 3 (Rollouts) & 5 (Prod)',
              'Schedules continuous batches, manages virtualized and tiered KV-caches, and disaggregates Prefill and Decode pools.'
            ],
            [
              'L7 · Apps, RAG, Agents & Gateways',
              '`LangGraph`, `LlamaIndex`, `CrewAI`, `GitHub Copilot SDK`, `MCP`, `Outlines`/`xGrammar`, `NeMo Guardrails`, `LiteLLM`/`Envoy AI Gateway`',
              'Phase 5 & 6 (Production)',
              'Connects LLMs to tools, memory, structured schemas, policy guardrails, and multi-model enterprise routing.'
            ],
            [
              'Cross-Cutting Rail · Benchmarking & Telemetry (MLPerf Anchor)',
              '`MLPerf` (`Training v6.1`, `Inference`, `Storage v3.0`), `lm-eval-harness`, `SWE-bench`, `AILuminate`, `Nsight`, `DCGM`, `Prometheus`/`Grafana`, `W&B`, `OpenTelemetry`',
              'All Phases (1–6 Flywheel)',
              'Audits end-to-end hardware/software throughput, validates model quality and safety, and exposes GPU/storage bottlenecks.'
            ]
          ]
        },
        submodules: [
          {
            name: 'L1–L2 Hardware & Kernel Runtime (CUDA)',
            role: 'Hopper/Blackwell/MI350/TPU hardware paired with CUDA/ROCm/XLA, FlashAttention/FlashInfer, Transformer Engine, NCCL, and GDS/RDMA',
            color: '#059669'
          },
          {
            name: 'L3 Topology-Aware Orchestration',
            role: 'Slurm, Kubernetes (DRA, GPU Operator, Kueue gang scheduling), and Ray/KubeRay coordinating multi-node GPU allocation',
            color: '#0284C7'
          },
          {
            name: 'L4 Data, Checkpoints & Vector Tier',
            role: 'Lustre/WEKA/VAST/GPFS/S3 storage, PyTorch DCP/Orbax async snapshots, safetensors/GGUF registries, and Milvus/Qdrant/DiskANN',
            color: '#D97706'
          },
          {
            name: 'L5 Training & Compression Frameworks (PyTorch)',
            role: 'PyTorch FSDP2/DTensor/torch.compile, JAX, Megatron-LM, DeepSpeed, TorchTitan, VeRL/OpenRLHF, and FP8/NVFP4/MXFP4 quantization',
            color: '#7C3AED'
          },
          {
            name: 'L6–L7 Serving Engines (vLLM) & Agent Gateways',
            role: 'vLLM, SGLang, TensorRT-LLM, Dynamo/llm-d, LMCache/NIXL KV tiering feeding LangGraph, LlamaIndex, MCP, Outlines, and Envoy AI Gateway',
            color: '#4F46E5'
          },
          {
            name: 'Cross-Cutting MLPerf & Observability Rail',
            role: 'MLPerf Training v6.1, Inference, and Storage v3.0 suites alongside lm-eval-harness, SWE-bench, AILuminate, Nsight, DCGM, and OpenTelemetry',
            color: '#DC2626'
          }
        ],
        connections: [
          {
            targetId: 'ai-lifecycle-phases',
            relation: 'Maps how all seven layers activate sequentially and cyclically across the 6-phase production AI lifecycle'
          },
          {
            targetId: 'ai-cuda-pytorch-cluster',
            relation: 'Zooms into Layers 1–3 and Layer 5 where Slurm/K8s, PyTorch, CUDA kernels, and NCCL collectives execute'
          },
          {
            targetId: 'ai-checkpoint-storage-loop',
            relation: 'Details Core Data Flow 1 bridging Layer 4 parallel storage, PyTorch DCP/Orbax checkpoints, and safetensors'
          },
          {
            targetId: 'ai-vllm-serving-path',
            relation: 'Details Core Data Flow 2 tracing prompts through Layer 7 gateways and Layer 6 vLLM/Dynamo serving pools'
          },
          {
            targetId: 'ai-mlperf-observability',
            relation: 'Details Core Data Flow 3 showing how the cross-cutting MLPerf and telemetry rail audits every layer'
          },
          {
            targetId: 'gpu-internals',
            targetNumber: '#12',
            targetAcronym: 'GPU',
            targetTitle: 'GPU Internals — Massively Parallel Compute & Tensor Architecture',
            relation: 'Inspects the L1 Streaming Multiprocessor, Tensor Core, and warp-scheduler hardware beneath CUDA and Triton kernels',
            externalUrl: ARCHSTACK_BASE + 'gpu-internals',
            externalApp: 'ArchStack',
            accentColor: '#2563EB'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A02 — The 6-Phase End-to-End AI Lifecycle & Production Flywheel
         -------------------------------------------------------------------- */
      {
        id: 'ai-lifecycle-phases',
        number: 'A02',
        categoryId: 'ecosystem',
        category: 'End-to-End Model Lifecycle & Flywheel',
        acronym: '6-PHASE LIFECYCLE',
        shortName: '6-Phase Lifecycle',
        title: 'The 6-Phase End-to-End AI Lifecycle & Production Flywheel',
        subtitle: 'From Petabyte Tokenization & Multi-Week Pre-Training Through Hybrid RL Alignment, Quantized Export, Disaggregated Serving & MLPerf Telemetry Feedback',
        visualType: '3d',
        imagePath: 'assets/images/ai-02-lifecycle-phases.png',
        aliases: [
          'AI Lifecycle', '6-Phase Lifecycle', 'Data Curation', 'Tokenization', 'Pre-Training',
          'Post-Training', 'Alignment', 'SFT', 'LoRA', 'RLHF', 'GRPO', 'Rollouts',
          'Compression', 'Quantization', 'Export', 'Registry', 'BF16', 'FP8', 'NVFP4', 'INT4',
          'safetensors', 'HF Hub', 'MLflow', 'Production Serving', 'Prefill', 'Decode', 'TTFT',
          'TPOT', 'Dynamo', 'llm-d', 'vLLM', 'SGLang', 'TensorRT-LLM', 'MLPerf', 'Data Flywheel'
        ],
        accentColor: '#7C3AED',
        keyMetrics: [
          { label: 'Operational Span', value: '6 Closed-Loop Phases + Data Flywheel' },
          { label: 'Phase 3 Dual Engine', value: 'vLLM/SGLang Rollouts ↔ PyTorch/Megatron Policy' },
          { label: 'Serving Split', value: 'Prefill (TTFT Compute) vs Decode (TPOT HBM BW)' }
        ],
        whatItDoes: 'Shipping a frontier AI model is a six-phase closed-loop engineering loop rather than a one-way training script. Phase 1 (Data Curation & Tokenization) deduplicates and filters petabytes of web, code, and multimodal corpora on CPU/ETL clusters using `Spark`, `Ray Data`, `Airflow`/`Dagster`, and `tiktoken`/`SentencePiece`, packing immutable sharded binary datasets. Phase 2 (Pre-Training) runs multi-week distributed jobs in `PyTorch` + `Megatron-LM` / `FSDP2` over `CUDA` and `NCCL`, periodically dumping terabyte asynchronous Checkpoints via `PyTorch DCP` or `Orbax` to survive frequent cluster faults. Phase 3 (Post-Training & Alignment) adapts base models via SFT/`LoRA` and reinforcement learning (`RLHF`/`GRPO`), forming a critical architectural bridge where inference engines (`vLLM`/`SGLang`) run side-by-side with training engines (`PyTorch`/`Megatron` via `VeRL`/`OpenRLHF`/`TRL`) so rollouts feed verifiers/reward models and rapid policy updates. Phase 4 (Compression, Export & Registry) strips multi-terabyte AdamW optimizer states, quantizes weights from `BF16` down to `FP8`, `NVFP4`, or `INT4` (`AWQ`/`GPTQ`), serializes clean zero-copy `safetensors` artifacts, gates releases on `lm-eval-harness`/`SWE-bench`/`AILuminate`, and pushes versioned bundles to `HF Hub` or `MLflow`. Phase 5 (Production Serving) uses `Kubernetes` + `NVIDIA Dynamo` or `llm-d` to pull registered checkpoints onto `vLLM`, `SGLang`, or `TensorRT-LLM`, splitting traffic across compute-bound Prefill (`TTFT`) and memory-bandwidth-bound Decode (`TPOT`) GPU pools. Phase 6 (Monitoring, `MLPerf` Benchmarking & Data Flywheel) captures live latency/quality telemetry, audits infrastructure against `MLPerf`, and routes edge-case failures and human feedback straight back into Phases 1 and 3.',
        example: 'A frontier coding model team ingests 18 TB of raw repositories and documentation in Phase 1, producing 12T tokenized `tiktoken` shards on `Lustre`/`S3`. Phase 2 pre-trains across 4,096 GPUs for 28 days, capturing async `PyTorch DCP` checkpoints every 20 minutes. In Phase 3, `VeRL` coordinates 512 `vLLM` rollout GPUs generating unit-tested code trajectories alongside 256 `Megatron-LM` policy GPUs executing `GRPO` updates. Phase 4 strips 6 TB of optimizer state, calibrates `NVFP4`/`FP8` weights (cutting footprint 3.4×), clears `SWE-bench` and `AILuminate` gates, and publishes `safetensors` to `MLflow`. Phase 5 deploys disaggregated Prefill/Decode pools via `Kubernetes` + `llm-d`, hitting 75 ms `TTFT` and 9 ms `TPOT`; Phase 6 `OpenTelemetry` traces harvest hard debugging sessions back into Phase 1 curation and Phase 3 RL verifiers for the next monthly release.',
        rationale: 'A circular six-station 3D architectural stage makes the handoffs between offline training, the hybrid Phase 3 rollout-plus-learner bridge, immutable checkpoint export, disaggregated serving, and the returning production flywheel immediately legible.',
        fields: [
          'Parallel & AI Computing',
          'Systems Software',
          'Storage Systems',
          'High-Performance Networking'
        ],
        specs: [
          { label: 'Phases 1–2 (Foundation)', value: 'PB Deduplication & BPE Shards → Multi-Week PyTorch/Megatron Pre-Training + Async Ckpts' },
          { label: 'Phase 3 (Hybrid Bridge)', value: 'SFT/LoRA + GRPO/RLHF Co-Running vLLM/SGLang Rollouts + PyTorch/Megatron Learners' },
          { label: 'Phases 4–5 (Release & Serve)', value: 'Optimizer Strip + BF16→FP8/NVFP4/INT4 safetensors → K8s/Dynamo/llm-d Prefill & Decode' },
          { label: 'Phase 6 (Flywheel Closure)', value: 'Live Telemetry + MLPerf Audits + Hard-Case Harvesting Feeding Back Into Phases 1 & 3' }
        ],
        referenceTable: {
          title: 'The 6 End-to-End AI Lifecycle Phases & Operational Handoffs',
          columns: ['Phase', 'Primary Stack Tools', 'Dominant Hardware Regime', 'Output Artifact / Metric'],
          rows: [
            [
              'Phase 1 · Data Curation & Tokenization',
              '`Spark`, `Ray Data`, `Airflow`, `Dagster`, `tiktoken`, `SentencePiece`, `Lustre`/`S3`',
              'CPU SIMD / Memory / Sequential Storage I/O',
              'Deduplicated, tokenized sharded binary packs (TB–PB)'
            ],
            [
              'Phase 2 · Pre-Training',
              '`PyTorch`, `Megatron-LM`, `FSDP2`, `CUDA`, `NCCL`, `PyTorch DCP`, `Orbax`',
              'Tensor Core FLOPS + NVLink/IB + Async Burst Storage',
              'Base foundation weights + periodic TB async checkpoints (`MFU`)'
            ],
            [
              'Phase 3 · Post-Training & Alignment',
              '`PEFT`/`LoRA`, `TRL`, `Axolotl`, `VeRL`/`OpenRLHF`, `vLLM`/`SGLang` + `PyTorch`/`Megatron`',
              'Hybrid: Decode-Bound Rollouts + CPU Verifiers + RDMA Weight Sync',
              'Aligned instruction/reasoning policy weights (Pass@K, Reward)'
            ],
            [
              'Phase 4 · Compression, Export & Registry',
              '`AWQ`, `GPTQ`, `FP8`/`NVFP4`/`INT4`, `safetensors`, `GGUF`, `HF Hub`, `MLflow`, `lm-eval-harness`',
              'Calibration GPUs + Storage Read/Write + Eval Fleet',
              'Optimizer-free quantized `safetensors` passing quality/safety gates'
            ],
            [
              'Phase 5 · Production Serving',
              '`Kubernetes`, `NVIDIA Dynamo`, `llm-d`, `vLLM`, `SGLang`, `TensorRT-LLM`, `LMCache`/`NIXL`',
              'Split: Compute-Bound Prefill (`TTFT`) vs HBM-BW Decode (`TPOT`)',
              'Streamed tokens under latency SLAs (`TTFT`, `TPOT`, tokens/s/GPU)'
            ],
            [
              'Phase 6 · Monitoring, MLPerf & Flywheel',
              '`MLPerf` (`v6.1`/`Inference`/`v3.0`), `Nsight`, `DCGM`, `Prometheus`, `Grafana`, `OpenTelemetry`',
              'Full-Stack Fleet Telemetry + Synthetic Benchmark Harnesses',
              'Audited efficiency scores + curated failure traces → Phases 1 & 3'
            ]
          ]
        },
        submodules: [
          {
            name: 'Phase 1 · Petabyte Curation & Tokenization',
            role: 'Deduplicates raw web/code corpora with Spark/Ray Data and encodes sharded binary packs via tiktoken/SentencePiece',
            color: '#0284C7'
          },
          {
            name: 'Phase 2 · Multi-Week Pre-Training & Async Ckpts',
            role: 'Saturates thousands of GPUs via PyTorch/Megatron/FSDP2 + CUDA/NCCL while checkpointing terabytes asynchronously',
            color: '#7C3AED'
          },
          {
            name: 'Phase 3 · Hybrid Rollout + Policy RL Bridge',
            role: 'Runs vLLM/SGLang rollout engines alongside PyTorch/Megatron learners and sandbox verifiers for SFT/LoRA and GRPO/RLHF',
            color: '#6D28D9'
          },
          {
            name: 'Phase 4 · Quantization, safetensors & Eval Gate',
            role: 'Strips optimizer states, quantizes BF16→FP8/NVFP4/INT4, validates quality/safety, and publishes to HF Hub/MLflow',
            color: '#D97706'
          },
          {
            name: 'Phase 5 · Disaggregated Production Serving',
            role: 'Pulls registry weights via K8s + Dynamo/llm-d onto vLLM/SGLang/TRT-LLM separating Prefill (TTFT) and Decode (TPOT)',
            color: '#4F46E5'
          },
          {
            name: 'Phase 6 · MLPerf Auditing & Flywheel Return',
            role: 'Closes production telemetry, MLPerf benchmarks, and curated user failure cases back into Phase 1 data and Phase 3 RL',
            color: '#059669'
          }
        ],
        connections: [
          {
            targetId: 'ai-7layer-stack',
            relation: 'Maps every tool invoked across Phases 1–6 onto its structural layer in the 7-layer AI stack'
          },
          {
            targetId: 'ai-checkpoint-storage-loop',
            relation: 'Expands the Phase 2 → Phase 4 storage bridge converting PyTorch DCP checkpoints into serving safetensors'
          },
          {
            targetId: 'ai-vllm-serving-path',
            relation: 'Expands Phase 5 production serving from gateway routing through vLLM PagedAttention and KV tiering'
          },
          {
            targetId: 'ai-mlperf-observability',
            relation: 'Expands Phase 6 benchmarking, safety evaluation, and telemetry loops feeding back into model iteration'
          },
          {
            targetId: 'ai-finetuning-rlhf',
            relation: 'Interactive animated SVG trace of Phase 3 QLoRA paged offloading and multi-actor GRPO/RLHF rollouts'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A03 — Layers 1–3 & 5: PyTorch, CUDA Kernels, NCCL & Cluster Orchestration
         -------------------------------------------------------------------- */
      {
        id: 'ai-cuda-pytorch-cluster',
        number: 'A03',
        categoryId: 'ecosystem',
        category: 'Execution Stack · Orchestration, Frameworks & Kernels',
        acronym: 'CUDA · PYTORCH',
        shortName: 'CUDA · PyTorch',
        title: 'Layers 1–3 & 5: PyTorch, CUDA Kernels, NCCL Collectives & Cluster Orchestration',
        subtitle: 'How Slurm, Kubernetes (DRA/Kueue) & Ray Launch PyTorch FSDP2/Megatron Graphs Down Into Fused CUDA/Triton Kernels, NVLink/IB Collectives & RDMA/GDS',
        visualType: '3d',
        imagePath: 'assets/images/ai-03-cuda-pytorch-cluster.png',
        aliases: [
          'CUDA', 'PyTorch', 'ROCm', 'XLA', 'libtorch', 'ATen', 'torch.compile', 'FSDP2',
          'DTensor', 'Megatron-LM', 'DeepSpeed', 'TorchTitan', 'JAX', 'cuBLAS', 'cuDNN',
          'CUTLASS', 'FlashAttention', 'FlashInfer', 'Transformer Engine', 'FP8', 'FP4',
          'Triton', 'NCCL', 'RCCL', 'NVSHMEM', 'NVLink', 'NVSwitch', 'UALink', 'InfiniBand',
          'RoCEv2', 'RDMA', 'GPUDirect Storage', 'GDS', 'SPDK', 'Slurm', 'Kubernetes',
          'DRA', 'GPU Operator', 'Kueue', 'Gang Scheduling', 'Ray', 'KubeRay'
        ],
        accentColor: '#2563EB',
        keyMetrics: [
          { label: 'Compiler & Kernel Layer', value: 'torch.compile → Triton / FlashAttention / cuBLAS' },
          { label: 'Scale-Up / Scale-Out', value: 'NVLink/UALink (NCCL) + 800G IB/RoCEv2 (RDMA)' },
          { label: 'Orchestration Control', value: 'Slurm · K8s DRA + Kueue Gang · Ray/KubeRay' }
        ],
        whatItDoes: 'Turning Python model definitions into multi-thousand-GPU sustained throughput requires a vertical software-to-hardware translation chain spanning Layers 3, 5, 2, and 1. At Layer 3, `Slurm` (dominant in HPC/pre-training superclusters), `Kubernetes` augmented with Dynamic Resource Allocation (`DRA`), `GPU Operator`, and `Kueue` gang scheduling (ensuring all `N` ranks start atomically without partial-cluster deadlocks), or `Ray` / `KubeRay` (for dynamic multi-actor RL and data pipelines) reserve topology-aligned GPU domains. Inside each container at Layer 5, `PyTorch` (`libtorch` / `ATen` eager C++ tensor runtime) and `torch.compile` (TorchDynamo + TorchInductor) capture graphs and shard them across devices via `FSDP2`, `DTensor`, `Megatron-LM`, `DeepSpeed`, or `TorchTitan` (with `JAX` offering functional SPMD compilation via `XLA`). Those high-level ops lower directly into Layer 2 execution libraries: `CUDA` (or `ROCm` / `XLA`) dispatches dense matrix multiplies to `cuBLAS`, `cuDNN`, and `CUTLASS`, fuses memory-bound softmax/attention into SRAM-tiled `FlashAttention` or `FlashInfer`, executes micro-scaled `FP8`/`FP4` recipes in `Transformer Engine`, and emits custom fused epilogues via `Triton`. Across GPUs, `NCCL` / `RCCL` and `NVSHMEM` overlap `AllReduce`, `ReduceScatter`, `AllGather`, and `AllToAll` collectives over Layer 1 `NVLink` / `NVSwitch` / `UALink` scale-up fabrics and `InfiniBand` / `RoCEv2` scale-out rails, while `GPUDirect RDMA`, `GPUDirect Storage` (`GDS`), and user-space `SPDK` stream tensors directly between NICs, NVMe drives, and GPU `HBM` without waking host CPU bounce buffers.',
        example: 'Submitting a 1,024-GPU `TorchTitan` + `FSDP2` training job via `Kueue` on `Kubernetes` with `DRA` allocates 16 contiguous `NVSwitch` racks so every `TP=8` group stays inside a single scale-up domain. `torch.compile` fuses RMSNorm, RoPE, and SwiGLU ops into `Triton` kernels while routing attention to `FlashAttention` and `FP8`/`FP4` GEMMs to `Transformer Engine` + `cuBLAS`/`CUTLASS`, cutting HBM traffic by 41% and eliminating Python launch overhead. Concurrently, `NCCL` executes intra-rack `NVLink` collectives at 1.8 TB/s per GPU and inter-rack `FSDP2` `ReduceScatter` over 800G `InfiniBand` `GPUDirect RDMA`, while `GDS` / `SPDK` bypasses host kernel copies to load next-step data shards straight into GPU memory.',
        rationale: 'A 3D cutaway linking the cluster scheduler control plane down through PyTorch compiler graphs, fused CUDA/Triton SM kernels, NVSwitch scale-up copper/optics, and RDMA/GDS NIC-to-HBM DMA bridges clarifies why framework code speed depends on every underlying layer.',
        fields: [
          'Parallel & AI Computing',
          'Systems Software',
          'High-Speed Interconnects',
          'High-Performance Networking'
        ],
        specs: [
          { label: 'Orchestration (L3)', value: 'Slurm · Kubernetes (DRA + GPU Operator + Kueue Gang) · Ray / KubeRay' },
          { label: 'Training Frameworks (L5)', value: 'PyTorch (libtorch/ATen, torch.compile, FSDP2, DTensor) · JAX · Megatron-LM · DeepSpeed · TorchTitan' },
          { label: 'Kernels & Runtimes (L2)', value: 'CUDA / ROCm / XLA · cuBLAS / cuDNN / CUTLASS · FlashAttention / FlashInfer · Transformer Engine · Triton' },
          { label: 'Fabric & Bypass I/O (L1–L2)', value: 'NCCL / RCCL / NVSHMEM over NVLink / NVSwitch / UALink & IB / RoCEv2 · RDMA / GDS / SPDK' }
        ],
        referenceTable: {
          title: 'Layers 1–3 & 5 Execution, Kernel & Orchestration Stack Breakdown',
          columns: ['Layer & Component', 'Key Software / Libraries', 'Hardware Target', 'Performance Bottleneck Solved'],
          rows: [
            [
              'L3 · Cluster & Gang Scheduling',
              '`Slurm`, `Kubernetes` (`DRA`, `GPU Operator`, `Kueue`), `Ray` / `KubeRay`',
              'Multi-Rack GPU Topology & NVLink Domains',
              'Prevents partial-job deadlocks, fragmented NVSwitch placement, and slow node recovery.'
            ],
            [
              'L5 · Eager & Compiled Graph Runtime',
              '`PyTorch` (`libtorch`, `ATen`, `torch.compile`), `JAX`',
              'Host CPU Dispatcher + GPU Command Queues',
              'Eliminates Python interpreter launch overhead and fuses elementwise graph operators.'
            ],
            [
              'L5 · Distributed Parallelism',
              '`FSDP2`, `DTensor`, `Megatron-LM`, `DeepSpeed`, `TorchTitan`',
              'Multi-Node GPU HBM & Interconnect Mesh',
              'Shards trillion-parameter weights/optimizers across HBM and overlaps compute with comms.'
            ],
            [
              'L2 · Accelerator Runtime & DSL',
              '`CUDA`, `ROCm`, `XLA`, `Triton`',
              'GPU Streaming Multiprocessors / Compute Units / TPUs',
              'Exposes tiled SRAM, warp scheduling, and custom fused kernels without hand-written PTX.'
            ],
            [
              'L2 · Fused Math & Attention Kernels',
              '`cuBLAS`, `cuDNN`, `CUTLASS`, `FlashAttention`, `FlashInfer`, `Transformer Engine` (`FP8`/`FP4`)',
              'Tensor Cores & On-Chip L1/Shared SRAM',
              'Avoids quadratic HBM attention materialization and saturates low-precision Tensor Core FLOPS.'
            ],
            [
              'L2 · Collective Communications',
              '`NCCL`, `RCCL`, `NVSHMEM`',
              '`NVLink` / `NVSwitch` / `UALink` + `InfiniBand` / `RoCEv2`',
              'Implements topology-aware ring/tree `AllReduce`, `ReduceScatter`, `AllGather`, and MoE `AllToAll`.'
            ],
            [
              'L2 · CPU-Bypass Data & Storage I/O',
              '`GPUDirect RDMA`, `GPUDirect Storage` (`GDS`), `SPDK`',
              'PCIe Switch, 400G/800G NICs, NVMe eSSD & GPU HBM',
              'Eliminates host CPU memory copies and kernel page-cache overhead on high-bandwidth transfers.'
            ]
          ]
        },
        submodules: [
          {
            name: 'Slurm / K8s DRA + Kueue / Ray Control Plane',
            role: 'Schedules gang-allocated GPU pods aligned to NVSwitch/rail topology with automated GPU Operator health checks',
            color: '#0284C7'
          },
          {
            name: 'PyTorch ATen, torch.compile & FSDP2 / DTensor',
            role: 'Captures graphs, shards parameters via Megatron-LM/DeepSpeed/TorchTitan, and compiles fused operator schedules',
            color: '#7C3AED'
          },
          {
            name: 'CUDA / ROCm / XLA & Triton Kernel Engine',
            role: 'Executes cuBLAS/cuDNN/CUTLASS GEMMs, FlashAttention/FlashInfer SRAM tiling, and Transformer Engine FP8/FP4 math',
            color: '#059669'
          },
          {
            name: 'NCCL / RCCL / NVSHMEM Collective Fabric',
            role: 'Coordinates sub-microsecond intra-rack NVLink/NVSwitch/UALink collectives and rail-optimized IB/RoCEv2 scale-out',
            color: '#4F46E5'
          },
          {
            name: 'RDMA, GPUDirect Storage (GDS) & SPDK Bypass',
            role: 'Streams NIC packets and NVMe extents directly into GPU HBM apertures without host CPU bounce-buffer stalls',
            color: '#EA580C'
          }
        ],
        connections: [
          {
            targetId: 'ai-7layer-stack',
            relation: 'Places this L1–L3 & L5 compute execution core within the full 7-layer AI stack'
          },
          {
            targetId: 'ai-checkpoint-storage-loop',
            relation: 'Connects FSDP2/Megatron + NCCL execution steps directly into async PyTorch DCP/Orbax checkpoint bursts'
          },
          {
            targetId: 'ai-pretraining-3d',
            relation: 'Interactive animated SVG trace of 4D parallelism collectives overlapping FP8 Tensor Core GEMMs'
          },
          {
            targetId: 'gpu-internals',
            targetNumber: '#12',
            targetAcronym: 'GPU',
            targetTitle: 'GPU Internals — Massively Parallel Compute & Tensor Architecture',
            relation: 'Shows the SM warp schedulers, Tensor Cores, shared SRAM, and TMA units targeted by CUTLASS, Triton, and FlashAttention',
            externalUrl: ARCHSTACK_BASE + 'gpu-internals',
            externalApp: 'ArchStack',
            accentColor: '#2563EB'
          },
          {
            targetId: 'nic-dpu-fabric',
            targetNumber: '#09',
            targetAcronym: 'DPU / NVLink',
            targetTitle: 'SmartNIC / DPU, RDMA (RoCEv2) & Scale-Up Accelerator Fabrics',
            relation: 'Inspects the NVSwitch scale-up links and 400G/800G RoCEv2/InfiniBand RDMA NIC hardware driven by NCCL',
            externalUrl: ARCHSTACK_BASE + 'nic-dpu-fabric',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A04 — Core Data Flow 1: Training-to-Checkpoint Storage Loop
         -------------------------------------------------------------------- */
      {
        id: 'ai-checkpoint-storage-loop',
        number: 'A04',
        categoryId: 'training',
        category: 'Core Data Flow 1 · Training Persistence & Export',
        acronym: 'CHECKPOINT LOOP',
        shortName: 'Checkpoint Loop',
        title: 'Core Data Flow 1: Training-to-Checkpoint Storage Loop (PyTorch DCP, Orbax & safetensors)',
        subtitle: 'Storage (Lustre/WEKA/VAST/GPFS/S3) → DataLoader → FSDP2/Megatron + CUDA/NCCL → Async HBM-to-DRAM Staging (~1.5 s) → NVMe Burst → safetensors Registry',
        visualType: '3d',
        imagePath: 'assets/images/ai-04-checkpoint-storage.png',
        aliases: [
          'Core Data Flow 1', 'Checkpoint Storage Loop', 'Checkpoints', 'PyTorch DCP',
          'Distributed Checkpoint', 'Google Orbax', 'Orbax', 'Async Checkpointing',
          'safetensors', 'GGUF', 'HF Hub', 'MLflow', 'Lustre', 'WEKA', 'VAST', 'GPFS', 'S3',
          'GCS', 'PyTorch DataLoader', 'FSDP2', 'Megatron', 'NVMe eSSD', 'FDP',
          'Flexible Data Placement', 'Pinned Host DRAM', 'Optimizer States', 'Zero-Copy mmap'
        ],
        accentColor: '#EA580C',
        keyMetrics: [
          { label: 'Core Data Flow 1', value: 'FS/S3 → DataLoader → FSDP2/NCCL → DCP/Orbax → NVMe' },
          { label: 'Async GPU Pause', value: '~1.5 s HBM → Pinned DRAM (BG NVMe/RDMA Drain)' },
          { label: 'Serving Export Format', value: 'Strip Optimizers → Zero-Copy safetensors / GGUF' }
        ],
        whatItDoes: 'Core Data Flow 1 governs the bidirectional storage loop that makes multi-week frontier training viable: `Storage (Lustre / WEKA / VAST / GPFS / S3)` → `PyTorch DataLoader` → `FSDP2 / Megatron` → `CUDA Kernels + NCCL All-Reduce` → `PyTorch DCP / Google Orbax Async Save` → `Burst Write to NVMe eSSD / Parallel Storage`. Cluster compute efficiency collapses from either end of this loop: if parallel storage starves sequential shard reads, Tensor Cores sit idle waiting on data loaders; conversely, if synchronous checkpoint dumps pause thousands of GPUs while flushing multi-terabyte model weights and AdamW optimizer states over the network, cluster goodput plunges by 10–25%. Modern persistence decouples GPU execution from flash latency through two-stage asynchronous staging: `PyTorch DCP` or `Google Orbax` copies sharded tensors from GPU `HBM` into pinned host `DRAM` in ~1.5 seconds (or less over PCIe Gen5/Gen6 / NVLink-C2C) and immediately resumes GPU training while background threads drain terabytes via `NVMe eSSD` burst buffers and `RDMA` writes into `Lustre`, `WEKA`, `VAST`, `GPFS`, or `S3`/`GCS` with NVMe Flexible Data Placement (`FDP`) minimizing SSD write amplification. Once training completes, the export pipeline strips bulky FP32 optimizer states and serializes clean, zero-copy memory-mappable `safetensors` (or quantized `GGUF` for edge/local engines) into `HF Hub` or `MLflow`, turning a training checkpoint into an immutable serving artifact.',
        example: 'During a 4,096-GPU `FSDP2` run consuming 1.8 TB/s of sequential tokenized shards from a `WEKA`/`VAST` NVMe-oF tier, every 20 minutes `PyTorch DCP` triggers an async snapshot of 16 TB of distributed weights, gradients, and optimizer moments (`32 GB` per GPU). Stage 1 DMAs each shard into pinned host `DRAM` in `1.4 seconds`, immediately releasing all 4,096 GPUs back to `CUDA` + `NCCL` training steps. Over the next 22 seconds in the background, host I/O workers burst-write shards to local PCIe Gen5 `NVMe eSSD` drives (isolated into dedicated `FDP` reclaim units to avoid GC stalls) and replicate to `Lustre`/`S3`. At run completion, optimizer tensors are dropped and the final 700 GB `FP8` weights write once as memory-mappable `safetensors` into `MLflow` and `HF Hub` for instant `vLLM` startup.',
        rationale: 'A 3D cutaway of the storage-to-GPU-to-checkpoint loop exposes why host pinned DRAM staging, NVMe burst drives, parallel file systems, and optimizer-free safetensors export are indispensable for sustaining >95% training goodput.',
        fields: [
          'Storage Systems',
          'Parallel & AI Computing',
          'Memory Systems',
          'Systems Software'
        ],
        specs: [
          { label: 'Inbound Read Path', value: 'Lustre / WEKA / VAST / GPFS / S3 → PyTorch DataLoader → GPU HBM' },
          { label: 'Outbound Async Checkpoint', value: 'FSDP2 / Megatron → PyTorch DCP / Orbax → Pinned Host DRAM (~1.5 s) → NVMe / Parallel FS' },
          { label: 'Write Burst Profile', value: 'Synchronized Multi-TB Cluster Bursts · NVMe FDP / PLP Prevents Write Amplification' },
          { label: 'Serving Handoff Format', value: 'Strip FP32 Optimizer States → Zero-Copy mmap safetensors / GGUF in HF Hub / MLflow' }
        ],
        referenceTable: {
          title: 'Core Data Flow 1 · Training Artifact & Storage Tier Comparison',
          columns: ['Artifact / Storage Tier', 'Engine / Format', 'I/O Pattern & Access', 'Role in Training → Serving Bridge'],
          rows: [
            [
              'Training Corpus Shards',
              '`PyTorch DataLoader`, `Ray Data`, `WebDataset` / `Parquet`',
              'Sustained high-throughput sequential reads (1–8 MB extents)',
              'Prevents GPU Tensor Core starvation across thousands of training ranks.'
            ],
            [
              'GPU HBM Active Training State',
              '`FSDP2` / `Megatron` + `CUDA` / `NCCL`',
              '4.8–8.0 TB/s in-package reads/writes every micro-step',
              'Holds live FP8/BF16 weights, gradients, FP32 master copy, and AdamW moments.'
            ],
            [
              'Stage-1 Async Host Staging',
              '`PyTorch DCP` / `Google Orbax` Async Save',
              '~1.5 s DMA burst from GPU `HBM` → pinned host `DRAM`',
              'Eliminates multi-minute GPU compute stalls while snapshots drain asynchronously.'
            ],
            [
              'Stage-2 Local NVMe Burst Tier',
              'Enterprise `NVMe eSSD` (`FDP` / `PLP`, `SPDK` / `GDS`)',
              'Synchronized multi-GB/s per-node sequential burst writes',
              'Absorbs terabyte checkpoint waves locally and enables rapid rank-level restore.'
            ],
            [
              'Shared Parallel FS & Object Store',
              '`Lustre`, `WEKA`, `VAST`, `GPFS`, `S3`, `GCS`',
              'Scale-out `RDMA` / `NVMe-oF` & S3 multipart persistence',
              'Guarantees durable cluster-wide checkpoint recovery across node/rack failures.'
            ],
            [
              'Production Serving Weights',
              '`safetensors`, `GGUF` in `HF Hub` / `MLflow`',
              'Read-mostly zero-copy `mmap` / `GDS` fast load into inference GPUs',
              'Strips optimizer state (4–6× smaller) to hand off immutable weights to `vLLM`/`SGLang`.'
            ]
          ]
        },
        submodules: [
          {
            name: 'Parallel FS & Object Data Tier',
            role: 'Lustre, WEKA, VAST, GPFS, and S3/GCS delivering sustained sequential training shards without dataloader stalls',
            color: '#0284C7'
          },
          {
            name: 'PyTorch DataLoader & FSDP2/Megatron Loop',
            role: 'Feeds tokenized batches into CUDA GEMMs and NCCL All-Reduce/ReduceScatter steps across distributed ranks',
            color: '#7C3AED'
          },
          {
            name: 'PyTorch DCP / Orbax Stage-1 DRAM Snapshot',
            role: 'Copies sharded model and optimizer tensors from HBM to pinned host DRAM in ~1.5 s so GPUs resume training immediately',
            color: '#D97706'
          },
          {
            name: 'NVMe eSSD Burst & Background RDMA Drain',
            role: 'Streams staged checkpoints to local FDP-enabled NVMe drives and commits durable snapshots to shared parallel storage',
            color: '#EA580C'
          },
          {
            name: 'Optimizer Strip & safetensors / GGUF Registry',
            role: 'Exports compact zero-copy memory-mappable weights into HF Hub and MLflow for Layer 6 production serving engines',
            color: '#059669'
          }
        ],
        connections: [
          {
            targetId: 'ai-data-checkpoint-pipeline',
            relation: 'Interactive animated SVG walkthrough of multimodal ingestion, DALI decode, and two-tier async checkpoint stages'
          },
          {
            targetId: 'ai-cuda-pytorch-cluster',
            relation: 'Supplies training batches to and snapshots state from the PyTorch FSDP2/Megatron + CUDA/NCCL compute loop'
          },
          {
            targetId: 'ai-vllm-serving-path',
            relation: 'Publishes optimizer-free safetensors checkpoints into HF Hub/MLflow pulled at startup by vLLM and SGLang pods'
          },
          {
            targetId: 'std-write',
            targetNumber: 'IO',
            targetAcronym: 'NVMe Write',
            targetTitle: 'Standard Buffered & Direct NVMe Write Data Path',
            relation: 'Traces the exact host-DRAM to PCIe NVMe submission queue, FTL, and NAND program path during checkpoint flushes',
            externalUrl: IOPATH_BASE + 'std-write',
            externalApp: 'IOPath',
            accentColor: '#EA580C'
          },
          {
            targetId: 'fdp-write',
            targetNumber: 'IO',
            targetAcronym: 'NVMe FDP',
            targetTitle: 'Flexible Data Placement (FDP) Stream-Isolated Write Path',
            relation: 'Shows how FDP Reclaim Unit Handles isolate terabyte checkpoint streams from metadata/logs to eliminate SSD GC tail stalls',
            externalUrl: IOPATH_BASE + 'fdp-write',
            externalApp: 'IOPath',
            accentColor: '#DC2626'
          },
          {
            targetId: 'nvme-gpudirect-p2p',
            targetNumber: '#22',
            targetAcronym: 'GDS / P2P DMA',
            targetTitle: 'GPUDirect Storage (GDS), PCIe Peer-to-Peer DMA & CMB / PMR',
            relation: 'Inspects the PCIe peer-to-peer DMA fabric moving shards and checkpoints directly between NVMe SSDs and GPU HBM',
            externalUrl: ARCHSTACK_BASE + 'nvme-gpudirect-p2p',
            externalApp: 'ArchStack',
            accentColor: '#EA580C'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A05 — Core Data Flow 2: Prompt-to-Token Serving Path
         -------------------------------------------------------------------- */
      {
        id: 'ai-vllm-serving-path',
        number: 'A05',
        categoryId: 'inference',
        category: 'Core Data Flow 2 · Production Serving & KV Tiering',
        acronym: 'vLLM SERVING PATH',
        shortName: 'vLLM Serving',
        title: 'Core Data Flow 2: Prompt-to-Token Serving Path (vLLM, PagedAttention, Dynamo & KV Tiering)',
        subtitle: 'User App / Agent (LangGraph, MCP, Guardrails) → LiteLLM / Envoy + Dynamo / llm-d → vLLM / SGLang Continuous Batcher → Tiered PagedAttention KV → Streamed Tokens',
        visualType: '3d',
        imagePath: 'assets/images/ai-05-vllm-serving-path.png',
        aliases: [
          'Core Data Flow 2', 'Prompt-to-Token', 'Serving Path', 'vLLM', 'PagedAttention',
          'SGLang', 'RadixAttention', 'TensorRT-LLM', 'llama.cpp', 'Ollama', 'LMCache',
          'Mooncake', 'NIXL', 'NVIDIA Dynamo', 'llm-d', 'KServe', 'Triton Inference Server',
          'LangGraph', 'LlamaIndex', 'CrewAI', 'GitHub Copilot SDK', 'MCP', 'Outlines',
          'xGrammar', 'NeMo Guardrails', 'LiteLLM', 'Envoy AI Gateway', 'Continuous Batching',
          'Prefix-Cache Routing', 'Prefill Decode Disaggregation', 'FlashAttention', 'FlashInfer'
        ],
        accentColor: '#4F46E5',
        keyMetrics: [
          { label: 'Core Data Flow 2', value: 'Agent/Gateway → Dynamo/llm-d → vLLM → Tiered KV → Tokens' },
          { label: 'Concurrency Engine', value: 'Continuous Batching + PagedAttention / RadixAttention' },
          { label: 'KV Memory Hierarchy', value: 'GPU HBM → Host DRAM → NVMe SSD (LMCache/Mooncake/NIXL)' }
        ],
        whatItDoes: 'Core Data Flow 2 traces every millisecond of a live production request from user application to streamed token: `User App / Agent (LangGraph, LlamaIndex, CrewAI, GitHub Copilot SDK, MCP + Outlines/xGrammar + NeMo Guardrails)` → `API Gateway (LiteLLM / Envoy AI Gateway)` + `Distributed Orchestrator (NVIDIA Dynamo / llm-d / KServe / Triton)` → `vLLM Continuous Batcher` (alongside `SGLang RadixAttention`, `TensorRT-LLM`, and edge runtimes `llama.cpp` / `Ollama`) → `PagedAttention Virtual KV Lookup (GPU HBM → Host DRAM → NVMe SSD via LMCache / Mooncake / NIXL)` → `FlashAttention / FlashInfer / CUDA GEMM` → `Streamed Token Response`. At the ingress layer, gateways enforce token budgets, failover, and policy guardrails while distributed routers (`NVIDIA Dynamo`, `llm-d`) perform prefix-cache-aware routing and split traffic across dedicated Prefill and Decode pools. Inside the serving engine, `PyTorch` often still remains under the hood for clean model definitions and weight loading, yet concurrent user capacity is dictated by iteration-level continuous batching, fused `FlashAttention`/`FlashInfer` `CUDA` kernels, and virtualized KV-cache memory tiering (`PagedAttention`, `RadixAttention`, `LMCache`, `Mooncake`, `NIXL`) that avoids wasting 60–80% of scarce GPU `HBM` on over-reserved static context buffers and offloads warm multi-turn prefixes into host `DRAM` and `NVMe SSD` tiers.',
        example: 'An enterprise coding assistant built on `LangGraph` + `GitHub Copilot SDK` invokes repository tools over `MCP`, validates safety via `NeMo Guardrails`, and requests JSON tool calls constrained by `xGrammar`. `Envoy AI Gateway` + `LiteLLM` forwards the 48K-token prompt to `NVIDIA Dynamo` / `llm-d`, whose prefix-aware router spots an 88% warm repository KV-cache prefix already cached in `LMCache` / `NIXL` host DRAM + `NVMe SSD` on Worker Pool B. `vLLM` continuous batching injects the request mid-iteration without waiting for slower sequences to finish, hydrates the cached KV pages into `PagedAttention` HBM blocks in 28 ms, executes `FlashInfer` + FP8 `CUDA` GEMMs across disaggregated Prefill/Decode GPUs, and streams tokens back at 140 tokens/s while maintaining 90 ms `TTFT`.',
        rationale: 'A 3D cutaway of the prompt-to-token highway exposes how Layer 7 agent gateways, prefix-aware distributed routers, vLLM continuous batching, and three-tier HBM→DRAM→NVMe KV-cache memory management work together to multiply concurrent serving capacity.',
        fields: [
          'Parallel & AI Computing',
          'Memory Systems',
          'Systems Software',
          'High-Performance Networking'
        ],
        specs: [
          { label: 'App & Gateway Ingress (L7)', value: 'LangGraph / LlamaIndex / CrewAI / MCP + Outlines / xGrammar + NeMo Guardrails → LiteLLM / Envoy' },
          { label: 'Distributed Router (L6)', value: 'NVIDIA Dynamo · llm-d · KServe · Triton (Prefix-Aware Routing + P/D Disaggregation)' },
          { label: 'Serving Runtimes (L6)', value: 'vLLM (PagedAttention) · SGLang (RadixAttention) · TensorRT-LLM · llama.cpp / Ollama' },
          { label: 'Tiered KV & Kernels (L6/L2)', value: 'LMCache / Mooncake / NIXL (HBM → DRAM → NVMe) + FlashAttention / FlashInfer / CUDA GEMM' }
        ],
        referenceTable: {
          title: 'Core Data Flow 2 · Layer 6 & 7 Prompt-to-Token Serving Stack Matrix',
          columns: ['Stage in Serving Path', 'Production Systems', 'Latency / Capacity Lever', 'Memory & Hardware Path'],
          rows: [
            [
              '1 · Agent & App Frameworks (L7)',
              '`LangGraph`, `LlamaIndex`, `CrewAI`, `GitHub Copilot SDK`, `MCP`',
              'Multi-step tool loops, retrieval context assembly, session state',
              'Host CPU microservice pods issuing concurrent RPC/SSE streams'
            ],
            [
              '2 · Constrained Output & Safety (L7)',
              '`Outlines`, `xGrammar`, `NeMo Guardrails`',
              'Zero-retry schema compliance via token logit masking and policy rails',
              'CPU/GPU lightweight finite-state masks applied per decode step'
            ],
            [
              '3 · AI API Gateway (L7)',
              '`LiteLLM`, `Envoy AI Gateway`',
              'Rate limits, semantic failover, multi-tenant token accounting',
              'L7 proxy / SmartNIC TLS termination feeding backend inference clusters'
            ],
            [
              '4 · Distributed Serving Orchestrator (L6)',
              '`NVIDIA Dynamo`, `llm-d`, `KServe`, `Triton`',
              'Prefix-cache-aware routing + Prefill/Decode pool disaggregation',
              'KV-aware scheduler tracking warm prefix locations across `RDMA` pods'
            ],
            [
              '5 · Continuous Batcher & Engine (L6)',
              '`vLLM`, `SGLang`, `TensorRT-LLM`, `llama.cpp` / `Ollama`',
              'Iteration-level batching eliminates head-of-line padding waste',
              '`PyTorch` / C++ model runner scheduling dynamic GPU micro-batches'
            ],
            [
              '6 · Virtual KV & Memory Tiering (L6)',
              '`PagedAttention`, `RadixAttention`, `LMCache`, `Mooncake`, `NIXL`',
              'Copy-on-write prefix reuse + multi-tier KV offload boosts concurrency 4–10×',
              'GPU `HBM` (Hot) ↔ Host `DRAM` / `CXL` (Warm) ↔ `NVMe SSD` (Cold)'
            ],
            [
              '7 · Fused Attention & Token Stream (L2)',
              '`FlashAttention`, `FlashInfer`, `CUDA` FP8/FP4 GEMM',
              'Maximizes `TTFT` Tensor FLOPS and `TPOT` HBM bandwidth efficiency',
              'On-chip GPU SRAM tiled attention + `HBM3E` weight/KV streaming → SSE'
            ]
          ]
        },
        submodules: [
          {
            name: 'L7 Agent, MCP & Guardrail Layer',
            role: 'LangGraph, LlamaIndex, CrewAI, GitHub Copilot SDK, MCP tool connectors, Outlines/xGrammar schemas, and NeMo Guardrails',
            color: '#0284C7'
          },
          {
            name: 'AI Gateway & Prefix-Aware Router',
            role: 'LiteLLM / Envoy AI Gateway paired with NVIDIA Dynamo / llm-d / KServe / Triton routing prompts to warm KV pools',
            color: '#7C3AED'
          },
          {
            name: 'vLLM / SGLang / TRT-LLM Continuous Batcher',
            role: 'Executes iteration-level batching (with PyTorch model definitions or compiled TRT/llama.cpp graphs) to maximize GPU utilization',
            color: '#4F46E5'
          },
          {
            name: 'PagedAttention & Tiered KV Fabric',
            role: 'Virtualizes HBM KV blocks and tiers shared prefixes across Host DRAM and NVMe SSDs via LMCache, Mooncake, and NIXL',
            color: '#D97706'
          },
          {
            name: 'FlashAttention / FlashInfer Kernel Stream',
            role: 'Streams active FP8/NVFP4 weights and paged KV blocks through fused CUDA kernels directly into SSE token responses',
            color: '#059669'
          }
        ],
        connections: [
          {
            targetId: 'ai-inference-prefill-decode',
            relation: 'Interactive animated SVG trace of the Roofline split between Prefill TTFT GEMMs and Decode TPOT HBM bandwidth'
          },
          {
            targetId: 'ai-rag-pipeline',
            relation: 'Interactive animated SVG trace of hybrid BM25 + ANN retrieval feeding grounded prompts into this serving path'
          },
          {
            targetId: 'ai-checkpoint-storage-loop',
            relation: 'Pulls immutable safetensors/GGUF artifacts produced by Core Data Flow 1 directly from HF Hub / MLflow'
          },
          {
            targetId: 'ai-mlperf-observability',
            relation: 'Audits Offline/Server tokens/s, TTFT, and TPOT SLAs via MLPerf Inference and OpenTelemetry traces'
          },
          {
            targetId: 'hbm-stack',
            targetNumber: '#13',
            targetAcronym: 'HBM',
            targetTitle: 'HBM (High Bandwidth Memory) — 3D-Stacked DRAM & Interposer',
            relation: 'Sets the physical read-bandwidth ceiling for autoregressive decode steps and hot PagedAttention KV blocks',
            externalUrl: ARCHSTACK_BASE + 'hbm-stack',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          },
          {
            targetId: 'cxl-pooling',
            targetNumber: '#05',
            targetAcronym: 'CXL',
            targetTitle: 'Compute Express Link (CXL 3.1) Coherent Memory Pooling',
            relation: 'Provides sub-microsecond shared DRAM capacity for LMCache and Mooncake multi-turn KV-cache offloading',
            externalUrl: ARCHSTACK_BASE + 'cxl-pooling',
            externalApp: 'ArchStack',
            accentColor: '#D97706'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A06 — Core Data Flow 3: MLPerf Benchmarking & Full-Stack Telemetry
         -------------------------------------------------------------------- */
      {
        id: 'ai-mlperf-observability',
        number: 'A06',
        categoryId: 'ecosystem',
        category: 'Core Data Flow 3 · Cross-Cutting Validation & Telemetry',
        acronym: 'MLPERF & EVALS',
        shortName: 'MLPerf & Evals',
        title: 'Core Data Flow 3: MLPerf Benchmarking (Training v6.1, Inference, Storage v3.0) & Telemetry',
        subtitle: 'Standardized MLPerf Harness Auditing Training Time-to-Quality, Inference SLAs & Storage/KV I/O Ceilings Alongside Model Evals & Full-Stack Profiling',
        visualType: '3d',
        imagePath: 'assets/images/ai-06-mlperf-benchmark.png',
        aliases: [
          'Core Data Flow 3', 'MLPerf', 'MLPerf Training v6.1', 'MLPerf Inference',
          'MLPerf Storage v3.0', 'MLCommons', 'Benchmarking', 'Offline', 'Server', 'TTFT',
          'TPOT', 'Time to Train', 'lm-eval-harness', 'SWE-bench', 'AILuminate',
          'LLM-as-a-Judge', 'NVIDIA Nsight Systems', 'Nsight Compute', 'DCGM', 'Prometheus',
          'Grafana', 'Weights & Biases', 'W&B', 'MLflow Tracing', 'OpenTelemetry',
          'Observability', 'Profiling', 'KV-Cache I/O', 'POSIX', 'S3'
        ],
        accentColor: '#DC2626',
        keyMetrics: [
          { label: 'Core Data Flow 3', value: 'MLPerf Harness → Train v6.1 / Infer / Storage v3.0' },
          { label: 'Model Quality & Safety', value: 'lm-eval-harness · SWE-bench · AILuminate · Judge' },
          { label: 'Full-Stack Telemetry', value: 'Nsight · DCGM · Prometheus/Grafana · W&B · OTel' }
        ],
        whatItDoes: 'Core Data Flow 3 is the cross-cutting verification loop that proves an entire AI system actually delivers real-world throughput rather than datasheet peak FLOPS. A faster GPU alone is meaningless if `CUDA` kernels are unfused, `vLLM` continuous batching stalls on KV fragmentation, or `NVMe`/parallel storage bottlenecks data loading, terabyte checkpoints, and KV-cache offloading. The standardized `MLPerf` harness injects reproducible datasets and closed/open-division rules across three complementary suites: `MLPerf Training v6.1` audits wall-clock time-to-train to a strict target accuracy across `PyTorch` + `CUDA` + `NCCL` scale-out clusters; `MLPerf Inference` measures `Offline` peak throughput and `Server` query-per-second capacity under strict `TTFT` and `TPOT` latency SLAs on `vLLM` / `TensorRT-LLM`; and `MLPerf Storage v3.0` isolates `POSIX`/`S3` training data ingestion, synchronized burst checkpointing, and LLM KV-cache `NVMe` read/write ceilings without requiring live GPU compute. Because speed without accuracy is useless, release gates pair hardware benchmarks with Model Quality & Safety Evals (`lm-eval-harness`, `SWE-bench`, `AILuminate`, `LLM-as-a-Judge`), while continuous Full-Stack Telemetry & Profiling (`NVIDIA Nsight Systems` / `Nsight Compute`, `DCGM`, `Prometheus` / `Grafana`, `Weights & Biases`, `MLflow Tracing`, `OpenTelemetry`) pinpoints kernel bubbles, ECC/thermal throttling, RDMA congestion, and storage tail latency across all seven layers.',
        example: 'Before accepting a new 512-GPU liquid-cooled cluster into production, infrastructure engineers run all three `MLPerf` suites: `MLPerf Storage v3.0` immediately exposes that default `POSIX` mount settings throttle simulated 4-GPU-per-client checkpoint bursts at 48 GB/s instead of the target 95 GB/s, prompting `GDS` + `FDP` tuning that doubles storage utilization. Next, `MLPerf Training v6.1` paired with `NVIDIA Nsight Systems` reveals a 9% `NCCL` `AllGather` stall caused by misconfigured RoCEv2 ECN thresholds, which once fixed lifts training `MFU` from 47% to 54%. Finally, `MLPerf Inference` validates `vLLM` FP8 serving at 18,400 tokens/s within a 150 ms `TTFT` / 25 ms `TPOT` Server SLA while `lm-eval-harness`, `SWE-bench`, and `AILuminate` verify zero quantization regression, handing off continuous fleet monitoring to `DCGM`, `Prometheus`/`Grafana`, `W&B`, `MLflow Tracing`, and `OpenTelemetry`.',
        rationale: 'A 3D diagnostic command-bridge cutaway with three parallel MLPerf test rigs (Training v6.1, Inference, Storage v3.0) feeding unified eval and telemetry telemetry screens demonstrates why benchmarking must audit compute, serving software, and storage simultaneously.',
        fields: [
          'Parallel & AI Computing',
          'Systems Software',
          'Storage Systems',
          'Computer Architecture'
        ],
        specs: [
          { label: 'MLPerf Compute Suites', value: 'MLPerf Training v6.1 (Time-to-Quality) · MLPerf Inference (Offline & Server TTFT/TPOT)' },
          { label: 'MLPerf Storage v3.0', value: 'Audits POSIX/S3 Data Loaders, Synchronized Checkpoint Bursts & KV-Cache NVMe I/O' },
          { label: 'Quality & Safety Evals', value: 'lm-eval-harness · SWE-bench · AILuminate · LLM-as-a-Judge Release Gates' },
          { label: 'Profiling & Telemetry', value: 'NVIDIA Nsight Systems/Compute · DCGM · Prometheus/Grafana · W&B · MLflow Tracing · OpenTelemetry' }
        ],
        referenceTable: {
          title: 'Core Data Flow 3 · Cross-Cutting MLPerf, Evaluation & Telemetry Matrix',
          columns: ['Suite / Tool', 'Scope & Version', 'Primary Audited Metrics', 'Bottleneck / Risk Isolated'],
          rows: [
            [
              '`MLPerf Training`',
              'Version `v6.1` (Closed & Open Divisions)',
              'Time-to-train to target convergence, scaling efficiency, `MFU`',
              'Exposes `PyTorch` graph overhead, unfused `CUDA` kernels, and `NCCL` collective stragglers.'
            ],
            [
              '`MLPerf Inference`',
              'Datacenter & Edge (`Offline` & `Server`)',
              'Tokens/s, QPS under strict `TTFT` and `TPOT` / `ITL` SLAs',
              'Exposes `vLLM`/`TensorRT-LLM` batching inefficiencies, HBM bandwidth limits, and KV fragmentation.'
            ],
            [
              '`MLPerf Storage`',
              'Version `v3.0` (Simulated Accelerator Clients)',
              'Accelerator utilization %, MB/s shard read, GB/s checkpoint burst, KV IOPS',
              'Isolates `POSIX`/`S3` dataloader starvation, checkpoint write stalls, and `NVMe` KV-cache ceilings.'
            ],
            [
              'Capability Benchmarks',
              '`lm-eval-harness`, `SWE-bench`',
              'Zero/few-shot accuracy, Pass@1 coding resolution rate',
              'Detects silent accuracy degradation from `FP8`/`NVFP4`/`INT4` quantization or RL drift.'
            ],
            [
              'Safety & Judge Evals',
              '`AILuminate`, `LLM-as-a-Judge`',
              'Hazard refusal rates, groundedness, rubric win-rate',
              'Prevents unsafe outputs, hallucination regressions, and alignment collapse before rollout.'
            ],
            [
              'GPU Kernel & Node Profilers',
              '`NVIDIA Nsight Systems`, `Nsight Compute`, `DCGM`',
              'Warp occupancy, Tensor Core utilization, PCIe/NVLink BW, ECC/XID faults',
              'Pinpoints kernel launch gaps, memory coalescing stalls, and silent hardware degradation.'
            ],
            [
              'Fleet & Agent Observability',
              '`Prometheus` / `Grafana`, `Weights & Biases`, `MLflow Tracing`, `OpenTelemetry`',
              'Loss curves, cluster goodput, p99 end-to-end agent trace latency',
              'Correlates Layer 7 agent/RAG tail latency with Layer 1–6 GPU, network, and storage events.'
            ]
          ]
        },
        submodules: [
          {
            name: 'MLPerf Training v6.1 Audit Rig',
            role: 'Benchmarks full-stack PyTorch + CUDA + NCCL time-to-train convergence across multi-node accelerator clusters',
            color: '#7C3AED'
          },
          {
            name: 'MLPerf Inference Offline & Server Harness',
            role: 'Stresses vLLM, SGLang, and TensorRT-LLM throughput and tail TTFT/TPOT latency under realistic arrival curves',
            color: '#4F46E5'
          },
          {
            name: 'MLPerf Storage v3.0 I/O Generator',
            role: 'Isolates POSIX/S3 data loading, terabyte checkpoint bursts, and NVMe KV-cache offload limits independently of GPUs',
            color: '#EA580C'
          },
          {
            name: 'Model Quality & Safety Eval Gate',
            role: 'Runs lm-eval-harness, SWE-bench, AILuminate, and LLM-as-a-Judge before approving quantized checkpoints for serving',
            color: '#059669'
          },
          {
            name: 'Nsight, DCGM & OpenTelemetry Stack',
            role: 'Correlates SM kernel profiles, GPU health telemetry, Prometheus/Grafana alerts, W&B runs, and MLflow agent traces',
            color: '#DC2626'
          }
        ],
        connections: [
          {
            targetId: 'ai-7layer-stack',
            relation: 'Sits as the vertical cross-cutting rail validating every layer from L1 hardware to L7 agent gateways'
          },
          {
            targetId: 'ai-lifecycle-phases',
            relation: 'Powers Phase 4 release gates and Phase 6 continuous monitoring feeding back into Phases 1 and 3'
          },
          {
            targetId: 'ai-checkpoint-storage-loop',
            relation: 'Uses MLPerf Storage v3.0 to stress-test dataloader throughput and synchronized checkpoint bursts'
          },
          {
            targetId: 'ai-vllm-serving-path',
            relation: 'Uses MLPerf Inference Server mode and OpenTelemetry to enforce TTFT, TPOT, and KV-tiering SLAs'
          },
          {
            targetId: 'nvme-of-rdma-tcp',
            targetNumber: '#21',
            targetAcronym: 'NVMe-oF',
            targetTitle: 'NVMe over Fabrics — RDMA (RoCEv2 / InfiniBand), TCP & FC-NVMe',
            relation: 'Examines the disaggregated flash fabric audited under MLPerf Storage v3.0 training and KV-cache workloads',
            externalUrl: ARCHSTACK_BASE + 'nvme-of-rdma-tcp',
            externalApp: 'ArchStack',
            accentColor: '#DC2626'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A07 — Frontier Distributed Pre-Training (Interactive Animated SVG)
         -------------------------------------------------------------------- */
      {
        id: 'ai-pretraining-3d',
        number: 'A07',
        categoryId: 'training',
        category: 'Frontier Distributed Model Training',
        acronym: 'PRE-TRAINING',
        shortName: 'Pre-Training',
        title: 'Frontier Distributed Pre-Training — TP, PP, FSDP & RDMA Collectives',
        subtitle: 'Mapping Trillion-Parameter GEMMs & 4D Parallelism (TP + CP + PP + FSDP/ZeRO-3) onto Tensor Cores, NVLink Domains & 800G RoCE/IB',
        visualType: 'diagram',
        aliases: [
          'Distributed Pre-Training', '3D Parallelism', '4D Parallelism', 'Tensor Parallelism', 'TP',
          'Pipeline Parallelism', 'PP', 'Context Parallelism', 'CP', 'Expert Parallelism', 'EP',
          'FSDP', 'Fully Sharded Data Parallel', 'ZeRO-3', 'AllReduce', 'ReduceScatter', 'AllGather',
          'AllToAll', 'NCCL', 'NVLink', 'UALink', 'FP8', 'MFU', 'Model FLOPs Utilization', 'DualPipe'
        ],
        accentColor: '#7C3AED',
        keyMetrics: [
          { label: 'Arithmetic Intensity', value: 'Compute-Bound · >250 FLOP/B' },
          { label: 'Primary Bottleneck', value: 'FP8 Tensor Cores · NVLink 5 · 800G RDMA' },
          { label: 'Memory Tier', value: 'HBM3E (16–18 B/param) → DDR5 → NVMe-oF' }
        ],
        whatItDoes: 'Training a frontier 1T–2T+ parameter foundation model requires ~16–32 bytes per parameter of active state (FP8/BF16 forward weights, gradients, FP32 master weights, and AdamW first/second moments = 16–32 TB before activations), vastly exceeding any single GPU’s 192–288 GB `HBM3E` capacity and demanding 4D hardware-aligned parallelism across thousands of accelerators. Tensor Parallelism (`TP=8`) and Context/Expert Parallelism (`CP`/`EP`) split individual layer matrix multiplies and MoE token routing inside high-radix `NVLink` / `UALink` scale-up domains (1.8 TB/s bidirectional per GPU) because every transformer block triggers synchronous `AllReduce`, `ReduceScatter`, or `AllToAll` barriers; Pipeline Parallelism (`PP` / `DualPipe`) partitions layer stages across racks with small point-to-point activation micro-batches; and `ZeRO-3` / `FSDP` shards optimizer states, gradients, and parameters across rail-optimized 400G/800G `RoCEv2` or `InfiniBand` scale-out fabrics, overlapping `AllGather` (before forward/backward) and `ReduceScatter` (after backward) behind dense FP8/BF16 Tensor Core GEMMs to sustain 45–58% Model FLOPs Utilization (`MFU`).',
        example: 'Pre-training a 1.2T-parameter dense/MoE model on 8,192 Blackwell-class GPUs (128 ORv3 64-GPU NVLink72 racks) configures `TP=8` × `PP=8` × `FSDP=128` at a global batch of 16M tokens. Within each 72-GPU liquid-cooled rack, `TP` `ReduceScatter`/`AllGather` collectives stream across 1.8 TB/s NVLink switches in <180 µs per layer while Tensor Cores execute FP8 GEMMs at ~2.2 PFLOPS sustained per GPU; across racks, eight rail-optimized 800GbE RoCEv2 NICs per 8-GPU tray overlap `FSDP` gradient `ReduceScatter` at 720 Gbps per GPU via GPUDirect RDMA with Adaptive Routing. Every 250 steps (18 minutes), the cluster snapshots 19.2 TB of sharded optimizer + model state to pinned DDR5 in 0.42 s and asynchronously flushes to `NVMe-oF` at 1.4 TB/s, preserving 96.4% effective training goodput.',
        rationale: 'Frontier 4D pre-training (TP, CP/EP, PP, and ZeRO-3/FSDP) is a distributed computation and collective-communication schedule spanning Tensor Cores, NVLink domains, and 800G RDMA rails; a multi-stage system data-flow diagram best captures overlapping GEMMs and collectives.',
        fields: [
          'Parallel & AI Computing',
          'High-Performance Networking',
          'High-Speed Interconnects',
          'Memory Systems'
        ],
        specs: [
          { label: 'Dominant Bottlenecks', value: 'FP8/BF16 Tensor Core TFLOPS + Scale-Up NVLink & Scale-Out RDMA' },
          { label: 'Memory State Footprint', value: '~16–18 Bytes/Param (Weights + Grads + FP32 Master + Adam m,v)' },
          { label: 'Scale-Up Domain (TP / EP)', value: '8–72 GPUs over 1.8 TB/s NVLink / UALink · Sub-2 µs Switch Latency' },
          { label: 'Scale-Out Fabric (PP / FSDP)', value: 'Rail-Optimized 400G/800G RoCEv2 or InfiniBand · GPUDirect RDMA' }
        ],
        submodules: [
          {
            name: 'FP8 / BF16 Tensor Core GEMM Engine',
            role: 'Executes compute-bound forward, activation-gradient, and weight-gradient matrix multiplies with high arithmetic intensity',
            color: '#7C3AED'
          },
          {
            name: 'Intra-Rack Tensor & Expert Parallelism (TP/EP)',
            role: 'Splits attention heads, MLP columns, and MoE routed tokens across 1.8 TB/s NVLink/UALink scale-up switches',
            color: '#4F46E5'
          },
          {
            name: 'Inter-Node Pipeline Parallelism (1F1B / DualPipe)',
            role: 'Stages contiguous transformer layer blocks across pods, hiding pipeline bubbles with interleaved forward/backward micro-batches',
            color: '#0284C7'
          },
          {
            name: 'ZeRO-3 / FSDP Sharded Collective Engine',
            role: 'Overlaps NCCL AllGather of next-layer weights and ReduceScatter of gradients over 800G RDMA behind ongoing compute',
            color: '#2563EB'
          },
          {
            name: 'Activation Checkpointing & Burst Snapshot',
            role: 'Recomputes selective attention activations to fit HBM3E budgets and copies distributed state to host RAM/NVMe-oF',
            color: '#DC2626'
          }
        ],
        connections: [
          {
            targetId: 'ai-cuda-pytorch-cluster',
            relation: '3D architectural view of the Slurm/K8s, PyTorch FSDP2/Megatron, CUDA kernel, and NCCL fabric stack driving this 4D schedule'
          },
          {
            targetId: 'ai-data-checkpoint-pipeline',
            relation: 'Ingests continuous tokenized multimodal batches and writes periodic fault-tolerant cluster checkpoints to NVMe-oF'
          },
          {
            targetId: 'gpu-internals',
            targetNumber: '#12',
            targetAcronym: 'GPU',
            targetTitle: 'GPU Internals — Massively Parallel Compute & Tensor Architecture',
            relation: 'Drives SM Tensor Cores at peak FP8/BF16 throughput while orchestrating concurrent NCCL warp/TMA communication engines',
            externalUrl: ARCHSTACK_BASE + 'gpu-internals',
            externalApp: 'ArchStack',
            accentColor: '#2563EB'
          },
          {
            targetId: 'nic-dpu-fabric',
            targetNumber: '#09',
            targetAcronym: 'DPU / NVLink',
            targetTitle: 'SmartNIC / DPU, RDMA (RoCEv2) & Scale-Up Accelerator Fabrics',
            relation: 'Streams ZeRO-3/FSDP AllGather, ReduceScatter, and MoE AllToAll collectives across 400G/800G RoCEv2/InfiniBand fabrics',
            externalUrl: ARCHSTACK_BASE + 'nic-dpu-fabric',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          },
          {
            targetId: 'hbm-stack',
            targetNumber: '#13',
            targetAcronym: 'HBM',
            targetTitle: 'HBM (High Bandwidth Memory) — 3D-Stacked DRAM & Interposer',
            relation: 'Holds sharded FP32 master parameters, AdamW moments, and activation checkpoints across 4.8–8.0 TB/s HBM3E stacks',
            externalUrl: ARCHSTACK_BASE + 'hbm-stack',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A08 — LLM Inference: Prefill vs. Decode, KV-Cache & MoE (Interactive SVG)
         -------------------------------------------------------------------- */
      {
        id: 'ai-inference-prefill-decode',
        number: 'A08',
        categoryId: 'inference',
        category: 'Disaggregated LLM Inference & KV-Cache Tiering',
        acronym: 'LLM INFERENCE',
        shortName: 'LLM Inference',
        title: 'LLM Serving — Compute-Bound Prefill vs Memory-Bound Decode, KV-Cache & MoE',
        subtitle: 'Roofline Split (TTFT GEMMs vs TPOT HBM Bandwidth), PagedAttention KV-Cache, Disaggregated Prefill→Decode & HBF/CXL Offload',
        visualType: 'diagram',
        aliases: [
          'LLM Inference', 'Prefill', 'Decode', 'TTFT', 'Time to First Token', 'TPOT',
          'Time Per Output Token', 'ITL', 'KV-Cache', 'PagedAttention', 'vLLM', 'TensorRT-LLM',
          'SGLang', 'Disaggregated Serving', 'Mixture of Experts', 'MoE', 'Speculative Decoding',
          'Arithmetic Intensity', 'Roofline Model', 'Prefix Caching', '3D HBF', 'NIXL', 'Mooncake'
        ],
        accentColor: '#4F46E5',
        keyMetrics: [
          { label: 'Arithmetic Intensity', value: 'Prefill >300 vs Decode 1–32 FLOP/B' },
          { label: 'Primary Bottleneck', value: 'TTFT Tensor Cores / TPOT HBM3E BW' },
          { label: 'Memory Tier', value: 'HBM3E ↔ 3D HBF ↔ CXL 3.1 ↔ NVMe GDS' }
        ],
        whatItDoes: 'Autoregressive LLM serving splits into two diametrically opposed hardware regimes on the Roofline curve: Prefill processes all `N` prompt tokens in parallel (`matrix × matrix` GEMMs with high arithmetic intensity >250 FLOPs/byte), saturating GPU Tensor Cores and governing Time-to-First-Token (`TTFT`), whereas Decode generates one token per request step (`matrix × vector` GEMVs with ~1–32 FLOPs/byte even under continuous batching), leaving Tensor Cores >85% idle while starving on `HBM3E` memory bandwidth as every single token step must stream active model weights plus the growing `KV-Cache`, governing Time-Per-Output-Token (`TPOT`). To prevent co-located prefill spikes from stalling decode SLAs, modern engines (`vLLM`, `SGLang`, `TensorRT-LLM`, `Dynamo`) disaggregate Prefill and Decode onto separate GPU pools linked by RDMA/NVLink KV-Cache transfer (`NIXL`/`Mooncake`), manage non-contiguous `HBM` pages via `PagedAttention` virtual block tables, and offload 512 GB–2 TB of sparse Mixture-of-Experts (`MoE`) cold weights and multi-turn Prefix KV-Caches into on-package 3D High Bandwidth Flash (`HBF`), `CXL 3.1` DRAM pools, and NVMe `GDS`.',
        example: 'Serving a 671B-parameter FP8 MoE reasoning model (37B active parameters per token, 671 GB weights) with 128K-token context windows across a disaggregated cluster assigns 4 Prefill GPUs (`TP=4`) and 16 Decode GPUs (`EP=16`). A 32K-token enterprise prompt hits an 85% shared prefix in a 2 TB `CXL`/`HBF` KV-Cache tier, streaming 8.4 GB of cached KV blocks over CXL/RDMA in 42 ms instead of burning 1.1 s of Prefill GPU compute, yielding 95 ms `TTFT`. During Decode at batch size 128, each GPU reads ~42 GB of active MoE experts + `PagedAttention` KV blocks per step across its 8.0 TB/s `HBM3E` bus in 5.8 ms (plus 1.4 ms NVLink `AllToAll` expert dispatch), sustaining 138 tokens/s per user (`7.2 ms TPOT`) while speculative draft verification boosts effective throughput another 1.9×.',
        rationale: 'LLM serving spans compute-bound Prefill, memory-bandwidth-bound Decode, PagedAttention virtual block tables, RDMA KV-Cache disaggregation, and HBF/CXL MoE tiering—hardware bottlenecks across four memory tiers that require an end-to-end system data-flow diagram.',
        fields: [
          'Parallel & AI Computing',
          'Memory Systems',
          'Computer Architecture',
          'High-Speed Interconnects'
        ],
        specs: [
          { label: 'Prefill Regime (TTFT)', value: 'Compute-Bound (Matrix×Matrix GEMM) · High FLOP/B · Tensor Core Saturated' },
          { label: 'Decode Regime (TPOT / ITL)', value: 'Memory-BW-Bound (Matrix×Vector) · ~1–32 FLOP/B · HBM3E/HBM4 Bottlenecked' },
          { label: 'KV-Cache Virtualization', value: 'PagedAttention 16-Token Blocks · Zero External Fragmentation · Prefix Reuse' },
          { label: 'Tiered Offload Hierarchy', value: 'HBM3E (Hot) ↔ 3D HBF (MoE/Warm KV) ↔ CXL DRAM Pool ↔ NVMe GDS' }
        ],
        submodules: [
          {
            name: 'Compute-Bound Prefill Worker Pool',
            role: 'High-TFLOPS GPU instances running FlashAttention-3 and dense FP8 GEMMs to populate initial prompt KV-Caches at low TTFT',
            color: '#7C3AED'
          },
          {
            name: 'Memory-Bound Autoregressive Decode Pool',
            role: 'HBM3E/HBM4 bandwidth-optimized GPUs executing continuous batching, speculative decoding, and MoE token routing',
            color: '#4F46E5'
          },
          {
            name: 'PagedAttention KV-Cache Block Manager',
            role: 'OS-inspired virtual-to-physical KV page table eliminating 60–80% HBM reservation waste and enabling copy-on-write prefixes',
            color: '#0D9488'
          },
          {
            name: 'RDMA / NVLink Disaggregated KV Engine',
            role: 'Zero-copy layer-by-layer DMA streaming newly computed Prefill KV blocks directly into Decode GPU HBM apertures',
            color: '#0284C7'
          },
          {
            name: '3D HBF & CXL Warm KV / MoE Offload Tier',
            role: 'Stores 1–4 TB of sparse MoE expert weights and multi-turn session KV-Caches outside scarce HBM without SSD latency penalties',
            color: '#D97706'
          }
        ],
        connections: [
          {
            targetId: 'ai-vllm-serving-path',
            relation: '3D architectural view of the full L7-to-L6 prompt-to-token path across gateways, Dynamo/llm-d, vLLM, and KV tiering'
          },
          {
            targetId: 'ai-rag-pipeline',
            relation: 'Consumes reranked RAG context passages while leveraging RadixAttention prefix KV-Cache hits to avoid redundant prefill'
          },
          {
            targetId: 'hbm-stack',
            targetNumber: '#13',
            targetAcronym: 'HBM',
            targetTitle: 'HBM (High Bandwidth Memory) — 3D-Stacked DRAM & Interposer',
            relation: 'Dictates autoregressive Decode token/s ceiling via HBM3E/HBM4 read bandwidth on every generated token step',
            externalUrl: ARCHSTACK_BASE + 'hbm-stack',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          },
          {
            targetId: 'hbf-stack',
            targetNumber: '#15',
            targetAcronym: 'HBF',
            targetTitle: 'HBF (High Bandwidth Flash) — 3D-Stacked NAND AI Memory Tier',
            relation: 'Offloads hundreds of gigabytes of read-mostly MoE expert weights and warm prefix KV-Caches onto 1.6+ TB/s on-package HBF',
            externalUrl: ARCHSTACK_BASE + 'hbf-stack',
            externalApp: 'ArchStack',
            accentColor: '#D97706'
          },
          {
            targetId: 'cxl-pooling',
            targetNumber: '#05',
            targetAcronym: 'CXL',
            targetTitle: 'Compute Express Link (CXL 3.1) Coherent Memory Pooling',
            relation: 'Shares multi-terabyte session KV-Cache pools across disaggregated Prefill and Decode nodes via sub-250 ns CXL 3.1 DRAM',
            externalUrl: ARCHSTACK_BASE + 'cxl-pooling',
            externalApp: 'ArchStack',
            accentColor: '#D97706'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A09 — RAG Heterogeneous System Pipeline (Interactive Animated SVG)
         -------------------------------------------------------------------- */
      {
        id: 'ai-rag-pipeline',
        number: 'A09',
        categoryId: 'retrieval',
        category: 'Heterogeneous Retrieval & Grounded Inference',
        acronym: 'RAG PIPELINE',
        shortName: 'RAG Pipeline',
        title: 'Retrieval-Augmented Generation (RAG) Heterogeneous System Pipeline',
        subtitle: 'End-to-End Orchestration Across DPU Ingress → Dense Embedding → Hybrid BM25 + ANN Vector Search → Cross-Encoder Rerank → LLM',
        visualType: 'diagram',
        aliases: [
          'RAG', 'Retrieval-Augmented Generation', 'GraphRAG', 'Agentic RAG', 'Hybrid Search',
          'BM25', 'Reciprocal Rank Fusion', 'RRF', 'Dense Embedding', 'Cross-Encoder Reranker',
          'ColBERT', 'late interaction', 'Context Assembly', 'Prefix KV-Cache', 'TTFT SLA'
        ],
        accentColor: '#0284C7',
        keyMetrics: [
          { label: 'Retrieval Budget', value: '15–35 ms · 80–150 ms End-to-End TTFT' },
          { label: 'Primary Bottleneck', value: 'Multi-Hop Tail Latency (DPU · CPU · NVMe · GPU)' },
          { label: 'Memory Tier', value: 'DDR5 (BM25) + CXL/NVMe (ANN) + HBF Prefix KV' }
        ],
        whatItDoes: 'Production Retrieval-Augmented Generation (`RAG`) is not a single-accelerator workload—it is a latency-critical heterogeneous microservice DAG that exercises nearly every subsystem in a data center within a tight 150–400 ms Time-to-First-Token (`TTFT`) budget. An incoming user request terminates TLS/HTTP3 on a SmartNIC/DPU, tokenizes on CPU cores, and computes a 1,024–4,096-dimensional query vector on a small high-batch Embedding GPU; the orchestrator then fans out a Hybrid Retrieval query in parallel across CPU-resident inverted indexes (`BM25` lexical keyword matching in `DDR5`) and billion-scale Vector Databases (`HNSW`/`DiskANN` over `CXL` RAM and `NVMe` SSDs), merges the top-150 candidates via Reciprocal Rank Fusion (`RRF`), and fetches full raw text chunks from NVMe/object storage. Next, a compute-intensive Cross-Encoder / Late-Interaction (`ColBERT`) Reranker GPU scores `(query, passage)` attention pairs to distill the top-10 chunks, which CPU prompt templates assemble alongside cached document `Prefix KV-Caches` before streaming grounded tokens from the LLM Serving pool.',
        example: 'When an enterprise financial analyst submits a complex multi-hop compliance query, an OCP NIC 3.0 DPU terminates mTLS in 0.4 ms and dispatches to a BGE-M3 embedding service on an L40S/B40 GPU (`1.8 ms`). Parallel retrieval fans out across a 2.4-billion-chunk corpus: CPU `BM25` inverted lists in DDR5 return 100 exact ticker/statute hits in `4.2 ms` while a DiskANN/CXL vector shard fetches 100 semantic neighbors in `7.9 ms` (`180` random 4 KB NVMe reads via `io_uring`). After RRF fusion (`0.3 ms`), a Cross-Encoder Reranker scores 150×512-token pairs in FP8 on Tensor Cores in `11.5 ms`, selecting the top 12 passages (`6,144 tokens`); 9 of those passages match warm `Prefix KV-Cache` blocks in CXL/HBF, letting the 70B LLM emit its first grounded citation token at 84 ms end-to-end `TTFT`.',
        rationale: 'Enterprise RAG is a heterogeneous multi-hop pipeline traversing DPU ingress, GPU query embedding, parallel CPU BM25 + NVMe/CXL ANN retrieval, GPU cross-encoder reranking, and Prefix KV-Cache reuse—naturally expressed as a staged system architecture flowchart.',
        fields: [
          'Parallel & AI Computing',
          'Systems Software',
          'High-Performance Networking',
          'Storage Systems'
        ],
        specs: [
          { label: 'Hardware Span', value: 'DPU (Ingress) → CPU/DDR5 (BM25) → NVMe/CXL (ANN) → GPU (Rerank + LLM)' },
          { label: 'End-to-End Retrieval Budget', value: '~15–35 ms Total (Embed 2 ms + Hybrid Search 8 ms + Rerank 12 ms)' },
          { label: 'Hybrid Recall Architecture', value: 'Sparse Lexical BM25 + Dense ANN + RRF + Cross-Encoder Reranking' },
          { label: 'LLM Grounding Acceleration', value: 'Chunk-Level Prefix KV-Cache Reuse (Cuts Prefill FLOPs by 60–85%)' }
        ],
        submodules: [
          {
            name: 'DPU API Gateway & Query Embedder',
            role: 'Hardware TLS/gRPC termination on SmartNICs feeding low-latency BPE tokenization and dense bi-encoder GPU embedding',
            color: '#0284C7'
          },
          {
            name: 'Parallel Hybrid Retrieval (BM25 + ANN)',
            role: 'Simultaneous CPU DDR5 inverted-index lexical search and CXL/NVMe approximate nearest-neighbor vector graph traversal',
            color: '#7C3AED'
          },
          {
            name: 'Payload Store & Reciprocal Rank Fusion',
            role: 'Merges sparse/dense score lists on CPU SIMD units and fetches compressed raw document chunks from NVMe eSSDs',
            color: '#DC2626'
          },
          {
            name: 'Cross-Encoder / ColBERT GPU Reranker',
            role: 'High-precision cross-attention scoring over top-100..200 candidate passages on FP8 Tensor Cores to maximize precision@K',
            color: '#4F46E5'
          },
          {
            name: 'Prompt Assembler & Prefix KV-Cache Lookup',
            role: 'Constructs citation-enforced context windows and matches precomputed chunk KV blocks in HBF/CXL before LLM decode',
            color: '#059669'
          }
        ],
        connections: [
          {
            targetId: 'ai-7layer-stack',
            relation: 'Connects Layer 7 RAG/agent orchestration (LlamaIndex, LangGraph) with Layer 4 vector stores and Layer 6 serving'
          },
          {
            targetId: 'ai-vector-db',
            relation: 'Invokes sub-10 ms billion-scale ANN semantic lookups across HNSW in-memory and DiskANN SSD-backed vector shards'
          },
          {
            targetId: 'ai-inference-prefill-decode',
            relation: 'Feeds reranked context passages into disaggregated Prefill/Decode GPUs with chunk-level Prefix KV-Cache reuse'
          },
          {
            targetId: 'nic-dpu-fabric',
            targetNumber: '#09',
            targetAcronym: 'DPU / NVLink',
            targetTitle: 'SmartNIC / DPU, RDMA (RoCEv2) & Scale-Up Accelerator Fabrics',
            relation: 'Offloads mTLS termination, HTTP/gRPC load balancing, and low-jitter microservice RPCs across retrieval and GPU tiers',
            externalUrl: ARCHSTACK_BASE + 'nic-dpu-fabric',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          },
          {
            targetId: 'cpu-internals',
            targetNumber: '#10',
            targetAcronym: 'CPU',
            targetTitle: 'CPU Internals — Multi-Core Chiplet Microarchitecture',
            relation: 'Executes SIMD-accelerated BM25 postings-list intersections, Reciprocal Rank Fusion, ACL filtering, and prompt assembly',
            externalUrl: ARCHSTACK_BASE + 'cpu-internals',
            externalApp: 'ArchStack',
            accentColor: '#2563EB'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A10 — Vector Database & Billion-Scale ANN Search (Interactive SVG)
         -------------------------------------------------------------------- */
      {
        id: 'ai-vector-db',
        number: 'A10',
        categoryId: 'retrieval',
        category: 'Approximate Nearest Neighbor (ANN) Search Systems',
        acronym: 'VECTOR DB / ANN',
        shortName: 'Vector DB',
        title: 'Vector Database & Billion-Scale ANN Search (HNSW, DiskANN, PQ & CXL)',
        subtitle: 'Pointer-Chasing TLB/DRAM Stalls in HNSW vs Parallel NVMe io_uring 4 KB Reads in DiskANN, Product Quantization & GPU CAGRA',
        visualType: 'diagram',
        aliases: [
          'Vector Database', 'ANN', 'Approximate Nearest Neighbor', 'HNSW', 'Hierarchical Navigable Small World',
          'DiskANN', 'Vamana', 'IVF-PQ', 'Product Quantization', 'PQ', 'RaBitQ', 'ScaNN',
          'CAGRA', 'cuVS', 'Milvus', 'Qdrant', 'Weaviate', 'pointer chasing', 'TLB miss', 'HugePages'
        ],
        accentColor: '#7C3AED',
        keyMetrics: [
          { label: 'Access Pattern', value: 'Random HNSW Hops vs 4 KB NVMe Beam Reads' },
          { label: 'Primary Bottleneck', value: '1 GB TLB / L3 Misses · >3M 4 KB IOPS' },
          { label: 'Memory Tier', value: 'DDR5 + CXL 3.1 (PQ/HNSW) ↔ ZNS/FDP NVMe' }
        ],
        whatItDoes: 'Billion-scale Approximate Nearest Neighbor (`ANN`) vector search exposes one of the harshest memory- and storage-hierarchy bottlenecks in modern computing: storing 1 billion 1,536-dimensional FP16 embeddings consumes 3.07 TB of raw vectors plus hundreds of gigabytes of graph edges. In-memory `HNSW` (Hierarchical Navigable Small World) search traverses data-dependent pointer hops across random graph vertices—defeating CPU hardware stride prefetchers, missing L1/L2/L3 caches on >90% of hops, triggering costly 4/5-level MMU page-table walks on TLB misses unless pinned in `1 GB HugePages`, and stalling cores on random `DDR5` row-cycle (`tRC ~48 ns`) or `CXL 3.1` Pooled Memory (`~190–240 ns`) latencies while AVX-512/AMX SIMD units compute inner-product distances. To slash DRAM costs by 10×, `DiskANN` (`Vamana`) keeps only compact Product Quantization (`PQ`, 64–128 B/vector) codes in RAM to guide greedy beam search while issuing parallel `io_uring`/SPDK 4 KB random reads (containing co-located full-precision vectors + neighbor adjacency lists) directly to NVMe eSSDs at multi-million IOPS—whereas ultra-high-QPS tiers deploy GPU `CAGRA` graphs inside 8 TB/s `HBM3E`.',
        example: 'Indexing 1 billion 1,536-dim embeddings (3 TB raw) with pure in-DRAM `HNSW` requires eight 512 GB DDR5 nodes (or a single dual-socket server attached to a 4 TB `CXL 3.1` memory pool configured with `1 GB HugePages`, cutting TLB walk overhead by 38% and delivering 2.8 ms p99 latency at 18,000 QPS). Alternatively, `DiskANN` compresses the in-RAM index to just 96 GB of 96-byte `PQ` codes, storing the full 4 KB vertex+edge sectors across four 15.36 TB PCIe Gen5 E3.S `FDP`-enabled NVMe SSDs; each query executes 5 beam-search hops × 8 parallel `io_uring` `IOPOLL` 4 KB reads (`40 SSD reads/query`), achieving 95% recall@10 in 3.4 ms p99 at 28,000 QPS (driving 1.12M random 4 KB IOPS on a single 1U node at <15% of all-DRAM cost).',
        rationale: 'Billion-scale ANN search trades off pointer-chasing HNSW graph walks (stressing TLBs, L3 caches, DDR5, and CXL pools) against PQ-guided DiskANN parallel 4 KB NVMe reads; a memory-and-storage hierarchy data-flow diagram pinpoints every latency bottleneck.',
        fields: [
          'Memory Systems',
          'Storage Systems',
          'Parallel & AI Computing',
          'Operating Systems'
        ],
        specs: [
          { label: 'HNSW Bottleneck', value: 'Random Pointer-Chasing · L3 Cache & TLB Misses · DDR5/CXL Latency' },
          { label: 'DiskANN / Vamana Profile', value: '64–128 B PQ Codes in RAM + 30–60 Parallel 4 KB NVMe Reads/Query' },
          { label: 'SIMD & GPU Acceleration', value: 'CPU AVX-512 / AMX Lut16 PQ Scans · GPU cuVS CAGRA in HBM3E' },
          { label: '1B-Vector Footprint (1536d)', value: '~3.4 TB Raw HNSW (CXL Pool) vs ~96 GB RAM + 3.8 TB NVMe (DiskANN)' }
        ],
        submodules: [
          {
            name: 'HNSW Multi-Layer Proximity Graph',
            role: 'Logarithmic skip-list graph in DDR5 / CXL Pooled Memory backed by 1 GB HugePages to prevent MMU page-walk stalls',
            color: '#7C3AED'
          },
          {
            name: 'Product / Scalar Quantization (PQ / RaBitQ)',
            role: 'Compresses 3–6 KB embeddings by 16–48× into compact lookup-table codes scanned at >100 GB/s via AVX-512 shuffle/SIMD',
            color: '#4F46E5'
          },
          {
            name: 'DiskANN Vamana SSD Beam Search',
            role: 'Co-locates each full-precision vector and its out-neighbor IDs inside a single 4 KB NAND sector fetched via io_uring/SPDK',
            color: '#DC2626'
          },
          {
            name: 'Filtered Hybrid Metadata Engine',
            role: 'Intersects Roaring Bitmaps and tenant ACL predicates inline during graph traversal without post-filtering recall collapse',
            color: '#059669'
          },
          {
            name: 'GPU CAGRA Fixed-Degree Graph (HBM3E)',
            role: 'Warp-centric parallel graph search and IVF-PQ index building inside GPU HBM3E delivering >100K QPS for hot tiers',
            color: '#0284C7'
          }
        ],
        connections: [
          {
            targetId: 'ai-7layer-stack',
            relation: 'Anchors Layer 4 vector databases (Milvus, Qdrant, pgvector, FAISS, DiskANN) inside the 7-layer AI stack'
          },
          {
            targetId: 'mmu-tlb',
            targetNumber: '#11',
            targetAcronym: 'MMU / TLB',
            targetTitle: 'MMU & TLB — Virtual-to-Physical Address Translation',
            relation: 'Triggers severe dTLB/STLB misses during random multi-TB HNSW pointer chasing unless pinned inside 2 MB / 1 GB HugePages',
            externalUrl: ARCHSTACK_BASE + 'mmu-tlb',
            externalApp: 'ArchStack',
            accentColor: '#D97706'
          },
          {
            targetId: 'dram-dimm',
            targetNumber: '#14',
            targetAcronym: 'DRAM',
            targetTitle: 'DDR5 DRAM — DIMM Module & 1T1C Bank Array Internals',
            relation: 'Stresses random DDR5 row-activation latency (tRCD + tRP) and bank-group parallelism on irregular graph neighbor fetches',
            externalUrl: ARCHSTACK_BASE + 'dram-dimm',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          },
          {
            targetId: 'cxl-pooling',
            targetNumber: '#05',
            targetAcronym: 'CXL',
            targetTitle: 'Compute Express Link (CXL 3.1) Coherent Memory Pooling',
            relation: 'Consolidates 2–8 TB HNSW vector graphs into coherent CXL 3.1 DRAM pools, avoiding cross-network shard scatter-gather',
            externalUrl: ARCHSTACK_BASE + 'cxl-pooling',
            externalApp: 'ArchStack',
            accentColor: '#D97706'
          },
          {
            targetId: 'nvme-zns-fdp-cs',
            targetNumber: '#23',
            targetAcronym: 'ZNS / FDP / CS',
            targetTitle: 'Zoned Namespaces (ZNS), Flexible Data Placement (FDP) & Computational Storage',
            relation: 'Drives millions of 4 KB DiskANN random reads via io_uring while using FDP stream isolation to prevent background compaction tail spikes',
            externalUrl: ARCHSTACK_BASE + 'nvme-zns-fdp-cs',
            externalApp: 'ArchStack',
            accentColor: '#DC2626'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A11 — Post-Training: SFT, LoRA / QLoRA & RLHF / GRPO (Interactive SVG)
         -------------------------------------------------------------------- */
      {
        id: 'ai-finetuning-rlhf',
        number: 'A11',
        categoryId: 'training',
        category: 'Post-Training Alignment & Reasoning RL',
        acronym: 'LoRA / RLHF',
        shortName: 'LoRA & RLHF',
        title: 'Post-Training — SFT, LoRA / QLoRA & RLHF / GRPO Reasoning Loops',
        subtitle: 'NF4 Quantized Base Weights + FP16 Adapters, Paged CPU/CXL Optimizer Offload & Multi-Actor Rollout → Verifier → Policy RL Loops',
        visualType: 'diagram',
        aliases: [
          'Post-Training', 'Fine-Tuning', 'SFT', 'Supervised Fine-Tuning', 'PEFT', 'LoRA',
          'Low-Rank Adaptation', 'QLoRA', 'NF4', '4-bit NormalFloat', 'Paged Optimizers',
          'RLHF', 'PPO', 'DPO', 'GRPO', 'Group Relative Policy Optimization', 'RLVR',
          'Verifiable Rewards', 'Rollout Generation', 'vLLM Rollout', 'ZeRO-Offload'
        ],
        accentColor: '#6D28D9',
        keyMetrics: [
          { label: 'Adapter Footprint', value: '4-bit NF4 Base + <1% Trainable LoRA' },
          { label: 'Primary Bottleneck', value: 'Long-Tail Rollout Skew & RDMA Weight Sync' },
          { label: 'Memory Tier', value: 'HBM3E / 3D HBF + Paged Host DDR5 / CXL' }
        ],
        whatItDoes: 'Post-training adapts base foundation models via parameter-efficient fine-tuning (`LoRA` / `QLoRA`) and Reinforcement Learning (`RLHF`, `DPO`, and `GRPO` / RL with Verifiable Rewards for reasoning), creating sharply asymmetric memory and multi-actor orchestration workloads. `QLoRA` freezes the base model in 4-bit NormalFloat (`NF4`) double-quantized blocks inside GPU `HBM3E` (or read-intensive 3D `HBF`), dequantizing tiles on-the-fly in SRAM to multiply alongside tiny trainable FP16/BF16 Low-Rank Adapters (`r=16..64`, <1% of parameters), while Paged AdamW Optimizers (`ZeRO-Offload` / Unified Virtual Memory) automatically evict 32-bit optimizer states over PCIe Gen6 / NVLink-C2C / `CXL` into host `DDR5` during long-sequence activation spikes. At cluster scale, `RLHF` / `GRPO` alternates or disaggregates two fundamentally different phases: a memory-bandwidth-bound Rollout Inference Pool (`vLLM`/`SGLang`) generating `G=8–64` long chain-of-thought trajectories per prompt, CPU/Container Sandbox Verifiers (or GPU Reward Models) executing unit tests, compilers, and math provers, and a compute/RDMA-bound `FSDP` Policy + Reference Learner Pool updating weights and broadcasting delta tensors back to rollout engines over RDMA in milliseconds.',
        example: 'Fine-tuning a 70B model on a single 80 GB GPU with `QLoRA` compresses frozen base weights from 140 GB (BF16) to 36.5 GB (`NF4`), allocates 1.6 GB for `r=64` BF16 LoRA adapters + gradients, and pages 3.2 GB of FP32 AdamW states to host DDR5 over PCIe Gen5 at 54 GB/s whenever 64K-context activations spike—avoiding OOM without multi-node hardware. Conversely, a 512-GPU `GRPO` reasoning RL run splits 384 GPUs for continuous-batched FP8 Rollout generation (sampling 16 32K-token reasoning traces per coding prompt), dispatches generated code to a 4,096-core sandboxed CPU Verifier fleet scoring test suites in <400 ms, computes Reference KL + clipped Policy gradients on 128 `FSDP` Learner GPUs, and pushes updated weights via GPUDirect RDMA broadcast to all 384 Rollout GPUs in 1.1 seconds.',
        rationale: 'QLoRA paged memory offloading and multi-actor RLHF/GRPO reasoning loops orchestrate Rollout GPUs, sandboxed CPU Verifiers, and FSDP Policy Learners connected by fast RDMA weight refits—best depicted as a closed-loop multi-stage system diagram.',
        fields: [
          'Parallel & AI Computing',
          'Memory Systems',
          'Systems Software',
          'High-Performance Networking'
        ],
        specs: [
          { label: 'QLoRA Memory Compression', value: '4-Bit NF4 Base (~0.52 B/Param) + BF16 Adapters (<1% Trainable)' },
          { label: 'Tiered Memory Offload', value: 'Paged AdamW / ZeRO-Offload via PCIe 6.0, NVLink-C2C or CXL to DDR5' },
          { label: 'RLHF / GRPO Loop Actors', value: 'Rollout Serving GPUs → CPU/GPU Reward/Verifiers → FSDP Policy GPUs' },
          { label: 'Dominant Bottleneck', value: 'Long-Tail Rollout Decode Skew + Fast RDMA Policy→Rollout Weight Sync' }
        ],
        submodules: [
          {
            name: 'NF4 Frozen Base + LoRA Adapter Kernels',
            role: 'Fused SRAM dequantization of 4-bit NormalFloat weights combined with low-rank (A×B) BF16 adapter forward/backward passes',
            color: '#4F46E5'
          },
          {
            name: 'Paged Optimizer & Host DDR5 / CXL Offload',
            role: 'Evicts AdamW moments and activation tensors across PCIe/CXL Unified Memory to prevent long-context OOM crashes',
            color: '#D97706'
          },
          {
            name: 'High-Throughput Rollout Engine (GRPO / PPO)',
            role: 'Inference-optimized GPU pool sampling G=8–64 parallel long chain-of-thought reasoning completions per prompt',
            color: '#7C3AED'
          },
          {
            name: 'Sandboxed CPU Verifiers & Reward Models',
            role: 'Isolated microVM/container fleet running code compilers, unit tests, lean provers, and neural reward/critic scoring',
            color: '#059669'
          },
          {
            name: 'Policy Learner & RDMA Weight Refit Engine',
            role: 'Computes clipped policy-gradient + KL updates over FSDP and streams updated weights into live Rollout HBM via RDMA',
            color: '#0284C7'
          }
        ],
        connections: [
          {
            targetId: 'ai-lifecycle-phases',
            relation: 'Zooms into Phase 3 of the 6-phase AI lifecycle where vLLM/SGLang rollouts bridge directly into PyTorch/Megatron policy learners'
          },
          {
            targetId: 'ai-pretraining-3d',
            relation: 'Shares TP/FSDP gradient collective primitives in the Policy Learner stage while coupling them to asynchronous RL rollout loops'
          },
          {
            targetId: 'gpu-internals',
            targetNumber: '#12',
            targetAcronym: 'GPU',
            targetTitle: 'GPU Internals — Massively Parallel Compute & Tensor Architecture',
            relation: 'Executes fused NF4→BF16 dequantize-GEMM Tensor Core kernels and alternates between decode rollouts and gradient updates',
            externalUrl: ARCHSTACK_BASE + 'gpu-internals',
            externalApp: 'ArchStack',
            accentColor: '#2563EB'
          },
          {
            targetId: 'dram-dimm',
            targetNumber: '#14',
            targetAcronym: 'DRAM',
            targetTitle: 'DDR5 DRAM — DIMM Module & 1T1C Bank Array Internals',
            relation: 'Hosts paged 32-bit AdamW optimizer states and GRPO trajectory replay buffers offloaded from GPU HBM over PCIe/CXL',
            externalUrl: ARCHSTACK_BASE + 'dram-dimm',
            externalApp: 'ArchStack',
            accentColor: '#0D9488'
          },
          {
            targetId: 'hbf-stack',
            targetNumber: '#15',
            targetAcronym: 'HBF',
            targetTitle: 'HBF (High Bandwidth Flash) — 3D-Stacked NAND AI Memory Tier',
            relation: 'Stores multi-hundred-GB frozen base weights on-package in 3D HBF while keeping trainable LoRA adapters and KV-Caches in HBM3E',
            externalUrl: ARCHSTACK_BASE + 'hbf-stack',
            externalApp: 'ArchStack',
            accentColor: '#D97706'
          }
        ]
      },

      /* --------------------------------------------------------------------
         A12 — Multimodal Data Ingestion & Checkpointing (Interactive SVG)
         -------------------------------------------------------------------- */
      {
        id: 'ai-data-checkpoint-pipeline',
        number: 'A12',
        categoryId: 'training',
        category: 'AI Data Preprocessing & Fault-Tolerant Persistence',
        acronym: 'DATA & CKPT',
        shortName: 'Data & Ckpt',
        title: 'Multimodal Data Ingestion, Tokenization & Fault-Tolerant Checkpointing',
        subtitle: '400G/800G DPU Ingest, CPU SIMD Deduplication/Decode/BPE, GPUDirect Parquet/WebDataset Streaming & Two-Tier Async Checkpointing',
        visualType: 'diagram',
        aliases: [
          'AI Data Pipeline', 'Data Ingestion', 'Dataloader', 'Multimodal Preprocessing',
          'MinHash Deduplication', 'BPE Tokenization', 'WebDataset', 'Parquet', 'MosaicML Streaming',
          'NVIDIA DALI', 'Checkpointing', 'Async Checkpointing', 'PyTorch DCP', 'Distributed Checkpointing',
          'Burst Buffer', 'MTBF', 'Goodput', 'Fault Tolerance', 'PLP'
        ],
        accentColor: '#0D9488',
        keyMetrics: [
          { label: 'Checkpoint Stall', value: '<0.5–1.5 s Stage-1 HBM → DDR5 Copy' },
          { label: 'Primary Bottleneck', value: 'CPU SIMD ETL · Synchronized TB Write Bursts' },
          { label: 'Memory Tier', value: 'HBM3E ↔ Pinned DDR5 ↔ Local/NVMe-oF PLP' }
        ],
        whatItDoes: 'Keeping a 10,000+ GPU cluster above 95% effective goodput hinges on two relentless storage and CPU pipelines: forward multimodal data ingestion (preventing data-loader starvation) and reverse fault-tolerant checkpointing (recovering from hardware failures whose cluster Mean Time Between Failures `MTBF` drops to every 3–6 hours at scale). On the forward path, 400G/800G DPUs pull petabytes of raw web text, high-res images, and AV1/H.265 video from disaggregated `NVMe-oF` pools; host CPUs execute AVX-512/AMX MinHash LSH deduplication, PII/quality filtering, and fast Rust BPE tokenization into sequential `WebDataset` / `Parquet` tar shards, which stream via GPUDirect Storage (`cuFile`) and GPU hardware `NVDEC` (`DALI`) decoders straight into `HBM3E` ring buffers. On the reverse path, naive synchronous checkpointing stalls all GPUs for minutes while writing tens of terabytes to network storage; Two-Tier Asynchronous Checkpointing (`PyTorch DCP` / `CheckFreq` / `Velox`) pauses GPU compute for <0.5 seconds just to DMA sharded weights/optimizers at PCIe Gen6 speed into pinned Host `DDR5` (and peer-node RAM replicas), immediately resuming training while background CPU/DPU threads trickle-flush those buffers to local NVMe eSSDs and `NVMe-oF` pools.',
        example: 'Across a 16,384-GPU multimodal video+text training cluster where a GPU, HBM stack, or optical transceiver fails roughly every 4.2 hours, each 8-GPU node ingests `6.4 GB/s` of compressed video-text `WebDataset` shards over `NVMe/RDMA`, decodes keyframes via hardware `NVDEC` engines (`NVIDIA DALI`), and prefetches tokenized micro-batches into HBM3E with zero dataloader stall. Every 15 minutes, `PyTorch Distributed Checkpoint (DCP)` snapshots 24 TB of unique sharded state (`192 GB` per 8-GPU node): Stage 1 DMAs from GPU HBM3E into pinned host DDR5 across eight PCIe Gen6 x16 links (~420 GB/s/node), freezing GPU training for just 460 milliseconds, while Stage 2 asynchronously flushes from DDR5 through local RAID-0 E3.S burst SSDs out to a disaggregated `NVMe-oF` Lustre/3FS tier in 19 seconds in the background—cutting checkpoint waste from 14% of cluster wall-clock time down to 0.05%.',
        rationale: 'Multimodal ETL ingestion (DPU → CPU SIMD dedup/BPE → GDS/DALI → HBM) and two-tier asynchronous checkpointing (sub-second HBM→DDR5 snapshot + background NVMe-oF flush) are bidirectional throughput pipelines best captured by a full-system flow diagram.',
        fields: [
          'Storage Systems',
          'Parallel & AI Computing',
          'High-Performance Networking',
          'Systems Software'
        ],
        specs: [
          { label: 'Scale-Out Failure Reality', value: '3–6 Hour Cluster MTBF at 10K–32K GPUs · Sub-Second Recovery Target' },
          { label: 'Ingestion & ETL Pipeline', value: 'NVMe-oF → CPU AVX-512 Dedup & BPE → GDS / GPU NVDEC (DALI) → HBM' },
          { label: 'Two-Tier Async Checkpoint', value: 'Stage 1: GPU→Pinned DDR5 (<0.5 s Stall) · Stage 2: BG Flush to NVMe-oF' },
          { label: 'Storage Access Pattern', value: 'Read: Large Sequential Shards (1–8 MB) · Write: Synchronized TB Bursts' }
        ],
        submodules: [
          {
            name: 'CPU SIMD Curation, MinHash & BPE Engine',
            role: 'Multi-core AVX-512/AMX pipeline performing fuzzy deduplication, quality scoring, and high-speed byte-pair tokenization',
            color: '#2563EB'
          },
          {
            name: 'Shard Streaming & GPU DALI Decode',
            role: 'Packs shuffled multimodal samples into sequential WebDataset/MDS tar extents decoded directly on GPU NVDEC/NVJPEG engines',
            color: '#0284C7'
          },
          {
            name: 'Stage-1 Sub-Second HBM → DDR5 Snapshot',
            role: 'Copies unique ZeRO/FSDP shards across PCIe Gen5/Gen6 into pinned host RAM (plus RDMA peer-RAM mirror) in <500 ms',
            color: '#7C3AED'
          },
          {
            name: 'Local NVMe Burst Buffer & GDS Fast Restore',
            role: 'In-sled E3.S NVMe SSDs absorbing checkpoint bursts at 60–120 GB/s/node and restoring failed ranks via GPUDirect Storage',
            color: '#EA580C'
          },
          {
            name: 'Background NVMe-oF / Parallel FS Commit',
            role: 'Asynchronous DPU/RDMA flush into petabyte-scale 3FS/Lustre/JuiceFS flash pools with atomic manifest swap on completion',
            color: '#DC2626'
          }
        ],
        connections: [
          {
            targetId: 'ai-checkpoint-storage-loop',
            relation: '3D architectural view of Core Data Flow 1 bridging Lustre/WEKA/VAST/S3, PyTorch DCP/Orbax async saves, and safetensors export'
          },
          {
            targetId: 'ai-pretraining-3d',
            relation: 'Protects multi-thousand-GPU training goodput (>95%) against frequent hardware faults via sub-second in-memory snapshot barriers'
          },
          {
            targetId: 'cpu-internals',
            targetNumber: '#10',
            targetAcronym: 'CPU',
            targetTitle: 'CPU Internals — Multi-Core Chiplet Microarchitecture',
            relation: 'Saturates multi-core SIMD/AMX pipelines with MinHash deduplication, regex filtering, and multi-threaded BPE tokenization',
            externalUrl: ARCHSTACK_BASE + 'cpu-internals',
            externalApp: 'ArchStack',
            accentColor: '#2563EB'
          },
          {
            targetId: 'nvme-gpudirect-p2p',
            targetNumber: '#22',
            targetAcronym: 'GDS / P2P DMA',
            targetTitle: 'GPUDirect Storage (GDS), PCIe Peer-to-Peer DMA & CMB / PMR',
            relation: 'Streams sequential training shards and restores multi-terabyte checkpoints directly into GPU HBM3E via cuFile P2P DMA',
            externalUrl: ARCHSTACK_BASE + 'nvme-gpudirect-p2p',
            externalApp: 'ArchStack',
            accentColor: '#EA580C'
          },
          {
            targetId: 'nvme-of-rdma-tcp',
            targetNumber: '#21',
            targetAcronym: 'NVMe-oF',
            targetTitle: 'NVMe over Fabrics — RDMA (RoCEv2 / InfiniBand), TCP & FC-NVMe',
            relation: 'Flushes asynchronous distributed checkpoints across 400G/800G RoCEv2/InfiniBand fabrics into shared petabyte flash tiers',
            externalUrl: ARCHSTACK_BASE + 'nvme-of-rdma-tcp',
            externalApp: 'ArchStack',
            accentColor: '#DC2626'
          }
        ]
      }
    ]
  };
})();
