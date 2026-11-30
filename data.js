/**
 * Single source of truth for Yuyang Tao's academic homepage.
 * Edit this file to add publications, software projects, email, or CV links.
 */
window.SITE_DATA = {
  profile: {
    siteUrl: "https://farmertao.github.io/",
    githubUrl: "https://github.com/FarmerTao",
    scholarUrl: "https://scholar.google.com/citations?hl=en&user=_KxVAq4AAAAJ",
    // Optional fields: fill in a string when ready to display them on the page.
    // Example: email: "yourname@fudan.edu.cn", cvUrl: "/files/Yuyang_Tao_CV.pdf"
    email: "",
    cvUrl: "",
    updatedYear: "2026"
  },
  copy: {
    en: {
      pageTitle: "Yuyang Tao — AI for Science & Topological Data Analysis",
      metaDescription:
        "Yuyang Tao, PhD candidate in Computer Science at Fudan University. Research on biomolecular generative models, scientific LLM agents, and topological data analysis.",
      skipToContent: "Skip to content",
      brand: "Yuyang Tao",
      nav: {
        research: "Research",
        publications: "Publications",
        software: "Software",
        langSwitch: "中文",
        langSwitchAria: "Switch to Chinese"
      },
      hero: {
        name: "Yuyang Tao",
        affiliation: "PhD candidate in Computer Science, Fudan University",
        paragraphs: [
          "I work at the intersection of AI for Science, generative models, and topological data analysis—studying how foundation models reason over molecular structure and how geometric methods make high-dimensional biological data interpretable.",
          "Recently, my research has focused on biomolecular interaction design, protein language modeling, evidence-grounded LLM agents for experimental workflows, and optimization-based Mapper algorithms."
        ],
        links: {
          scholar: "Google Scholar",
          github: "GitHub",
          email: "Email",
          cv: "Curriculum Vitae"
        },
        plate: {
          caption: "Soft-interval Mapper nerve on a bifurcating manifold",
          toggleCover: "Implicit cover",
          resample: "Resample"
        }
      },
      research: {
        heading: "Research",
        lead: "Three connected threads across molecular modeling, scientific agents, and topological inference.",
        threads: [
          {
            title: "Biomolecular world and language models",
            body: "Developing generative and multimodal architectures—including ODesign and Evolla—that connect protein sequences, 3D structures, and fine-grained biomolecular interaction design."
          },
          {
            title: "Evidence-grounded agents for biology",
            body: "Building verifiable agent infrastructure and experimental benchmarks such as Protea and SPR-Bench, tying agent memory and scoring directly to measured sensorgrams, structures, and primary sources."
          },
          {
            title: "Topological data analysis and Mapper",
            body: "Formulating distribution-guided and implicit-interval Mapper algorithms that replace rigid parameter tuning with probabilistic optimization, alongside hyperbolic visualizations for disease transcriptomics."
          }
        ]
      },
      publications: {
        heading: "Publications",
        filters: [
          { id: "all", label: "All" },
          { id: "first", label: "First author" },
          { id: "biomolecular", label: "Biomolecular AI" },
          { id: "topology", label: "Topology" }
        ],
        firstAuthorLabel: "First author",
        actions: {
          paper: "Paper",
          arxiv: "arXiv",
          code: "Code",
          bibtex: "BibTeX",
          copy: "Copy",
          copied: "Copied"
        },
        empty: "No publications match the current filter."
      },
      software: {
        heading: "Selected software",
        lead: "Open-source research implementations, agent infrastructure, and benchmarks maintained on GitHub.",
        repoLink: "GitHub repository"
      },
      footer: {
        affiliation: "Fudan University",
        updated: "Updated 2026"
      }
    },
    zh: {
      pageTitle: "陶宇阳 (Yuyang Tao) — AI for Science 与拓扑数据分析",
      metaDescription:
        "陶宇阳（Yuyang Tao），复旦大学计算机科学博士生，研究方向为 AI for Science、生成模型、大模型智能体与拓扑数据分析。",
      skipToContent: "跳到正文",
      brand: "Yuyang Tao",
      nav: {
        research: "研究方向",
        publications: "论文发表",
        software: "开源项目",
        langSwitch: "EN",
        langSwitchAria: "Switch to English"
      },
      hero: {
        name: "陶宇阳",
        latinName: "Yuyang Tao",
        affiliation: "复旦大学计算机科学博士生（AI for Science）",
        paragraphs: [
          "我的研究聚焦于 AI for Science、生成模型、大模型智能体（LLM Agent）以及拓扑数据分析，关注基础模型如何理解与设计生物分子结构，以及几何拓扑方法如何刻画高维生物数据的宏观形态。",
          "近期工作涵盖生物分子相互作用世界模型、蛋白质语言模型、面向生物实验与分子设计的可验证智能体系统，以及基于概率优化的隐式区间 Mapper 算法。"
        ],
        links: {
          scholar: "Google Scholar",
          github: "GitHub",
          email: "邮箱",
          cv: "个人简历"
        },
        plate: {
          caption: "分叉流形上的隐式区间 Mapper 神经图示意",
          toggleCover: "隐式覆盖",
          resample: "重新采样"
        }
      },
      research: {
        heading: "研究方向",
        lead: "围绕生物分子模型、科学智能体与拓扑推断展开的三条研究主线。",
        threads: [
          {
            title: "生物分子世界模型与语言模型",
            body: "参与构建 ODesign、Evolla 等面向生物分子相互作用设计与蛋白质语言理解的生成式与多模态模型，打通序列、三维结构与细粒度相互作用控制。"
          },
          {
            title: "基于实证记忆与可验证评测的科学智能体",
            body: "构建 Protea 本地实证记忆系统与 SPR-Bench 蛋白/抗体表面等离子体共振分析基准，将智能体记忆与评分严格锚定在原始实验数据与分子结构之上。"
          },
          {
            title: "拓扑数据分析（TDA）与 Mapper 优化",
            body: "提出分布引导与隐式区间（Implicit-Interval）Mapper 算法，用连续概率优化替代人工硬划分阈值，并将其应用于阿尔茨海默病转录组高风险拓扑分支与双曲可视化。"
          }
        ]
      },
      publications: {
        heading: "论文发表",
        filters: [
          { id: "all", label: "全部" },
          { id: "first", label: "第一作者" },
          { id: "biomolecular", label: "生物分子 AI" },
          { id: "topology", label: "拓扑数据分析" }
        ],
        firstAuthorLabel: "第一作者",
        actions: {
          paper: "论文链接",
          arxiv: "arXiv",
          code: "代码",
          bibtex: "BibTeX",
          copy: "复制",
          copied: "已复制"
        },
        empty: "当前筛选条件下暂无论文。"
      },
      software: {
        heading: "开源项目",
        lead: "在 GitHub 维护的研究实现、智能体工具与实验分析基准。",
        repoLink: "GitHub 仓库"
      },
      footer: {
        affiliation: "复旦大学",
        updated: "2026 年更新"
      }
    }
  },
  publications: [
    {
      id: "ad-hyperbolic-2026",
      year: "2026",
      title:
        "An Integrated Framework for Transcriptomic Characterization and Lorentzian Hyperbolic Visualization of a High-Risk Topological Branch in Alzheimer’s Disease",
      authors: [
        "Chenhao Zeng",
        "Zhibin Pu",
        "Yuyang Tao",
        "Wenshi Wei",
        "Jian Zhao",
        "Mingliang Cai",
        "Shufei Ge"
      ],
      venue: "bioRxiv (preprint)",
      topic: "topology",
      firstAuthor: false,
      links: {
        paper: "https://doi.org/10.64898/2026.06.13.732037"
      },
      bibtex: `@article{zeng2026integrated,
  title   = {An Integrated Framework for Transcriptomic Characterization and Lorentzian Hyperbolic Visualization of a High-Risk Topological Branch in Alzheimer's Disease},
  author  = {Zeng, Chenhao and Pu, Zhibin and Tao, Yuyang and Wei, Wenshi and Zhao, Jian and Cai, Mingliang and Ge, Shufei},
  journal = {bioRxiv},
  year    = {2026},
  doi     = {10.64898/2026.06.13.732037}
}`
    },
    {
      id: "odesign-2025",
      year: "2025",
      title: "ODesign: A World Model for Biomolecular Interaction Design",
      authors: [
        "Odin Zhang",
        "Xujun Zhang",
        "Haitao Lin",
        "Cheng Tan",
        "…",
        "Yuyang Tao",
        "…",
        "Siqi Sun",
        "Tingjun Hou",
        "Shuangjia Zheng"
      ],
      venue: "arXiv:2510.22304",
      topic: "biomolecular",
      firstAuthor: false,
      links: {
        arxiv: "https://arxiv.org/abs/2510.22304"
      },
      bibtex: `@article{zhang2025odesign,
  title   = {ODesign: A World Model for Biomolecular Interaction Design},
  author  = {Zhang, Odin and Zhang, Xujun and Lin, Haitao and Tan, Cheng and others and Tao, Yuyang and others and Sun, Siqi and Hou, Tingjun and Zheng, Shuangjia},
  journal = {arXiv preprint arXiv:2510.22304},
  year    = {2025},
  url     = {https://arxiv.org/abs/2510.22304}
}`
    },
    {
      id: "evolla-2025",
      year: "2025",
      title: "Decoding the Molecular Language of Proteins with Evolla",
      authors: [
        "Xibin Zhou",
        "Chenchen Han",
        "Yingqi Zhang",
        "Huan Du",
        "…",
        "Yuyang Tao",
        "et al."
      ],
      venue: "bioRxiv (preprint)",
      topic: "biomolecular",
      firstAuthor: false,
      links: {
        paper: "https://doi.org/10.1101/2025.01.05.630192"
      },
      bibtex: `@article{zhou2025evolla,
  title   = {Decoding the Molecular Language of Proteins with Evolla},
  author  = {Zhou, Xibin and Han, Chenchen and Zhang, Yingqi and Du, Huan and others and Tao, Yuyang and others},
  journal = {bioRxiv},
  year    = {2025},
  doi     = {10.1101/2025.01.05.630192}
}`
    },
    {
      id: "implicit-mapper-2025",
      year: "2025",
      title: "A Mapper Algorithm with Implicit Intervals and Its Optimization",
      authors: ["Yuyang Tao", "Shufei Ge"],
      venue: "Journal of Computational Biology, 32(8), 781–796",
      topic: "topology",
      firstAuthor: true,
      links: {
        paper: "https://doi.org/10.1089/cmb.2024.0919",
        arxiv: "https://arxiv.org/abs/2412.11631",
        code: "https://github.com/FarmerTao/Implicit-interval-Mapper"
      },
      bibtex: `@article{tao2025implicit,
  title   = {A Mapper Algorithm with Implicit Intervals and Its Optimization},
  author  = {Tao, Yuyang and Ge, Shufei},
  journal = {Journal of Computational Biology},
  volume  = {32},
  number  = {8},
  pages   = {781--796},
  year    = {2025},
  doi     = {10.1089/cmb.2024.0919}
}`
    },
    {
      id: "distribution-mapper-2025",
      year: "2025",
      title: "A Distribution-Guided Mapper Algorithm",
      authors: ["Yuyang Tao", "Shufei Ge"],
      venue: "BMC Bioinformatics, 26(1), 73",
      topic: "topology",
      firstAuthor: true,
      links: {
        paper: "https://doi.org/10.1186/s12859-025-06085-5"
      },
      bibtex: `@article{tao2025distribution,
  title   = {A Distribution-Guided Mapper Algorithm},
  author  = {Tao, Yuyang and Ge, Shufei},
  journal = {BMC Bioinformatics},
  volume  = {26},
  number  = {1},
  pages   = {73},
  year    = {2025},
  doi     = {10.1186/s12859-025-06085-5}
}`
    }
  ],
  software: [
    {
      name: "Protea",
      url: "https://github.com/FarmerTao/protea",
      stack: "Rust, Python, MCP",
      description: {
        en: "Evidence-linked local memory for protein-design agents, unifying sequences, archived structures, and dimer interfaces into canonical AgentCase recall.",
        zh: "面向蛋白质设计智能体的本地实证记忆系统，将序列、结构档案与二聚体界面统一组织为可追溯的 AgentCase 记忆检索。"
      }
    },
    {
      name: "SPR-Bench",
      url: "https://github.com/FarmerTao/SPR-Bench",
      stack: "Python, Harbor",
      description: {
        en: "Experimental-data benchmark pilot for executable protein and antibody SPR sensorgram analysis, verified deterministically without LLM judges.",
        zh: "面向蛋白质与抗体表面等离子体共振（SPR）动力学分析的可执行实验数据评测基准，采用确定性数值与溯源校验。"
      }
    },
    {
      name: "Implicit-interval-Mapper",
      url: "https://github.com/FarmerTao/Implicit-interval-Mapper",
      stack: "Python, Jupyter",
      description: {
        en: "Reference implementation of Opt_GMM_Mapper and reproducible simulation notebooks for optimizing soft Mapper covers.",
        zh: "隐式区间软 Mapper（Opt_GMM_Mapper）参考实现与论文仿真实验 Notebook。"
      }
    },
    {
      name: "VeriRx + RxForge",
      url: "https://github.com/FarmerTao/verirx",
      stack: "SwiftUI, Node.js, SQLite",
      description: {
        en: "Offline-first pharmacology exam preparation suite combining an openFDA/DailyMed-anchored multi-agent question factory with FSRS v5 spaced repetition.",
        zh: "离线优先的药学备考系统，后端基于 openFDA/DailyMed 官方说明书的多智能体出题流水线，前端为支持 FSRS v5 的原生 SwiftUI 应用。"
      }
    },
    {
      name: "GhostPin",
      url: "https://github.com/FarmerTao/GhostPin",
      stack: "Python, macOS",
      description: {
        en: "Self-contained agent skill for guiding macOS-to-iPhone USB setup, Developer Mode verification, location simulation, and clean restoration.",
        zh: "用于 macOS 与 iPhone USB 连接、开发者模式引导、定位模拟及状态恢复的开源 Agent Skill 与辅助脚本。"
      }
    }
  ]
};
