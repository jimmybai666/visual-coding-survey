# Benchmarks and evaluation evidence

Adapted from §6.7 and Tables 9–10 of the supplied survey. These are task/evidence comparisons, not reproduced results or a leaderboard.

| Resource | Task | Evidence emphasized | Evaluation implication | References |
| --- | --- | --- | --- | --- |
| Design2Code | Screenshot → webpage | Rendered fidelity, elements, human judgment | Additional UI states need additional tests. | [[63]](https://arxiv.org/abs/2403.03163) |
| MT-Web2Code | Regional reconstruction and modification | In-region change; out-of-region preservation | Make edit scope explicit. | [[37]](https://arxiv.org/abs/2608.03474) |
| InteractWeb-Bench / FronTalk | Interactive / conversational requirements | Actions, requirement checks, exploratory use | Test behavior beyond the first page. | [[72]](https://arxiv.org/abs/2604.27419), [[76]](https://arxiv.org/abs/2601.04203) |
| ChartMimic / RealChart2Code | Figure, instruction, data → chart code | Reconstruction, customization, data, refinement | Separate visual style from data validity. | [[83]](https://arxiv.org/abs/2406.09961), [[91]](https://arxiv.org/abs/2603.25804) |
| ChartEditBench / VisEditBench | Stateful chart editing and repair | Visual quality and edit-specific outcomes | Retain predecessor states and failed edits. | [[34]](https://arxiv.org/abs/2602.15758), [[55]](https://arxiv.org/abs/2608.10408) |
| SciVisAgentBench | Scientific visualization workflows | Execution, visual, rule-based, case-specific checks | Validate the computational workflow. | [[2]](https://arxiv.org/abs/2603.29139) |
| VectorGym / DrawAI | SVG tasks; editable reconstruction | Visual quality, semantics, structure | Check the delivered object model. | [[58]](https://arxiv.org/abs/2603.29852), [[8]](https://arxiv.org/abs/2608.00548) |
| CADTestBench (CADTests) | CAD programs and executable tests | B-rep properties, mutations, transformations | Test geometric obligations. | [[50]](https://arxiv.org/abs/2605.07807) |
| BlenderGym / 3DCodeBench | Graphics editing; procedural 3D | Renderability, views, geometry, compute allocation | Report observation and execution budgets. | [[21]](https://arxiv.org/abs/2504.01786), [[19]](https://arxiv.org/abs/2606.01057) |
| Animation2Code | Video → animation code | Appearance and temporal correspondence | Specify temporal sampling. | [[28]](https://arxiv.org/abs/2606.28593) |
| GameDevBench / GameCraft-Bench | Project changes and game generation | Assets, engine execution, gameplay evidence | Build success does not establish working mechanics. | [[12]](https://arxiv.org/abs/2602.11103), [[47]](https://arxiv.org/abs/2606.17861) |
| PPTArena / PosterMELD | Slide editing; poster generation | Structural change, visual quality, delivery readiness | Assess continued human editing. | [[52]](https://arxiv.org/abs/2512.03042), [[24]](https://arxiv.org/abs/2608.02218) |
| ArtifactsBench / Omni-I2C | Cross-domain artifacts | Staged visual; perceptual and symbolic evidence | Retain domain-specific checks. | [[90]](https://arxiv.org/abs/2507.04952), [[97]](https://arxiv.org/abs/2603.17508) |

## Reporting a useful comparison

Report the delivered object (source, native project, rendering, or executable bundle), permitted operations, observation protocol, model and runtime budgets, and failure handling. Separate construction, controlled editing, and behavior. Do not average scores from unrelated benchmarks into a common scale.
