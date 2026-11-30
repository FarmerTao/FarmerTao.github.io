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
      pageTitle: "Yuyang Tao — AI for Biology",
      metaDescription:
        "Yuyang Tao, PhD candidate in Computer Science at Fudan University. Research on AI for biology: biomolecular generative models, protein language models, and scientific agents.",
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
          "I research AI for biology, building generative models and scientific agents that design biomolecular interactions, decode protein language, and reason over experimental data.",
          "My current work spans agentic antibody design (OpenDDE-Harness, developed during my internship at Aureka Biotechnologies), biomolecular world models (ODesign), protein language models (Evolla), evidence-linked memory for protein-design agents (Protea), and executable protein–antibody binding benchmarks (SPR-Bench). Earlier in my research, I also worked on topological data analysis."
        ],
        links: {
          scholar: "Google Scholar",
          github: "GitHub",
          email: "Email",
          cv: "Curriculum Vitae"
        },
        plate: {
          caption: "Designed binder docked at a target protein interface",
          toggleContacts: "Contacts",
          redesign: "Redesign"
        }
      },
      research: {
        heading: "Research",
        lead: "Current research directions across biomolecular modeling and scientific agents.",
        threads: [
          {
            title: "Biomolecular interaction design and world models",
            body: "Developing generative architectures such as ODesign that unify molecular modalities and provide fine-grained structural control over biomolecular interactions across proteins, ligands, and nucleic acids."
          },
          {
            title: "Protein language and multimodal modeling",
            body: "Decoding the molecular language of proteins in models such as Evolla by aligning amino acid sequences, 3D structural representations, and natural-language biological reasoning."
          },
          {
            title: "Agentic antibody design and experimental benchmarks",
            body: "Developing OpenDDE-Harness to couple LLM-guided sequence reasoning with structural evaluation for wet-lab validated antibody design, alongside Protea for local multimodal agent memory and SPR-Bench for deterministic sensorgram evaluation."
          }
        ]
      },
      publications: {
        heading: "Publications",
        filters: [
          { id: "all", label: "All" },
          { id: "bio", label: "AI for biology" },
          { id: "tda", label: "Earlier TDA" },
          { id: "first", label: "First author" }
        ],
        groups: {
          bio: "AI for biology",
          tda: "Earlier work in topological data analysis"
        },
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
        lead: "Open-source tools, agent memory systems, and benchmarks maintained on GitHub.",
        repoLink: "GitHub repository"
      },
      footer: {
        affiliation: "Fudan University",
        updated: "Updated 2026"
      }
    },
    zh: {
      pageTitle: "陶宇阳 (Yuyang Tao) — AI for Bio",
      metaDescription:
        "陶宇阳（Yuyang Tao），复旦大学计算机科学博士生，主要从事 AI for Bio 研究，涵盖生物分子生成模型、蛋白质语言模型与生物科研智能体。",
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
        affiliation: "复旦大学计算机科学博士生（AI for Bio）",
        paragraphs: [
          "我的研究聚焦于 AI for Bio，致力于构建面向生物分子相互作用设计的生成式模型、蛋白质语言模型，以及能够结合实验数据进行推理的科研智能体。",
          "目前工作涵盖智能体驱动的抗体设计框架（OpenDDE-Harness，于 Aureka Biotechnologies 实习期间参与研发）、生物分子相互作用世界模型（ODesign）、蛋白质语言模型（Evolla）、蛋白质设计智能体的实证记忆系统（Protea）以及蛋白/抗体亲和力实验评测基准（SPR-Bench）；早期研究曾涉及拓扑数据分析。"
        ],
        links: {
          scholar: "Google Scholar",
          github: "GitHub",
          email: "邮箱",
          cv: "个人简历"
        },
        plate: {
          caption: "目标蛋白与设计结合体的分子界面示意",
          toggleContacts: "界面接触",
          redesign: "重新设计"
        }
      },
      research: {
        heading: "研究方向",
        lead: "当前围绕生物分子建模与生物科研智能体展开的研究方向。",
        threads: [
          {
            title: "生物分子相互作用设计与世界模型",
            body: "参与研发 ODesign 等通用生物分子相互作用世界模型，统一多模态分子表示并实现对蛋白、配体与核酸相互作用界面的细粒度生成控制。"
          },
          {
            title: "蛋白质语言模型与多模态表征",
            body: "探索 Evolla 等蛋白质大语言模型架构，将氨基酸序列、三维结构信息与自然语言推理对齐，用于解析蛋白质功能与分子语言。"
          },
          {
            title: "智能体抗体设计、实证记忆与实验基准",
            body: "参与构建 OpenDDE-Harness，将大模型序列推理与结构评估闭环结合并完成湿实验验证；同时开发面向蛋白质设计智能体的本地记忆系统 Protea 与基于真实 SPR 数据的确定性评测基准 SPR-Bench。"
          }
        ]
      },
      publications: {
        heading: "论文发表",
        filters: [
          { id: "all", label: "全部" },
          { id: "bio", label: "AI for Bio" },
          { id: "tda", label: "早期拓扑研究" },
          { id: "first", label: "第一作者" }
        ],
        groups: {
          bio: "AI for Bio",
          tda: "早期工作：拓扑数据分析"
        },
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
        lead: "在 GitHub 维护的 AI for Bio 工具、智能体系统与实验评测基准。",
        repoLink: "GitHub 仓库"
      },
      footer: {
        affiliation: "复旦大学",
        updated: "2026 年更新"
      }
    }
  },
  publications: [
    // Current AI for Bio publications (shown first)
    {
      id: "opendde-harness-2026",
      year: "2026",
      title: "Unlocking the Power of LLM Reasoning in Antibody Design with OpenDDE-Harness",
      authors: ["Aureka AI Research"],
      venue: "alphaXiv (technical report)",
      topic: "bio",
      firstAuthor: false,
      roleNote: {
        en: "Internship at Aureka Biotechnologies",
        zh: "Aureka 实习工作"
      },
      links: {
        paper: "https://www.alphaxiv.org/abs/2611.llm-reasoning-antibody-design-opendde",
        code: "https://github.com/aurekaresearch/OpenDDE-Harness"
      },
      bibtex: `@misc{aureka2026openddeharness,
  title     = {Unlocking the Power of LLM Reasoning in Antibody Design with OpenDDE-Harness},
  author    = {Aureka AI Research},
  year      = {2026},
  publisher = {alphaXiv},
  url       = {https://www.alphaxiv.org/abs/2611.llm-reasoning-antibody-design-opendde}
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
      topic: "bio",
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
      topic: "bio",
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
    // Earlier TDA publications (placed after current AI for Bio work)
    {
      id: "implicit-mapper-2025",
      year: "2025",
      title: "A Mapper Algorithm with Implicit Intervals and Its Optimization",
      authors: ["Yuyang Tao", "Shufei Ge"],
      venue: "Journal of Computational Biology, 32(8), 781–796",
      topic: "tda",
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
      topic: "tda",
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
    },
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
      topic: "tda",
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
    }
  ],
  software: [
    {
      name: "OpenDDE-Harness",
      url: "https://github.com/aurekaresearch/OpenDDE-Harness",
      stack: "Python, LLM Agent, OpenDDE",
      description: {
        en: "Agentic antibody design harness developed during my internship at Aureka Biotechnologies, coupling LLM-guided CDR optimization with OpenDDE structure prediction and candidate tracing.",
        zh: "在 Aureka Biotechnologies 实习期间参与研发的智能体抗体设计框架，将大模型引导的 CDR 序列优化与 OpenDDE 结构预测及候选追踪结合。"
      }
    },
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
    },
    {
      name: "Implicit-interval-Mapper",
      url: "https://github.com/FarmerTao/Implicit-interval-Mapper",
      stack: "Python, Jupyter",
      description: {
        en: "Earlier TDA work: reference implementation of Opt_GMM_Mapper and reproducible simulation notebooks for optimizing soft Mapper covers.",
        zh: "早期拓扑数据分析工作：隐式区间软 Mapper（Opt_GMM_Mapper）参考实现与论文仿真实验 Notebook。"
      }
    }
  ]
};
