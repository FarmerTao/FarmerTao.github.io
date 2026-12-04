Within a few weeks in late 2026, two major labs showed that general-purpose large language models can move past reading biology papers and actually design wet-lab-validated protein binders. What struck me most was not just that both succeeded, but that they made nearly opposite architectural bets on what the LLM is supposed to do.

On one side, **OpenAI** argued that frontier reasoning models already hold enough intrinsic protein knowledge to design binders directly. In its November 2026 preprint (*GPT-6 as a Universal Foundation Model for Protein Biology*), GPT-6.2 generated protein structures and sequences from natural-language prompts using general reasoning and Python code alone, without invoking specialized backbone generators such as RFdiffusion. Tested in the wet lab with Onava, 35 of 322 minibinder designs bound their targets across five human proteins (a 10.9% hit rate), alongside functional antibody CDR loop redesigns. At the same time, OpenAI documented a clear "jagged frontier": natural-language steerability and motif scaffolding were strong, while global whole-protein structure prediction still lagged behind dedicated folding networks.

On the other side, **Anthropic** treated the LLM as an autonomous scientific orchestrator. Given a high-level protocol prompt and 24 to 48 hours of cloud compute, Claude (Opus 4.8 and Mythos preview variants) researched each target, chose epitopes, installed and ran external open-source tools including RFdiffusion and AlphaFold/OpenFold, filtered candidates with interface metrics such as ipSAE, and produced final ranked sequences. In blind wet-lab validation with Adaptyv Bio and Twist Bioscience across 1,320 designs spanning 15 targets, Claude achieved a 27% overall binding rate (49% among top-ranked picks, with confirmed binders on 14 of 15 targets). On RBX1, its autonomous single-target run reached a 40% hit rate and a 3.9 nM binder, outperforming a prior human-entered competition baseline (3.7% hit rate, ~45 nM best binder).

These two results draw a clean fault line across AI for biology: **should the LLM act as the molecular generator itself, or should it act as the orchestrator of specialized structural tools?**

<div class="blog-widget" data-widget="paradigm-explorer"></div>

## The Asymmetry Between Generation and Verification

Both paradigms expose a real trade-off rather than a simple winner.

**Direct LLM generation (the OpenAI route)** shines at *intent and controllability*. Protein design in practice is rarely an unconstrained optimization problem. A scientist might want to preserve a human antibody framework, place positively charged residues opposite an acidic epitope patch, avoid an unpaired cysteine, or trade a little predicted affinity for solubility. Expressing those heterogeneous constraints in plain language is natural for a reasoning LLM, whereas encoding each new constraint into a bespoke diffusion model often requires retraining or brittle guidance terms. The weakness is spatial precision: predicting atomic clashes, buried polar groups, and global fold stability purely in text or ad-hoc code remains uneven.

**Tool orchestration (the Anthropic route)** flips the strengths and weaknesses. Dedicated models like RFdiffusion, ProteinMPNN, and AlphaFold already encode 3D geometry and co-folding physics, and Claude removes the painful engineering overhead of wiring containers, choosing hotspots, and babysitting pipelines. The catch is *residue-level opacity*. When a diffusion and inverse-folding batch fails to pack cleanly against a membrane receptor or drifts into aggregation liabilities, an orchestrator can swap templates, change sampling temperatures, or run another sweep, yet it rarely diagnoses and edits the exact biophysical cause at specific sequence positions.

This asymmetry points to a natural third design: **keep the LLM as the sequence designer (closer to OpenAI's bet), while pairing it with a dedicated all-atom folding oracle inside a structured feedback harness.**

## OpenDDE-Harness: Keeping the LLM as the Designer, Turning the Oracle into a Teacher

That middle ground is what we built in [OpenDDE-Harness](https://github.com/aurekaresearch/OpenDDE-Harness) ([technical report](https://www.alphaxiv.org/abs/2611.llm-reasoning-antibody-design-opendde)) during my internship at Aureka Biotechnologies.

Rather than delegating generation to an opaque diffusion backbone or asking an LLM to hallucinate 3D coordinates unaided, OpenDDE-Harness splits responsibility along the exact generation-verification boundary:

1. **The LLM Designer proposes explicit residue edits.** With its weights completely frozen, the LLM proposes constrained CDR sequence designs for VHH, scFv, or paired VH/VL antibodies while honoring fixed framework residues. Every proposal comes with an explicit biophysical hypothesis (for example, introducing an aromatic anchor, extending polar reach for a hydrogen bond, or tuning CDR-H3 net charge to complement an acidic epitope).
2. **OpenDDE evaluates every proposal in 3D.** The execution controller validates sequence constraints and folds the full antibody-antigen complex with [OpenDDE](https://github.com/aurekaresearch/OpenDDE) (now upgraded to the 1B-parameter `OpenDDE-v2` checkpoint). Critically, OpenDDE-Harness rotates fold seeds across cycles and holds out disjoint `post_refold` seeds by default (`fold.rotate_seeds: true`) so an iterative agent cannot overfit a single random seed's noise.
3. **Multi-perspective reflection turns structures into actionable language.** Instead of handing the LLM a bare scalar score, diagnostic skills inspect the predicted complex across three lenses: *interface interactions* (hydrogen bonds, salt bridges, pi-stacking, hydrophobic contacts), *evolutionary lineage* (recurrent mutations across the search tree), and *developability* (humanness, sequence liabilities, aggregation, solubility).
4. **A persistent population database preserves both wins and failures.** Accepted, rejected, and failed designs stay in a structured lineage tree behind paratope and epitope gates, with diversity-preserving parent sampling. The LLM learns across cycles from structured evidence rather than parameter updates, avoiding repeated dead ends and clonal collapse.

Step through the interactive simulator below to see how one antibody lineage evolves across Design, Oracle, and Reflection cycles.

<div class="blog-widget" data-widget="harness-loop"></div>

### What Happened in the Wet Lab

Computational filter pass rates are easy to inflate; wet-lab binding is harder to fake. In the experimental campaign reported in the OpenDDE-Harness technical report, 80 prioritized designs were synthesized and measured by Carterra SPR or BLI across four target-format cohorts. Overall, **38 of 80 designs bound their targets (47.5%)**, spanning both soluble/ectodomain targets and a multi-pass GPCR membrane protein.

<div class="blog-widget" data-widget="cohort-chart"></div>

A caveat worth stating plainly: the wet-lab hit rates across OpenAI (10.9% on 322 minibinders across 5 targets), Anthropic (27% overall / 49% top-ranked across 1,320 binders on 15 targets), and OpenDDE-Harness (47.5% on 80 antibody designs across 4 cohorts) are **not directly comparable as a leaderboard**. Each study tested different target difficulties, molecule formats (de novo minibinders versus framework-constrained antibodies), filtering budgets, and experimental positivity thresholds. What the numbers *do* establish together is that LLM reasoning, whether direct, tool-orchestrated, or oracle-grounded, has crossed from an interesting demo into a practical wet-lab design engine.

## Where This Goes Next

Working across both foundation co-folding models ([OpenDDE v1](https://arxiv.org/abs/2607.03787) and [OpenDDE-v2](https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf)) and agentic harnesses has convinced me that the current split between "direct LLM" and "tool-calling agent" is temporary. Four shifts look most consequential over the next couple of years:

### 1. Merging reasoning models with native all-atom representations

Right now, an LLM designer communicates with a folding oracle through text summaries of a 3D structure. That bottleneck loses fine geometric intuition: exact loop torsion angles, water-mediated contacts, and subtle steric strain. Multimodal protein-language models (such as [Evolla](https://doi.org/10.1101/2025.01.05.630192)) and unified all-atom generative models (such as [ODesign](https://arxiv.org/abs/2510.22304) and OpenDDE-v2) point toward architectures where a reasoning model reads and edits 3D structural tokens directly, while still invoking high-precision physical verifiers when certainty matters.

### 2. Defending against oracle reward hacking

The smarter the LLM agent becomes, the faster it discovers shortcuts in imperfect structural scores. If an agent optimizes a fixed folding seed or a single confidence metric for 50 rounds, it can manufacture sequences that score high in silico and crash in expression or binding assays. Practical design harnesses will need adversarial rigor: rotating fold seeds, cross-checking independent structural models, enforcing developability gates early, and evaluating agents on deterministic experimental-data benchmarks (a direction I have been exploring with [SPR-Bench](https://github.com/FarmerTao/SPR-Bench)).

### 3. Compounding memory across campaigns

Most protein-design agents still start every new target with amnesia. Wet-lab groups do not work that way: medicinal chemists and antibody engineers accumulate intuition about which scaffolds tolerate long CDR-H3 loops, which motifs trigger polyreactivity, and how specific epitope chemistries respond to mutation. Building evidence-linked multimodal memory that retrieves past sequences, structures, and dimer interfaces across campaigns (the idea behind [Protea](https://github.com/FarmerTao/protea)) can turn isolated search runs into cumulative scientific memory without retraining the base LLM every week.

### 4. Closing the recursive wet-lab loop

In silico oracles inevitably saturate. Even a strong folding model only approximates true binding kinetics, expression yield, and non-specific stickiness. In [OpenDDE-v2](https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf), pairing design models with continuous yeast evolution and high-throughput microdroplet screening turns each two-week wet-lab cycle into millions of graded affinity labels that feed the next model update. Combining LLM reasoning harnesses at the front end with high-throughput closed-loop assays at the back end is where protein design stops being one-shot sampling and becomes recursive scientific learning.

---

*If you are working on LLM-guided protein design, agentic scientific harnesses, or evaluation benchmarks, I would be glad to compare notes: [26110890018@m.fudan.edu.cn](mailto:26110890018@m.fudan.edu.cn).*
