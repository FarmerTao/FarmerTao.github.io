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
      tab: { en: "OpenAI · Direct LLM", zh: "OpenAI · 直接生成" },
      subtitle: {
        en: "Intrinsic generation via general reasoning & Python code (GPT-6.2)",
        zh: "依靠通用推理与 Python 代码直接生成序列与三维结构（GPT-6.2）"
      },
      generator: {
        en: "Frontier LLM directly outputs sequences & 3D coordinates",
        zh: "通用大模型直接生成序列与原子坐标，不依赖专用扩散工具"
      },
      verifier: {
        en: "Internal reasoning + Python scripts; weaker global fold prediction",
        zh: "模型内生推理与脚本自检；全局蛋白折叠精度仍有短板"
      },
      strength: {
        en: "Direct natural-language steerability over motifs, hotspots & topologies",
        zh: "自然语言可控性极强，无需重训即可表达复杂设计意图"
      },
      bottleneck: {
        en: "Jagged frontier on whole-protein folding & atomic packing accuracy",
        zh: "全蛋白全局折叠与原子级堆积精度仍落后于专用折叠网络"
      },
      wetlab: {
        en: "Reported cohort: 35 / 322 minibinders bound across 5 targets (10.9%, with Onava) + antibody CDR loop redesigns.",
        zh: "公开湿实验队列：5 个人源靶点 322 个迷你结合蛋白中 35 个结合（10.9%，合作方 Onava），另含抗体 CDR 环改造。"
      },
      nodes: [
        { x: 24, y: 58, w: 136, h: 64, label: { en: "Natural-Language\nPrompt", zh: "自然语言\n设计约束" }, tone: "soft" },
        { x: 214, y: 44, w: 196, h: 92, label: { en: "Frontier LLM\n(Reasoning + Code)", zh: "通用前沿大模型\n（推理 + 代码）" }, tone: "accent" },
        { x: 464, y: 58, w: 192, h: 64, label: { en: "Direct 3D Structure\n& Sequence", zh: "直接输出三维结构\n与氨基酸序列" }, tone: "ink" }
      ],
      arrows: [
        { d: "M160 90 H210", accent: false },
        { d: "M410 90 H460", accent: true }
      ],
      loopPath: null,
      loopLabel: null
    },
    {
      id: "anthropic",
      tab: { en: "Anthropic · Tool Orchestrator", zh: "Anthropic · 工具编排" },
      subtitle: {
        en: "Autonomous agent orchestrating specialized open-source tools (Claude)",
        zh: "大模型作为自主总控，调度 RFdiffusion、AlphaFold 等专用开源工具（Claude）"
      },
      generator: {
        en: "External diffusion & inverse-folding tools (RFdiffusion, ProteinMPNN)",
        zh: "外部专用骨架扩散与逆折叠工具（RFdiffusion、ProteinMPNN）"
      },
      verifier: {
        en: "External co-folding & interface filters (AlphaFold/OpenFold, ipSAE)",
        zh: "外部协同折叠模型与界面指标筛选（AlphaFold/OpenFold、ipSAE）"
      },
      strength: {
        en: "High physical fidelity & autonomous end-to-end campaign execution",
        zh: "物理结构精度高，端到端自动完成靶点调研、跑流程与排序"
      },
      bottleneck: {
        en: "Black-box generation; harder to diagnose & edit single-residue causes",
        zh: "生成过程相对黑盒，较难在单个残基层面做因果级精准修改"
      },
      wetlab: {
        en: "Reported cohort: 27% overall (49% top-ranked) across 1,320 designs on 15 targets (14/15 hit, Adaptyv Bio / Twist); 40% & 3.9 nM on RBX1.",
        zh: "公开湿实验队列：15 个靶点 1,320 个设计整体结合率 27%（头部排名 49%，14/15 靶点阳性，Adaptyv Bio / Twist 盲测）；RBX1 达 40% 与 3.9 nM。"
      },
      nodes: [
        { x: 20, y: 54, w: 146, h: 72, label: { en: "LLM Orchestrator\n(Plan & Epitope)", zh: "LLM 编排总控\n（调研与选表位）" }, tone: "accent" },
        { x: 204, y: 22, w: 170, h: 56, label: { en: "RFdiffusion +\nInverse Folding", zh: "RFdiffusion +\n逆折叠工具" }, tone: "soft" },
        { x: 204, y: 102, w: 170, h: 56, label: { en: "AlphaFold / OpenFold\n+ ipSAE Filters", zh: "AlphaFold / OpenFold\n+ ipSAE 过滤" }, tone: "soft" },
        { x: 422, y: 54, w: 234, h: 72, label: { en: "Ranked De Novo\nBinders (24–48h)", zh: "排序后的从头结合体\n（24–48 小时自主运行）" }, tone: "ink" }
      ],
      arrows: [
        { d: "M166 76 C185 76 185 50 200 50", accent: true },
        { d: "M166 104 C185 104 185 130 200 130", accent: false },
        { d: "M289 78 V98", accent: false },
        { d: "M374 130 C398 130 398 90 418 90", accent: true }
      ],
      loopPath: null,
      loopLabel: null
    },
    {
      id: "harness",
      tab: { en: "OpenDDE-Harness · Reasoning + Oracle", zh: "OpenDDE-Harness · 推理+验证闭环" },
      subtitle: {
        en: "Fixed-parameter LLM designer coupled to an all-atom oracle & lineage reflection",
        zh: "固定参数 LLM 直接提出残基级设计，结合全原子折叠 Oracle 与多视角演化反思"
      },
      generator: {
        en: "Frozen LLM directly proposes hypothesis-driven CDR mutations",
        zh: "冻结权重的 LLM 直接基于生物物理假设提出受控 CDR 序列改造"
      },
      verifier: {
        en: "OpenDDE all-atom folding with seed rotation & held-out post_refold",
        zh: "OpenDDE 全原子折叠 + 轮换随机种子与隔离复验门控（防刷分）"
      },
      strength: {
        en: "Residue-level reasoning + 3D structural feedback + failure-aware lineage tree",
        zh: "兼具残基级可解释推理、高精度 3D 物理反馈与保留失败记录的演化谱系"
      },
      bottleneck: {
        en: "Still bounded by oracle fidelity & text-summarized 3D diagnostics",
        zh: "上限仍受限于折叠 Oracle 精度及三维结构文本诊断的信息压缩"
      },
      wetlab: {
        en: "Reported cohort: 38 / 80 synthesized antibodies bound by Carterra SPR/BLI (47.5%) across RAGE, TfR1, CXCR4 mAb & CXCR4 VHH.",
        zh: "公开湿实验队列：Carterra SPR / BLI 实测 80 条合成抗体中 38 条结合（47.5%），覆盖 RAGE、TfR1、CXCR4 mAb 与 CXCR4 VHH。"
      },
      nodes: [
        { x: 20, y: 24, w: 174, h: 68, label: { en: "LLM Designer\n(CDR Reasoning)", zh: "LLM 设计师\n（残基级假设）" }, tone: "accent" },
        { x: 248, y: 24, w: 184, h: 68, label: { en: "OpenDDE Oracle\n(3D Fold + Gates)", zh: "OpenDDE Oracle\n（3D 折叠 + 门控）" }, tone: "ink" },
        { x: 486, y: 24, w: 174, h: 68, label: { en: "Multi-Perspective\nReflector", zh: "多视角反思器\n（互作 / 演化 / 成药）" }, tone: "soft" }
      ],
      arrows: [
        { d: "M194 58 H244", accent: true },
        { d: "M432 58 H482", accent: true }
      ],
      loopPath: "M573 92 V146 C573 156 565 162 555 162 H125 C115 162 107 156 107 146 V96",
      loopLabel: {
        en: "Population Database · Evolutionary Tree · Evidence Memory (No Weight Updates)",
        zh: "种群演化树 · 成功与失败谱系 · 持久化证据记忆（无需微调权重）"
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
        '<rect x="164" y="147" width="352" height="28" rx="14" fill="#FAF8F2" stroke="#E4DCCB" stroke-width="1"/>' +
        '<text x="340" y="165" text-anchor="middle" font-size="11.5" font-weight="600" fill="#6B655B">' +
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
        var baseY = n.y + n.h / 2 - (lines.length - 1) * 8 + 4;
        var tspans = lines
          .map(function (line, idx) {
            return (
              '<text x="' +
              cx +
              '" y="' +
              (baseY + idx * 17) +
              '" text-anchor="middle" font-size="12.5" font-weight="' +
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
            gen: "序列生成来源",
            ver: "三维结构验证",
            str: "核心优势",
            lim: "主要瓶颈",
            caveat: "注：三项研究的靶点、分子形式与实验阈值不同，湿实验命中率仅用于展示各自可行性，不可作横向排名。"
          }
        : {
            kicker: "Interactive Architecture Comparator",
            gen: "Sequence generator",
            ver: "3D verification",
            str: "Core strength",
            lim: "Primary bottleneck",
            caveat: "Note: Target sets, molecule formats, and assay thresholds differ across studies; hit rates are not apples-to-apples leaderboard rankings."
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
  var BASE_SEQ = ["A", "R", "D", "G", "S", "Y", "G", "S", "D", "Y", "D", "F", "D", "Y"];
  var RES_NUMS = [96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 110];

  var CYCLES = [
    {
      step: 0,
      label: { en: "Cycle 0 · Seed", zh: "第 0 轮 · 初始种子" },
      seq: ["A", "R", "D", "G", "S", "Y", "G", "S", "D", "Y", "D", "F", "D", "Y"],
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
      seq: ["A", "R", "W", "G", "S", "Y", "G", "S", "D", "Y", "D", "F", "K", "Y"],
      mutated: {
        2: { en: "D98W: replaces repulsive Asp with Trp aromatic anchor into pocket.", zh: "D98W：将排斥性天冬氨酸替换为色氨酸，插入疏水口袋形成芳香族锚点。" },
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
      seq: ["A", "R", "W", "G", "S", "Y", "G", "S", "L", "Y", "Q", "F", "K", "Y"],
      mutated: {
        2: { en: "D98W (retained): conserved aromatic anchor across elite lineage.", zh: "D98W（保留）：优势谱系中的保守芳香族锚点。" },
        8: { en: "D104L: fills the hydrophobic contour flagged in Cycle 1.", zh: "D104L：填补第 1 轮反思指出的疏水界面空腔。" },
        10: { en: "D106Q: adds polar side-chain reach for two extra H-bonds.", zh: "D106Q：延伸极性侧链，与表位形成额外氢键网络。" },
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
      seq: ["A", "R", "W", "G", "S", "Y", "R", "S", "L", "Y", "Q", "F", "K", "Y"],
      mutated: {
        2: { en: "D98W (retained): core aromatic anchor.", zh: "D98W（保留）：核心芳香族锚点。" },
        6: { en: "G102R: improves surface solubility & adds an extra H-bond without steric clash.", zh: "G102R：改善表面溶解度与电荷分布，同时无位阻地增加一条界面氢键。" },
        8: { en: "D104L (retained): tight hydrophobic packing.", zh: "D104L（保留）：紧密疏水堆积。" },
        10: { en: "D106Q (retained): polar H-bond reach.", zh: "D106Q（保留）：极性氢键延伸。" },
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
     Widget 3: OpenDDE-Harness Wet-Lab Cohort Dot Matrix (38 / 80)
     ========================================================================= */
  var COHORTS = [
    {
      id: "rage",
      name: { en: "RAGE", zh: "RAGE" },
      format: { en: "Soluble ectodomain", zh: "可溶性胞外域靶点" },
      hits: 17,
      total: 20,
      insight: {
        en: "Accessible surface patches on the RAGE ectodomain give the LLM Designer clean electrostatic and hydrophobic anchors, yielding 17 / 20 confirmed SPR/BLI binders (85%).",
        zh: "RAGE 胞外域表面表位暴露充分，LLM 设计师容易建立清晰的静电与疏水锚点，20 条合成抗体中 17 条获得 SPR/BLI 结合确认（85%）。"
      }
    },
    {
      id: "tfr1",
      name: { en: "TfR1", zh: "TfR1" },
      format: { en: "Receptor ectodomain", zh: "跨膜受体胞外域" },
      hits: 11,
      total: 20,
      insight: {
        en: "Transferrin receptor 1 is a clinically valuable blood-brain-barrier shuttle target; iterative structural reflection prioritized 11 / 20 validated binders (55%).",
        zh: "转铁蛋白受体 TfR1 是极具临床价值的血脑屏障递送靶点，经多轮结构反思筛选后获得 11 / 20 阳性结合体（55%）。"
      }
    },
    {
      id: "cxcr4-vhh",
      name: { en: "CXCR4 (VHH)", zh: "CXCR4（VHH 纳米抗体）" },
      format: { en: "Multi-pass GPCR", zh: "七次跨膜 GPCR" },
      hits: 6,
      total: 20,
      insight: {
        en: "Multi-pass GPCRs expose small, flexible extracellular loops. Single-domain VHH loops penetrate recessed pockets more easily than full IgG arms, yielding 6 / 20 binders (30%).",
        zh: "多次跨膜 GPCR 的胞外环区狭小且柔性高；单域 VHH 纳米抗体凭借细长 CDR-H3 更容易探入凹陷口袋，取得 6 / 20 结合（30%）。"
      }
    },
    {
      id: "cxcr4-mab",
      name: { en: "CXCR4 (mAb)", zh: "CXCR4（mAb 单抗）" },
      format: { en: "Multi-pass GPCR", zh: "七次跨膜 GPCR" },
      hits: 4,
      total: 20,
      insight: {
        en: "Paired VH/VL conventional antibodies face tighter steric constraints on GPCR extracellular surfaces, making 4 / 20 confirmed binders (20%) a strong signal for zero-weight-update LLM guidance.",
        zh: "传统双链单抗在 GPCR 胞外表面面临更严苛的空间位阻；不微调大模型权重即获得 4 / 20 确认结合（20%），验证了结构反馈闭环在难成药靶点上的潜力。"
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
