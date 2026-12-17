/**
 * Single source of truth for Yuyang Tao's academic homepage.
 * Edit this file to update publications, figures, software, email, or CV links.
 * To swap a publication's main figure, place an image in assets/papers/ and update `figure.src`.
 */
window.SITE_DATA = {
  abacusNamespace: "farmertao.github.io",
  visitorHubs: [
    { key: "loc_cn_east", lat: 31.23, lon: 121.47, label: { en: "Shanghai / East China", zh: "上海 / 华东" } },
    { key: "loc_cn_north", lat: 39.90, lon: 116.41, label: { en: "Beijing / North China", zh: "北京 / 华北" } },
    { key: "loc_cn_south", lat: 22.45, lon: 114.11, label: { en: "Shenzhen / Hong Kong", zh: "深圳 / 粤港澳" } },
    { key: "loc_taipei", lat: 25.05, lon: 121.53, label: { en: "Taipei", zh: "台北" } },
    { key: "loc_jp_kr", lat: 35.68, lon: 139.69, label: { en: "Tokyo / Seoul", zh: "东京 / 首尔" } },
    { key: "loc_sea", lat: 1.35, lon: 103.82, label: { en: "Singapore / SE Asia", zh: "新加坡 / 东南亚" } },
    { key: "loc_south_asia", lat: 12.97, lon: 77.59, label: { en: "South Asia", zh: "南亚" } },
    { key: "loc_us_east", lat: 42.36, lon: -71.06, label: { en: "Boston / New York", zh: "美东 (Boston / NY)" } },
    { key: "loc_us_west", lat: 37.77, lon: -122.42, label: { en: "San Francisco / US West", zh: "美西 (Bay Area)" } },
    { key: "loc_uk_ie", lat: 51.51, lon: -0.13, label: { en: "London / UK", zh: "伦敦 / 英国" } },
    { key: "loc_eu_west", lat: 47.37, lon: 8.54, label: { en: "Europe (Zurich / DE)", zh: "欧洲大陆" } },
    { key: "loc_oceania", lat: -33.87, lon: 151.21, label: { en: "Sydney / Oceania", zh: "悉尼 / 大洋洲" } },
    { key: "loc_latam", lat: -23.55, lon: -46.63, label: { en: "Latin America", zh: "拉丁美洲" } },
    { key: "loc_mena_af", lat: 30.04, lon: 31.24, label: { en: "Middle East & Africa", zh: "中东与非洲" } }
  ],
  profile: {
    siteUrl: "https://farmertao.github.io/",
    githubUrl: "https://github.com/FarmerTao",
    scholarUrl: "https://scholar.google.com/citations?hl=en&user=_KxVAq4AAAAJ",
    // Optional: fill in a string when ready to display Email or CV buttons on the page.
    // Example: email: "yourname@fudan.edu.cn", cvUrl: "/files/Yuyang_Tao_CV.pdf"
    email: "26110890018@m.fudan.edu.cn",
    cvUrl: "files/Yuyang_Tao_CV.pdf",
    cvUrlZh: "files/Yuyang_Tao_CV_zh.pdf",
    updatedYear: "2026"
  },
  copy: {
    en: {
      pageTitle: "Yuyang Tao — AI for Biology",
      metaDescription:
        "Yuyang Tao, PhD candidate in Complex System Science at Fudan University. Research on AI for biology: agentic antibody design, biomolecular world models, and protein language models.",
      skipToContent: "Skip to content",
      brand: "Yuyang Tao",
      nav: {
        publications: "Publications",
        research: "Research",
        blog: "Blog",
        software: "Projects",
        scholar: "Google Scholar",
        langSwitch: "中文",
        langSwitchAria: "Switch to Chinese"
      },
      hero: {
        affiliation: "PhD candidate in Complex System Science, Fudan University",
        name: "Yuyang Tao",
        statement:
          "My research interest lies in AI for biology, with a current focus on leveraging large language models for protein design. I am particularly interested in how LLMs and agentic systems can reason over biological sequences, 3D structures, and experimental feedback to iteratively generate, optimize, and evaluate functional proteins and antibodies.",
        primaryAction: "Google Scholar",
        secondaryAction: "GitHub",
        emailAction: "Email",
        cvAction: "CV (EN)",
        cvZhAction: "CV (中文)",
        topics: [
          "AI for biology",
          "LLM-driven protein design",
          "Biomolecular generative models",
          "Scientific LLM agents"
        ],
        showcase: {
          src: "assets/papers/opendde-method-hero.jpg",
          lightboxSrc: "assets/papers/opendde-method-full.jpg",
          alt: "OpenDDE-Harness method overview showing the Design-Oracle-Reflection loop, CDR interaction analysis, evolutionary tree, and developability assessment",
          title: "OpenDDE-Harness — Method Overview (Figure 2)"
        },
        carousel: {
          regionLabel: "Featured paper figures",
          prev: "Previous figure",
          next: "Next figure",
          pause: "Pause auto-slide",
          play: "Play auto-slide",
          goToSlide: "Show figure"
        }
      },
      publications: {
        heading: "Publications",
        lead: "Click any figure to inspect it at full scale.",
        filters: [
          { id: "all", label: "All" },
          { id: "bio", label: "AI for biology" },
          { id: "tda", label: "Topological data analysis" }
        ],
        groups: {
          bio: "AI for biology",
          tda: "Topological data analysis"
        },
        firstAuthorLabel: "First author",
        actions: {
          paper: "Paper",
          arxiv: "arXiv",
          code: "Code",
          bibtex: "BibTeX",
          copy: "Copy",
          copied: "Copied",
          inspectFigure: "Inspect figure",
          closeLightbox: "Close"
        },
        empty: "No publications match the current filter."
      },
      research: {
        heading: "Research",
        lead: "Current AI for biology directions across foundation models, generative design, and protein reasoning.",
        threads: [
          {
            title: "All-atom biomolecular foundation models",
            body: "Contributing to OpenDDE v1 and OpenDDE-v2, scaling all-atom co-folding, constraint-conditioned structural modeling, and de novo binder design with closed-loop experimental feedback."
          },
          {
            title: "LLM-driven antibody and protein design",
            body: "Building agentic workflows such as OpenDDE-Harness alongside unified generative models like ODesign to couple sequence reasoning, 3D structural validation, and multi-modality interaction design."
          },
          {
            title: "Protein language and multimodal reasoning",
            body: "Exploring architectures such as Evolla to align amino acid sequences, 3D structural representations, and natural-language reasoning over protein function."
          }
        ]
      },
      blog: {
        heading: "Blog",
        lead: "Notes on AI for biology, protein design, and research along the way.",
        allPosts: "All posts",
        empty: "No posts yet.",
        loadError: "Could not load posts.",
        notFound: "This post could not be found.",
        minRead: "min read"
      },
      software: {
        heading: "Other projects",
        lead: "Open-source tools, benchmarks, and independent projects beyond published papers.",
        repoLink: "View repository",
        demoLink: "Live site"
      },
      visitors: {
        heading: "Visitor statistics",
        desc: "Live visitor count and geographic distribution across regions. Hover over a beacon to view its location, or expand the map.",
        pvLabel: "Total visitors",
        locLabel: "Visitor locations",
        locEmpty: "Detecting visitor locations…",
        mapAria: "Enlarge global visitor map",
        mapAlt: "Custom vector world map showing visitor locations",
        mapTitle: "Global visitor locations"
      },
      footer: {
        affiliation: "Fudan University",
        updated: "Updated 2026"
      }
    },
    zh: {
      pageTitle: "陶宇洋 (Yuyang Tao) — AI for Bio",
      metaDescription:
        "陶宇洋（Yuyang Tao），复旦大学复杂系统科学博士生，主要从事 AI for Bio 研究，涵盖智能体抗体设计、生物分子世界模型与蛋白质语言模型。",
      skipToContent: "跳到正文",
      brand: "Yuyang Tao",
      nav: {
        publications: "论文发表",
        research: "研究方向",
        blog: "博客",
        software: "其他项目",
        scholar: "Google Scholar",
        langSwitch: "EN",
        langSwitchAria: "Switch to English"
      },
      hero: {
        affiliation: "复旦大学复杂系统科学博士生（AI for Bio）",
        name: "陶宇洋",
        latinName: "Yuyang Tao",
        statement:
          "我的研究兴趣聚焦于 AI for Biology，目前尤其关注如何利用大语言模型（LLM）进行蛋白质设计。我特别感兴趣的方向是探索大语言模型与智能体系统如何结合生物序列、三维结构信息以及实验反馈，实现对功能蛋白质与抗体的推理引导式生成、迭代优化与评估。",
        primaryAction: "Google Scholar",
        secondaryAction: "GitHub",
        emailAction: "邮箱",
        cvAction: "英文简历",
        cvZhAction: "中文简历",
        topics: [
          "AI for Biology",
          "大语言模型蛋白质设计",
          "生物分子生成模型",
          "科研智能体"
        ],
        showcase: {
          src: "assets/papers/opendde-method-hero.jpg",
          lightboxSrc: "assets/papers/opendde-method-full.jpg",
          alt: "OpenDDE-Harness 方法总览图：展示 Design-Oracle-Reflection 闭环、相互作用分析、演化树与成药性评估",
          title: "OpenDDE-Harness — 方法总览图（Figure 2）"
        },
        carousel: {
          regionLabel: "论文主图轮播",
          prev: "上一张",
          next: "下一张",
          pause: "暂停自动轮播",
          play: "恢复自动轮播",
          goToSlide: "切换到第"
        }
      },
      publications: {
        heading: "论文发表",
        lead: "点击每篇论文主图可放大查看细节。",
        filters: [
          { id: "all", label: "全部" },
          { id: "bio", label: "AI for Bio" },
          { id: "tda", label: "拓扑数据分析" }
        ],
        groups: {
          bio: "AI for Bio",
          tda: "拓扑数据分析"
        },
        firstAuthorLabel: "第一作者",
        actions: {
          paper: "论文链接",
          arxiv: "arXiv",
          code: "代码",
          bibtex: "BibTeX",
          copy: "复制",
          copied: "已复制",
          inspectFigure: "查看大图",
          closeLightbox: "关闭"
        },
        empty: "当前筛选条件下暂无论文。"
      },
      research: {
        heading: "研究方向",
        lead: "当前围绕生物分子基础模型、生成设计与蛋白质多模态推理展开的核心方向。",
        threads: [
          {
            title: "全原子生物分子基础模型与闭环学习",
            body: "参与 OpenDDE v1 与 OpenDDE-v2 研发，围绕全原子协同折叠、原生距离约束条件建模与从头结合体设计，探索结合湿实验反馈的闭环递归学习。"
          },
          {
            title: "大模型驱动的抗体与蛋白质设计",
            body: "参与构建 OpenDDE-Harness 科研智能体框架与通用生物分子生成世界模型 ODesign，将大模型序列推理、三维结构门控与跨模态相互作用设计深度结合。"
          },
          {
            title: "蛋白质语言与多模态推理",
            body: "探索 Evolla 等蛋白质多模态大模型，将氨基酸序列、三维结构表征与自然语言功能推理解码对齐。"
          }
        ]
      },
      blog: {
        heading: "博客",
        lead: "关于 AI for Biology、蛋白质设计与科研日常的随笔与笔记。",
        allPosts: "全部文章",
        empty: "暂无文章。",
        loadError: "文章加载失败。",
        notFound: "未找到这篇文章。",
        minRead: "分钟阅读"
      },
      software: {
        heading: "其他项目",
        lead: "论文之外独立维护的开源工具、评测基准与其他项目。",
        repoLink: "访问仓库",
        demoLink: "在线体验"
      },
      visitors: {
        heading: "访客统计与来源分布",
        desc: "实时记录主页访问人数及访客所在城市与地区分布；悬停地图光点可查看位置，点击右上角可放大浏览。",
        pvLabel: "总访客数",
        locLabel: "访客来源地区",
        locEmpty: "正在定位访问来源…",
        mapAria: "放大查看全球访客分布地图",
        mapAlt: "展示全球访客所在城市与地区分布的定制矢量地图",
        mapTitle: "全球访客来源分布"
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
      id: "opendde-v2-2026",
      shortTitle: {
        en: "OpenDDE-v2 (2026)",
        zh: "OpenDDE-v2 (2026)"
      },
      year: "2026",
      title: "OpenDDE-v2: Closing the Loop for Recursive Learning on Biologics at Scale",
      authors: ["Aureka AI Research"],
      venue: "Technical report (OpenDDE v2)",
      topic: "bio",
      firstAuthor: false,
      roleNote: {
        en: "Internship at Aureka Biotechnologies",
        zh: "Aureka 实习工作"
      },
      summary: {
        en: "A 1B-parameter all-atom biomolecular foundation model for structure prediction, native distance-constraint conditioning, and de novo binder design, closing the loop with continuous yeast evolution and microdroplet screening.",
        zh: "10 亿参数全原子生物分子基础模型，统一结构预测、原生距离约束条件建模与从头结合体设计，并结合酵母连续演化与微液滴高通量筛选构建闭环递归学习。"
      },
      figure: {
        src: "assets/papers/opendde-v2-overview.jpg",
        alt: "OpenDDE-v2 Figure 1 illustrating closed-loop training at scale across binding data, data distillation, model training, binder design, and wet-lab experiments",
        theme: "light"
      },
      links: {
        paper: "https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf",
        code: "https://github.com/aurekaresearch/OpenDDE"
      },
      bibtex: `@misc{aureka2026openddev2,
  title     = {OpenDDE-v2: Closing the Loop for Recursive Learning on Biologics at Scale},
  author    = {{Aureka AI Research}},
  year      = {2026},
  url       = {https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf}
}`
    },
    {
      id: "opendde-harness-2026",
      shortTitle: {
        en: "OpenDDE-Harness (2026)",
        zh: "OpenDDE-Harness (2026)"
      },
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
      summary: {
        en: "Couples fixed-parameter LLM sequence reasoning with OpenDDE structural validation and candidate lineage tracking, achieving 38/80 wet-lab SPR/BLI binders across RAGE, TfR1, and CXCR4.",
        zh: "将大语言模型序列推理与 OpenDDE 结构评估、候选演化追踪闭环结合，在 RAGE、TfR1 与 CXCR4 等靶点湿实验中获得 38/80 有效结合体。"
      },
      figure: {
        src: "assets/papers/opendde-method-full.jpg",
        heroSrc: "assets/papers/opendde-method-hero.jpg",
        alt: "OpenDDE-Harness Figure 2 method overview: Design-Oracle-Reflection loop, self-evolving population search, trajectory plots, and wet-lab validated binders",
        theme: "light"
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
      id: "opendde-v1-2026",
      shortTitle: {
        en: "OpenDDE v1 (2026)",
        zh: "OpenDDE v1 (2026)"
      },
      year: "2026",
      title: "Folding, Reasoning, and Scaling with Open-source Drug Discovery Engine",
      authors: ["Aureka AI OpenDDE Project"],
      venue: "arXiv:2607.03787",
      topic: "bio",
      firstAuthor: false,
      roleNote: {
        en: "Internship at Aureka Biotechnologies",
        zh: "Aureka 实习工作"
      },
      summary: {
        en: "An open-source all-atom biomolecular co-folding foundation model combining atomic latent reasoning, inference optimization, and scaling-law analyses across proteins, nucleic acids, ligands, and antibody–antigen complexes.",
        zh: "开源全原子生物分子协同折叠基础模型，融合原子级潜在推理、推理优化与规模扩展规律，覆盖蛋白、核酸、小分子配体与抗体–抗原复合物建模。"
      },
      figure: {
        src: "assets/papers/opendde-v1-overview.jpg",
        alt: "OpenDDE v1 overview showing biomolecular capabilities, antibody-antigen DockQ structure prediction accuracy, and inference scaling performance",
        theme: "light"
      },
      links: {
        arxiv: "https://arxiv.org/abs/2607.03787",
        code: "https://github.com/aurekaresearch/OpenDDE"
      },
      bibtex: `@article{opendde2026,
  title   = {Folding, Reasoning, and Scaling with Open-source Drug Discovery Engine},
  author  = {{OpenDDE Project, Aureka AI Research}},
  journal = {arXiv preprint arXiv:2607.03787},
  year    = {2026},
  url     = {https://arxiv.org/abs/2607.03787}
}`
    },
    {
      id: "odesign-2025",
      shortTitle: {
        en: "ODesign (2025)",
        zh: "ODesign (2025)"
      },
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
      summary: {
        en: "An all-atom generative world model supporting rigid and flexible conditioning across proteins, RNA, DNA, cyclic peptides, small-molecule ligands, and ions.",
        zh: "全原子生物分子相互作用生成世界模型，支持在蛋白、RNA、DNA、环肽、小分子配体与离子之间进行多粒度条件设计。"
      },
      figure: {
        src: "assets/papers/odesign-fig1.jpg",
        alt: "ODesign Figure 1 illustrating cross-modality biomolecular generation, hard and soft template conditioning, and diffusion architecture",
        theme: "light"
      },
      links: {
        arxiv: "https://arxiv.org/abs/2510.22304",
        code: "https://github.com/OTeam-AI4S/ODesign"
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
      shortTitle: {
        en: "Evolla (2025)",
        zh: "Evolla (2025)"
      },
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
      summary: {
        en: "Aligns protein sequence and structure encoders with LLMs via Sequence Compressor and Sequence Aligner modules, trained on 546M protein–question–answer triplets.",
        zh: "通过 Sequence Compressor 与 Sequence Aligner 模块将蛋白编码器与大语言模型对齐，并在 5.46 亿条蛋白问答三元组上训练。"
      },
      figure: {
        src: "assets/papers/evolla-overview.jpg",
        alt: "Evolla overview diagram showing the Sequence Compressor, Sequence Aligner, and Swiss-Prot / TrEMBL50 instruction dataset",
        theme: "light"
      },
      links: {
        paper: "https://doi.org/10.1101/2025.01.05.630192",
        code: "https://github.com/westlake-repl/Evolla"
      },
      bibtex: `@article{zhou2025evolla,
  title   = {Decoding the Molecular Language of Proteins with Evolla},
  author  = {Zhou, Xibin and Han, Chenchen and Zhang, Yingqi and Du, Huan and others and Tao, Yuyang and others},
  journal = {bioRxiv},
  year    = {2025},
  doi     = {10.1101/2025.01.05.630192}
}`
    },
    // Earlier topological data analysis publications (placed after current AI for Bio work)
    {
      id: "implicit-mapper-2025",
      shortTitle: {
        en: "Implicit-Interval Mapper (2025)",
        zh: "隐式区间 Mapper (2025)"
      },
      year: "2025",
      title: "A Mapper Algorithm with Implicit Intervals and Its Optimization",
      authors: ["Yuyang Tao", "Shufei Ge"],
      venue: "Journal of Computational Biology, 32(8), 781–796",
      topic: "tda",
      firstAuthor: true,
      summary: {
        en: "Replaces fixed Mapper interval thresholds and overlap ratios with a differentiable Gaussian mixture soft cover optimized directly via gradient descent.",
        zh: "用可微高斯混合软覆盖替代传统 Mapper 的固定区间与重叠比例，通过梯度优化自动学习流形覆盖结构。"
      },
      figure: {
        src: "assets/papers/implicit-mapper-method.jpg",
        alt: "Method overview of Implicit-Interval Soft Mapper: filter projection, GMM soft cover, implicit assignment matrix Q, Mapper graph mode, and end-to-end SGD topological optimization",
        theme: "light"
      },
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
      shortTitle: {
        en: "Distribution-Guided Mapper (2025)",
        zh: "分布引导 Mapper (2025)"
      },
      year: "2025",
      title: "A Distribution-Guided Mapper Algorithm",
      authors: ["Yuyang Tao", "Shufei Ge"],
      venue: "BMC Bioinformatics, 26(1), 73",
      topic: "tda",
      firstAuthor: true,
      summary: {
        en: "Infers adaptive Mapper covers from a Gaussian mixture model over projected filter values, capturing multi-modal densities without manual interval tuning.",
        zh: "基于投影函数的高斯混合分布自适应构造 Mapper 覆盖区间，无需人工调参即可刻画多峰数据拓扑。"
      },
      figure: {
        src: "assets/papers/distribution-mapper-method.jpg",
        alt: "Method overview of Distribution-Guided Mapper (D-Mapper): comparing rigid intervals against GMM density-adaptive confidence intervals and pullback graph stability",
        theme: "light"
      },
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
      shortTitle: {
        en: "Hyperbolic AD Branch (2026)",
        zh: "双曲拓扑 AD 分支 (2026)"
      },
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
      summary: {
        en: "Combines topological branch identification with Lorentzian hyperbolic embedding to characterize high-risk transcriptomic trajectories in Alzheimer's disease.",
        zh: "结合拓扑分支识别与洛伦兹双曲嵌入可视化，解析阿尔茨海默病高风险转录组演化分支。"
      },
      figure: {
        src: "assets/papers/ad-hyperbolic-method.jpg",
        alt: "Pipeline for transcriptomic characterization and Lorentzian hyperbolic visualization of a high-risk topological branch in Alzheimer's disease",
        theme: "light"
      },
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
      name: "EyeLevel",
      url: "https://github.com/FarmerTao/EyeLevel",
      demo: "https://farmertao.github.io/EyeLevel/",
      stack: "Python, FastAPI, Web",
      logo: "assets/software/eyelevel-logo.svg",
      description: {
        en: "Audits whether AI shopping agents can fetch, read, and recommend a product page across robots.txt, raw HTML, and structured data.",
        zh: "面向 AI 购物代理的商品页诊断工具，从抓取权限、原始 HTML 与结构化数据检查页面能否被 AI 抓到、读懂并推荐。"
      }
    },
    {
      name: "Protea",
      url: "https://github.com/FarmerTao/protea",
      stack: "Rust, Python, MCP",
      logo: "assets/software/protea-logo.png",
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
    }
  ]
};
