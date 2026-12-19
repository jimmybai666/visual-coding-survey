<div align="center">

# Beyond the First Render
### A Survey of Visual Coding
**Generating, Editing, and Verifying Visual Artifacts with Code**

[Project website](https://micky-li-hd.github.io/visual-coding-survey/) · [Read the survey](paper/visual-coding-survey.pdf) · [中文介绍](README.zh-CN.md) · [Paper index](docs/papers.md) · [Benchmarks](docs/benchmarks.md) · [Research agenda](docs/research-agenda.md)

</div>

Visual coding connects perceptual intent to **executable, editable artifacts**: interfaces, charts, SVG and diagrams, CAD and procedural scenes, animation, games, and documents.

This repository accompanies *Beyond the First Render: A Survey of Visual Coding*. Its central question is what makes a generated artifact remain controllable **after its first rendering**.

> A screenshot is an observation; a program is a means of control.

## The organizing idea

Visual authoring depends on the joint design of a **learned policy**, an **executable representation**, and a **runtime** that observes and revises the consequences.

```mermaid
flowchart LR
    U[Intent, references, data] --> P[Learned policy]
    P --> R[Executable representation]
    R --> E[Runtime and execution]
    E --> O[Visual and structural evidence]
    O --> P
    K[Retained requirements] --> P
    K --> O
```

| Capability | Main question | Evidence needed |
| --- | --- | --- |
| Construction | Does the program produce the intended artifact? | Execution, appearance, structure, task requirements |
| Controlled editing | Does the requested change preserve earlier commitments? | Before/after states, target changes, retained predicates |
| Behavior | Does it work through interaction or time? | Event traces, state transitions, temporal and domain checks |

## Table of contents

[Foundation](#foundations) · [Evolution](#evolution) · [Harness](#harness) · [Optimization](#optimization) · [Applications](#applications) · [Benchmarks](docs/benchmarks.md) · [Frontiers](docs/research-agenda.md)

## Survey landscape

![The policy–representation–runtime authoring loop](assets/system-overview.png)

## Explore by artifact domain

- **[Web interfaces](docs/papers.md#web-interfaces)**
- **[Scientific visualization](docs/papers.md#scientific-visualization)**
- **[Structured graphics and diagrams](docs/papers.md#structured-graphics-and-diagrams)**
- **[CAD and procedural scenes](docs/papers.md#cad-and-procedural-scenes)**
- **[Animation and games](docs/papers.md#animation-and-games)**
- **[Documents and design](docs/papers.md#documents-and-design)**
- **[Cross-domain foundations and context](docs/papers.md#cross-domain-foundations-and-context)**

These are repository navigation groups; assignments are editorial and may overlap. They do not replace the manuscript's source-level evidence ledger.

## Foundations

**Visual programs and authoring capabilities.** Define the artifact, allowed operations, observations, retained requirements, and budget before comparing systems.

### Programs and representations

- `2017` **pix2code: Generating Code from a Graphical User Interface Screenshot** [[paper](https://arxiv.org/abs/1705.07962)] · [7]
- `2016` **Vega-Lite: A Grammar of Interactive Graphics** [[paper](http://dx.doi.org/10.1109/TVCG.2016.2599030)] · [60]
- `2020` **ShapeAssembly: Learning to Generate Programs for 3D Shape Structure Synthesis** [[paper](https://arxiv.org/abs/2009.08026)] · [32]
- `2021` **DeepCAD: A Deep Generative Network for Computer-Aided Design Models** [[paper](https://arxiv.org/abs/2105.09492)] · [75]

### Construction and controlled editing

- `2025` **Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering** [[paper](https://arxiv.org/abs/2403.03163)] · [63]
- `2026` **ChartEditBench: Evaluating Grounded Multi-Turn Chart Editing in Multimodal Language Models** [[paper](https://arxiv.org/abs/2602.15758)] · [34]
- `2026` **DrawAI: Agentic Benchmark and Workflow for Making Raster Images Editable** [[paper](https://arxiv.org/abs/2608.00548)] · [8]

### Behavior and observation

- `2025` **WebVIA: A Web-based Vision-Language Agentic Framework for Interactive and Verifiable UI-to-Code Generation** [[paper](https://arxiv.org/abs/2511.06251)] · [80]
- `2026` **Animation2Code: Evaluating Temporal Visual Reasoning in Video-to-Code Generation** [[paper](https://arxiv.org/abs/2606.28593)] · [28]
- `2026` **GameCraft-Bench: Can Agents Build Playable Games End-to-End in a Real Game Engine? arXiv preprint arXiv:2606.17861, 2026.** [[paper](https://arxiv.org/abs/2606.17861)] · [47]

## Evolution

**From program inference to visual coding agents.** Program inference, multimodal translation, and execution-guided authoring accumulate complementary capabilities.

### Program inference

- `2017` **Learning to Infer Graphics Programs from Hand-Drawn Images** [[paper](https://arxiv.org/abs/1707.09627)] · [16]
- `2020` **DreamCoder: Growing generalizable, interpretable knowledge with wake-sleep Bayesian program learning** [[paper](https://arxiv.org/abs/2006.08381)] · [17]
- `2020` **Differentiable vector graphics rasterization for editing and learning** [[paper](http://dx.doi.org/10.1145/3414685.3417871)] · [38]

### Multimodal translation

- `2025` **StarVector: Generating Scalable Vector Graphics Code from Images and Text** [[paper](https://arxiv.org/abs/2312.11556)] · [59]
- `2024` **DeTikZify: Synthesizing Graphics Programs for Scientific Figures and Sketches with TikZ** [[paper](https://arxiv.org/abs/2405.15306)] · [6]
- `2025` **VisCodex: Unified Multimodal Code Generation via Merging Vision and Coding Models** [[paper](https://arxiv.org/abs/2508.09945)] · [29]
- `2026` **VisCoder2: Building Multi-Language Visualization Coding Agents** [[paper](https://arxiv.org/abs/2510.23642)] · [51]

### Execution-guided authoring

- `2024` **MatPlotAgent: Method and Evaluation for LLMBased Agentic Scientific Data Visualization** [[paper](https://arxiv.org/abs/2402.11453)] · [86]
- `2024` **BlenderAlchemy: Editing 3D Graphics with Vision-Language Models** [[paper](https://arxiv.org/abs/2404.17672)] · [26]
- `2025` **CAD-Assistant: Tool-Augmented VLLMs as Generic CAD Task Solvers** [[paper](https://arxiv.org/abs/2412.13810)] · [49]

## Harness

**Executable environments and visual feedback.** Choose useful observations, ground defects in editable structure, and preserve useful states through revision.

### Workflows and search

- `2024` **DeTikZify: Synthesizing Graphics Programs for Scientific Figures and Sketches with TikZ** [[paper](https://arxiv.org/abs/2405.15306)] · [6]
- `2024` **BlenderAlchemy: Editing 3D Graphics with Vision-Language Models** [[paper](https://arxiv.org/abs/2404.17672)] · [26]
- `2026` **Thinking in Blender: Staged Executable Inverse Graphics with Vision-Language Models** [[paper](https://arxiv.org/abs/2606.02580)] · [23]

### Context and state

- `2026` **ChartEditBench: Evaluating Grounded Multi-Turn Chart Editing in Multimodal Language Models** [[paper](https://arxiv.org/abs/2602.15758)] · [34]
- `2026` **Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning** [[paper](https://arxiv.org/abs/2601.11109)] · [88]
- `2026` **ManimAgent: Self-Evolving Multimodal Agents for Visual Education** [[paper](https://arxiv.org/abs/2606.30296)] · [30]

### Tools and representation interfaces

- `2025` **CAD-Assistant: Tool-Augmented VLLMs as Generic CAD Task Solvers** [[paper](https://arxiv.org/abs/2412.13810)] · [49]
- `2026` **aDSL: Agentic 3D Creation via Joint Agent-Program Design** [[paper](https://arxiv.org/abs/2608.17975)] · [73]
- `2026` **SeaSlides: Semantic Abstraction Layer for Agentic Slide Generation** [[paper](https://arxiv.org/abs/2608.03298)] · [18]
- `2026` **SLIDEFORGE: An LLM Agent for Controllable Editing of Slides as Structured Artifacts** [[paper](https://arxiv.org/abs/2609.03109)] · [96]

### Orchestration

- `2025` **METAL: A Multi-Agent Framework for Chart Generation with Test-Time Scaling** [[paper](https://arxiv.org/abs/2502.17651)] · [36]
- `2025` **LL3M: Large Language 3D Modelers** [[paper](https://arxiv.org/abs/2508.08228)] · [44]
- `2026` **ArtiCAD: Articulated CAD Assembly Design via Multi-Agent Code Generation** [[paper](https://arxiv.org/abs/2604.10992)] · [62]
- `2026` **Procedura: Agentic 3D Modeling with Procedural Control** [[paper](https://arxiv.org/abs/2608.26238)] · [41]

### Validation and recovery

- `2026` **Rendering-in-the-Loop: An Execution-Driven Agent for Interactive Web Development** [[paper](https://arxiv.org/abs/2609.02088)] · [22]
- `2026` **CADSmith: Multi-Agent CAD Generation with Programmatic Geometric Validation** [[paper](https://arxiv.org/abs/2603.26512)] · [5]
- `2026` **Procedura: Agentic 3D Modeling with Procedural Control** [[paper](https://arxiv.org/abs/2608.26238)] · [41]
- `2026` **ArtiCAD: Articulated CAD Assembly Design via Multi-Agent Code Generation** [[paper](https://arxiv.org/abs/2604.10992)] · [62]

### Verification and stopping

- `2026` **Textto-CAD Evaluation with CADTests** [[paper](https://arxiv.org/abs/2605.07807)] · [50]
- `2026` **IterCAD: Iterative Program Repair for CAD Code Generation from Orthographic Views** [[paper](https://arxiv.org/abs/2608.24020)] · [77]
- `2026` **Imperfect Visual Verification for Code Edition : A Case Study on TikZ** [[paper](https://arxiv.org/abs/2606.15693)] · [57]

## Optimization

**Learning visual programs and editing policies.** Correct final programs and realistic intermediate failures provide different supervision for the authoring loop.

### Models and representations

- `2017` **pix2code: Generating Code from a Graphical User Interface Screenshot** [[paper](https://arxiv.org/abs/1705.07962)] · [7]
- `2025` **StarVector: Generating Scalable Vector Graphics Code from Images and Text** [[paper](https://arxiv.org/abs/2312.11556)] · [59]
- `2021` **DeepCAD: A Deep Generative Network for Computer-Aided Design Models** [[paper](https://arxiv.org/abs/2105.09492)] · [75]
- `2024` **DeTikZify: Synthesizing Graphics Programs for Scientific Figures and Sketches with TikZ** [[paper](https://arxiv.org/abs/2405.15306)] · [6]

### Executable data

- `2023` **Infinite Photorealistic Worlds using Procedural Generation** [[paper](https://arxiv.org/abs/2306.09310)] · [56]
- `2026` **VisCoder2: Building Multi-Language Visualization Coding Agents** [[paper](https://arxiv.org/abs/2510.23642)] · [51]
- `2025` **WebVIA: A Web-based Vision-Language Agentic Framework for Interactive and Verifiable UI-to-Code Generation** [[paper](https://arxiv.org/abs/2511.06251)] · [80]
- `2026` **IterCAD: Iterative Program Repair for CAD Code Generation from Orthographic Views** [[paper](https://arxiv.org/abs/2608.24020)] · [77]

### Multimodal alignment

- `2025` **VisCodex: Unified Multimodal Code Generation via Merging Vision and Coding Models** [[paper](https://arxiv.org/abs/2508.09945)] · [29]
- `2025` **StarVector: Generating Scalable Vector Graphics Code from Images and Text** [[paper](https://arxiv.org/abs/2312.11556)] · [59]
- `2024` **DeTikZify: Synthesizing Graphics Programs for Scientific Figures and Sketches with TikZ** [[paper](https://arxiv.org/abs/2405.15306)] · [6]

### Supervised correction

- `2026` **MMReCoder: Advancing Chart-to-Code Generation with Reinforcement Learning and Self-Correction** [[paper](https://arxiv.org/abs/2604.01600)] · [67]
- `2026` **IterCAD: Iterative Program Repair for CAD Code Generation from Orthographic Views** [[paper](https://arxiv.org/abs/2608.24020)] · [77]
- `2026` **DesignAsCode: Bridging Structural Editability and Visual Fidelity in Graphic Design Generation** [[paper](https://arxiv.org/abs/2602.17690)] · [43]

### Preference and reward

- `2025` **Learning Only with Images: Visual Reinforcement Learning with Reasoning, Rendering, and Visual Feedback** [[paper](https://arxiv.org/abs/2507.20766)] · [10]
- `2025` **UI2CodeN: UI-to-Code Generation as Interactive Visual Optimization** [[paper](https://arxiv.org/abs/2511.08195)] · [85]
- `2026` **RefineSVG: Visual Feedback-Driven Reinforcement Learning for Image-to-SVG Generation** [[paper](https://arxiv.org/abs/2607.27699)] · [42]
- `2026` **OmniDiagram: Advancing Unified Diagram Code Generation via Visual Interrogation Reward** [[paper](https://arxiv.org/abs/2604.05514)] · [84]

### Reusable abstractions

- `2020` **DreamCoder: Growing generalizable, interpretable knowledge with wake-sleep Bayesian program learning** [[paper](https://arxiv.org/abs/2006.08381)] · [17]
- `2024` **SceneCraft: An LLM Agent for Synthesizing 3D Scene as Blender Code** [[paper](https://arxiv.org/abs/2403.01248)] · [25]
- `2026` **SciVisAgentSkills: Design and Evaluation of Agent Skills for Scientific Data Analysis and Visualization** [[paper](https://arxiv.org/abs/2606.05525)] · [3]

### Experience and adaptation

- `2026` **ManimAgent: Self-Evolving Multimodal Agents for Visual Education** [[paper](https://arxiv.org/abs/2606.30296)] · [30]
- `2026` **FailureMem: A Failure-Aware Multimodal Framework for Autonomous Software Repair** [[paper](https://arxiv.org/abs/2603.17826)] · [48]
- `2026` **ViCo: Visual-oriented Coding with Self-Reflection for Chart Replication** [[paper](https://arxiv.org/abs/2609.16014)] · [15]

## Applications

### Web interfaces

- `2017` **pix2code: Generating Code from a Graphical User Interface Screenshot** [[paper](https://arxiv.org/abs/1705.07962)] · [7]
- `2025` **DesignCoder: Hierarchy-Aware and Self-Correcting UI Code Generation with Large Language Models** [[paper](https://arxiv.org/abs/2506.13663)] · [11]
- `2026` **Rendering-in-the-Loop: An Execution-Driven Agent for Interactive Web Development** [[paper](https://arxiv.org/abs/2609.02088)] · [22]
- `2025` **Seeing is Fixing: Cross-Modal Reasoning with Multimodal LLMs for Visual Software Issue Fixing** [[paper](https://arxiv.org/abs/2506.16136)] · [27]
- `2026` **MT-Web2Code: Benchmarking Coding Agents on Multi-Turn Regional Reconstruction and Localized Modification** [[paper](https://arxiv.org/abs/2608.03474)] · [37]
- `2025` **WebGen-Agent: Enhancing Interactive Website Generation with Multi-Level Feedback and Step-Level Reinforcement Learning** [[paper](https://arxiv.org/abs/2509.22644)] · [45]
- `2026` **FailureMem: A Failure-Aware Multimodal Framework for Autonomous Software Repair** [[paper](https://arxiv.org/abs/2603.17826)] · [48]
- `2025` **Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering** [[paper](https://arxiv.org/abs/2403.03163)] · [63]
- `2026` **SVRepair: Structured Visual Reasoning for Automated Program Repair** [[paper](https://arxiv.org/abs/2602.06090)] · [71]
- `2026` **InteractWeb-Bench: Can Multimodal Agent Escape Blind Execution in Interactive Website Generation? arXiv preprint arXiv:2604.27419, 2026.** [[paper](https://arxiv.org/abs/2604.27419)] · [72]
- `2026` **FronTalk: Benchmarking Front-End Development as Conversational Code Generation with Multi-Modal Feedback** [[paper](https://arxiv.org/abs/2601.04203)] · [76]
- `2026` **VisualRepair: Dynamic Tool Calling and Region Focusing for Visual Software Issue Repair** [[paper](https://arxiv.org/abs/2607.14075)] · [78]
- `2025` **WebVIA: A Web-based Vision-Language Agentic Framework for Interactive and Verifiable UI-to-Code Generation** [[paper](https://arxiv.org/abs/2511.06251)] · [80]
- `2025` **UI2CodeN: UI-to-Code Generation as Interactive Visual Optimization** [[paper](https://arxiv.org/abs/2511.08195)] · [85]
- `2024` **DesignRepair: Dual-Stream Design Guideline-Aware Frontend Repair with Large Language Models** [[paper](https://arxiv.org/abs/2411.01606)] · [89]

### Scientific visualization

- `2026` **SciVisAgentBench: A Benchmark for Evaluating Scientific Data Analysis and Visualization Agents** [[paper](https://arxiv.org/abs/2603.29139)] · [2]
- `2026` **SciVisAgentSkills: Design and Evaluation of Agent Skills for Scientific Data Analysis and Visualization** [[paper](https://arxiv.org/abs/2606.05525)] · [3]
- `2023` **LIDA: A Tool for Automatic Generation of Grammar-Agnostic Visualizations and Infographics using Large Language Models** [[paper](https://arxiv.org/abs/2303.02927)] · [13]
- `2026` **ViCo: Visual-oriented Coding with Self-Reflection for Chart Replication** [[paper](https://arxiv.org/abs/2609.16014)] · [15]
- `2025` **PlotGen: Multi-Agent LLM-based Scientific Data Visualization via Multimodal Feedback** [[paper](https://arxiv.org/abs/2502.00988)] · [20]
- `2026` **ChartEditBench: Evaluating Grounded Multi-Turn Chart Editing in Multimodal Language Models** [[paper](https://arxiv.org/abs/2602.15758)] · [34]
- `2025` **METAL: A Multi-Agent Framework for Chart Generation with Test-Time Scaling** [[paper](https://arxiv.org/abs/2502.17651)] · [36]
- `2026` **VisCoder2: Building Multi-Language Visualization Coding Agents** [[paper](https://arxiv.org/abs/2510.23642)] · [51]
- `2026` **VisEditBench: Can Vision-Language Models Edit Visualization Code from Multimodal Feedback? arXiv preprint arXiv:2608.10408, 2026.** [[paper](https://arxiv.org/abs/2608.10408)] · [55]
- `2016` **Vega-Lite: A Grammar of Interactive Graphics** [[paper](http://dx.doi.org/10.1109/TVCG.2016.2599030)] · [60]
- `2026` **MMReCoder: Advancing Chart-to-Code Generation with Reinforcement Learning and Self-Correction** [[paper](https://arxiv.org/abs/2604.01600)] · [67]
- `2025` **Improved Iterative Refinement for Chart-to-Code Generation via Structured Instruction** [[paper](https://arxiv.org/abs/2506.14837)] · [79]
- `2026` **VisInteract: Towards Dynamic Interactive Text-to-Visualization under Imperfect Queries** [[paper](https://arxiv.org/abs/2609.15182)] · [81]
- `2025` **ChartMimic: Evaluating LMM’s CrossModal Reasoning Capability via Chart-to-Code Generation** [[paper](https://arxiv.org/abs/2406.09961)] · [83]
- `2024` **MatPlotAgent: Method and Evaluation for LLMBased Agentic Scientific Data Visualization** [[paper](https://arxiv.org/abs/2402.11453)] · [86]
- `2026` **RealChart2Code: Advancing Chart-to-Code Generation with Real Data and Multi-Task Evaluation** [[paper](https://arxiv.org/abs/2603.25804)] · [91]

### Structured graphics and diagrams

- `2024` **DeTikZify: Synthesizing Graphics Programs for Scientific Figures and Sketches with TikZ** [[paper](https://arxiv.org/abs/2405.15306)] · [6]
- `2026` **DrawAI: Agentic Benchmark and Workflow for Making Raster Images Editable** [[paper](https://arxiv.org/abs/2608.00548)] · [8]
- `2020` **Differentiable vector graphics rasterization for editing and learning** [[paper](http://dx.doi.org/10.1145/3414685.3417871)] · [38]
- `2025` **VCode: a Multimodal Coding Benchmark with SVG as Symbolic Visual Representation** [[paper](https://arxiv.org/abs/2511.02778)] · [40]
- `2026` **RefineSVG: Visual Feedback-Driven Reinforcement Learning for Image-to-SVG Generation** [[paper](https://arxiv.org/abs/2607.27699)] · [42]
- `2026` **Imperfect Visual Verification for Code Edition : A Case Study on TikZ** [[paper](https://arxiv.org/abs/2606.15693)] · [57]
- `2026` **VectorGym: A Multi-Task Benchmark for SVG Code Generation, Sketching and Editing** [[paper](https://arxiv.org/abs/2603.29852)] · [58]
- `2025` **StarVector: Generating Scalable Vector Graphics Code from Images and Text** [[paper](https://arxiv.org/abs/2312.11556)] · [59]
- `2026` **LiveFigure: Generating Editable Scientific Illustration with VLM Agents** [[paper](https://arxiv.org/abs/2605.23527)] · [61]
- `2026` **IntroSVG: Learning from Rendering Feedback for Text-to-SVG Generation via an Introspective Generator-Critic Framework** [[paper](https://arxiv.org/abs/2603.09312)] · [69]
- `2026` **OmniDiagram: Advancing Unified Diagram Code Generation via Visual Interrogation Reward** [[paper](https://arxiv.org/abs/2604.05514)] · [84]

### CAD and procedural scenes

- `2024` **Generating CAD Code with Vision-Language Models for 3D Designs** [[paper](https://arxiv.org/abs/2410.05340)] · [4]
- `2026` **CADSmith: Multi-Agent CAD Generation with Programmatic Geometric Validation** [[paper](https://arxiv.org/abs/2603.26512)] · [5]
- `2026` **3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code** [[paper](https://arxiv.org/abs/2606.01057)] · [19]
- `2025` **BlenderGym: Benchmarking Foundational Model Systems for Graphics Editing** [[paper](https://arxiv.org/abs/2504.01786)] · [21]
- `2026` **Thinking in Blender: Staged Executable Inverse Graphics with Vision-Language Models** [[paper](https://arxiv.org/abs/2606.02580)] · [23]
- `2024` **SceneCraft: An LLM Agent for Synthesizing 3D Scene as Blender Code** [[paper](https://arxiv.org/abs/2403.01248)] · [25]
- `2024` **BlenderAlchemy: Editing 3D Graphics with Vision-Language Models** [[paper](https://arxiv.org/abs/2404.17672)] · [26]
- `2020` **ShapeAssembly: Learning to Generate Programs for 3D Shape Structure Synthesis** [[paper](https://arxiv.org/abs/2009.08026)] · [32]
- `2026` **CADReasoner: Iterative Program Editing for CAD Reverse Engineering** [[paper](https://arxiv.org/abs/2603.29847)] · [33]
- `2026` **Procedura: Agentic 3D Modeling with Procedural Control** [[paper](https://arxiv.org/abs/2608.26238)] · [41]
- `2025` **LL3M: Large Language 3D Modelers** [[paper](https://arxiv.org/abs/2508.08228)] · [44]
- `2026` **SceneAssistant: A Visual Feedback Agent for OpenVocabulary 3D Scene Generation** [[paper](https://arxiv.org/abs/2603.12238)] · [46]
- `2025` **CAD-Assistant: Tool-Augmented VLLMs as Generic CAD Task Solvers** [[paper](https://arxiv.org/abs/2412.13810)] · [49]
- `2026` **Textto-CAD Evaluation with CADTests** [[paper](https://arxiv.org/abs/2605.07807)] · [50]
- `2026` **ViSculpt: VisualCentric Agentic Geometry Editing** [[paper](https://arxiv.org/abs/2608.24169)] · [53]
- `2023` **Infinite Photorealistic Worlds using Procedural Generation** [[paper](https://arxiv.org/abs/2306.09310)] · [56]
- `2026` **ArtiCAD: Articulated CAD Assembly Design via Multi-Agent Code Generation** [[paper](https://arxiv.org/abs/2604.10992)] · [62]
- `2026` **Self-Improving CAD Generation Agents with Finite Element Analysis as Feedback** [[paper](https://arxiv.org/abs/2605.17448)] · [65]
- `2024` **3D-GPT: Procedural 3D Modeling with Large Language Models** [[paper](https://arxiv.org/abs/2310.12945)] · [66]
- `2026` **aDSL: Agentic 3D Creation via Joint Agent-Program Design** [[paper](https://arxiv.org/abs/2608.17975)] · [73]
- `2021` **DeepCAD: A Deep Generative Network for Computer-Aided Design Models** [[paper](https://arxiv.org/abs/2105.09492)] · [75]
- `2026` **IterCAD: Iterative Program Repair for CAD Code Generation from Orthographic Views** [[paper](https://arxiv.org/abs/2608.24020)] · [77]
- `2026` **Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning** [[paper](https://arxiv.org/abs/2601.11109)] · [88]
- `2024` **CityX: Controllable Procedural Content Generation for Unbounded 3D Cities** [[paper](https://arxiv.org/abs/2407.17572)] · [93]

### Animation and games

- `2025` **InteractScience: Programmatic and Visually-Grounded Evaluation of Interactive Scientific Demonstration Code Generation** [[paper](https://arxiv.org/abs/2510.09724)] · [9]
- `2026` **GameDevBench: Evaluating Agentic Capabilities Through Game Development** [[paper](https://arxiv.org/abs/2602.11103)] · [12]
- `2026` **Animation2Code: Evaluating Temporal Visual Reasoning in Video-to-Code Generation** [[paper](https://arxiv.org/abs/2606.28593)] · [28]
- `2026` **ManimAgent: Self-Evolving Multimodal Agents for Visual Education** [[paper](https://arxiv.org/abs/2606.30296)] · [30]
- `2026` **OpenGame: Open Agentic Coding for Games** [[paper](https://arxiv.org/abs/2604.18394)] · [31]
- `2026` **See Before You Code: Learning Visual Priors for Spatially Aware Educational Animation Generation** [[paper](https://arxiv.org/abs/2605.15585)] · [39]
- `2026` **GameCraft-Bench: Can Agents Build Playable Games End-to-End in a Real Game Engine? arXiv preprint arXiv:2606.17861, 2026.** [[paper](https://arxiv.org/abs/2606.17861)] · [47]
- `2026` **Training and Agentic Inference Strategies for LLM-based Manim Animation Generation** [[paper](https://arxiv.org/abs/2604.18364)] · [64]

### Documents and design

- `2026` **SeaSlides: Semantic Abstraction Layer for Agentic Slide Generation** [[paper](https://arxiv.org/abs/2608.03298)] · [18]
- `2026` **PosterMELD: Multi-Agent Paper-to-Poster Generation for Controllable Design Diversity with Editable Print-Ready Outputs** [[paper](https://arxiv.org/abs/2608.02218)] · [24]
- `2026` **DesignAsCode: Bridging Structural Editability and Visual Fidelity in Graphic Design Generation** [[paper](https://arxiv.org/abs/2602.17690)] · [43]
- `2025` **PPTArena: A Benchmark for PowerPoint Editing** [[paper](https://arxiv.org/abs/2512.03042)] · [52]
- `2025` **Paper2Poster: Towards Multimodal Poster Automation from Scientific Papers** [[paper](https://arxiv.org/abs/2505.21497)] · [54]
- `2026` **Any2Poster: Any-Source Poster Generation Across Modalities and Domains** [[paper](https://arxiv.org/abs/2606.02915)] · [68]
- `2026` **Editable Visual Design** [[paper](https://arxiv.org/abs/2609.04034)] · [87]
- `2026` **DeepPresenter: Environment-Grounded Reflection for Agentic Presentation Generation** [[paper](https://arxiv.org/abs/2602.22839)] · [95]
- `2026` **SLIDEFORGE: An LLM Agent for Controllable Editing of Slides as Structured Artifacts** [[paper](https://arxiv.org/abs/2609.03109)] · [96]

## Suggested reading routes

- **New to the area:** §2 → §3 → your domain in §6. Start with pix2code [7], Vega-Lite [60], StarVector [59], and Design2Code [63].
- **Building an authoring agent:** §4 → §6. Compare MatPlotAgent [86], BlenderAlchemy [26], CAD-Assistant [49], and WebVIA [80].
- **Training or post-training:** §5 → §4.6. Compare VisCodex [29], MM-ReCoder [67], and IterCAD [77]; distinguish final-program supervision from recovery on imperfect states.
- **Designing an evaluation:** §6.7 → §7. Test requested edits, preserved properties, behavior, observations, and total cost separately.

Citation numbers match the [full paper index](docs/papers.md).

## Research agenda

The survey proposes nine directions: transfer across representations; adaptation to real failures and changing environments; active observation; preservation across edit histories; calibrated verification; adaptive computation; experience consolidation; human-editable controls; and intent negotiation. See [research designs and controls](docs/research-agenda.md).

## Repository contents

```text
README.md / README.zh-CN.md   English overview / 中文介绍
paper/visual-coding-survey.pdf Supplied survey manuscript
assets/taxonomy.png            Figure 2, rendered from the manuscript
docs/papers.md                All 97 bibliography entries, grouped for browsing
docs/benchmarks.md            Task and evidence comparison
docs/research-agenda.md       Nine prospective research directions
data/references.json          Machine-readable bibliography
```

## Scope and provenance

- Based on the supplied 62-page manuscript, `Visual_Coding_Survey___Reference_Aligned_v3-3.pdf`.
- The manuscript describes **96 retained literature records**, plus the long-horizon agent survey [14]: **97 bibliography entries** in total. This is a purposive narrative survey, not an exhaustive systematic review.
- Reference metadata and URLs are transcribed from the PDF. They have not been independently validated against live publisher records. Publication years follow the manuscript, including cases where a preprint identifier and listed year differ.
- The companion source snapshots, evidence-depth annotations, reviewed versions, citation keys, and figure-production ledgers mentioned in Appendix A were not supplied. This repository does not claim to reproduce them.
- No new benchmark runs or independent reproductions are reported. Cross-benchmark scores should not be treated as a common ranking. Research directions are proposals, not demonstrated results.
- The PDF and extracted figure retain their existing rights. No blanket license is granted over cited papers or third-party material.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Corrections should cite primary sources and preserve the distinction between manuscript-derived content and independently checked updates.

## Reference project

The chapter-aligned reading-list structure and companion project-page format were informed by [Awesome Long-Horizon Agents](https://github.com/RUC-NLPIR/Awesome-Long-Horizon-Agents) and its [project website](https://long-horizon-agents.github.io/). The summaries, bibliography, and illustrations here derive from the visual coding manuscript; no reference-site assets or source code are copied.

## Website development

Serve the repository with `python3 -m http.server 8000` and open `http://localhost:8000`. The project website is buildless HTML/CSS/JavaScript and reads the JSON bibliography directly. GitHub Pages serves `main` from the repository root. Update `data/references.json` and `data/navigation.json` together when changing the catalog.
