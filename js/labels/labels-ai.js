/* =====================================================================
   AIStack — Full-Stack AI Ecosystem & Lifecycle 3D Cutaway Callouts
   6 3D cutaway plates (ai-01 .. ai-06), 1344x756 (16:9).
   Classic script (no ES modules), works on file:// and HTTPS.
   Loaded before js/annotations.js; mounts onto window.ATLAS_LABELS.
   ===================================================================== */
(function () {
  'use strict';

  window.ATLAS_LABELS = window.ATLAS_LABELS || {};

  /* -------------------------------------------------------------------
     ai-7layer-stack: 7-Layer AI Ecosystem Stack & Cross-Cutting Pillar
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ai-7layer-stack'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 46.0, y: 16.5, lx: 31.0, ly: 15.0, align: 'left',
        label: 'L7 · Apps, RAG & MCP Agents',
        sub: 'LangGraph, LlamaIndex, MCP, Guardrails'
      },
      {
        n: 2, x: 56.5, y: 31.5, lx: 71.0, ly: 36.0, align: 'right',
        label: 'L6 · Inference & Serving',
        sub: 'vLLM PagedAttention, SGLang, Dynamo'
      },
      {
        n: 3, x: 45.0, y: 42.5, lx: 31.0, ly: 38.0, align: 'left',
        label: 'L5 · Training Frameworks',
        sub: 'PyTorch FSDP2, Megatron, LoRA, FP8'
      },
      {
        n: 4, x: 57.0, y: 52.0, lx: 71.0, ly: 56.5, align: 'right',
        label: 'L4 · Data & Checkpoints',
        sub: 'Lustre/S3, PyTorch DCP, safetensors'
      },
      {
        n: 5, x: 44.5, y: 62.5, lx: 31.0, ly: 61.0, align: 'left',
        label: 'L3 · Cluster Orchestration',
        sub: 'Slurm, K8s DRA/Kueue, Ray'
      },
      {
        n: 6, x: 55.5, y: 72.5, lx: 71.0, ly: 77.5, align: 'right',
        label: 'L2 · Execution & Kernels',
        sub: 'CUDA, FlashAttention, Triton, NCCL'
      },
      {
        n: 7, x: 45.5, y: 83.0, lx: 31.0, ly: 84.0, align: 'left',
        label: 'L1 · Compute & Storage HW',
        sub: 'GPUs, HBM, NVLink, NVMe eSSDs'
      },
      {
        n: 8, x: 67.0, y: 22.0, lx: 71.0, ly: 15.0, align: 'right',
        label: 'Cross-Cutting MLPerf & Obs',
        sub: 'MLPerf v6.1/v3.0, Nsight, DCGM, OTel'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ai-lifecycle-phases: End-to-End 6-Phase AI Model Lifecycle Loop
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ai-lifecycle-phases'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 15.5, y: 36.5, lx: 26.5, ly: 14.5, align: 'left',
        label: 'Phase 1 · Data & Tokenization',
        sub: 'Spark, Ray Data, tiktoken shards'
      },
      {
        n: 2, x: 33.5, y: 20.5, lx: 33.5, ly: 5.5, align: 'right',
        label: 'Phase 2 · Pre-Training Cluster',
        sub: 'PyTorch + FSDP2/Megatron + CUDA'
      },
      {
        n: 3, x: 42.5, y: 42.0, lx: 27.5, ly: 75.5, align: 'left',
        label: 'Async Checkpoint Vault',
        sub: 'PyTorch DCP / Orbax terabyte saves'
      },
      {
        n: 4, x: 62.5, y: 28.0, lx: 71.5, ly: 20.5, align: 'right',
        label: 'Phase 3 · SFT & RL Bridge',
        sub: 'vLLM rollouts + PyTorch policy loop'
      },
      {
        n: 5, x: 63.5, y: 13.5, lx: 70.5, ly: 7.5, align: 'right',
        label: 'Reward & Verifier Prism',
        sub: 'RLHF / GRPO scoring & advantage'
      },
      {
        n: 6, x: 85.0, y: 50.0, lx: 72.5, ly: 76.0, align: 'right',
        label: 'Phase 4 · Quantize & Registry',
        sub: 'BF16\u2192FP8/FP4, safetensors, HF Hub'
      },
      {
        n: 7, x: 60.5, y: 71.5, lx: 68.5, ly: 90.0, align: 'right',
        label: 'Phase 5 · Prefill & Decode',
        sub: 'TTFT compute burst \u2192 TPOT HBM stream'
      },
      {
        n: 8, x: 40.5, y: 73.0, lx: 36.0, ly: 90.5, align: 'left',
        label: 'Phase 6 · MLPerf & Flywheel',
        sub: 'Evals & telemetry loop to Phases 1 & 3'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ai-cuda-pytorch-cluster: CUDA, PyTorch & Multi-GPU Cluster Cutaway
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ai-cuda-pytorch-cluster'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 44.0, y: 17.5, lx: 29.0, ly: 14.0, align: 'left',
        label: 'L3 · Slurm / K8s DRA & Kueue',
        sub: 'Gang scheduling & Ray actor control'
      },
      {
        n: 2, x: 42.5, y: 38.5, lx: 29.0, ly: 36.0, align: 'left',
        label: 'L5 · PyTorch / FSDP2 Graph',
        sub: 'torch.compile, DTensor, Megatron-LM'
      },
      {
        n: 3, x: 59.5, y: 54.0, lx: 71.5, ly: 32.0, align: 'right',
        label: 'L2 · CUDA & Triton Kernels',
        sub: 'cuBLAS, FlashAttention, FP8/FP4 TE'
      },
      {
        n: 4, x: 40.5, y: 72.5, lx: 29.0, ly: 63.0, align: 'left',
        label: 'Multi-GPU + HBM Packages',
        sub: 'Hopper/Blackwell dies & HBM stacks'
      },
      {
        n: 5, x: 50.0, y: 72.5, lx: 71.5, ly: 70.0, align: 'right',
        label: 'NVLink / NVSwitch Crossbar',
        sub: 'Scale-up intra-node tensor parallel'
      },
      {
        n: 6, x: 66.0, y: 65.5, lx: 71.5, ly: 51.0, align: 'right',
        label: 'NCCL InfiniBand / RoCEv2',
        sub: 'Scale-out All-Reduce / All-Gather'
      },
      {
        n: 7, x: 40.0, y: 82.0, lx: 29.0, ly: 84.0, align: 'left',
        label: 'GPUDirect Storage (GDS)',
        sub: 'NVMe \u2192 GPU HBM direct DMA bypass'
      },
      {
        n: 8, x: 59.5, y: 81.5, lx: 71.5, ly: 88.0, align: 'right',
        label: 'Isolated Host CPU Path',
        sub: 'Bypassed by RDMA, GDS & SPDK'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ai-checkpoint-storage-loop: Training DataLoader & Async Checkpoint Loop
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ai-checkpoint-storage-loop'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 25.5, y: 35.0, lx: 27.5, ly: 14.0, align: 'left',
        label: 'Parallel Storage & Lake',
        sub: 'Lustre, WEKA, VAST, GPFS & S3'
      },
      {
        n: 2, x: 30.5, y: 56.5, lx: 27.5, ly: 75.5, align: 'left',
        label: 'PyTorch DataLoader Stream',
        sub: 'Sustained batch ingest into GPUs'
      },
      {
        n: 3, x: 49.5, y: 40.0, lx: 53.5, ly: 6.5, align: 'left',
        label: 'FSDP2 + CUDA / NCCL Ring',
        sub: 'Distributed weights & optimizer math'
      },
      {
        n: 4, x: 44.0, y: 68.5, lx: 36.5, ly: 90.0, align: 'left',
        label: 'Async Host DRAM Staging',
        sub: 'PyTorch DCP / Orbax ~1.5s HBM fork'
      },
      {
        n: 5, x: 60.0, y: 66.0, lx: 65.0, ly: 90.0, align: 'right',
        label: 'Bursty Checkpoint Highway',
        sub: 'TB-scale sharded write drain'
      },
      {
        n: 6, x: 74.5, y: 58.5, lx: 72.5, ly: 76.0, align: 'right',
        label: 'NVMe eSSD Checkpoint Pool',
        sub: 'High-BW PCIe Gen5/6 burst target'
      },
      {
        n: 7, x: 74.0, y: 41.5, lx: 72.5, ly: 23.5, align: 'right',
        label: 'Optimizer Strip & Quantize',
        sub: 'Drop Adam states \u2192 FP8/NVFP4'
      },
      {
        n: 8, x: 62.0, y: 19.5, lx: 72.5, ly: 10.5, align: 'right',
        label: 'safetensors Model Registry',
        sub: 'Memory-mappable serving weights'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ai-vllm-serving-path: vLLM PagedAttention & 3-Tier KV Offload Path
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ai-vllm-serving-path'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 20.5, y: 47.0, lx: 25.5, ly: 33.5, align: 'left',
        label: 'Apps, RAG & MCP Gateway',
        sub: 'LiteLLM, Envoy, Outlines, Guardrails'
      },
      {
        n: 2, x: 33.5, y: 67.5, lx: 26.5, ly: 77.0, align: 'left',
        label: 'Dynamo / llm-d Router',
        sub: 'Prefix-cache routing & P/D split'
      },
      {
        n: 3, x: 43.0, y: 61.5, lx: 35.0, ly: 90.5, align: 'left',
        label: 'vLLM Continuous Batcher',
        sub: 'Dynamic in-flight token scheduling'
      },
      {
        n: 4, x: 48.5, y: 40.5, lx: 35.0, ly: 19.5, align: 'left',
        label: 'PagedAttention KV Grid',
        sub: 'Non-contiguous virtual KV blocks'
      },
      {
        n: 5, x: 57.5, y: 53.5, lx: 72.5, ly: 73.5, align: 'right',
        label: 'FlashAttention / CUDA Core',
        sub: 'Fused attention & FP8/FP4 GEMM'
      },
      {
        n: 6, x: 55.5, y: 75.5, lx: 67.5, ly: 89.5, align: 'right',
        label: 'Streamed Token Response',
        sub: 'Low-TPOT SSE output to user'
      },
      {
        n: 7, x: 63.5, y: 37.5, lx: 62.5, ly: 7.5, align: 'left',
        label: 'LMCache / Mooncake / NIXL',
        sub: 'Zero-copy multi-tier KV offload'
      },
      {
        n: 8, x: 73.0, y: 16.0, lx: 77.5, ly: 14.0, align: 'right',
        label: '3-Tier KV Pyramid',
        sub: 'GPU HBM \u2192 Host DRAM \u2192 NVMe SSD'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ai-mlperf-observability: MLPerf Benchmark Bays & Observability Tower
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ai-mlperf-observability'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 25.0, y: 48.0, lx: 28.0, ly: 29.0, align: 'left',
        label: 'MLCommons MLPerf Harness',
        sub: 'Audited workload injector & rules'
      },
      {
        n: 2, x: 45.0, y: 25.5, lx: 31.5, ly: 13.5, align: 'left',
        label: 'MLPerf Training v6.1 Bay',
        sub: 'Time-to-train \u00b7 PyTorch/CUDA/NCCL'
      },
      {
        n: 3, x: 46.5, y: 51.0, lx: 31.0, ly: 73.5, align: 'left',
        label: 'MLPerf Inference Bay',
        sub: 'vLLM / TRT-LLM \u00b7 TTFT & TPOT SLAs'
      },
      {
        n: 4, x: 49.5, y: 74.0, lx: 36.5, ly: 89.5, align: 'left',
        label: 'MLPerf Storage v3.0 Bay',
        sub: 'POSIX/S3 loader, ckpt & KV NVMe I/O'
      },
      {
        n: 5, x: 79.5, y: 35.5, lx: 72.5, ly: 67.0, align: 'right',
        label: 'Nsight & DCGM Profilers',
        sub: 'CUDA kernel & GPU utilization traces'
      },
      {
        n: 6, x: 71.5, y: 46.5, lx: 70.5, ly: 79.5, align: 'right',
        label: 'Prometheus / Grafana / OTel',
        sub: 'Fleet metrics, W&B & MLflow Tracing'
      },
      {
        n: 7, x: 75.5, y: 19.0, lx: 75.5, ly: 6.0, align: 'right',
        label: 'Quality & Safety Eval Prism',
        sub: 'lm-eval, SWE-bench & AILuminate'
      },
      {
        n: 8, x: 65.5, y: 60.5, lx: 68.5, ly: 91.5, align: 'right',
        label: 'Full-Stack Bottleneck Bus',
        sub: 'Isolates compute vs kernel vs storage'
      }
    ]
  };
})();
