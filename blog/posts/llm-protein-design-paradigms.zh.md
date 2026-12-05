2026 年 8 月至 11 月间，Anthropic 和 OpenAI 相继发布了基于通用大语言模型、且经过独立湿实验验证的蛋白质结合体设计进展。<sup class="cite"><a href="#ref-1">[1]</a></sup><sup class="cite"><a href="#ref-4">[4]</a></sup>把两家的工作放在一起看，最有意思的分歧在于：**大语言模型在蛋白质设计中，应该充当专用生物软件的编排器，还是应该亲自充当分子生成器？**

通读两家的官方博客与技术报告原文会发现，其实两边都没有彻底抛开专用结构预测模型，真正不同的只是它们把大模型的能力边界画在了流水线的哪一段。

## 两条相反的路线：工具编排 vs. 模型内生能力

### Anthropic：自主编排开源工具链（2026 年 8 月与 9 月）

2026 年 8 月，Anthropic 旗下 Claude Science 团队发布了自主从头迷你结合蛋白设计研究，由 Claude Opus 4.8 与 Claude Mythos Preview 在无人工科学干预下完成多靶点设计。<sup class="cite"><a href="#ref-1">[1]</a></sup><sup class="cite"><a href="#ref-2">[2]</a></sup>Anthropic 没有要求 Claude 直接输出三维坐标，而是将完整设计流程写入一份约 16,000 词的协议提示词，不预设任何靶点的表位、骨架或序列。给定靶点信息、文献访问权限与 Modal 云端 GPU 预算（多靶点 48 小时最高 5 万美元，单靶点 24 小时每靶点最高 1 万美元），Claude 通过双层子智能体自主执行全流程。<sup class="cite"><a href="#ref-2">[2]</a></sup>

由于许可协议限制，AlphaFold 3 权重、Rosetta/PyRosetta 与 ESM3 均被排除在外。Claude 自行从公开代码库构建容器，动态组合 10 种开源结构生成方法（主力包括 PXDesign、RFdiffusion3、Genie 3、FreeBindCraft、BoltzGen、RFdiffusion 与 Proteina-Complexa），主要用 SolubleMPNN 设计序列、执行多轮计算优化，再以 ESMFold2、ESMFold2-Fast 与 Protenix v2 的协同折叠集成打分（`ipSAE_min` 与 `sc-DockQ` 加权）交付每靶点 30 条候选。<sup class="cite"><a href="#ref-2">[2]</a></sup>

经 Adaptyv Bio 与 Twist Bioscience 独立盲测，剔除非特异性聚集的成熟态 GDF-8 后，15 个可解读靶点的 1,320 条设计中有 354 条确认结合（综合命中率 26.8%，14/15 靶点阳性）。<sup class="cite"><a href="#ref-2">[2]</a></sup>多靶点模式下 Opus 4.8 与 Mythos Preview 命中率分别为 22.6% 与 26.7%，单靶点模式下 Mythos Preview 升至 35.1%，各靶点 rank-1 候选命中率达 49%。在 RBX1 靶点上，单靶点 Mythos Preview 命中 40%（合并 28/90，对比 GEM × Adaptyv 公开竞赛的 9/245 即 3.7%），同板游离态亲和力达 3.9 nM（竞赛冠军同板为 45 nM，综合记录 <i>K</i><sub>D</sub> 为 7.0 nM）。Opus 4.8 还做出了跨种属 TNFα 结合体，全项目并产出 15 个含 β 折叠的阳性结合体，但在 MBP（0/90）与从头设计的 β 桶蛋白 BBF-14（3/90）上表现受挫。<sup class="cite"><a href="#ref-2">[2]</a></sup>

次月（2026 年 9 月），Anthropic 针对算力门槛推出后续优化：Claude 编写了底层 GPU 算子 FlashPairformer 并加速 30 多个开源生物分子模型（平均提速约 4 倍，同时支持单节点折叠超 10,000 token 复合物的低显存 Big 模式）。<sup class="cite"><a href="#ref-3">[3]</a></sup>借此，单个 Claude 实例仅用 1 张 H200 GPU、约 1,100 词提示词、无需子智能体，就能以低约两个数量级的 GPU 小时消耗（每靶点 GPU 与 token 总成本约 150 美元）达到相当的计算 `ipSAE` 水平。<sup class="cite"><a href="#ref-3">[3]</a></sup>

### OpenAI：依靠通用推理与代码的内生蛋白能力（2026 年 11 月）

2026 年 11 月，OpenAI 验证了相反的假设。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>预印本直接对照 Claude Science 等工具编排框架（Figure 1），探索通用 GPT-6 系列模型（GPT-6、GPT-6.2 及更新的内部模型）能否仅凭生物物理推理与常规编程工具，在生成阶段不调用预训练专用蛋白模型，直接完成结构设计、逆折叠、分子对接与突变排序。<sup class="cite"><a href="#ref-5">[5]</a></sup>

在与 Onava AI 合作的湿实验中，OpenAI 并未宣称零工具端到端直出结合蛋白，而是把预发布版 GPT-6.2 的内生能力拆成两个独立环节验证，且所有实验候选下单前依然统一经 ESMFold2、Boltz-2 与 OpenDDE 三模型协同折叠集成过滤：<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>

- **三维骨架生成**（替代 RFdiffusion）：GPT-6.2 编写 Python 代码直接构造 5 个靶点的从头结合蛋白骨架，再由 SolubleMPNN 为每条骨架生成 8 条序列并经协同折叠筛选。1 µM BLI 初筛中 35/322 阳性（10.9%），5 个靶点全部出苗（PD-L1 5/92、IL-7Rα 3/93、TrkA 1/46、VEGF-A 8/46、IL-17A 18/45，亲和力低至 1.21 nM）。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>
- **序列设计与逆折叠**（替代 ProteinMPNN / AbMPNN）：GPT-6.2 直接根据三维骨架生成序列，在 3 个未公开的自生成骨架上取得 14/107 阳性（13.1%，阳性序列在 90 位中与 ProteinMPNN 序列相差 52–58 位，排除了单纯记忆）；在未公开 IL-4Rα 纳米抗体（VHH）的 3 条 HCDR 逆折叠中命中 128/182（70.3%）；在 5 个抗 PD-1/PD-L1 临床单抗家族约 50% HCDR 改写（scFv 形式）中命中 179/272（65.8%）。<sup class="cite"><a href="#ref-5">[5]</a></sup>

计算基准上，OpenAI 内部模型在 MotifBench 基序搭建（43.7% vs. RFdiffusion 27.8%）、CATH 拓扑设计（18.9% vs. Proteina 17.1%）、小分子对接（93–97% vs. DiffDock 50–60%）与突变排序上均逼近或超过专用基线，且高度服从自然语言对二级结构数量的约束。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>但 OpenAI 也坦诚指出“锯齿状能力边界”：单靠序列从头预测全蛋白单体折叠的平均 TM-score 仅 0.26（GPT-6.2）至 0.38（内部模型），远低于 ESMFold2（0.93），这正是其筛选环节仍离不开 Boltz-2、OpenDDE 与 ESMFold2 的原因。<sup class="cite"><a href="#ref-4">[4]</a></sup>

<div class="blog-widget" data-widget="paradigm-explorer"></div>

## 生成与验证之间的不对称性

两项研究共同印证了同一个结构性现实：通用大语言模型正在成为高度可控的分子设计师，但在三维全原子验证上，专用协同折叠模型依然不可替代。两家团队不约而同地把 OpenDDE 纳入了评估体系——OpenAI 将其用于湿实验三模型过滤集成，<sup class="cite"><a href="#ref-5">[5]</a></sup>Anthropic 将其纳入 10 模型统一复评。<sup class="cite"><a href="#ref-2">[2]</a></sup>

不过，两条路线在“生成与验证如何耦合”上都留有空位：

- **内生生成 + 后置过滤（OpenAI）** 提供了极佳的自然语言可控性，无需重训条件头即可表达拓扑、热点与序列差异要求；<sup class="cite"><a href="#ref-5">[5]</a></sup>但折叠模型目前只站在提交之后的“终审筛子”位置，尚未把残基级三维诊断反馈回下一轮推理。
- **提示词驱动的工具编排（Anthropic）** 充分发挥了成熟开源工具链的物理精度，并大幅降低了算力成本；<sup class="cite"><a href="#ref-2">[2]</a></sup><sup class="cite"><a href="#ref-3">[3]</a></sup>但分子生成外包给外部扩散与逆折叠模型，更侧重验证智能体自主跑通整场任务，而非为残基级因果修改与长程策略训练提供类型化可控闭环。<sup class="cite"><a href="#ref-6">[6]</a></sup>

这自然引出第三条中间路线：保持 LLM 作为带生物物理假设的直接序列设计师（接近 OpenAI），同时把它放进一个类型化、可审计的框架里，让全原子折叠 Oracle 在每一轮都充当交互式老师。

## OpenDDE-Harness：让 LLM 负责设计，把折叠 Oracle 变成老师

这正是我在 Aureka Biotechnologies 实习期间参与构建的 OpenDDE-Harness<sup class="cite"><a href="#ref-6">[6]</a></sup>，底层依托开源全原子基础模型 OpenDDE。<sup class="cite"><a href="#ref-7">[7]</a></sup><sup class="cite"><a href="#ref-8">[8]</a></sup>正如技术报告第 2.2 节与 Claude Science 的对照所指出的：Claude Science 检验的是智能体依据提示词自主编排战役的能力，而 OpenDDE-Harness 则面向抗体优化构建了一套可复用、有类型契约、全流程可审计的迭代闭环：<sup class="cite"><a href="#ref-6">[6]</a></sup>

1. **冻结权重的 LLM 做受约束序列设计。** 不更新任何模型参数，LLM Designer 在全 CDR 重设计与局部 CDR 突变两种策略间切换，面向 VHH、scFv 或双链 VH/VL 抗体严格锁定框架区。每条类型化修改提案都附带明确生物物理假设（如引入芳香族锚点、延伸氢键侧链或调节 CDR-H3 电荷互补酸性表位）。<sup class="cite"><a href="#ref-6">[6]</a></sup>
2. **确定性门控与 OpenDDE 逐轮三维评估。** 执行层先拦截非法氨基酸、越权框架修改与重复候选，再调用 OpenDDE（仓库已升级至 10 亿参数 `OpenDDE-v2` 权重）预测抗体–抗原复合物结构。<sup class="cite"><a href="#ref-6">[6]</a></sup><sup class="cite"><a href="#ref-8">[8]</a></sup>每轮轮换折叠随机种子，并用完全隔离的 held-out `post_refold` 种子复验（`fold.rotate_seeds: true`），防止迭代智能体针对单一随机种子刷分。
3. **多视角结构反思。** 结构预测不再只回传一个孤立分数，诊断技能会从界面互作（氢键、盐桥、π–π 堆积、疏水堆积与位阻）、演化谱系（候选树上的高频突变信号）与成药性（人源化、序列风险、聚集与溶解度）三个视角输出结构化反馈，指导下一轮提案而不篡改确定性筛选规则。<sup class="cite"><a href="#ref-6">[6]</a></sup>
4. **保留失败记录的种群演化记忆。** 通过、被拒与失败候选均留在带 paratope/epitope 双门控的演化树里，配合保持多样性的父代采样驱动进化。系统不靠改写权重即可在轮次间积累证据、避开死胡同，沉淀出的可审计轨迹也可直接用于后续长程继续预训练与强化学习后训练。<sup class="cite"><a href="#ref-6">[6]</a></sup>

点击或播放下方交互演示，可以直观看到一条抗体谱系如何在 Design、Oracle 与 Reflection 闭环中演化。

<div class="blog-widget" data-widget="harness-loop"></div>

这些逐轮序列突变最终如何在三维结构上体现出来？OpenDDE-Harness 技术报告第 3.2 节记录了一条针对七次跨膜受体 CXCR4 的 112 轮 VHH 演化谱系。<sup class="cite"><a href="#ref-6">[6]</a></sup>对比第 1 轮初始候选与第 112 轮精修结构可以看到，VHH 的 CDR 环从胞外环边缘的松散接触一步步深入跨膜口袋内部，预测界面氢键从 8 条增至 14 条、新增 1 个盐桥，种群中 `ipTM ≥ 0.80` 的候选比例也从早期的 29% 提升至后期的 82%。<sup class="cite"><a href="#ref-6">[6]</a></sup>

<div class="blog-widget" data-widget="structure-evolution"></div>

### 湿实验检验结果

在 OpenDDE-Harness 技术报告的湿实验验证中，团队合成了 80 条优先候选抗体，经 Carterra SPR 或 BLI 在 4 组靶点与抗体形式上测定，共获得 38/80 有效结合体（47.5%），覆盖可溶性胞外域与七次跨膜 GPCR 受体 CXCR4，代表性亲和力在 RAGE 上达到 540 pM、在 CXCR4 VHH 上达到 4.5 nM。<sup class="cite"><a href="#ref-6">[6]</a></sup>

<div class="blog-widget" data-widget="cohort-chart"></div>

需要说明的是，OpenAI（322 条从头迷你蛋白 10.9%；抗体 CDR 改造 65.8%–70.3%）、<sup class="cite"><a href="#ref-5">[5]</a></sup>Anthropic（1,320 条从头迷你蛋白 26.8%；单靶点 35.1%；rank-1 49%）<sup class="cite"><a href="#ref-2">[2]</a></sup>与 OpenDDE-Harness（80 条框架锁定抗体 47.5%）<sup class="cite"><a href="#ref-6">[6]</a></sup>的命中率不可作排行榜横向比较——三者在靶点难度、分子形式、算力预算与判定阈值上各不相同。它们共同证明的是：LLM 推理已真正进入可交付湿实验阳性分子的阶段，接下来的关键在于如何将语言推理、三维物理验证与实验反馈更紧密地耦合。

## 未来展望

同时参与全原子基础模型（OpenDDE v1<sup class="cite"><a href="#ref-7">[7]</a></sup> 与 OpenDDE-v2<sup class="cite"><a href="#ref-8">[8]</a></sup>）和智能体设计框架<sup class="cite"><a href="#ref-6">[6]</a></sup>之后，我认为当下“内生大模型”与“外部专用工具”的割裂只是过渡态，接下来有四个方向最值得关注：

### 1. 通用推理主干与原生全原子表征融合

无论靠临时 Python 脚本构造坐标（OpenAI）还是靠阅读结构文字摘要（OpenDDE-Harness），都会损失环区张力、水分子桥连等精细几何信息。蛋白质多模态语言模型（Evolla<sup class="cite"><a href="#ref-10">[10]</a></sup>）与统一全原子生成世界模型（ODesign<sup class="cite"><a href="#ref-9">[9]</a></sup>、OpenDDE-v2<sup class="cite"><a href="#ref-8">[8]</a></sup>）正指向让模型原生理解并编辑序列、自然语言与三维原子坐标，同时在关键门控处保留物理验证器。

### 2. 长程策略训练与防御 Oracle 刷分

Anthropic 在 BBF-14 和 MBP 上的失手<sup class="cite"><a href="#ref-2">[2]</a></sup>与 OpenAI 对逆折叠记忆的排查<sup class="cite"><a href="#ref-5">[5]</a></sup>都表明，协同折叠分数只是不完美代理，更强的智能体会更快钻验证器的空子。除了种子轮换、隔离复折与跨模型校验，更需要用带成败记录的可审计轨迹训练长程设计策略（OpenDDE-Harness 第 2.3 节），<sup class="cite"><a href="#ref-6">[6]</a></sup>并依托面向真实实验传感图的确定性评测基准（如 SPR-Bench<sup class="cite"><a href="#ref-11">[11]</a></sup>）检验智能体。

### 3. 跨项目的长期科研记忆

现有智能体换一个靶点往往重新“失忆”。把历史序列、三维结构与界面聚类沉淀为可溯源的本地多模态记忆（这也是 Protea<sup class="cite"><a href="#ref-12">[12]</a></sup> 的目标），能让智能体在不频繁重训底模的情况下积累对骨架耐受度与序列风险的长期实验室直觉。

### 4. 打通高通量湿实验递归闭环

FlashPairformer 等推理加速<sup class="cite"><a href="#ref-3">[3]</a></sup>大幅缓解算力瓶颈后，真正的上限将更快回到结合动力学、表达量与体内功能等实验真值。在 OpenDDE-v2<sup class="cite"><a href="#ref-8">[8]</a></sup> 中，将设计模型与酵母连续演化、高通量微液滴筛选结合，每两周即可沉淀数百万条分级亲和力数据反哺模型迭代。前端是细粒度推理的 LLM Harness，后端是高通量闭环实验，蛋白质设计才会真正走向递归科学学习。

## 参考文献

<ol class="ref-list">
  <li id="ref-1">Anthropic (2026-08-18). <em>Claude accelerates protein design and analytical chemistry</em>. <a href="https://www.anthropic.com/research/Claude-accelerates-protein-design" target="_blank" rel="noopener noreferrer">官方博客</a>.</li>
  <li id="ref-2">Claude Science &amp; Amir Shanehsazzadeh, Anthropic (2026-08-18). <em>Autonomous de novo protein binder design with Claude</em>. <a href="https://assets.claude.com/30bf50e22a01388bb29bf077ee3f244531594b7a.pdf" target="_blank" rel="noopener noreferrer">技术报告 (PDF)</a> · <a href="https://huggingface.co/datasets/Anthropic/claude-protein-binder-design" target="_blank" rel="noopener noreferrer">提示词与数据集 (Hugging Face)</a>.</li>
  <li id="ref-3">Anthropic (2026-09-17). <em>How Claude is uplifting biomolecular modeling</em>. <a href="https://www.anthropic.com/research/claude-uplifts-biomolecular-modeling" target="_blank" rel="noopener noreferrer">官方博客</a> · <a href="https://assets.claude.com/e96b5807039a88168733d9687afe41dfbbd5de13.pdf" target="_blank" rel="noopener noreferrer">技术报告 (PDF)</a> · <a href="https://github.com/anthropics/uplifting-biomolecular-modeling" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-4">OpenAI (2026-11-24). <em>GPT-6 models demonstrate intrinsic protein-design capabilities</em>. <a href="https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/" target="_blank" rel="noopener noreferrer">官方博客</a>.</li>
  <li id="ref-5">Masatoshi Uehara, Edward Zhou, Joshua Park, Morgan Griffiths, Austin Clyde, ..., Joy Jiao — OpenAI Life Science Team &amp; Onava AI (2026-11-24). <em>GPT-6 as a Universal Foundation Model for Protein Biology: Beyond Specialized Models</em>. <a href="https://cdn.openai.com/pdf/gpt-6-a-universal-foundation-model-for-protein-biology.pdf" target="_blank" rel="noopener noreferrer">预印本 (PDF)</a>.</li>
  <li id="ref-6">OpenDDE Project, Aureka AI Research (2026). <em>Unlocking the Power of LLM Reasoning in Antibody Design with OpenDDE-Harness</em>. <a href="https://www.alphaxiv.org/abs/2611.llm-reasoning-antibody-design-opendde" target="_blank" rel="noopener noreferrer">alphaXiv</a> · <a href="https://github.com/aurekaresearch/OpenDDE-Harness/blob/main/docs/assets/OpenDDE_harness_tech_report.pdf" target="_blank" rel="noopener noreferrer">技术报告 (PDF)</a> · <a href="https://github.com/aurekaresearch/OpenDDE-Harness" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-7">Aureka AI OpenDDE Project (2026). <em>Folding, Reasoning, and Scaling with Open-source Drug Discovery Engine (OpenDDE v1)</em>. <a href="https://arxiv.org/abs/2607.03787" target="_blank" rel="noopener noreferrer">arXiv:2607.03787</a> · <a href="https://github.com/aurekaresearch/OpenDDE" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-8">Aureka AI Research (2026). <em>OpenDDE-v2: Closing the Loop for Recursive Learning on Biologics at Scale</em>. <a href="https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf" target="_blank" rel="noopener noreferrer">技术报告 (PDF)</a> · <a href="https://github.com/aurekaresearch/OpenDDE" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-9">Odin Zhang, Xujun Zhang, Haitao Lin, Cheng Tan, ..., Yuyang Tao, ..., Siqi Sun, Tingjun Hou, Shuangjia Zheng (2025). <em>ODesign: A World Model for Biomolecular Interaction Design</em>. <a href="https://arxiv.org/abs/2510.22304" target="_blank" rel="noopener noreferrer">arXiv:2510.22304</a> · <a href="https://github.com/OTeam-AI4S/ODesign" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-10">Xibin Zhou, Chenchen Han, Yingqi Zhang, Huan Du, ..., Yuyang Tao, et al. (2025). <em>Decoding the Molecular Language of Proteins with Evolla</em>. <a href="https://doi.org/10.1101/2025.01.05.630192" target="_blank" rel="noopener noreferrer">bioRxiv</a> · <a href="https://github.com/westlake-repl/Evolla" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-11">Yuyang Tao (2026). <em>SPR-Bench: Executable experimental-data benchmark for protein and antibody SPR sensorgram analysis</em>. <a href="https://github.com/FarmerTao/SPR-Bench" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
  <li id="ref-12">Yuyang Tao (2026). <em>Protea: Evidence-linked local memory for protein-design agents</em>. <a href="https://github.com/FarmerTao/protea" target="_blank" rel="noopener noreferrer">GitHub</a>.</li>
</ol>

---

*如果你也在探索大语言模型蛋白质设计、科研智能体框架或确定性实验评测基准，欢迎邮件交流：[26110890018@m.fudan.edu.cn](mailto:26110890018@m.fudan.edu.cn)。*
