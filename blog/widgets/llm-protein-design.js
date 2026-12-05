(function () {
  "use strict";

  window.BLOG_WIDGETS = window.BLOG_WIDGETS || {};

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* =========================================================================
     Widget 1: Paradigm Explorer (OpenAI vs Anthropic vs OpenDDE-Harness)
     ========================================================================= */
  var PARADIGMS = [
    {
      id: "openai",
      tab: { en: "OpenAI · Intrinsic LLM", zh: "OpenAI · 模型内生能力" },
      subtitle: {
        en: "GPT-6.2 generates backbones or sequences via reasoning & code, filtered by specialized co-folding models (Nov 2026)",
        zh: "GPT-6.2 依靠通用推理与 Python 代码直接生成骨架或序列，再经专用协同折叠模型过滤（2026 年 11 月）"
      },
      generator: {
        en: "GPT-6.2 writes Python code for 3D backbones (replacing RFdiffusion) OR designs sequences directly (replacing ProteinMPNN/AbMPNN)",
        zh: "GPT-6.2 编写 Python 代码生成 3D 骨架（替代 RFdiffusion），或在独立实验中直接做序列逆折叠与抗体改造（替代 ProteinMPNN/AbMPNN）"
      },
      verifier: {
        en: "Post-hoc specialized ensemble (ESMFold2 + Boltz-2 + OpenDDE; ≥2/3 pass); global monomer folding remains weak (TM-score 0.26–0.38 vs. 0.93)",
        zh: "后置专用三模型集成筛选（ESMFold2 + Boltz-2 + OpenDDE，≥2/3 通过）；单靠序列的全局单体折叠仍较弱（TM-score 0.26–0.38 vs. 0.93）"
      },
      strength: {
        en: "Natural-language steerability (exact helix/strand counts, hotspot burial, ~50% CDR divergence) without retraining conditioning heads",
        zh: "自然语言可控性极强（精确指定螺旋/折叠数、表位包埋或 50% CDR 差异度），无需重训专用条件头"
      },
      bottleneck: {
        en: "Not yet zero-shot end-to-end: de novo backbones still used SolubleMPNN + specialized folding filters outside the generation loop",
        zh: "尚未零工具端到端闭环：从头骨架实验仍需下游 SolubleMPNN 补序列，且折叠验证位于生成循环之外"
      },
      wetlab: {
        en: "Wet lab (Onava AI, BLI): 35/322 de novo minibinders bound across 5 targets (10.9%, best 1.21 nM on IL-17A); 14/107 (13.1%) on unpublished GPT-6.2 backbones; 128/182 (70.3%) VHH & 179/272 (65.8%) clinical mAb HCDR redesigns.",
        zh: "湿实验（Onava AI，BLI）：5 靶点从头迷你蛋白 35/322 结合（10.9%，IL-17A 最佳 1.21 nM）；未公开自生成骨架逆折叠 14/107（13.1%）；IL-4Rα VHH 128/182（70.3%）及临床单抗 HCDR 改造 179/272（65.8%）。"
      },
      sources: [
        { label: { en: "OpenAI blog (Nov 24, 2026)", zh: "OpenAI 官方博客（2026-11-24）" }, url: "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/" },
        { label: { en: "Preprint PDF", zh: "预印本 PDF" }, url: "https://cdn.openai.com/pdf/gpt-6-a-universal-foundation-model-for-protein-biology.pdf" }
      ],
      nodes: [
        { x: 16, y: 54, w: 126, h: 72, label: { en: "Prompt &\nConstraints", zh: "自然语言\n设计约束" }, tone: "soft" },
        { x: 180, y: 40, w: 206, h: 100, label: { en: "GPT-6.2 Reasoning + Code\nIntrinsic Backbone Design\nor Sequence Inverse Folding", zh: "GPT-6.2 推理 + 代码\n内生三维骨架生成 或\n序列逆折叠 / 抗体改造" }, tone: "accent" },
        { x: 424, y: 44, w: 240, h: 92, label: { en: "Post-Hoc Screening\nESMFold2 · Boltz-2 · OpenDDE\n(+ SolubleMPNN for backbones)", zh: "后置筛选与辅助\nESMFold2 · Boltz-2 · OpenDDE\n（骨架实验配 SolubleMPNN）" }, tone: "ink" }
      ],
      arrows: [
        { d: "M142 90 H176", accent: false },
        { d: "M386 90 H420", accent: true }
      ],
      loopPath: null,
      loopLabel: null
    },
    {
      id: "anthropic",
      tab: { en: "Anthropic · Tool Orchestrator", zh: "Anthropic · 工具编排" },
      subtitle: {
        en: "Claude Science autonomously builds and runs open-source design & co-folding pipelines (Aug & Sep 2026)",
        zh: "Claude Science 自主搭建并编排开源蛋白设计与协同折叠工具链（2026 年 8 月与 9 月）"
      },
      generator: {
        en: "10 open-source generators (PXDesign, RFdiffusion3, Genie 3, FreeBindCraft, BoltzGen, RFdiffusion, Proteina-Complexa...) + SolubleMPNN",
        zh: "自主调度 10 种开源生成器（PXDesign、RFdiffusion3、Genie 3、FreeBindCraft、BoltzGen、RFdiffusion 等）与 SolubleMPNN"
      },
      verifier: {
        en: "ESMFold2, ESMFold2-Fast & Protenix v2 ensemble ranked by 4:1 ipSAE_min + sc-DockQ (AF3 weights, Rosetta & ESM3 excluded on license grounds)",
        zh: "ESMFold2、ESMFold2-Fast 与 Protenix v2 集成（4:1 加权 ipSAE_min 与 sc-DockQ；AF3 权重、Rosetta 与 ESM3 因许可排除）"
      },
      strength: {
        en: "End-to-end autonomy (target research, epitopes, containers, optimization); Sep 2026 FlashPairformer kernels cut GPU hours ~100× (~$150/target)",
        zh: "端到端高度自主（调研、选表位、建容器与优化）；9 月 FlashPairformer 算子优化将算力压低约 100 倍（每靶点约 150 美元）"
      },
      bottleneck: {
        en: "Generation is outsourced to external diffusion/MPNN models via prompts; co-folding scores still fail to flag hard targets like MBP (0/90) or BBF-14",
        zh: "分子生成外包给外部扩散/逆折叠工具且流程封装在提示词内；协同折叠打分仍难以预警 MBP（0/90）等困难靶点"
      },
      wetlab: {
        en: "Wet lab (Adaptyv Bio & Twist, blind): 354/1,320 bound across 14/15 targets (26.8% overall; 35.1% single-target Mythos Preview; 49% rank-1); RBX1 hit 40% & 3.9 nM (vs. 3.7% & 45 nM competition winner).",
        zh: "湿实验（Adaptyv Bio 与 Twist 双盲）：15 靶点 1,320 条中 354 条结合（26.8%，14/15 靶点阳性；单靶点 35.1%；rank-1 达 49%）；RBX1 命中 40% 与 3.9 nM（竞赛冠军 3.7%、45 nM）。"
      },
      sources: [
        { label: { en: "Aug 18 blog", zh: "8 月 18 日博客" }, url: "https://www.anthropic.com/research/Claude-accelerates-protein-design" },
        { label: { en: "Report PDF", zh: "技术报告 PDF" }, url: "https://assets.claude.com/30bf50e22a01388bb29bf077ee3f244531594b7a.pdf" },
        { label: { en: "Sep 17 uplift blog", zh: "9 月 17 日加速博客" }, url: "https://www.anthropic.com/research/claude-uplifts-biomolecular-modeling" }
      ],
      nodes: [
        { x: 14, y: 48, w: 150, h: 84, label: { en: "Claude Orchestrator\nProtocol Prompt\n(Research & Epitope)", zh: "Claude 编排总控\n协议提示词驱动\n（靶点调研与选表位）" }, tone: "accent" },
        { x: 200, y: 14, w: 222, h: 66, label: { en: "10 Open Generators + MPNN\nPXDesign · RFdiff3 · Genie 3 ·\nBoltzGen + SolubleMPNN", zh: "10 种开源生成器 + MPNN\nPXDesign · RFdiff3 · Genie 3 ·\nBoltzGen + SolubleMPNN" }, tone: "soft" },
        { x: 200, y: 102, w: 222, h: 66, label: { en: "Co-Folding Ensemble\nESMFold2 · ESMFold2-Fast ·\nProtenix v2 (ipSAE + sc-DockQ)", zh: "协同折叠集成筛选\nESMFold2 · ESMFold2-Fast ·\nProtenix v2（ipSAE + sc-DockQ）" }, tone: "soft" },
        { x: 458, y: 48, w: 208, h: 84, label: { en: "In Silico Optimization\n& 30 Ranked Binders\n(24–48h Cloud GPUs)", zh: "多轮计算优化与排序\n交付 30 条从头结合体\n（24–48h 云端 GPU）" }, tone: "ink" }
      ],
      arrows: [
        { d: "M164 74 C182 74 182 47 196 47", accent: true },
        { d: "M164 106 C182 106 182 135 196 135", accent: false },
        { d: "M311 80 V98", accent: false },
        { d: "M422 135 C440 135 440 90 454 90", accent: true }
      ],
      loopPath: null,
      loopLabel: null
    },
    {
      id: "harness",
      tab: { en: "OpenDDE-Harness · Reasoning + Oracle", zh: "OpenDDE-Harness · 推理+验证闭环" },
      subtitle: {
        en: "Frozen-parameter LLM designer inside a typed, auditable control loop with OpenDDE structural reflection",
        zh: "固定参数 LLM 设计师嵌入类型化、可审计控制闭环，以 OpenDDE 作为逐轮交互的结构老师"
      },
      generator: {
        en: "Frozen LLM directly proposes typed CDR edits (full CDR redesign & local mutation) with biophysical rationales under locked frameworks",
        zh: "冻结权重的 LLM 直接在锁定骨架约束下提出类型化 CDR 修改（全 CDR 重设计与局部突变），附带生物物理假设"
      },
      verifier: {
        en: "OpenDDE all-atom complex folding (now 1B OpenDDE-v2) with per-cycle seed rotation & disjoint held-out post_refold gates",
        zh: "OpenDDE 全原子复合物折叠（现已升级 10 亿参数 OpenDDE-v2），配合轮换随机种子与隔离 post_refold 复验防刷分"
      },
      strength: {
        en: "Residue-level reasoning + 3D structural reflection + failure-aware lineage graph usable for long-horizon agent training",
        zh: "兼具残基级因果推理、多视角三维反思与保留失败记录的谱系图谱，轨迹可直接用于长程智能体训练"
      },
      bottleneck: {
        en: "Bounded by folding oracle fidelity & text-summarized 3D diagnostics; experimental validation still needed beyond surrogate scores",
        zh: "上限仍受限于折叠 Oracle 代理精度及三维结构文本诊断的信息压缩，最终仍需湿实验确认"
      },
      wetlab: {
        en: "Wet lab (Carterra SPR / BLI): 38/80 synthesized antibodies bound (47.5%) across RAGE (17/20, 540 pM), TfR1 (11/20, 380 nM), CXCR4 VHH (6/20, 4.5 nM) & CXCR4 mAb (4/20, 68 nM).",
        zh: "湿实验（Carterra SPR / BLI）：80 条合成抗体中 38 条结合（47.5%），覆盖 RAGE（17/20，540 pM）、TfR1（11/20，380 nM）、CXCR4 VHH（6/20，4.5 nM）与 CXCR4 mAb（4/20，68 nM）。"
      },
      sources: [
        { label: { en: "alphaXiv report", zh: "alphaXiv 技术报告" }, url: "https://www.alphaxiv.org/abs/2611.llm-reasoning-antibody-design-opendde" },
        { label: { en: "PDF", zh: "报告 PDF" }, url: "https://github.com/aurekaresearch/OpenDDE-Harness/blob/main/docs/assets/OpenDDE_harness_tech_report.pdf" },
        { label: { en: "GitHub", zh: "GitHub 仓库" }, url: "https://github.com/aurekaresearch/OpenDDE-Harness" }
      ],
      nodes: [
        { x: 18, y: 22, w: 178, h: 72, label: { en: "LLM Designer\nTyped CDR Proposals\n(Redesign / Mutate)", zh: "LLM 设计师\n类型化 CDR 提案\n（重设计 / 局部突变）" }, tone: "accent" },
        { x: 248, y: 22, w: 184, h: 72, label: { en: "OpenDDE Oracle\nAll-Atom 3D Fold\n+ Seed-Rotated Gates", zh: "OpenDDE Oracle\n全原子 3D 复合物折叠\n+ 轮换种子门控" }, tone: "ink" },
        { x: 484, y: 22, w: 178, h: 72, label: { en: "Multi-Perspective\nReflector\n(Interact / Evol / Dev)", zh: "多视角反思器\n结构互作 / 演化谱系\n/ 成药性诊断" }, tone: "soft" }
      ],
      arrows: [
        { d: "M196 58 H244", accent: true },
        { d: "M432 58 H480", accent: true }
      ],
      loopPath: "M573 94 V146 C573 156 565 162 555 162 H125 C115 162 107 156 107 146 V98",
      loopLabel: {
        en: "Population Graph · Lineage Tree · Persistent Memory (No Weight Updates)",
        zh: "种群图谱 · 演化谱系树 · 持久化证据记忆（无需微调权重）"
      }
    }
  ];

  function renderDiagramSvg(item, lang) {
    var defs =
      '<defs>' +
      '<marker id="bw-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#8C8375"/></marker>' +
      '<marker id="bw-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#B85636"/></marker>' +
      "</defs>";

    var arrowsHtml = item.arrows
      .map(function (a) {
        return (
          '<path d="' +
          a.d +
          '" fill="none" stroke="' +
          (a.accent ? "#B85636" : "#8C8375") +
          '" stroke-width="2" stroke-linecap="round" marker-end="url(#' +
          (a.accent ? "bw-arr-acc" : "bw-arr-muted") +
          ')"' +
          (a.accent ? ' class="bw-flow-line"' : "") +
          "/>"
        );
      })
      .join("");

    var loopHtml = "";
    if (item.loopPath) {
      loopHtml =
        '<path d="' +
        item.loopPath +
        '" fill="none" stroke="#B85636" stroke-width="2" stroke-dasharray="5 5" class="bw-loop-line" marker-end="url(#bw-arr-acc)"/>' +
        '<rect x="152" y="147" width="376" height="28" rx="14" fill="#FAF8F2" stroke="#E4DCCB" stroke-width="1"/>' +
        '<text x="340" y="165" text-anchor="middle" font-size="11.2" font-weight="600" fill="#6B655B">' +
        esc(item.loopLabel[lang] || item.loopLabel.en) +
        "</text>";
    }

    var nodesHtml = item.nodes
      .map(function (n) {
        var fill = n.tone === "ink" ? "#1F1D1A" : n.tone === "accent" ? "#FFFDF9" : "#F3EFE6";
        var stroke = n.tone === "accent" ? "#B85636" : n.tone === "ink" ? "#1F1D1A" : "#DDD5C5";
        var sw = n.tone === "accent" ? "2" : "1.2";
        var textColor = n.tone === "ink" ? "#FAF8F2" : "#1F1D1A";
        var lines = String(n.label[lang] || n.label.en).split("\n");
        var cx = n.x + n.w / 2;
        var stepY = lines.length >= 3 ? 15.5 : 17;
        var baseY = n.y + n.h / 2 - ((lines.length - 1) * stepY) / 2 + 4;
        var tspans = lines
          .map(function (line, idx) {
            return (
              '<text x="' +
              cx +
              '" y="' +
              (baseY + idx * stepY).toFixed(1) +
              '" text-anchor="middle" font-size="' +
              (idx === 0 ? "12.2" : "10.8") +
              '" font-weight="' +
              (idx === 0 ? "600" : "500") +
              '" fill="' +
              (idx === 0 ? textColor : n.tone === "ink" ? "#D9D2C5" : "#6B655B") +
              '">' +
              esc(line) +
              "</text>"
            );
          })
          .join("");

        return (
          '<rect x="' +
          n.x +
          '" y="' +
          n.y +
          '" width="' +
          n.w +
          '" height="' +
          n.h +
          '" rx="10" fill="' +
          fill +
          '" stroke="' +
          stroke +
          '" stroke-width="' +
          sw +
          '"/>' +
          tspans
        );
      })
      .join("");

    return (
      '<svg class="bw-diagram-svg" viewBox="0 0 680 186" role="img" aria-label="' +
      esc(item.tab[lang] || item.tab.en) +
      '">' +
      defs +
      arrowsHtml +
      loopHtml +
      nodesHtml +
      "</svg>"
    );
  }

  function mountParadigmExplorer(container, lang) {
    var activeId = "openai";
    var labels =
      lang === "zh"
        ? {
            kicker: "交互对比 · 三条技术路线架构",
            gen: "分子生成机制",
            ver: "三维结构验证",
            str: "核心优势",
            lim: "主要瓶颈",
            src: "原始出处：",
            caveat: "注：三项研究的靶点、分子形式（从头迷你结合蛋白 vs. 固定骨架抗体）与实验阈值不同，湿实验命中率不可作横向排名。"
          }
        : {
            kicker: "Interactive Architecture Comparator",
            gen: "Molecular generator",
            ver: "3D verification",
            str: "Core strength",
            lim: "Primary bottleneck",
            src: "Primary sources: ",
            caveat: "Note: Target sets, molecular formats (de novo minibinders vs. framework-constrained antibodies), and assay thresholds differ; hit rates are not leaderboard rankings."
          };

    function render() {
      var item =
        PARADIGMS.filter(function (p) {
          return p.id === activeId;
        })[0] || PARADIGMS[0];

      var tabs = PARADIGMS.map(function (p) {
        var on = p.id === activeId;
        return (
          '<button type="button" class="bw-tab" data-pid="' +
          p.id +
          '" aria-pressed="' +
          (on ? "true" : "false") +
          '">' +
          esc(p.tab[lang] || p.tab.en) +
          "</button>"
        );
      }).join("");

      var sourcesHtml = "";
      if (item.sources && item.sources.length) {
        sourcesHtml =
          '<p class="bw-sources">' +
          esc(labels.src) +
          item.sources
            .map(function (s) {
              return (
                '<a href="' +
                esc(s.url) +
                '" target="_blank" rel="noopener noreferrer">' +
                esc(s.label[lang] || s.label.en) +
                "</a>"
              );
            })
            .join(" · ") +
          "</p>";
      }

      container.innerHTML =
        '<div class="bw-card">' +
        '<div class="bw-top">' +
        '<div class="bw-kicker">' +
        esc(labels.kicker) +
        "</div>" +
        '<div class="bw-tabs" role="group">' +
        tabs +
        "</div>" +
        "</div>" +
        '<p class="bw-sub">' +
        esc(item.subtitle[lang] || item.subtitle.en) +
        "</p>" +
        '<div class="bw-stage">' +
        renderDiagramSvg(item, lang) +
        "</div>" +
        '<div class="bw-grid">' +
        '<div class="bw-cell"><span class="bw-cell-k">' +
        esc(labels.gen) +
        '</span><p class="bw-cell-v">' +
        esc(item.generator[lang] || item.generator.en) +
        "</p></div>" +
        '<div class="bw-cell"><span class="bw-cell-k">' +
        esc(labels.ver) +
        '</span><p class="bw-cell-v">' +
        esc(item.verifier[lang] || item.verifier.en) +
        "</p></div>" +
        '<div class="bw-cell"><span class="bw-cell-k">' +
        esc(labels.str) +
        '</span><p class="bw-cell-v">' +
        esc(item.strength[lang] || item.strength.en) +
        "</p></div>" +
        '<div class="bw-cell"><span class="bw-cell-k">' +
        esc(labels.lim) +
        '</span><p class="bw-cell-v">' +
        esc(item.bottleneck[lang] || item.bottleneck.en) +
        "</p></div>" +
        "</div>" +
        '<div class="bw-foot">' +
        '<p class="bw-wetlab">' +
        esc(item.wetlab[lang] || item.wetlab.en) +
        "</p>" +
        sourcesHtml +
        '<p class="bw-caveat">' +
        esc(labels.caveat) +
        "</p>" +
        "</div>" +
        "</div>";
    }

    container.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-pid]");
      if (!btn) return;
      activeId = btn.getAttribute("data-pid");
      render();
    });

    render();
  }

  /* =========================================================================
     Widget 2: OpenDDE-Harness Interactive Design–Oracle–Reflection Simulator
     ========================================================================= */
  var BASE_SEQ = ["D", "G", "S", "Y", "G", "S", "D", "Y", "D", "F", "A", "S", "D", "Y"];
  var RES_NUMS = [98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111];

  var CYCLES = [
    {
      step: 0,
      label: { en: "Cycle 0 · Seed", zh: "第 0 轮 · 初始种子" },
      seq: ["D", "G", "S", "Y", "G", "S", "D", "Y", "D", "F", "A", "S", "D", "Y"],
      mutated: {},
      designer: {
        en: "Start from a valid human VHH/VH framework with an unoptimized CDR-H3 scaffold opposite the target's acidic epitope patch.",
        zh: "从合规的人源抗体骨架出发，面向靶点表面的酸性表位区域生成初始 CDR-H3 候选序列。"
      },
      reflectorSkill: "interaction-analysis",
      reflector: {
        en: "OpenDDE co-fold shows weak burial at the paratope: only 3 hydrogen bonds, 0 salt bridges, and 0 pi-stacking contacts. Electrostatic repulsion near Asp98/Asp110.",
        zh: "OpenDDE 复合物预测显示界面埋藏不足：仅 3 条氢键、0 个盐桥、0 个 π–π 堆积；Asp98 与 Asp110 附近存在静电排斥。"
      },
      gate: { en: "Epitope gate: weak · keep as root", zh: "表位门控：偏弱 · 作为演化根节点保留" },
      gateTone: "warn",
      metrics: { iptm: 0.56, hbonds: 3, salts: 0, dev: 74 },
      treeNodes: [
        { id: "r", x: 34, y: 54, s: "active" },
        { id: "c1a", x: 102, y: 28, s: "future" },
        { id: "c1b", x: 102, y: 80, s: "future" },
        { id: "c2a", x: 170, y: 20, s: "future" },
        { id: "c2b", x: 170, y: 58, s: "future" },
        { id: "c3a", x: 238, y: 40, s: "future" }
      ]
    },
    {
      step: 1,
      label: { en: "Cycle 1 · Charge & Anchor", zh: "第 1 轮 · 电荷互补与锚点" },
      seq: ["W", "G", "S", "Y", "G", "S", "D", "Y", "D", "F", "A", "S", "K", "Y"],
      mutated: {
        0: { en: "D98W: replaces repulsive Asp with Trp aromatic anchor into pocket.", zh: "D98W：将排斥性天冬氨酸替换为色氨酸，插入疏水口袋形成芳香族锚点。" },
        12: { en: "D110K: flips H3 charge to complement the target's acidic patch.", zh: "D110K：反转 CDR-H3 局部电荷，与靶点酸性区域形成静电互补。" }
      },
      designer: {
        en: "Introduce an aromatic anchor (D98W) and flip C-terminal charge (D110K) to eliminate electrostatic repulsion and form a direct salt bridge.",
        zh: "引入芳香族锚点（D98W）并反转末端电荷（D110K），消除静电排斥并尝试建立直接盐桥。"
      },
      reflectorSkill: "interaction-analysis",
      reflector: {
        en: "Interface jumps to 6 H-bonds and 1 salt bridge, with clear Trp98 aromatic contact. However, a small hydrophobic cavity remains around position 104.",
        zh: "界面跃升至 6 条氢键与 1 个盐桥，Trp98 形成稳定芳香接触；但 104 位附近仍残留疏水空腔，堆积尚不紧密。"
      },
      gate: { en: "Paratope & epitope gates: PASS", zh: "Paratope 与 Epitope 双门控：通过" },
      gateTone: "ok",
      metrics: { iptm: 0.74, hbonds: 6, salts: 1, dev: 78 },
      treeNodes: [
        { id: "r", x: 34, y: 54, s: "done" },
        { id: "c1a", x: 102, y: 28, s: "active" },
        { id: "c1b", x: 102, y: 80, s: "rejected" },
        { id: "c2a", x: 170, y: 20, s: "future" },
        { id: "c2b", x: 170, y: 58, s: "future" },
        { id: "c3a", x: 238, y: 40, s: "future" }
      ]
    },
    {
      step: 2,
      label: { en: "Cycle 2 · Packing & Reach", zh: "第 2 轮 · 疏水堆积与极性延伸" },
      seq: ["W", "G", "S", "Y", "G", "S", "L", "Y", "Q", "F", "A", "S", "K", "Y"],
      mutated: {
        0: { en: "D98W (retained): conserved aromatic anchor across elite lineage.", zh: "D98W（保留）：优势谱系中的保守芳香族锚点。" },
        6: { en: "D104L: fills the hydrophobic contour flagged in Cycle 1.", zh: "D104L：填补第 1 轮反思指出的疏水界面空腔。" },
        8: { en: "D106Q: adds polar side-chain reach for two extra H-bonds.", zh: "D106Q：延伸极性侧链，与表位形成额外氢键网络。" },
        12: { en: "D110K (retained): maintains salt bridge to acidic epitope.", zh: "D110K（保留）：维持与酸性表位的盐桥作用。" }
      },
      designer: {
        en: "Keep D98W and D110K from the winning parent; add D104L for hydrophobic contour packing and D106Q for polar reach across the interface.",
        zh: "保留优势父代的 D98W 与 D110K，新增 D104L 优化疏水贴合，并以 D106Q 延伸极性侧链补足氢键。"
      },
      reflectorSkill: "evolutionary-analysis",
      reflector: {
        en: "Lineage analysis confirms D98W + D110K as recurrent positive signals; H-bonds reach 8 with 1 salt bridge and tight core packing. Flagged to verify solubility & held-out fold seeds.",
        zh: "演化树分析确认 D98W + D110K 为高频正向突变；氢键提升至 8 条且核心堆积紧密。下一步需校验溶解度与隔离随机种子复折。"
      },
      gate: { en: "Elite lineage · seed rotation PASS", zh: "进入优势谱系 · 种子轮换复检通过" },
      gateTone: "ok",
      metrics: { iptm: 0.86, hbonds: 8, salts: 1, dev: 81 },
      treeNodes: [
        { id: "r", x: 34, y: 54, s: "done" },
        { id: "c1a", x: 102, y: 28, s: "done" },
        { id: "c1b", x: 102, y: 80, s: "rejected" },
        { id: "c2a", x: 170, y: 20, s: "rejected" },
        { id: "c2b", x: 170, y: 58, s: "active" },
        { id: "c3a", x: 238, y: 40, s: "future" }
      ]
    },
    {
      step: 3,
      label: { en: "Cycle 3 · Developability Gate", zh: "第 3 轮 · 成药性与隔离复验" },
      seq: ["W", "G", "S", "Y", "R", "S", "L", "Y", "Q", "F", "A", "S", "K", "Y"],
      mutated: {
        0: { en: "D98W (retained): core aromatic anchor.", zh: "D98W（保留）：核心芳香族锚点。" },
        4: { en: "G102R: improves surface solubility & adds an extra H-bond without steric clash.", zh: "G102R：改善表面溶解度与电荷分布，同时无位阻地增加一条界面氢键。" },
        6: { en: "D104L (retained): tight hydrophobic packing.", zh: "D104L（保留）：紧密疏水堆积。" },
        8: { en: "D106Q (retained): polar H-bond reach.", zh: "D106Q（保留）：极性氢键延伸。" },
        12: { en: "D110K (retained): electrostatic complement.", zh: "D110K（保留）：静电互补盐桥。" }
      },
      designer: {
        en: "Refine surface polarity with G102R to boost solubility and lower aggregation propensity while preserving the validated D98W/D104L/D106Q/D110K binding motif.",
        zh: "在锁定已验证的 D98W/D104L/D106Q/D110K 结合基序基础上，以 G102R 微调表面极性，提升溶解度并降低聚集风险。"
      },
      reflectorSkill: "developability + post_refold",
      reflector: {
        en: "Passes disjoint held-out post_refold seeds (rules out single-seed overfitting), clears humanness/liability checks, and is prioritized for wet-lab SPR/BLI synthesis.",
        zh: "通过完全隔离的 held-out post_refold 随机种子复折（排除单种子刷分），通过人源化与序列风险筛查，进入湿实验 SPR/BLI 合成队列。"
      },
      gate: { en: "Held-out refold + developability: READY FOR WET LAB", zh: "隔离复折 + 成药性门控全部通过 · 推荐湿实验合成" },
      gateTone: "ready",
      metrics: { iptm: 0.91, hbonds: 9, salts: 2, dev: 90 },
      treeNodes: [
        { id: "r", x: 34, y: 54, s: "done" },
        { id: "c1a", x: 102, y: 28, s: "done" },
        { id: "c1b", x: 102, y: 80, s: "rejected" },
        { id: "c2a", x: 170, y: 20, s: "rejected" },
        { id: "c2b", x: 170, y: 58, s: "done" },
        { id: "c3a", x: 238, y: 40, s: "active" }
      ]
    }
  ];

  var TREE_EDGES = [
    ["r", "c1a"],
    ["r", "c1b"],
    ["c1a", "c2a"],
    ["c1a", "c2b"],
    ["c2b", "c3a"]
  ];

  function mountHarnessLoop(container, lang) {
    var step = 0;
    var selectedRes = null;
    var playTimer = null;

    var L =
      lang === "zh"
        ? {
            kicker: "交互演示 · OpenDDE-Harness 闭环演化",
            play: "自动播放",
            pause: "暂停",
            seqTitle: "CDR-H3 序列演变（点击高亮残基查看设计意图）",
            seqHint: "悬停或点击赤陶色突变位点，查看该残基背后的生物物理假设。",
            designer: "LLM 设计师推理",
            reflector: "Reflector 诊断反馈",
            metrics: "结构与成药性轨迹",
            lineage: "演化种群谱系树",
            legendActive: "当前候选",
            legendRej: "失败/淘汰记录",
            iptm: "ipTM 置信度",
            hbonds: "界面氢键",
            salts: "界面盐桥",
            dev: "成药性评分",
            note: "说明：以上序列突变与轮次轨迹基于 OpenDDE-Harness 论文 Figure 2 机制构建，用于直观演示闭环工作原理。"
          }
        : {
            kicker: "Interactive Walkthrough · OpenDDE-Harness Loop",
            play: "Auto-play",
            pause: "Pause",
            seqTitle: "CDR-H3 sequence evolution (click highlighted residues)",
            seqHint: "Click any terracotta residue tile to inspect the biophysical hypothesis behind that mutation.",
            designer: "LLM Designer hypothesis",
            reflector: "Reflector diagnosis",
            metrics: "Structural & developability trajectory",
            lineage: "Evolutionary population tree",
            legendActive: "Active elite",
            legendRej: "Preserved failure",
            iptm: "ipTM",
            hbonds: "H-bonds",
            salts: "Salt bridges",
            dev: "Developability",
            note: "Illustrative mechanism walkthrough adapted from OpenDDE-Harness Figure 2 to demonstrate how design, oracle folding, and reflection interact."
          };

    function stopPlay() {
      if (playTimer !== null) {
        window.clearInterval(playTimer);
        playTimer = null;
      }
    }

    function renderTree(nodes) {
      var byId = {};
      nodes.forEach(function (n) {
        byId[n.id] = n;
      });
      var edges = TREE_EDGES.map(function (pair) {
        var a = byId[pair[0]];
        var b = byId[pair[1]];
        var active = b.s === "active" || b.s === "done";
        var future = b.s === "future";
        return (
          '<line x1="' +
          a.x +
          '" y1="' +
          a.y +
          '" x2="' +
          b.x +
          '" y2="' +
          b.y +
          '" stroke="' +
          (future ? "#E6DFCE" : active ? "#1F1D1A" : "#C9C0B0") +
          '" stroke-width="' +
          (active ? "2" : "1.4") +
          '" stroke-dasharray="' +
          (b.s === "rejected" || future ? "3 3" : "none") +
          '"/>'
        );
      }).join("");

      var circles = nodes
        .map(function (n) {
          if (n.s === "active") {
            return (
              '<circle cx="' +
              n.x +
              '" cy="' +
              n.y +
              '" r="11" fill="#B85636" fill-opacity="0.18"/>' +
              '<circle cx="' +
              n.x +
              '" cy="' +
              n.y +
              '" r="6" fill="#B85636" stroke="#FAF8F2" stroke-width="1.6"/>'
            );
          }
          if (n.s === "done") {
            return '<circle cx="' + n.x + '" cy="' + n.y + '" r="5.2" fill="#1F1D1A"/>';
          }
          if (n.s === "rejected") {
            return (
              '<circle cx="' +
              n.x +
              '" cy="' +
              n.y +
              '" r="5" fill="#FAF8F2" stroke="#B6AC9B" stroke-width="1.6"/>' +
              '<path d="M' +
              (n.x - 2.3) +
              " " +
              (n.y - 2.3) +
              " L" +
              (n.x + 2.3) +
              " " +
              (n.y + 2.3) +
              " M" +
              (n.x + 2.3) +
              " " +
              (n.y - 2.3) +
              " L" +
              (n.x - 2.3) +
              " " +
              (n.y + 2.3) +
              '" stroke="#9E9484" stroke-width="1.2"/>'
            );
          }
          return '<circle cx="' + n.x + '" cy="' + n.y + '" r="4.2" fill="#E6DFCE"/>';
        })
        .join("");

      return '<svg class="bw-tree-svg" viewBox="0 0 272 104" aria-hidden="true">' + edges + circles + "</svg>";
    }

    function renderBar(label, valueText, pct) {
      return (
        '<div class="bw-bar-row">' +
        '<div class="bw-bar-head"><span>' +
        esc(label) +
        '</span><span class="bw-mono">' +
        esc(valueText) +
        "</span></div>" +
        '<div class="bw-bar-track"><div class="bw-bar-fill" style="width:' +
        Math.max(4, Math.min(100, pct)) +
        '%"></div></div>' +
        "</div>"
      );
    }

    function render() {
      var c = CYCLES[step] || CYCLES[0];
      var mutKeys = Object.keys(c.mutated);
      if (selectedRes === null || !c.mutated[selectedRes]) {
        selectedRes = mutKeys.length ? Number(mutKeys[mutKeys.length - 1]) : null;
      }

      var stepBtns = CYCLES.map(function (cy) {
        return (
          '<button type="button" class="bw-tab" data-cycle="' +
          cy.step +
          '" aria-pressed="' +
          (cy.step === step ? "true" : "false") +
          '">' +
          esc(cy.label[lang] || cy.label.en) +
          "</button>"
        );
      }).join("");

      var seqTiles = c.seq
        .map(function (aa, idx) {
          var isMut = Boolean(c.mutated[idx]);
          var isSel = selectedRes === idx;
          var changed = aa !== BASE_SEQ[idx];
          return (
            '<button type="button" class="bw-res' +
            (isMut ? " bw-res--mut" : "") +
            (isSel ? " bw-res--sel" : "") +
            '" data-res-idx="' +
            idx +
            '"' +
            (isMut ? "" : " disabled") +
            ">" +
            '<span class="bw-res-num">' +
            RES_NUMS[idx] +
            "</span>" +
            '<span class="bw-res-aa">' +
            esc(aa) +
            "</span>" +
            '<span class="bw-res-wt">' +
            (changed ? esc(BASE_SEQ[idx]) + "→" : "·") +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      var resDetail =
        selectedRes !== null && c.mutated[selectedRes]
          ? c.mutated[selectedRes][lang] || c.mutated[selectedRes].en
          : L.seqHint;

      container.innerHTML =
        '<div class="bw-card">' +
        '<div class="bw-top">' +
        '<div class="bw-kicker">' +
        esc(L.kicker) +
        "</div>" +
        '<div class="bw-controls">' +
        '<div class="bw-tabs" role="group">' +
        stepBtns +
        "</div>" +
        '<button type="button" class="bw-play-btn" data-toggle-play="1">' +
        esc(playTimer !== null ? L.pause : L.play) +
        "</button>" +
        "</div>" +
        "</div>" +
        '<div class="bw-seq-wrap">' +
        '<div class="bw-seq-title">' +
        esc(L.seqTitle) +
        "</div>" +
        '<div class="bw-seq-ribbon">' +
        seqTiles +
        "</div>" +
        '<div class="bw-seq-note">' +
        esc(resDetail) +
        "</div>" +
        "</div>" +
        '<div class="bw-loop-cols">' +
        '<div class="bw-trace-col">' +
        '<div class="bw-trace-box">' +
        '<span class="bw-badge-sm bw-badge-sm--acc">' +
        esc(L.designer) +
        "</span>" +
        '<p class="bw-trace-text">' +
        esc(c.designer[lang] || c.designer.en) +
        "</p>" +
        "</div>" +
        '<div class="bw-trace-box">' +
        '<div class="bw-trace-head">' +
        '<span class="bw-badge-sm">' +
        esc(L.reflector) +
        "</span>" +
        '<code class="bw-skill-tag">' +
        esc(c.reflectorSkill) +
        "</code>" +
        "</div>" +
        '<p class="bw-trace-text">' +
        esc(c.reflector[lang] || c.reflector.en) +
        "</p>" +
        "</div>" +
        '<div class="bw-gate bw-gate--' +
        c.gateTone +
        '">' +
        esc(c.gate[lang] || c.gate.en) +
        "</div>" +
        "</div>" +
        '<div class="bw-viz-col">' +
        '<div class="bw-subcard">' +
        '<div class="bw-subcard-title">' +
        esc(L.metrics) +
        "</div>" +
        renderBar(L.iptm, c.metrics.iptm.toFixed(2), c.metrics.iptm * 100) +
        renderBar(L.hbonds, String(c.metrics.hbonds), (c.metrics.hbonds / 10) * 100) +
        renderBar(L.salts, String(c.metrics.salts), (c.metrics.salts / 2) * 100) +
        renderBar(L.dev, c.metrics.dev + "%", c.metrics.dev) +
        "</div>" +
        '<div class="bw-subcard">' +
        '<div class="bw-subcard-head">' +
        '<span class="bw-subcard-title">' +
        esc(L.lineage) +
        "</span>" +
        '<span class="bw-tree-legend"><i>●</i> ' +
        esc(L.legendActive) +
        " &nbsp; <b>×</b> " +
        esc(L.legendRej) +
        "</span>" +
        "</div>" +
        renderTree(c.treeNodes) +
        "</div>" +
        "</div>" +
        "</div>" +
        '<p class="bw-caveat bw-caveat--solo">' +
        esc(L.note) +
        "</p>" +
        "</div>";
    }

    container.addEventListener("click", function (ev) {
      var cycleBtn = ev.target.closest("[data-cycle]");
      if (cycleBtn) {
        stopPlay();
        step = parseInt(cycleBtn.getAttribute("data-cycle"), 10) || 0;
        selectedRes = null;
        render();
        return;
      }
      var resBtn = ev.target.closest("[data-res-idx]");
      if (resBtn && !resBtn.disabled) {
        selectedRes = parseInt(resBtn.getAttribute("data-res-idx"), 10);
        render();
        return;
      }
      var playBtn = ev.target.closest("[data-toggle-play]");
      if (playBtn) {
        if (playTimer !== null) {
          stopPlay();
        } else {
          playTimer = window.setInterval(function () {
            step = (step + 1) % CYCLES.length;
            selectedRes = null;
            render();
          }, 2800);
        }
        render();
      }
    });

    render();
    return stopPlay;
  }

  /* =========================================================================
     Widget 3: Real 3D Structural Evolution on CXCR4 (Figure 4, Initial vs. Cycle 112)
     ========================================================================= */
  function mountStructureEvolution(container, lang) {
    var mode = "compare"; // "compare" | "morph" | "modes"
    var morphPct = 100;
    var playTimer = null;

    var L =
      lang === "zh"
        ? {
            kicker: "真实三维结构演化 · CXCR4 VHH 谱系（第 1 轮 → 第 112 轮）",
            sub: "对比突变优化前后 OpenDDE 预测的抗体–GPCR 复合物与结合口袋界面变化，观察 CDR 环如何从浅表接触深入跨膜口袋并建立氢键与盐桥网络。",
            tabCompare: "突变前后对比",
            tabMorph: "动态滑块切换",
            tabModes: "4 种结合模式",
            initBadge: "初始候选 · 第 1 轮",
            initTag: "浅表接触",
            initDesc: "VHH 仅浅层停留在 CXCR4 胞外环上方，口袋内部空隙明显、未形成盐桥。",
            c112Badge: "第 112 轮 · 精修谱系",
            c112Tag: "深入跨膜口袋",
            c112Desc: "CDR 环深入跨膜口袋核心，形成密集青色氢键网络与新增橙色盐桥。",
            legVhh: "VHH 纳米抗体",
            legTarget: "CXCR4 受体",
            legHbond: "氢键",
            legSalt: "盐桥",
            legEpitope: "表位残基",
            hbonds: "界面氢键",
            salts: "界面盐桥",
            hydro: "疏水接触",
            arom: "芳香互作",
            popLabel: "种群高置信比例（ipTM ≥ 0.80）",
            early: "早期 (0–37)",
            mid: "中期 (38–74)",
            late: "后期 (75–112)",
            parentMeta: "代表父代：ipTM 0.936 · pLDDT 0.891 · 后代实测 KD = 4.49 nM",
            morphStart: "第 1 轮（初始）",
            morphEnd: "第 112 轮（突变后）",
            morphHint: "拖动滑块或点击按钮，在初始与第 112 轮三维界面之间平滑切换。",
            play: "自动对比",
            pause: "暂停",
            fullLabel: "全复合物姿态",
            zoomLabel: "结合口袋放大视图",
            modesDesc: "多样性保持采样让 OpenDDE-Harness 在七次跨膜受体 CXCR4 上探索出 4 种不同对接朝向的 VHH 结合模式，而非过早坍缩到单一克隆。",
            note: "图源：OpenDDE-Harness 技术报告 Figure 4（第 3.2 节）。三维结构与互作计数为 OpenDDE 预测值；4.49 nM 结合亲和力由 Carterra SPR 测自该谱系经 SolubleMPNN 精修的后代序列。"
          }
        : {
            kicker: "3D Structural Evolution · CXCR4 VHH Lineage (Cycle 1 → Cycle 112)",
            sub: "Compare OpenDDE-predicted antibody–GPCR complexes before and after iterative mutation: watch the VHH CDR loop move from shallow rim contact deep into the transmembrane pocket.",
            tabCompare: "Before vs. After",
            tabMorph: "Interactive Slider",
            tabModes: "4 Binding Modes",
            initBadge: "Initial · Cycle 1",
            initTag: "Shallow contact",
            initDesc: "VHH sits loosely atop CXCR4 extracellular loops with an open pocket gap and 0 salt bridges.",
            c112Badge: "Cycle 112 · Refined",
            c112Tag: "Deep pocket lock",
            c112Desc: "CDR loop dives deep into the transmembrane pocket, locking in dense cyan H-bonds and an orange salt bridge.",
            legVhh: "VHH design",
            legTarget: "CXCR4 GPCR",
            legHbond: "Hydrogen bonds",
            legSalt: "Salt bridge",
            legEpitope: "Epitope residues",
            hbonds: "H-bonds",
            salts: "Salt bridges",
            hydro: "Hydrophobic",
            arom: "Aromatic",
            popLabel: "Population share with ipTM ≥ 0.80",
            early: "Early (0–37)",
            mid: "Mid (38–74)",
            late: "Late (75–112)",
            parentMeta: "Selected parent: ipTM 0.936 · pLDDT 0.891 · Refined descendant KD = 4.49 nM",
            morphStart: "Cycle 1 (Initial)",
            morphEnd: "Cycle 112 (Refined)",
            morphHint: "Drag the slider or use the toggle buttons to cross-fade between Initial and Cycle 112 predicted structures.",
            play: "Auto-compare",
            pause: "Pause",
            fullLabel: "Full complex pose",
            zoomLabel: "Binding pocket zoom",
            modesDesc: "Diversity-preserving parent sampling explores four distinct VHH docking orientations across the CXCR4 extracellular surface rather than collapsing onto a single binding mode.",
            note: "Source: OpenDDE-Harness technical report, Figure 4 (Section 3.2). Complexes and contacts are OpenDDE predictions; experimental affinity (KD = 4.49 nM by Carterra SPR) was measured on a SolubleMPNN-refined descendant."
          };

    var DELTAS = [
      { key: "hbonds", label: L.hbonds, v0: 8, v1: 14, max: 16, delta: "+6", tone: "cyan" },
      { key: "salts", label: L.salts, v0: 0, v1: 1, max: 2, delta: "+1", tone: "amber" },
      { key: "hydro", label: L.hydro, v0: 8, v1: 12, max: 16, delta: "+4", tone: "acc" },
      { key: "arom", label: L.arom, v0: 1, v1: 4, max: 6, delta: "+3", tone: "acc" }
    ];

    function stopPlay() {
      if (playTimer !== null) {
        window.clearInterval(playTimer);
        playTimer = null;
      }
    }

    function updateMorphVisuals() {
      var t = morphPct / 100;
      var c112Els = container.querySelectorAll("[data-morph-c112]");
      for (var i = 0; i < c112Els.length; i++) {
        c112Els[i].style.opacity = t.toFixed(3);
      }
      var initEls = container.querySelectorAll("[data-morph-init]");
      for (var j = 0; j < initEls.length; j++) {
        initEls[j].style.opacity = (1 - t * 0.85).toFixed(3);
      }
      var slider = container.querySelector("[data-morph-slider]");
      if (slider && Number(slider.value) !== morphPct) slider.value = String(morphPct);

      var pctLabel = container.querySelector("[data-morph-stage]");
      if (pctLabel) {
        pctLabel.textContent = t < 0.35 ? L.initBadge : t > 0.65 ? L.c112Badge : L.morphStart + " → " + L.morphEnd;
      }
      var descEl = container.querySelector("[data-morph-desc]");
      if (descEl) {
        descEl.textContent = t < 0.5 ? L.initDesc : L.c112Desc;
      }

      DELTAS.forEach(function (d) {
        var cur = Math.round(d.v0 + (d.v1 - d.v0) * t);
        var valEl = container.querySelector('[data-morph-val="' + d.key + '"]');
        var barEl = container.querySelector('[data-morph-bar="' + d.key + '"]');
        if (valEl) valEl.textContent = String(cur);
        if (barEl) barEl.style.width = Math.max(6, Math.round((cur / d.max) * 100)) + "%";
      });
    }

    function renderLegend(includeEpitope) {
      return (
        '<div class="bw-se-legend">' +
        '<span><i class="bw-swatch bw-swatch--vhh"></i>' + esc(L.legVhh) + "</span>" +
        '<span><i class="bw-swatch bw-swatch--target"></i>' + esc(L.legTarget) + "</span>" +
        (includeEpitope
          ? '<span><i class="bw-swatch bw-swatch--epitope"></i>' + esc(L.legEpitope) + "</span>"
          : '<span><i class="bw-swatch bw-swatch--hbond"></i>' + esc(L.legHbond) + "</span>" +
            '<span><i class="bw-swatch bw-swatch--salt"></i>' + esc(L.legSalt) + "</span>") +
        "</div>"
      );
    }

    function renderCompareBody() {
      var deltaCards = DELTAS.map(function (d) {
        return (
          '<div class="bw-se-delta">' +
          '<span class="bw-se-delta-k">' + esc(d.label) + "</span>" +
          '<div class="bw-se-delta-row">' +
          '<span class="bw-se-delta-v">' + d.v0 + " → " + d.v1 + "</span>" +
          '<span class="bw-se-delta-pill bw-se-delta-pill--' + d.tone + '">' + esc(d.delta) + "</span>" +
          "</div>" +
          "</div>"
        );
      }).join("");

      return (
        '<div class="bw-se-grid">' +
        '<div class="bw-se-panel">' +
        '<div class="bw-se-panel-head">' +
        '<span class="bw-se-pill">' + esc(L.initBadge) + "</span>" +
        '<span class="bw-se-tag">' + esc(L.initTag) + "</span>" +
        "</div>" +
        '<div class="bw-se-stage">' +
        '<div class="bw-se-complex"><img src="../assets/blog/cxcr4-initial-complex.jpg" alt="Initial VHH-CXCR4 predicted complex" loading="lazy"></div>' +
        '<div class="bw-se-zoom"><img src="../assets/blog/cxcr4-initial-interface.jpg" alt="Initial VHH-CXCR4 binding interface zoom" loading="lazy"></div>' +
        "</div>" +
        '<p class="bw-se-desc">' + esc(L.initDesc) + "</p>" +
        "</div>" +
        '<div class="bw-se-panel bw-se-panel--refined">' +
        '<div class="bw-se-panel-head">' +
        '<span class="bw-se-pill bw-se-pill--acc">' + esc(L.c112Badge) + "</span>" +
        '<span class="bw-se-tag bw-se-tag--acc">' + esc(L.c112Tag) + "</span>" +
        "</div>" +
        '<div class="bw-se-stage">' +
        '<div class="bw-se-complex"><img src="../assets/blog/cxcr4-c112-complex.jpg" alt="Cycle 112 VHH-CXCR4 predicted complex" loading="lazy"></div>' +
        '<div class="bw-se-zoom"><img src="../assets/blog/cxcr4-c112-interface.jpg" alt="Cycle 112 VHH-CXCR4 binding interface zoom showing hydrogen bonds and salt bridge" loading="lazy"></div>' +
        "</div>" +
        '<p class="bw-se-desc">' + esc(L.c112Desc) + "</p>" +
        "</div>" +
        "</div>" +
        renderLegend(false) +
        '<div class="bw-se-deltas">' + deltaCards + "</div>" +
        '<div class="bw-se-pop">' +
        '<div class="bw-se-pop-head">' +
        '<span>' + esc(L.popLabel) + "</span>" +
        '<span class="bw-mono">' + esc(L.early) + ": 29% → " + esc(L.mid) + ": 73% → " + esc(L.late) + ": 82%</span>" +
        "</div>" +
        '<div class="bw-se-pop-meta">' + esc(L.parentMeta) + "</div>" +
        "</div>"
      );
    }

    function renderMorphBody() {
      var bars = DELTAS.map(function (d) {
        return (
          '<div class="bw-bar-row">' +
          '<div class="bw-bar-head"><span>' + esc(d.label) + '</span><span class="bw-mono" data-morph-val="' + d.key + '">' + d.v1 + "</span></div>" +
          '<div class="bw-bar-track"><div class="bw-bar-fill bw-bar-fill--' + d.tone + '" data-morph-bar="' + d.key + '" style="width:50%"></div></div>' +
          "</div>"
        );
      }).join("");

      return (
        '<div class="bw-se-morph-bar">' +
        '<div class="bw-se-morph-btns">' +
        '<button type="button" class="bw-tab" data-jump="0">' + esc(L.morphStart) + "</button>" +
        '<button type="button" class="bw-tab" data-jump="100">' + esc(L.morphEnd) + "</button>" +
        '<button type="button" class="bw-play-btn" data-se-play="1">' + esc(playTimer !== null ? L.pause : L.play) + "</button>" +
        "</div>" +
        '<div class="bw-se-slider-row">' +
        '<span>' + esc(L.morphStart) + "</span>" +
        '<input type="range" min="0" max="100" value="' + morphPct + '" class="bw-se-slider" data-morph-slider="1" aria-label="Cross-fade between Initial and Cycle 112 structure">' +
        '<span>' + esc(L.morphEnd) + "</span>" +
        "</div>" +
        "</div>" +
        '<div class="bw-se-morph-grid">' +
        '<div class="bw-se-morph-stage">' +
        '<div class="bw-se-morph-head"><span class="bw-se-pill bw-se-pill--acc" data-morph-stage="1"></span></div>' +
        '<div class="bw-se-morph-views">' +
        '<div class="bw-se-morph-box bw-se-morph-box--complex">' +
        '<span class="bw-se-view-cap">' + esc(L.fullLabel) + "</span>" +
        '<div class="bw-se-stack">' +
        '<img src="../assets/blog/cxcr4-initial-complex.jpg" alt="Initial complex" data-morph-init="1">' +
        '<img src="../assets/blog/cxcr4-c112-complex.jpg" alt="Cycle 112 complex" class="bw-se-stack-top" data-morph-c112="1">' +
        "</div>" +
        "</div>" +
        '<div class="bw-se-morph-box bw-se-morph-box--zoom">' +
        '<span class="bw-se-view-cap">' + esc(L.zoomLabel) + "</span>" +
        '<div class="bw-se-stack">' +
        '<img src="../assets/blog/cxcr4-initial-interface.jpg" alt="Initial interface" data-morph-init="1">' +
        '<img src="../assets/blog/cxcr4-c112-interface.jpg" alt="Cycle 112 interface" class="bw-se-stack-top" data-morph-c112="1">' +
        "</div>" +
        "</div>" +
        "</div>" +
        '<p class="bw-se-desc" data-morph-desc="1"></p>' +
        "</div>" +
        '<div class="bw-se-morph-metrics">' +
        '<div class="bw-subcard">' +
        '<div class="bw-subcard-title">' + esc(L.morphHint) + "</div>" +
        bars +
        "</div>" +
        renderLegend(false) +
        "</div>" +
        "</div>"
      );
    }

    function renderModesBody() {
      return (
        '<div class="bw-se-modes">' +
        '<div class="bw-se-modes-img"><img src="../assets/blog/cxcr4-binding-modes.jpg" alt="Four predicted VHH binding modes on CXCR4" loading="lazy"></div>' +
        renderLegend(true) +
        '<p class="bw-se-desc">' + esc(L.modesDesc) + "</p>" +
        "</div>"
      );
    }

    function render() {
      var tabs =
        '<button type="button" class="bw-tab" data-se-mode="compare" aria-pressed="' + (mode === "compare" ? "true" : "false") + '">' + esc(L.tabCompare) + "</button>" +
        '<button type="button" class="bw-tab" data-se-mode="morph" aria-pressed="' + (mode === "morph" ? "true" : "false") + '">' + esc(L.tabMorph) + "</button>" +
        '<button type="button" class="bw-tab" data-se-mode="modes" aria-pressed="' + (mode === "modes" ? "true" : "false") + '">' + esc(L.tabModes) + "</button>";

      var body = mode === "morph" ? renderMorphBody() : mode === "modes" ? renderModesBody() : renderCompareBody();

      container.innerHTML =
        '<div class="bw-card">' +
        '<div class="bw-top">' +
        '<div class="bw-kicker">' + esc(L.kicker) + "</div>" +
        '<div class="bw-tabs" role="group">' + tabs + "</div>" +
        "</div>" +
        '<p class="bw-sub">' + esc(L.sub) + "</p>" +
        body +
        '<p class="bw-caveat bw-caveat--solo">' + esc(L.note) + "</p>" +
        "</div>";

      if (mode === "morph") updateMorphVisuals();
    }

    container.addEventListener("click", function (ev) {
      var tab = ev.target.closest("[data-se-mode]");
      if (tab) {
        stopPlay();
        mode = tab.getAttribute("data-se-mode");
        render();
        return;
      }
      var jump = ev.target.closest("[data-jump]");
      if (jump) {
        stopPlay();
        morphPct = parseInt(jump.getAttribute("data-jump"), 10) || 0;
        var playBtn = container.querySelector("[data-se-play]");
        if (playBtn) playBtn.textContent = L.play;
        updateMorphVisuals();
        return;
      }
      var pBtn = ev.target.closest("[data-se-play]");
      if (pBtn) {
        if (playTimer !== null) {
          stopPlay();
          pBtn.textContent = L.play;
        } else {
          pBtn.textContent = L.pause;
          playTimer = window.setInterval(function () {
            morphPct = morphPct >= 50 ? 0 : 100;
            updateMorphVisuals();
          }, 1900);
        }
      }
    });

    container.addEventListener("input", function (ev) {
      if (ev.target && ev.target.hasAttribute("data-morph-slider")) {
        stopPlay();
        morphPct = parseInt(ev.target.value, 10) || 0;
        var playBtn = container.querySelector("[data-se-play]");
        if (playBtn) playBtn.textContent = L.play;
        updateMorphVisuals();
      }
    });

    render();
    return stopPlay;
  }

  /* =========================================================================
     Widget 4: OpenDDE-Harness Wet-Lab Cohort Dot Matrix (38 / 80)
     ========================================================================= */
  var COHORTS = [
    {
      id: "rage",
      name: { en: "RAGE", zh: "RAGE" },
      format: { en: "Soluble ectodomain · 540 pM", zh: "可溶性胞外域 · 540 pM" },
      hits: 17,
      total: 20,
      insight: {
        en: "Accessible surface patches on the RAGE ectodomain give the LLM Designer clean electrostatic and hydrophobic anchors, yielding 17 / 20 confirmed SPR/BLI binders (85%, representative affinity 540 pM).",
        zh: "RAGE 胞外域表面表位暴露充分，LLM 设计师容易建立清晰的静电与疏水锚点，20 条合成抗体中 17 条获得 SPR/BLI 结合确认（85%，代表性结合体亲和力 540 pM）。"
      }
    },
    {
      id: "tfr1",
      name: { en: "TfR1", zh: "TfR1" },
      format: { en: "Receptor ectodomain · 380 nM", zh: "跨膜受体胞外域 · 380 nM" },
      hits: 11,
      total: 20,
      insight: {
        en: "Transferrin receptor 1 is a clinically valuable blood-brain-barrier shuttle target; iterative structural reflection prioritized 11 / 20 validated binders (55%, representative affinity 380 nM).",
        zh: "转铁蛋白受体 TfR1 是极具临床价值的血脑屏障递送靶点，经多轮结构反思筛选后获得 11 / 20 阳性结合体（55%，代表性结合体亲和力 380 nM）。"
      }
    },
    {
      id: "cxcr4-vhh",
      name: { en: "CXCR4 (VHH)", zh: "CXCR4（VHH 纳米抗体）" },
      format: { en: "Multi-pass GPCR · 4.5 nM", zh: "七次跨膜 GPCR · 4.5 nM" },
      hits: 6,
      total: 20,
      insight: {
        en: "Multi-pass GPCRs expose small, flexible extracellular loops. Single-domain VHH loops penetrate recessed pockets more easily than full IgG arms, yielding 6 / 20 binders (30%, representative affinity 4.5 nM).",
        zh: "多次跨膜 GPCR 的胞外环区狭小且柔性高；单域 VHH 纳米抗体凭借细长 CDR-H3 更容易探入凹陷口袋，取得 6 / 20 结合（30%，代表性结合体亲和力 4.5 nM）。"
      }
    },
    {
      id: "cxcr4-mab",
      name: { en: "CXCR4 (mAb)", zh: "CXCR4（mAb 单抗）" },
      format: { en: "Multi-pass GPCR · 68 nM", zh: "七次跨膜 GPCR · 68 nM" },
      hits: 4,
      total: 20,
      insight: {
        en: "Paired VH/VL conventional antibodies face tighter steric constraints on GPCR extracellular surfaces, making 4 / 20 confirmed binders (20%, representative affinity 68 nM) a strong signal for zero-weight-update LLM guidance.",
        zh: "传统双链单抗在 GPCR 胞外表面面临更严苛的空间位阻；不微调大模型权重即获得 4 / 20 确认结合（20%，代表性结合体亲和力 68 nM），验证了结构反馈闭环在难成药靶点上的潜力。"
      }
    }
  ];

  function mountCohortChart(container, lang) {
    var activeId = "rage";
    var L =
      lang === "zh"
        ? {
            kicker: "湿实验验证 · Carterra SPR / BLI（共 38 / 80 结合）",
            sub: "每枚圆点代表 1 条合成并实测的抗体设计（赤陶色 = 阳性结合，浅灰 = 未结合）。点击任意队列查看靶点结构解读。",
            total: "总计 38 / 80 · 47.5%"
          }
        : {
            kicker: "Wet-Lab Validation · Carterra SPR / BLI (38 / 80 Binders)",
            sub: "Each dot represents one synthesized & tested antibody design (terracotta = confirmed binder, stone = non-binder). Click any cohort to inspect target difficulty.",
            total: "Total 38 / 80 · 47.5%"
          };

    function render() {
      var active =
        COHORTS.filter(function (c) {
          return c.id === activeId;
        })[0] || COHORTS[0];

      var rows = COHORTS.map(function (c) {
        var dots = "";
        for (var i = 0; i < c.total; i++) {
          dots += '<span class="bw-dot' + (i < c.hits ? " bw-dot--hit" : "") + '"></span>';
        }
        var pct = Math.round((c.hits / c.total) * 100);
        return (
          '<button type="button" class="bw-cohort-row" data-cid="' +
          c.id +
          '" aria-pressed="' +
          (c.id === activeId ? "true" : "false") +
          '">' +
          '<div class="bw-cohort-meta">' +
          '<span class="bw-cohort-name">' +
          esc(c.name[lang] || c.name.en) +
          "</span>" +
          '<span class="bw-cohort-fmt">' +
          esc(c.format[lang] || c.format.en) +
          "</span>" +
          "</div>" +
          '<div class="bw-dots" aria-hidden="true">' +
          dots +
          "</div>" +
          '<div class="bw-cohort-score">' +
          esc(c.hits + "/" + c.total) +
          " <span>(" +
          pct +
          "%)</span></div>" +
          "</button>"
        );
      }).join("");

      container.innerHTML =
        '<div class="bw-card">' +
        '<div class="bw-top">' +
        '<div class="bw-kicker">' +
        esc(L.kicker) +
        "</div>" +
        '<span class="bw-total-pill">' +
        esc(L.total) +
        "</span>" +
        "</div>" +
        '<p class="bw-sub">' +
        esc(L.sub) +
        "</p>" +
        '<div class="bw-cohorts">' +
        rows +
        "</div>" +
        '<div class="bw-insight">' +
        "<strong>" +
        esc(active.name[lang] || active.name.en) +
        "</strong> — " +
        esc(active.insight[lang] || active.insight.en) +
        "</div>" +
        "</div>";
    }

    container.addEventListener("click", function (ev) {
      var row = ev.target.closest("[data-cid]");
      if (!row) return;
      activeId = row.getAttribute("data-cid");
      render();
    });

    render();
  }

  window.BLOG_WIDGETS["llm-protein-design"] = {
    mount: function (proseEl, lang) {
      var cleanups = [];
      var pEl = proseEl.querySelector('[data-widget="paradigm-explorer"]');
      if (pEl) mountParadigmExplorer(pEl, lang);

      var hEl = proseEl.querySelector('[data-widget="harness-loop"]');
      if (hEl) {
        var c = mountHarnessLoop(hEl, lang);
        if (typeof c === "function") cleanups.push(c);
      }

      var sEl = proseEl.querySelector('[data-widget="structure-evolution"]');
      if (sEl) {
        var sc = mountStructureEvolution(sEl, lang);
        if (typeof sc === "function") cleanups.push(sc);
      }

      var cEl = proseEl.querySelector('[data-widget="cohort-chart"]');
      if (cEl) mountCohortChart(cEl, lang);

      return function () {
        cleanups.forEach(function (fn) {
          fn();
        });
      };
    }
  };
})();
