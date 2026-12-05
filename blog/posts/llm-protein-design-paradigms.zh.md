2026 年 8 月至 11 月间，Anthropic 和 OpenAI 相继发布了基于通用大语言模型、且经过独立湿实验验证的蛋白质结合体设计成果。<sup class="cite"><a href="#ref-1">[1]</a></sup><sup class="cite"><a href="#ref-4">[4]</a></sup>把两家的工作放在一起细读，最有启发的地方不只是两边都拿到了湿实验阳性分子，而是它们围绕同一个核心问题押注了几乎相反的技术路线：**大语言模型在蛋白质设计中，到底应该充当专用生物软件的自主编排器，还是应该亲自充当分子生成器？**

但如果直接通读两家的官方博客与技术报告原文，还会发现一个容易被二手报道忽略的关键事实：两家其实都没有彻底抛开专用结构预测模型，真正拉开分歧的，是它们把大模型的能力边界画在了流水线的哪一段。

## 两条相反的路线：工具编排 vs. 模型内生能力

### Anthropic：自主编排开源工具链（2026 年 8 月与 9 月）

2026 年 8 月 18 日，Anthropic 旗下 **Claude Science** 团队发布了自主从头（*de novo*）迷你结合蛋白设计研究，使用 **Claude Opus 4.8** 与 **Claude Mythos Preview** 在无人工科学干预的条件下完成多靶点设计。<sup class="cite"><a href="#ref-1">[1]</a></sup><sup class="cite"><a href="#ref-2">[2]</a></sup>Anthropic 没有要求 Claude 凭空输出三维原子坐标，而是把蛋白设计专家的完整工作流写成一份约 16,000 词（约 30,000 token）的协议提示词——其中不包含任何靶点的预设表位、骨架或序列。只给模型提供靶点名称、UniProt 编号、物种、多聚体状态、联网与文献访问权限，以及 Modal 云端 GPU 预算（多靶点 48 小时模式最高 12,500 张 H100 小时 / 5 万美元；单靶点 24 小时模式每靶点最高 2,500 张 H100 小时 / 1 万美元），Claude 通过双层子智能体（sub-agents）自主推进整场设计。<sup class="cite"><a href="#ref-2">[2]</a></sup>

仔细看技术报告里的工具清单，Claude 编排的并不是某两个固定软件，而是一整套动态组合的开源生态：由于许可协议限制，**AlphaFold 3 权重、Rosetta/PyRosetta 与 ESM3 均被排除在外**；Claude 从公开代码库自行构建容器镜像，围绕每个靶点灵活调度 **10 种开源结构生成方法**（主力包括 PXDesign、RFdiffusion3、Genie 3、FreeBindCraft、BoltzGen、RFdiffusion 与 Proteina-Complexa），序列设计以 **SolubleMPNN** 为主（辅以 SolubleCaliby、ProteinMPNN 及联合协同设计），中间还会执行多轮计算优化（局部扩散重设计、逆折叠重采样、预测-重设计循环与点突变），最后用 **ESMFold2、ESMFold2-Fast 与 Protenix v2** 组成的协同折叠集成模型，按 4:1 加权的 `ipSAE_min` 与 `sc-DockQ` 综合排序并交付每靶点 30 条候选。<sup class="cite"><a href="#ref-2">[2]</a></sup>

两家独立 CRO（**Adaptyv Bio** 与 **Twist Bioscience**）在不了解模型来源与排名的盲测条件下，按原样合成并测定了全部交付序列。剔除在两家实验室均发生非特异性聚集的成熟态 GDF-8 后，在 **15 个可解读靶点的 1,320 条设计中，共有 354 条确认结合（综合命中率 26.8%），15 个靶点中有 14 个拿到阳性结合体**。<sup class="cite"><a href="#ref-2">[2]</a></sup>分模式来看，48 小时多靶点模式下 Opus 4.8 为 **22.6%**（88/390），Mythos Preview 为 **26.7%**（104/390）；24 小时单靶点模式下 Mythos Preview 升至 **35.1%**（158/450，在共享的 13 个靶点上为 36.7%）。排序校准同样亮眼：各靶点仅测**排名第 1（rank-1）**的那条设计，命中率就达到 **49%**（20/41）。在公开竞赛靶点 **RBX1** 上，Mythos Preview 单靶点模式取得 **40%** 命中率（全部三轮合并 28/90，对比 GEM × Adaptyv 公开竞赛中人类参赛者的 9/245 即 3.7%），其第 1 名设计在同板 Adaptyv 测定中对游离 RBX1 亲和力达 **3.9 nM**，而同板重合成的竞赛冠军为 45 nM（跨实验室综合记录 <i>K</i><sub>D</sub> 为 7.0 nM；Twist 测定结合 CUL1–RBX1 复合物为 8.4 nM）。<sup class="cite"><a href="#ref-2">[2]</a></sup>此外，Opus 4.8 在三聚体 **TNFα** 上做出 12/150 结合体（包含人/食蟹猴/小鼠跨种属交叉结合体），全项目还诞生了 15 个含 ≥20% β 折叠的阳性结合体；但在麦芽糖结合蛋白 MBP（0/90）与人工从头设计的 β 桶蛋白 BBF-14（3/90）上表现受挫。<sup class="cite"><a href="#ref-2">[2]</a></sup>

一个月后（2026 年 9 月 17 日），Anthropic 专门回应了“单靶点 1 万美元算力太贵”的质疑：他们让 Claude 编写底层 GPU 算子 **FlashPairformer** 并优化了 30 多个开源生物分子模型（平均提速约 4 倍，同时推出可在单节点 GPU 上折叠超 10,000 token 大分子复合物的低显存 Big 模式）。<sup class="cite"><a href="#ref-3">[3]</a></sup>借助这批加速工具，单个 Claude 实例只需 1 张 H200 GPU、无需子智能体、提示词从 16,000 词精简到约 1,100 词，就能在约 **低两个数量级的 GPU 小时消耗**下（每靶点 GPU 加 token 总费用约 150 美元）达到与 8 月相当的计算 `ipSAE` 指标。<sup class="cite"><a href="#ref-3">[3]</a></sup>

### OpenAI：依靠通用推理与代码的内生蛋白能力（2026 年 11 月）

2026 年 11 月 24 日，OpenAI 提出了针锋相对的路线。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>在预印本引言与 Figure 1 中，OpenAI 明确以 Claude Science 等“工具编排智能体”为参照，发问：通用前沿推理模型（**GPT-6** 系列，包括 GPT-6、**GPT-6.2** 及更新的内部模型）是否已经具备**内生蛋白质能力（intrinsic protein capabilities）**——即在生成阶段不调用任何预训练专用蛋白模型、也不联网，只凭借通用科学推理与常规编程工具（编写 Python 脚本检查靶点表面几何、依据键长与二面角搭建螺旋/β 发夹、自检空间位阻），直接完成结构设计、序列逆折叠、分子对接与突变效应预测？<sup class="cite"><a href="#ref-5">[5]</a></sup>

这里最容易被误读的是 OpenAI 与 **Onava AI** 合作的湿实验设计。OpenAI **并没有**宣称自己用 GPT-6.2 零工具端到端直出从头迷你结合蛋白，而是把内生生成能力拆成**两个独立环节**分别验证，且所有湿实验候选在下单合成前，**依然统一依赖三个专用协同折叠模型（ESMFold2、Boltz-2 与 OpenDDE）做过滤排序**：<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>

- **环节一 · 内生三维骨架生成（替代 RFdiffusion）：** 给定 5 个靶点结构与结合热点，预发布版 GPT-6.2 直接写代码生成三维迷你结合蛋白骨架；随后由专用逆折叠模型 **SolubleMPNN** 为每条骨架分配 8 条氨基酸序列，再经 ESMFold2 / Boltz-2 / OpenDDE 三模型集成筛选。<sup class="cite"><a href="#ref-5">[5]</a></sup>在 1 µM BLI 初筛中，**322 条设计有 35 条呈现阳性结合（10.9%）**，5 个靶点全部出苗：PD-L1（5/92）、IL-7Rα（3/93）、TrkA（1/46）、VEGF-A（8/46）和 IL-17A（18/45，多浓度 BLI 亲和力低至 **1.21 nM**）。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>
- **环节二 · 内生序列设计与逆折叠（替代 ProteinMPNN / AbMPNN）：** 在另一组独立实验中，GPT-6.2 直接根据三维骨架生成氨基酸序列。针对隐藏原序列的已有迷你结合蛋白，初筛命中率达到 MDM2 75/88（85%）、VEGF-A 26/42（62%）、PD-1 8/59（14%）；更关键的是，在 3 个**未公开的 GPT-6.2 自生成骨架**（2 个 PD-L1、1 个 IL-7Rα）上，GPT-6.2 重新设计的序列取得了 **14 / 107（13.1%）** 命中，其中两条 PD-L1 阳性序列与原先 ProteinMPNN 序列在 90 个位点上分别相差 52 个和 58 个氨基酸，有力排除了单纯记忆。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>在抗体任务中，隐藏全部 3 条 HCDR 序列对未公开 IL-4Rα 纳米抗体（VHH）做逆折叠，命中 **128 / 182（70.3%）**（CDR 中位一致性 46.0%；突变 17/25 个 CDR 位点的变体仍保持 10.3–21.8 nM 结合）；针对 5 个抗 PD-1/PD-L1 临床抗体家族要求改写约 50% HCDR 残基（且 HCDR3 突变超 40%），以 scFv 片段测试命中 **179 / 272（65.8%）**。<sup class="cite"><a href="#ref-5">[5]</a></sup>

计算基准上，OpenAI 内部新模型在 MotifBench 基序搭建（43.7% vs. RFdiffusion 27.8%）、CATH 拓扑条件生成（18.9% vs. Proteina 17.1%）、PoseBusters 与 Scarpino 小分子对接（93–97% vs. DiffDock 50–60%）以及突变效应排序（超过 ESM2-650M）上均逼近或超越专用基线，还能以极高服从度响应自然语言对螺旋/折叠数量和界面接触的指令。<sup class="cite"><a href="#ref-4">[4]</a></sup><sup class="cite"><a href="#ref-5">[5]</a></sup>但 OpenAI 也在博客 Limitations 一节中坦诚指出了**锯齿状能力边界（jagged frontier）**：单靠序列从头预测全蛋白单体折叠时，模型平均 TM-score 虽从 0.16（GPT-5.6）升至 0.26（GPT-6.2）和 **0.38**（最新内部模型），仍远低于 **ESMFold2（0.93）**；因此其湿实验项目目前仍离不开 Boltz-2、OpenDDE 与 ESMFold2 等专用结构预测模型来过滤候选。<sup class="cite"><a href="#ref-4">[4]</a></sup>

<div class="blog-widget" data-widget="paradigm-explorer"></div>

## 生成与验证之间的不对称性

把两份原文并排拆解，会发现一个高度一致的结构性结论：**通用大语言模型在分子推理与自然语言可控生成上进展极快，但在三维全原子结构验证上，专用协同折叠模型目前依然不可替代。**

一个很有意思的细节是两篇论文里共同出现的名字：即便是主打“模型内生蛋白能力”的 OpenAI，也在湿实验筛选阶段把 **OpenDDE** 与 ESMFold2、Boltz-2 一起作为三模型集成验证器；<sup class="cite"><a href="#ref-5">[5]</a></sup>而 Anthropic 在事后用 10 个开源协同折叠模型做统一复评时，同样把 **OpenDDE** 纳入了评估阵列。<sup class="cite"><a href="#ref-2">[2]</a></sup>

但两条路线在“如何把 LLM 与结构验证耦合起来”上，各自留下了明显的缝隙：

- **内生生成 + 后置过滤（OpenAI 路线）** 的最大魅力是语义可控性——无需重训专用条件头，只需改提示词就能指定二级结构数量、包埋残基或 50% 的 CDR 序列差异度。<sup class="cite"><a href="#ref-5">[5]</a></sup>但在其当前的湿实验流程中，专用折叠模型只停留在提交之后的“终审筛子”位置，并没有把三维结构的残基级诊断反馈回下一轮推理。
- **提示词驱动的工具编排（Anthropic 路线）** 充分发挥了成熟开源生成器与协同折叠集成模型的物理精度，并通过算子加速大幅压低了单靶点成本。<sup class="cite"><a href="#ref-2">[2]</a></sup><sup class="cite"><a href="#ref-3">[3]</a></sup>不过，具体分子生成仍然外包给外部扩散与逆折叠工具，工作流逻辑主要封装在提示词里，更像“验证智能体能否自主跑完一次战役”，而不是一个面向残基级因果修改与长程智能体训练的类型化可控系统。<sup class="cite"><a href="#ref-6">[6]</a></sup>

这自然指向一条中间路线：**继续让 LLM 自己做带有生物物理假设的残基级设计师（这一点与 OpenAI 接近），同时把它放进一个类型化、可审计的状态机框架里，让高精度全原子折叠 Oracle 在每一轮都充当交互式老师，而不仅仅是一次性的末端过滤器。**

## OpenDDE-Harness：让 LLM 负责设计，把折叠 Oracle 变成老师

这正是我在 Aureka Biotechnologies 实习期间参与构建的 **OpenDDE-Harness**<sup class="cite"><a href="#ref-6">[6]</a></sup> 所选择的架构，底层依托我们开源的全原子生物分子基础模型 **OpenDDE**。<sup class="cite"><a href="#ref-7">[7]</a></sup><sup class="cite"><a href="#ref-8">[8]</a></sup>

正如 OpenDDE-Harness 技术报告第 2.2 节与 Claude Science 的直接对比所指出的：Claude Science 评估的是智能体能否依据提示词自主编排外部工具跑完一场设计，而 OpenDDE-Harness 则把大模型推理沉淀为一个**可复用、有类型契约、全流程可审计的迭代抗体优化系统**：<sup class="cite"><a href="#ref-6">[6]</a></sup>

1. **冻结权重的 LLM 直接做受约束的序列设计。** 不修改大模型任何参数，LLM Designer 面向 VHH、scFv 或双链 VH/VL 抗体在两种互补策略（*全 CDR 重设计*与*局部 CDR 突变*）之间切换，严格锁定框架区残基。每次输出都是带明确生物物理假设的结构化修改提案（例如引入芳香族锚点、延伸极性侧链构筑氢键，或调节 CDR-H3 电荷以互补酸性表位）。<sup class="cite"><a href="#ref-6">[6]</a></sup>
2. **确定性控制器与 OpenDDE Oracle 逐轮做三维验证。** 执行层先校验氨基酸合法性、框架区锁定与去重，再调用 OpenDDE（仓库现已升级至 10 亿参数 `OpenDDE-v2` 权重）预测完整抗体–抗原复合物结构。<sup class="cite"><a href="#ref-6">[6]</a></sup><sup class="cite"><a href="#ref-8">[8]</a></sup>为防止迭代智能体对着单一折叠随机种子刷分（reward hacking），Harness 默认每轮轮换折叠种子，并用完全隔离的 held-out `post_refold` 种子复验（`fold.rotate_seeds: true`）。
3. **多视角反思（Reflection）把三维结构翻译成下一轮行动计划。** 结构预测不再只返回一个孤立分数，诊断技能会从三个维度拆解复合物：*界面相互作用*（氢键、盐桥、π–π 堆积、疏水接触、空间冲突）、*演化谱系*（候选树上的高频有效/无效突变规律）与*成药性*（人源化、序列风险位点、聚集与溶解度）。反思模块输出结构化指导，但绝不越权篡改确定性筛选规则。<sup class="cite"><a href="#ref-6">[6]</a></sup>
4. **持久化种群图谱同时记住成功与失败。** 通过、被拒与失败的候选全部保留在带 paratope/epitope 双门控的演化谱系树里，由兼顾多样性与精英的父代采样器驱动下一轮进化。系统不靠更新权重就能在轮次间积累证据、避开死胡同，而且产出的完整可追溯轨迹天然可作为长程继续预训练与强化学习后训练（RL post-training）的离线语料。<sup class="cite"><a href="#ref-6">[6]</a></sup>

你可以点击或播放下面的交互演示，直观追踪一条抗体谱系如何在 Design、Oracle 与 Reflection 闭环中一步步演进。

<div class="blog-widget" data-widget="harness-loop"></div>

### 湿实验检验结果

在 OpenDDE-Harness 技术报告公布的实验队列中，团队合成了 80 条优先候选抗体，通过 Carterra SPR 或 BLI 在 4 组靶点与抗体形式上实测结合活性，最终获得 **38 / 80（47.5%）的有效结合体**，既包含可溶/胞外域靶点，也覆盖极具挑战的七次跨膜 GPCR 受体 CXCR4；代表性结合体实测亲和力在 RAGE 上达到 **540 pM**，在 CXCR4 VHH 上达到 **4.5 nM**。<sup class="cite"><a href="#ref-6">[6]</a></sup>

<div class="blog-widget" data-widget="cohort-chart"></div>

这里同样需要一句严谨的声明：**OpenAI**（5 靶点 322 条从头迷你结合蛋白命中 10.9%，另加抗体 CDR 逆折叠/重设计命中 65.8%–70.3%）、<sup class="cite"><a href="#ref-5">[5]</a></sup>**Anthropic**（15 靶点 1,320 条从头迷你结合蛋白综合命中 26.8%、单靶点模式 35.1%、rank-1 命中 49%）<sup class="cite"><a href="#ref-2">[2]</a></sup>与 **OpenDDE-Harness**（4 组队列 80 条框架锁定抗体命中 47.5%）<sup class="cite"><a href="#ref-6">[6]</a></sup>的湿实验数字**绝不能直接当作排行榜横向比较**。三项工作在靶点难度、分子形式（从头迷你蛋白 vs. 固定骨架抗体）、计算预算与阳性判定阈值上差异显著。把三份结果合在一起看，真正确定的结论比单个百分比更重要：LLM 推理已经越过“读文献写总结”的阶段，进入可交付湿实验阳性分子的工程期，而接下来的胜负手在于**如何耦合语言推理、三维物理验证与实验反馈**。

## 未来展望：接下来会走向何方？

同时参与全原子基础模型（OpenDDE v1<sup class="cite"><a href="#ref-7">[7]</a></sup> 与 OpenDDE-v2<sup class="cite"><a href="#ref-8">[8]</a></sup>）和智能体设计框架<sup class="cite"><a href="#ref-6">[6]</a></sup>的经历让我觉得，当下“内生大模型”与“外部专用工具”的分野只是过渡形态。未来一两年，有四个演进方向最值得关注：

### 1. 通用推理主干与原生全原子表征的融合

目前，LLM 设计师要么靠临时编写 Python 几何脚本来构造三维坐标（OpenAI），要么靠阅读结构预测的文字摘要来做决策（OpenDDE-Harness），这两种接口都会损失二面角张力、水分子桥连等细腻的原子几何信息。从蛋白质多模态语言模型 **Evolla**<sup class="cite"><a href="#ref-10">[10]</a></sup> 到统一全原子生成世界模型 **ODesign**<sup class="cite"><a href="#ref-9">[9]</a></sup> 与 **OpenDDE-v2**<sup class="cite"><a href="#ref-8">[8]</a></sup>，趋势正指向把序列、自然语言和三维原子表征纳入同一推理主干，同时在关键门控节点保留高精度物理验证器。

### 2. 训练长程设计策略与防御 Oracle 刷分

无论是 Anthropic 在 BBF-14 和 MBP 上看到的“计算打分接近高命中靶点、湿实验却几乎全军覆没”，<sup class="cite"><a href="#ref-2">[2]</a></sup>还是 OpenAI 对逆折叠记忆偏差的细致核查，<sup class="cite"><a href="#ref-5">[5]</a></sup>都说明计算协同折叠分数仍是近似代理。智能体越聪明，就越容易钻代理指标的空子。未来的系统一方面需要更硬核的抗作弊验证（随机种子轮换、隔离 `post_refold` 复折、多模型集成、前置成药性门控），另一方面需要把带成败记录的可审计轨迹用于训练长程决策策略（OpenDDE-Harness 第 2.3 节所规划的方向），<sup class="cite"><a href="#ref-6">[6]</a></sup>并建立面向真实实验传感图的确定性评测基准（这也是我近期做 **SPR-Bench**<sup class="cite"><a href="#ref-11">[11]</a></sup> 的初衷）。

### 3. 跨项目的长期科研记忆

即便是能自主跑满 48 小时的多智能体系统，换一个新靶点后往往还是“重新失忆”。成熟的抗体与蛋白工程团队靠的是复利记忆：哪些骨架耐受长 CDR-H3、哪些序列基序容易引发非特异性粘附、面对不同电荷或疏水表位有哪些常见破局路径。把历史序列、三维结构档案与界面聚类沉淀为可溯源的本地多模态记忆（这是我做 **Protea**<sup class="cite"><a href="#ref-12">[12]</a></sup> 的出发点），能让智能体在不频繁重训底模的前提下积累真正的“实验室直觉”。

### 4. 打通“计算推理 + 高通量湿实验”的递归闭环

当 Anthropic 的 FlashPairformer<sup class="cite"><a href="#ref-3">[3]</a></sup> 把计算推理成本压低两个数量级之后，真正的上限会更快回到实验真值：结合动力学、表达量、特异性与体内功能。在 **OpenDDE-v2**<sup class="cite"><a href="#ref-8">[8]</a></sup> 中，把全原子设计模型与酵母连续演化、高通量微液滴筛选打通后，每两周就能将设计转化为数百万条带亲和力分级的实测数据，反哺下一代模型权重。让具备细粒度假设推理能力的 LLM Harness 站在前端、高通量闭环实验站在后端，蛋白质设计才会真正从“一次性抽卡”进化为递归科学学习。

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
