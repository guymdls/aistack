/* ==========================================================================
   AIStack — AI Workload Architectures & Data Paths
   Standalone Plate Catalog (A01 – A06) · Classic Browser Script
   Zero ES modules · Works cleanly over HTTP/HTTPS and file://
   ========================================================================== */

(function () {
  'use strict';

  var ARCHSTACK_BASE = 'https://guymdls.github.io/archstack/?plate=';

  window.AISTACK_DATA = {
    meta: {
      name: 'AIStack',
      subtitle: 'AI Workload Architectures & Data Paths',
      version: '1.0',
      accent: '#7C3AED',
      accentHover: '#6D28D9',
      accentSoft: '#F5F3FF',
      suiteLinks: [
        { label: 'Guy Medalsi', href: 'https://guymdls.github.io/', back: true },
        { label: 'ArchStack', href: 'https://guymdls.github.io/archstack/' },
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
        description: 'End-to-end hardware, memory, interconnect, and storage stress profiles across frontier AI training, inference, retrieval, and persistence pipelines.',
        color: '#7C3AED'
      },
      {
        id: 'training',
        code: 'TRAIN',
        name: 'Training & Post-Training',
        shortName: 'Training & Post-Training',
        description: 'Distributed 4D pre-training, parameter-efficient QLoRA adaptation, RLHF / GRPO reasoning loops, and multimodal data/checkpoint pipelines.',
        color: '#7C3AED'
      },
      {
        id: 'inference',
        code: 'INFER',
        name: 'Inference & Serving',
        shortName: 'Inference & Serving',
        description: 'Disaggregated compute-bound prefill vs memory-bandwidth-bound decode, PagedAttention KV-cache tiering, and sparse MoE expert routing.',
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
         A01 — Frontier Distributed Pre-Training
         -------------------------------------------------------------------- */
      {
        id: 'ai-pretraining-3d',
        number: 'A01',
        categoryId: 'training',
        category: 'Frontier Distributed Model Training',
        acronym: 'PRE-TRAINING',
        shortName: 'Pre-Training',
        title: 'Frontier Distributed Pre-Training — TP, PP, FSDP & RDMA Collectives',
        subtitle: 'Mapping Trillion-Parameter GEMMs & 4D Parallelism (TP + CP + PP + FSDP/ZeRO-3) onto Tensor Cores, NVLink Domains & 800G RoCE/IB',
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
         A02 — LLM Inference: Prefill vs. Decode, KV-Cache & MoE
         -------------------------------------------------------------------- */
      {
        id: 'ai-inference-prefill-decode',
        number: 'A02',
        categoryId: 'inference',
        category: 'Disaggregated LLM Inference & KV-Cache Tiering',
        acronym: 'LLM INFERENCE',
        shortName: 'LLM Inference',
        title: 'LLM Serving — Compute-Bound Prefill vs Memory-Bound Decode, KV-Cache & MoE',
        subtitle: 'Roofline Split (TTFT GEMMs vs TPOT HBM Bandwidth), PagedAttention KV-Cache, Disaggregated Prefill→Decode & HBF/CXL Offload',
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
         A03 — RAG Heterogeneous System Pipeline
         -------------------------------------------------------------------- */
      {
        id: 'ai-rag-pipeline',
        number: 'A03',
        categoryId: 'retrieval',
        category: 'Heterogeneous Retrieval & Grounded Inference',
        acronym: 'RAG PIPELINE',
        shortName: 'RAG Pipeline',
        title: 'Retrieval-Augmented Generation (RAG) Heterogeneous System Pipeline',
        subtitle: 'End-to-End Orchestration Across DPU Ingress → Dense Embedding → Hybrid BM25 + ANN Vector Search → Cross-Encoder Rerank → LLM',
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
         A04 — Vector Database & Billion-Scale ANN Search
         -------------------------------------------------------------------- */
      {
        id: 'ai-vector-db',
        number: 'A04',
        categoryId: 'retrieval',
        category: 'Approximate Nearest Neighbor (ANN) Search Systems',
        acronym: 'VECTOR DB / ANN',
        shortName: 'Vector DB',
        title: 'Vector Database & Billion-Scale ANN Search (HNSW, DiskANN, PQ & CXL)',
        subtitle: 'Pointer-Chasing TLB/DRAM Stalls in HNSW vs Parallel NVMe io_uring 4 KB Reads in DiskANN, Product Quantization & GPU CAGRA',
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
         A05 — Post-Training: SFT, LoRA / QLoRA & RLHF / GRPO
         -------------------------------------------------------------------- */
      {
        id: 'ai-finetuning-rlhf',
        number: 'A05',
        categoryId: 'training',
        category: 'Post-Training Alignment & Reasoning RL',
        acronym: 'LoRA / RLHF',
        shortName: 'LoRA & RLHF',
        title: 'Post-Training — SFT, LoRA / QLoRA & RLHF / GRPO Reasoning Loops',
        subtitle: 'NF4 Quantized Base Weights + FP16 Adapters, Paged CPU/CXL Optimizer Offload & Multi-Actor Rollout → Verifier → Policy RL Loops',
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
         A06 — Multimodal Data Ingestion & Checkpointing
         -------------------------------------------------------------------- */
      {
        id: 'ai-data-checkpoint-pipeline',
        number: 'A06',
        categoryId: 'training',
        category: 'AI Data Preprocessing & Fault-Tolerant Persistence',
        acronym: 'DATA & CKPT',
        shortName: 'Data & Ckpt',
        title: 'Multimodal Data Ingestion, Tokenization & Fault-Tolerant Checkpointing',
        subtitle: '400G/800G DPU Ingest, CPU SIMD Deduplication/Decode/BPE, GPUDirect Parquet/WebDataset Streaming & Two-Tier Async Checkpointing',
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
