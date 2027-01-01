# MindLab 数学课程对照表

基线 [66f685e](https://github.com/ytao0869-source/mindlab/tree/66f685e) 的 219 个能力节点和 444 条直接先修边，逐 ID 检查无断链、无环。按能进入课堂、做例题、操作实验并交独立卷的标准计数。目录中的 course_status、review_status 与课堂代码分离，短讲、筛查题、外链、实验室和 AI 缓存均不单算一课。

现有 **304 节独立互动课、1,216 道独立检测题**。工程内共有 306 个能力目标、647 条直接先修边。原目录 219 项包含 217 节课及 2 条共享映射。在此基础上另增 87 节。课堂按 ID 去重，筛查题、练习变式及跨学段快捷入口不重复计数。课标逐条命中率尚不能计算。

学段 | 目录目标 | 独立课堂 | 独立题
---|---:|---:|---:
小学必要基础 | 64 | 64 | 256
初中 | 112 | 110 | 440
初高中衔接 | 4 | 4 | 16
高中必修 | 63 | 63 | 252
高中选择性必修 | 53 | 53 | 212
高考综合 | 10 | 10 | 40
合计 | 306 | 304 | 1216

初中栏目还显示 4 节初高中衔接课，页面数字与分列统计的差异来自这一分组。小学的正数和负数链接复用第 130 课，只计入初中。

## 判定与局限

- math.j.syselim 复用 math.j.sys。例 1 相加、例 2 相减，检测第 1、3 题含代回两式核对和整式同乘消元。math.j.quadfactor 复用 math.j.quadeq。例 2、3 逐因式置零、保留零根，实验查两根，第 3 题有迁移。两个入口在课程搜索中可用。
- 其他同名或相近课按能力拆分。例如高中函数代入题不足以单独检验初中对应关系是否唯一，单步概率加一次抛币示例不足以覆盖完整树状图，估计总量也不能代替小学平均数的移多补少。待补指尚无满足此目标的完整专课或可直接复用课，可能已有零散例题。
- 先修列忠实记录工程依赖，不作硬门槛。例如正负数未必需要先完成整节应用题，数轴也不必先学完平面运动。按作答证据建议补学，允许跳过。学段和年级以项目当前分组为准，因数、公倍数、体积等按第三学段调整展示，未完成新教材逐册定位。课程存在与课标对齐分列。仅标出实际抽查的主题，其余待核。全表均未做官方审定、逐条完整性鉴定或地方考纲预测。

## 来源、版本及证据边界

1. 教育部[义教通知](https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html)和[2022 数学原版](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)第四学段含反比例函数、统计和作图。[高中 2017 年版 2020 修订通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)作历史参照。
2. 义教 2022 年版 2025 年修订，[项目所列青浦索引](https://fxzx.qpedu.cn/jhzx/kcjs/kcbz/511597.htm)详情未能直接打开，另查[转载 PDF](https://tiesto-math.com/standard-2025.pdf)。第一学段数与运算涉及万以内数位比较和整数四则，第三学段有分数小数混合运算，第四学段涉及有理数、根式、乘法公式、作图及统计。转载本未与部发原件逐页比对。
3. 高中 2017 年版 2025 年修订，[学校附件目录](https://www.scmlzx.cn/news/202511/497838942620618752.html)、[培训](https://xbzprtjcyj.swu.edu.cn/info/1077/1335.htm)和[学校转载 PDF](https://www.scmlzx.net/uploadfile/2025/1110/%EF%BC%883%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%E6%97%A5%E5%B8%B8%E4%BF%AE%E8%AE%A2%E7%89%88%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.pdf)，抽查函数与选择性必修数列。带星号的数学归纳法需另核适用要求。高考综合与初高中衔接是本项目编组。
4. 小学[人教 2024 一上公开目录索引](https://www.51jiaoxi.com/sx/tb_b3002391/p6/)可核 5 以内数、11 至 20，不能代替全六年级。[人教社 2024 初中新教材说明](https://www.pep.com.cn/xw/zt/hd/12/xjcjs/cz/202408/t20240826_1994351.html)说明函数分章、数据分组和四分位数。[旧九下目录](https://www.pep.com.cn/products/jc/czjks/201602/t20160228_1258442.shtml)有投影与视图，现行位置待核。[高中 2019 目录汇编](https://mathhand.com/chinese/science/mathematics/高中教科书数学目录.pdf)核两册必修与三册选择性必修章名，属第三方。项目 14 条来源中的高校附件未能核实逐册版本或授权，不复制教材题文。
## 课标与分册交叉核查

核的是“能力目标在什么来源出现、现有课堂是否真正练到”。有课不等于每一节教材、每条学业质量要求或每项实践活动均已验收。带星内容、选修、地方卷和不同版本分册不自动设为必学。新课为原创练习，课标和目录仅作目标索引，source_ids 指向项目已有来源，review_status 仍为 pending_review。

义教对照教育部 2022 通知与数学原版，并据 2025 修订转载本核第一至第四学段。高中对照 2017 年版 2020 修订通知和 2025 修订学校附件。公开转载本可查到正文，未核对两部 2025 版的部发原件。2025 义教第四学段仍明确要求按条件求反比例函数、研究图象和解决情境问题，对应 j.inverse、j.inversegraph、j.inversemodel，已更新旧表的待核标志。第四学段也明确包括三视图和展开图。教材分册调动不等于课标取消。

[小学分年级目录](https://11aike.com/textbooks/pep/)是独立教学站的滚动索引，取得一至三年级上下册与四至六年级上册。另查[四下 2023 目录](https://www.haoduoyun.cc/book/rjb/math/sx4x/104.shtml)、[五下单元](https://www.jyeoo.com/resource/tb/44/72256/1)、[六下单元](https://www.51jiaoxi.com/sx/tb_b3818/p3/)。后三册只作主题交叉核查，不混称同一新版。课程按学段分组，下面列举抽查落点，具体年级、课次和练习量仍须对照使用地课本。

范围 | 查到的代表性主题和工程落点 | 仍需核实
---|---|---
一上、一下 | 20 以内、100 以内数与加减，立体与平面图形。见 p.place、p.addsub、p.figures | 凑十、破十已补，实物点数与操作深度待核
二上、二下 | 表内乘除、有余数除法、万以内数、分类。见 p.multiply、p.divide、p.collect | 表内口诀与退位已补，熟练程度需通过后测确认
三上、三下 | 线角、长度、分数、小数、面积、观察物体。见 p.angle、p.unit、p.fraction、p.decimal、p.area | 已补积木多方向观察。亲手测量与实体搭建待核
四上、四下 | 万以上数、运算律、统计图及小数。见 p.bignum、p.estimate、p.laws、p.chart | 已补多位数笔算。旧版数学广角与新版编排差异
五上、五下 | 小数乘除、多边形、分数与体积、折线图。见 p.decimalcalc、p.area、p.fracadd、p.volume、p.chart | 展开与折叠实作、找次品等版本专题
六上、六下 | 分数乘除、圆、百分数、位置、比例尺、负数、圆柱与圆锥。负数情境可直接选 j.signed，不能将它另计一节 | 已接入负数共享入口和折扣。跨学科任务仍待核
七上、七下 | 有理数、整式、方程组、坐标、平行线和统计。见 j.ratadd、j.bracket、j.sys、j.coord、j.parallel | 分章变动、证明书写与动手作图
八上、八下 | 全等、轴对称、分式、四边形、函数与数据。见 j.congruent、j.sym、j.rationalexpr、j.function、j.quartile、j.box、j.cluster | 新旧版分册变动及软件统计口径
九上、九下 | 二次方程、二次及反比例函数、圆、相似、三角比、概率、投影与展开。见 j.quadeq、j.inverse、j.circle、j.simprove、j.trigratio、j.projection、j.net | 变换设计、综合证明与地方教材次序
必修第一册 | 集合逻辑、二次不等式、函数、指数对数、三角函数。原 h.zero 练零点和相邻整数定位，新 h.bisect 练停机与误差 | 编程框图与实际建模报告
必修第二册 | 向量、复数、立体、统计、概率。原 h.est 练均值与比例，新 h.percentile 练百分位阈值 | 三维绘图实践、探究项目
选择性必修第一册 | 空间向量、直线与圆、圆锥曲线。见 h.vec3 至 h.conicparam | 多解证明、动点轨迹和参数边界
选择性必修第二册 | 数列、导数。h.derivcalc 之外补 h.composite，限定内层一次函数 | 数学归纳法带星，另核适用范围
选择性必修第三册 | 计数、随机变量与分布、成对数据。h.regression 之外补 h.leastsq | 贝叶斯公式带星，软件分析、估计合理性
初高与高考衔接 | 原有 b.* 四课、g.* 十课，含函数导数、向量、解析几何、数列、空间、概率统计、建模 | 综合题分步表达、卷型及评分；不能据此推断 2028 命题

初中参考[旧六册目录](https://www.renjiaoshe.com/chuzhongshuxue.html)、[人教社换版介绍](https://www.pep.com.cn/xw/zt/hd/12/xjcjs/cz/202408/t20240826_1994351.html)及[新版八下公开索引](https://www.51jiaoxi.com/sx/tb_b3002635/p3/)。旧索引将第二十二、二十六章都列为二次函数，故不按该章号判缺课。出版社说明确认拆分函数章节、增加四分位数和分组。尚未取得全六册最新官方逐课目录。高中分册依据上述 2019 A 版目录汇编核对必修第 1—10 章和选择性必修第 1—8 章，仅确认章级对应。另阅[2026 全国卷评析](https://www.eol.cn/kaoshi/gaokao/gkst/202606/t20260607_2742314.shtml)作多种解法与迁移的检查线索，不作为未来考纲。

## 复核方法与待核实清单

在仓库根目录运行 `node tests/math-coverage.cjs`。脚本加载本地数据与判分函数，跳过应用启动和密钥恢复，网络请求会报错。核对课堂编号、重复节点、先修断链和循环、每课四题、正确与错误输入、解析存在、12 个双解实验、单调性两侧比较、参数区间抽样、两项共享映射和 45 分钟预算。还会逐行检查本表的链接、来源栏、先修关系与分组计数是否和实际工程一致。脚本不读取设备记录。

现有 304 节的 1,216 道独立检测题均有单独的参考值或计算式。第 1 至 217 课的 868 题按原题条件重新求值，包括 859 道数值题和 9 道选择题。选择题同时比对预期选项文字、正确位置与所有选项的判分。第 218 至 304 课有 348 项参照，并检查 472 种实验输入与 1,044 道迁移题参数实例的可运行性。

阅读修订覆盖 111 节课的 278 道题干，另强化 22 道题的分步推导。原题面字符串仍是草稿、历史答卷及错题去重的匹配依据，展示用语另存于 `math-solutions.js` 的 `MindLabQuizLabels`。脚本核对每个展示文本都有对应的原题，检查判分键不匹配时回退到原文。旧记录无需迁移，原有评分标准保持不变。

参考值按课堂编号和题序存放于测试脚本中，不由课程答案反填。人工判断和直接计数题使用常量，适用时写出计算式。若修改题干，须复核条件与参照，单独检查详解步骤。答数相符仍可能存在题意歧义、表述过简或推导遗漏。自动检查不能替代教师审阅或设备实测。

- 义教25、高中25 分别指上列两份 2025 修订转载文本。下表按正文中的主题定位，课堂是项目拆分和原创题，不将一节课等同于一个课标条款。义教22、初中人教24、高中19 分别指早期部发课标、人教版换版说明和高中分册目录。
- 仍待核实的有两份转载本与部发原件的逐页一致性、最新地方教材上下册进度、跨学科实践的完整产出及选修和带星要求。项目未将真实测量、动手作图或研究报告简单折算为小测完成。
- 初高中衔接和高考综合按先修能力自由组织。尚未取得 2028 年分省卷型及评分标准，不对考试范围作保证。
- 第 283 至 304 课另核对 132 个引导步骤的答案、22 个实验各可选输入的命中集合和 264 个迁移题实例的答案。三节高中必修、五节选择性必修检查其在全对筛查路径和直接高中先修中的顺序。

- 第 6 至 118 课共 1,012 个可选输入，检查图形元素有无非有限坐标、能否从未完成达到目标。双解题按不同有效输入计数，单调性要求负、正各两点及最低点，含参最值抽查四个整数并解释实数区间。保留已交答卷，未完成的实验用旧输入重新计算进度。另核同课补充题、变式题与独立检测的原始和展示题干是否完全相同。无法自动排除所有语义相近题。
- 第 301 课对照[义教 2022 例 34](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf#page=124)及[2025 转载版同例](https://tiesto-math.com/standard-2025.pdf#page=120)。反向还原为在观察基础上的原创拓展，未指定唯一教材课次。第 302 课对照[义教 2022 第四学段圆](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf#page=74)和[2025 初中部分第三方转录](https://www.xuedaozhenti.com/curriculum/junior)。第 303、304 课分别对照上文第 3 项高中学校转载附件的“直线与方程”④、“条件概率”②。第 304 课用已知有限等可能总体判独立，区别于抽样数据的独立性检验。

### 新增能力为什么需要独立课堂

主题 | 原课已练到的部分 | 这一批补上的操作
---|---|---
第一、二学段 | p.collect 按既定类别计数，p.bearing 辨别地图方位 | 换分类标准检查重复和遗漏，观察者转身后重建钟面参照
第四学段整式 | j.explaw 两个一次式相乘 | 一次式与二次式逐项相乘，观察同次项抵消及由系数反推参数
第四学段统计 | j.center 读中位数和众数，j.statgraph 读图 | 不等权平均与合并均值，由频数绘制扇形和校准分界线
必修函数 | h.expmodel 求固定比例增长数值 | 相同区间比较三类模型的增量和首次超过的时点
必修复数与统计 | h.complexops 四则运算，h.sampling 分层配额 | 在复平面操作有向位移，用随机数处理越界与重号、确定停止位置
第三学段几何 | p.scale 用比例尺换算距离 | 在网格上固定起点，同时缩放横竖格数，并重建拐点
第四学段二次函数 | j.quadzero 找出可精确求出的根 | 读图找范围，用相邻刻度及中点判定近似值，包含负根
选择性必修几何 | h.lineslope 求斜率，h.spacedist 求点面、面面距离 | 平面两点距离与等距定位，空间点线及平行直线距离
选择性必修概率 | h.hypergeom 计算恰好抽到若干个的概率 | 超几何均值和不放回抽样，枚举组合核对，区别期望与至少一次的概率
第三学段综合与实践 | p.scale、p.bearing 练距离和方位，p.percent 练百分数 | 校园图按图框宽高确定统一比例，节水调查统一时段和基准。需另行完成实地测量、调查与交流
第四学段调查与统计 | j.sample 给定抽样人数，j.freq 统计某组频数，h.hist 用面积读频率 | 检查询问对象、单选边界、未答影响，从原始数据画出等组距频数直方图
第四学段锐角三角函数 | j.trigratio 用边长求比，j.solve_rt 求边长 | 用角度模式取值和反查角，判断比值越界。仅模拟相关按键，仍需在实际计算器上操作
小学观察 | p.figures 认图形，j.projection 从已知物体读投影视图 | 三个方向比较遮挡，在顶面占地约束下逆推堆高和最少块数
初中圆 | j.circle 处理弦和弧，j.tangent 比较直线与圆的位置 | 由点到圆心的距离判断点的位置，结合严格和非严格条件求半径范围
选择性必修直线 | h.lineeq 由点和斜率写直线，h.linepos 用一般式计算距离 | 由两点构造一般式，保留竖直情形，识别整体倍乘和系数限制
选择性必修概率 | h.ind 使用给定的独立条件，h.conditional 计算条件概率 | 检验给定事件是否独立，从独立性反推交集，处理互斥与独立的差别

## 目录扩充索引

每节三例六步、一项互动实验、四道有交卷后详解的独立题。先修只给补学建议，允许自由选课。表中直接先修省略 math. 前缀。

课程 | ID | 能力 | 直接先修 | 课标来源与主题定位
---|---|---|---|---
[218 认识立体和平面图形](https://ytao0869-source.github.io/mindlab/#chapter/218/free) | math.p.figures | 从实物辨认常见立体及平面图形，指出立体表面的形状 | 无 | 义教25 · 第一学段·图形的认识与测量，实物与常见图形
[219 比例尺与图上距离](https://ytao0869-source.github.io/mindlab/#chapter/219/free) | math.p.scale | 按比例尺换算图上距离与实际距离 | p.ratio、p.unit、p.length | 义教25 · 第三学段·图形的位置与运动，比例尺与校园平面图
[220 角平分线与等距](https://ytao0869-source.github.io/mindlab/#chapter/220/free) | math.j.bisector | 利用到角两边的垂距判定角平分线并证明等距 | j.congruent、j.congprop、j.parallel | 义教25 · 第四学段·三角形，角平分线性质及判定
[221 尺规作角与平分角](https://ytao0869-source.github.io/mindlab/#chapter/221/free) | math.j.constructangle | 用等半径和等弦复制已知角并作角平分线 | j.bisector、j.circle | 义教25 · 第四学段·点线面角，复制角与平分角
[222 尺规作中垂线、垂线与平行线](https://ytao0869-source.github.io/mindlab/#chapter/222/free) | math.j.constructline | 利用等距作中垂线和过点垂线，再用两次垂直构造平行线 | j.sym、j.parallel、j.pyth | 义教25 · 第四学段·相交线和平行线，作中垂线、垂线与平行线
[223 尺规作三角形](https://ytao0869-source.github.io/mindlab/#chapter/223/free) | math.j.constructtri | 用三边、两边及夹角、两角及夹边或底高等条件构造三角形 | j.congruent、j.constructline、j.constructangle、j.inscribed、j.pyth | 义教25 · 第四学段·三角形，按边角或底高作图
[224 投影与三视图](https://ytao0869-source.github.io/mindlab/#chapter/224/free) | math.j.projection | 辨析中心投影和平行投影，读画简单立体的主、左、俯视图 | p.figures、p.volume | 义教25 · 第四学段·图形与投影，中心投影、平行投影与三视图
[225 直棱柱与圆锥展开图](https://ytao0869-source.github.io/mindlab/#chapter/225/free) | math.j.net | 按底面周长、侧棱和母线判断侧面展开图并还原模型 | j.projection、j.arcsector、j.pyth | 义教25 · 第四学段·图形与投影，直棱柱和圆锥侧面
[226 读画箱线图](https://ytao0869-source.github.io/mindlab/#chapter/226/free) | math.j.box | 用五数概括读出中位数、四分位距，比较两组数据的集中与波动 | j.quartile、j.center | 义教25 · 第四学段·抽样与数据分析，四分位数与箱线图
[227 按组内离差平方和分类](https://ytao0869-source.github.io/mindlab/#chapter/227/free) | math.j.cluster | 按各组自己的平均数计算离差平方和，在给定分组中比较组内差异 | j.var、j.center | 义教25 · 第四学段·抽样与数据分析，组内离差平方和最小
[228 用二分法求方程近似解](https://ytao0869-source.github.io/mindlab/#chapter/228/free) | math.h.bisect | 检验连续性和异号条件，逐步缩小区间并估计近似解的误差 | h.zero、h.monotone | 高中25 · 必修·函数应用，二分法与求方程近似解
[229 用样本估计百分位数](https://ytao0869-source.github.io/mindlab/#chapter/229/free) | math.h.percentile | 排序并按指定规则求样本百分位数，说明阈值及局限 | h.sampling、j.quartile、p.percent | 高中25 · 必修·统计，用样本估计百分位数
[230 复合函数求导与变化率](https://ytao0869-source.github.io/mindlab/#chapter/230/free) | math.h.composite | 由两层变化率解释 f(ax＋b) 的导数并求切线斜率 | h.derivcalc、h.derivdef | 高中25 · 选择性必修·导数运算，内层一次的复合函数
[231 最小二乘法拟合直线](https://ytao0869-source.github.io/mindlab/#chapter/231/free) | math.h.leastsq | 由残差平方和比较拟合线，从样本求斜率截距，再检查预测 | h.regression、h.correlation、j.var | 高中25 · 选择性必修·成对数据，最小二乘原理与回归参数
[232 认识人民币与找零](https://ytao0869-source.github.io/mindlab/#chapter/232/free) | math.p.money | 在购物中用元、角、分凑钱和核对找零 | p.place、p.addsub | 义教25 · 第一学段·综合与实践，人民币与购物
[233 认钟表与经过时间](https://ytao0869-source.github.io/mindlab/#chapter/233/free) | math.p.clock | 结合指针读时间，跨整点算时长，理解时分秒 | p.addsub | 义教25 · 第一学段·综合与实践，时、分、秒
[234 左右与东南西北](https://ytao0869-source.github.io/mindlab/#chapter/234/free) | math.p.direction | 从自己的朝向判断左右，再从不同物体描述相对方位 | 无 | 义教25 · 第一学段·综合与实践，相对位置与四个基本方向
[235 年月日与24时记时法](https://ytao0869-source.github.io/mindlab/#chapter/235/free) | math.p.calendar | 读日历，按月长跨月计数，用24时记时法算跨日时间 | p.clock、p.addsub | 义教25 · 第二学段·综合与实践，年月日与 24 时记时
[236 克、千克与吨](https://ytao0869-source.github.io/mindlab/#chapter/236/free) | math.p.mass | 用秤比较质量，将大单位拆成小单位，利用等量替换作推断 | p.place、p.multiply | 义教25 · 第二学段·综合与实践，克、千克、吨
[237 认识万以上的数](https://ytao0869-source.github.io/mindlab/#chapter/237/free) | math.p.bignum | 从右每四位分级，读写含零的大数，比较位值和改写整万数 | p.place | 义教25 · 第二学段·数与运算，万以上数和十进制
[238 近似数与估算](https://ytao0869-source.github.io/mindlab/#chapter/238/free) | math.p.estimate | 按指定位取近似数，按够不够、装不装得下选择估大或估小 | p.bignum、p.multiply | 义教25 · 第二、三学段·数量关系，估算方法
[239 方向、距离与路线图](https://ytao0869-source.github.io/mindlab/#chapter/239/free) | math.p.bearing | 先选参照点，再根据偏角和距离定位并描述返回路线 | p.direction、p.angle、p.scale | 义教25 · 第二、三学段·相对方向、参照点、距离与路线
[240 角的度、分、秒](https://ytao0869-source.github.io/mindlab/#chapter/240/free) | math.j.dms | 在度分秒和十进制度间换算，借位求余角补角 | j.segment、p.angle | 义教25 · 第四学段·点线面角，角的度量和余角补角
[241 三角形的中线、高与重心](https://ytao0869-source.github.io/mindlab/#chapter/241/free) | math.j.median | 区分中线、高和角平分线，从等底等高理解面积与重心 | j.triangle、p.area | 义教25 · 第四学段·三角形，中线、高与重心。比例为推导拓展
[242 三角形中位线](https://ytao0869-source.github.io/mindlab/#chapter/242/free) | math.j.midline | 用相似验证中位线平行于第三边，推导长度与面积关系 | j.median、j.simprove | 义教25 · 第四学段·多边形，三角形中位线定理
[243 三点定圆与外心](https://ytao0869-source.github.io/mindlab/#chapter/243/free) | math.j.circum | 用两条中垂线作外接圆，解释直角三角形外心的位置 | j.constructline、j.inscribed | 义教25 · 第四学段·圆，三点作圆与外接圆
[244 内心与三角形内切圆](https://ytao0869-source.github.io/mindlab/#chapter/244/free) | math.j.incentre | 作角平分线和垂线确定内切圆，用三个三角形的面积求半径 | j.bisector、j.constructangle、j.constructline、j.tangent | 义教25 · 第四学段·圆，内心与内切圆作图
[245 圆内接正方形与正六边形](https://ytao0869-source.github.io/mindlab/#chapter/245/free) | math.j.regular | 等分圆周，作内接正方形和正六边形，辨认半径、边长与中心角 | j.circle、j.polygon、j.constructline | 义教25 · 第四学段·圆，内接正方形与正六边形
[246 位似中心与坐标缩放](https://ytao0869-source.github.io/mindlab/#chapter/246/free) | math.j.homothety | 以指定中心构造位似图，结合坐标区分同向和反向的缩放 | j.simscale、j.coord、j.coordchange | 义教25 · 第四学段·图形的相似，位似及坐标表示
[247 反例与反证法](https://ytao0869-source.github.io/mindlab/#chapter/247/free) | math.j.contra | 区分反例与反证，写出正确否定，追查矛盾来自哪条已知事实 | j.proof、j.triangle、j.ineq | 义教25 · 第四学段·定义命题与证明，反例与反证法
[248 对数换底与指数反求](https://ytao0869-source.github.io/mindlab/#chapter/248/free) | math.h.changebase | 由幂和对数互逆推导换底公式，检查底数和真数的限制 | h.log、h.exponent | 高中25 · 必修·对数函数，换底公式
[249 平面向量基本定理与基底](https://ytao0869-source.github.io/mindlab/#chapter/249/free) | math.h.basis2 | 用不共线向量分解目标，区分基底下的系数和直角坐标 | h.veccoords、h.vecscale、j.sys | 高中25 · 必修·平面向量，分解与基底
[250 斜二测法画直观图](https://ytao0869-source.github.io/mindlab/#chapter/250/free) | math.h.oblique | 按轴向保长、纵深减半绘制长方体和圆柱的直观图并还原尺寸 | h.solid、j.projection | 高中25 · 必修·立体几何初步，斜二测直观图
[251 球的表面积与体积](https://ytao0869-source.github.io/mindlab/#chapter/251/free) | math.h.sphere | 比较球面面积和球体体积，用截面理解公式，分清直径、半径和半球底面 | h.solid、p.circle | 高中25 · 必修·空间几何体，球的表面积与体积
[252 棱台的表面积与体积](https://ytao0869-source.github.io/mindlab/#chapter/252/free) | math.h.frustum | 由相似棱锥作差推导棱台体积，区分正棱台的斜高和高 | h.solid、j.simarea、j.pyth | 高中25 · 必修·空间几何体，棱台表面积与体积
[253 分层样本的合并方差与标准差](https://ytao0869-source.github.io/mindlab/#chapter/253/free) | math.h.poolvar | 同时考虑层内波动与层均值的差异，按人数合并方差 | h.est、h.sampling、j.var | 高中25 · 必修·分层随机抽样，样本方差与总体估计
[254 空间向量基本定理与正交分解](https://ytao0869-source.github.io/mindlab/#chapter/254/free) | math.h.basis3 | 检验三个向量不共面，用基底分解向量并核验结果 | h.dot3、h.vec3、h.basis2 | 高中25 · 选择性必修·空间向量基本定理及正交分解
[255 直线倾斜角与斜率](https://ytao0869-source.github.io/mindlab/#chapter/255/free) | math.h.inclination | 从正向转角联系直线方向与斜率，辨析负斜率和斜率不存在 | h.lineslope、h.trigdef、j.specialangle | 高中25 · 选择性必修·直线与方程，倾斜角与斜率
[256 凑十与破十](https://ytao0869-source.github.io/mindlab/#chapter/256/free) | math.p.ten | 通过十格框分拆小数目，口算20以内的进位加和退位减 | p.count | 义教25 · 第一学段·加减算理。凑十为教学方法
[257 多位数加减的进位和退位](https://ytao0869-source.github.io/mindlab/#chapter/257/free) | math.p.column | 对齐数位写竖式，处理连续进位和隔零退位 | p.ten、p.addsub | 义教25 · 第一学段·整数加减，进位与退位
[258 表内乘除与乘法口诀](https://ytao0869-source.github.io/mindlab/#chapter/258/free) | math.p.table | 借点阵与相邻口诀推算乘积，再由积找每份数或份数 | p.multiply、p.divide | 义教25 · 第一学段·简单整数乘除。点阵为教学方法
[259 多位数笔算乘法](https://ytao0869-source.github.io/mindlab/#chapter/259/free) | math.p.longmul | 把乘数按数位分拆，逐行写部分积，解释第二行的错位 | p.column、p.table | 义教25 · 第二学段·多位数乘法
[260 多位数笔算除法与试商](https://ytao0869-source.github.io/mindlab/#chapter/260/free) | math.p.longdiv | 从高位分组试商，判断商的位置，检查余数及中间零 | p.longmul、p.divide | 义教25 · 第二学段·多位数除法
[261 三角形分类与三边关系](https://ytao0869-source.github.io/mindlab/#chapter/261/free) | math.p.tritype | 按角和边分类三角形，通过摆小棒辨别哪些长度能围成三角形 | p.angle、p.figures | 义教25 · 第二、三学段·三角形分类与三边关系
[262 四边形分类与高](https://ytao0869-source.github.io/mindlab/#chapter/262/free) | math.p.quadtype | 按平行、直角和等边区分梯形、平行四边形、长方形和正方形，辨认高 | p.angle、p.figures | 义教25 · 第二学段·四边形特征与区别
[263 2、3、5 的倍数特征](https://ytao0869-source.github.io/mindlab/#chapter/263/free) | math.p.divisible | 利用数位拆分说明整除规则，组合多个条件筛选数字 | p.factor、p.place | 义教25 · 第三学段·数与运算，2、3、5 的倍数特征
[264 分数小数互化与混合运算](https://ytao0869-source.github.io/mindlab/#chapter/264/free) | math.p.convert | 用平均分说明分数与除法的关系，根据分母选小数或分数再混算 | p.fracequiv、p.decimalcalc、p.fracadd、p.fracmul、p.parts | 义教25 · 第三学段·分数小数转化与混合运算
[265 折扣、成数与增长率](https://ytao0869-source.github.io/mindlab/#chapter/265/free) | math.p.discount | 辨认变化前的基准，计算打折、增产、反求原价和两次优惠 | p.percent、p.decimalcalc | 义教25 · 第三学段·百分数的实际应用。折扣为应用情境
[266 包装盒与圆柱的展开](https://ytao0869-source.github.io/mindlab/#chapter/266/free) | math.p.wrap | 识别长方体和正方体的面，展开圆柱侧面，按有盖无盖选择面积 | p.figures、p.area、p.circle | 义教25 · 第三学段·立体图形展开与表面积
[267 圆锥体积与等底等高](https://ytao0869-source.github.io/mindlab/#chapter/267/free) | math.p.cone | 用装沙比较等底等高的圆柱和圆锥，反推高度与体积 | p.volume、p.circle、p.fracmul | 义教25 · 第三学段·认识圆锥及计算体积
[268 近似数、精确度与误差](https://ytao0869-source.github.io/mindlab/#chapter/268/free) | math.j.precision | 按指定位做近似计算，从舍入结果反推原值范围及误差 | p.estimate、p.decimal、j.sci | 义教25 · 第四学段·有理数，近似数与近似计算。反求范围为拓展
[269 平行线分线段成比例](https://ytao0869-source.github.io/mindlab/#chapter/269/free) | math.j.transversals | 辨认被平行线截出的对应线段，区分分段比与部分对整体 | j.parallel、p.ratio、j.simprove | 义教25 · 第四学段·图形的相似，平行线截得的对应线段
[270 黄金分割与线段的比](https://ytao0869-source.github.io/mindlab/#chapter/270/free) | math.j.golden | 从长段与全长的比推导黄金分割，检验比例与近似值 | j.quadeq、j.root、p.ratio | 义教25 · 第四学段·比例线段与黄金分割。代数推导为拓展
[271 正切函数的图象与性质](https://ytao0869-source.github.io/mindlab/#chapter/271/free) | math.h.tangraph | 用单位圆和商理解正切图象的断点、增区间与周期 | h.triggraph、h.trigdef、h.monotone | 高中25 · 必修·三角函数，正切的图象及性质
[272 正切和差与二倍角](https://ytao0869-source.github.io/mindlab/#chapter/272/free) | math.h.tanadd | 用正弦余弦的商推导正切和差公式，辨别不可用的分母 | h.sinadd、h.tangraph | 高中25 · 必修·三角恒等变换，正切和差与二倍角
[273 从和差角推导积化和差与和差化积](https://ytao0869-source.github.io/mindlab/#chapter/273/free) | math.h.prod | 通过两式相加减在乘积与和差间转换，按题目推导而不死记 | h.sinadd、h.trigdef | 高中25 · 必修·三角恒等变换，推导积化和差、和差化积，不要求背诵
[274 半角公式的推导与选符号](https://ytao0869-source.github.io/mindlab/#chapter/274/free) | math.h.half | 从余弦二倍角还原半角的平方，用角的范围选取正负 | h.doubleangle、h.trigdef | 高中25 · 必修·三角恒等变换，推导半角式，不要求背诵
[275 向量的投影与垂直分量](https://ytao0869-source.github.io/mindlab/#chapter/275/free) | math.h.proj | 区分有向投影、投影长度和投影向量，验证剩余向量垂直 | h.dot3、h.dot | 高中25 · 选择性必修·空间向量，投影及投影向量
[276 由定义求倒数函数与根式的导数](https://ytao0869-source.github.io/mindlab/#chapter/276/free) | math.h.limitroots | 在增量商中用通分和有理化消去公因子，再考察趋近值 | h.derivdef、j.radcalc、j.rationalcalc | 高中25 · 选择性必修·导数运算，用定义求倒数函数和根式导数
[277 商的求导法则](https://ytao0869-source.github.io/mindlab/#chapter/277/free) | math.h.quotient | 由乘积求导推出商法则，按原定义域求斜率并核对符号 | h.derivcalc、h.limitroots、h.dom | 高中25 · 选择性必修·导数运算，商法则
[278 数一数、排第几与零](https://ytao0869-source.github.io/mindlab/#chapter/278/free) | math.p.count | 用一一对应区分几个与第几个，读懂零和大小关系 | 无 | 义教25 · 第一学段·数与运算，个数、顺序和大小
[279 直尺量长度与厘米、米](https://ytao0869-source.github.io/mindlab/#chapter/279/free) | math.p.length | 对齐刻度量长度，理解单位间隔和断尺量法 | p.count、p.addsub | 义教25 · 第一学段·长度估测与测量，米和厘米
[280 平均分、分数单位与同分母加减](https://ytao0869-source.github.io/mindlab/#chapter/280/free) | math.p.parts | 用等分纸条理解分数单位，合并与取走相同大小的份 | p.divide、p.addsub | 义教25 · 第二学段·分数单位与同分母加减
[281 土地面积、公顷与平方千米](https://ytao0869-source.github.io/mindlab/#chapter/281/free) | math.p.land | 由边长推导大面积单位换算，再估算与核对土地面积 | p.area、p.bignum、p.decimal | 义教25 · 第三学段·面积单位，公顷与平方千米
[282 查导数表求指数、对数和三角函数的导数](https://ytao0869-source.github.io/mindlab/#chapter/282/free) | math.h.derivtable | 按函数形式查导数公式，并结合弧度、定义域、常数倍验算斜率 | h.derivcalc、h.triggraph、h.logfunc、h.expfunc | 高中25 · 选择性必修·基本初等函数导数与导数表
[283 同一堆物品，换个标准分类](https://ytao0869-source.github.io/mindlab/#chapter/283/free) | math.p.sortby | 选定一个标准分组，换标准后检查不重不漏 | p.count、p.figures | 义教25 · 第一学段·统计与概率 1 数据分类，分类与分类标准
[284 用几点钟方向找目标](https://ytao0869-source.github.io/mindlab/#chapter/284/free) | math.p.clockdir | 以自己为中心，把朝向对准12点并在转身后重新定位 | p.clock、p.direction | 义教25 · 第二学段·寻找“宝藏”，以站立点为中心描述几点钟方向
[285 一次式乘二次式的逐项展开](https://ytao0869-source.github.io/mindlab/#chapter/285/free) | math.j.polymul | 用分配律逐项相乘，合并同次项并代值检验 | j.explaw、j.bracket | 义教25 · 第四学段·代数式⑤，一次式与二次式的乘法
[286 加权平均数与合并平均数](https://ytao0869-source.github.io/mindlab/#chapter/286/free) | math.j.weighted | 把频数、人数或占比还原为权，合并不同规模的组 | p.avg、j.freq | 义教25 · 第四学段·抽样与数据分析（4），加权平均数
[287 从分类表画扇形统计图](https://ytao0869-source.github.io/mindlab/#chapter/287/free) | math.j.pie | 从频数确定各扇形角度，顺次定位分界线并检查闭合 | j.freq、p.angle、p.percent | 义教25 · 第四学段·抽样与数据分析（3），制作扇形统计图
[288 复平面上看加法与减法](https://ytao0869-source.github.io/mindlab/#chapter/288/free) | math.h.complexplane | 将复数加法看成平移，从两点的位置确定差的方向和距离 | h.complexops、h.veccoords | 高中25 · 必修·复数（2），复数加减运算的几何意义
[289 抽签法与随机数法的实际取样](https://ytao0869-source.github.io/mindlab/#chapter/289/free) | math.h.randomdraw | 按事先确定的编号与读取规则完成简单随机不放回抽样 | h.sampling、j.sample、j.listprob | 高中25 · 必修·统计（2）①，抽签法和随机数法
[290 一次、指数与对数怎样增长](https://ytao0869-source.github.io/mindlab/#chapter/290/free) | math.h.growthcmp | 在同样的输入步长上比较三类增长，区分当前数值和变化快慢 | h.expmodel、h.logfunc、j.linearform | 高中25 · 必修·函数与数学模型（2）②，对数、一次与指数增长比较
[291 在方格纸上按比例放大和缩小](https://ytao0869-source.github.io/mindlab/#chapter/291/free) | math.p.gridzoom | 以固定角为起点按相同倍数改变横竖格数，重画与检查折线图案 | p.coord、p.ratio | 义教25 · 第三学段·图形的位置与运动（3），用方格纸按比例放大或缩小图形
[292 从抛物线读出方程的近似解](https://ytao0869-source.github.io/mindlab/#chapter/292/free) | math.j.quadapprox | 找交点左右两侧并逐步加密横坐标，按要求取近似值 | j.quadzero、j.precision | 义教25 · 第四学段·二次函数④，利用图象求一元二次方程的近似解
[293 两点间距离与等距定位](https://ytao0869-source.github.io/mindlab/#chapter/293/free) | math.h.pointdist | 由直角三角形推导平面距离公式，建立等距方程并排查漏解 | h.lineslope、j.pyth | 高中25 · 选择性必修·直线与方程⑥，平面上两点间距离公式
[294 空间点到直线与两条平行线的距离](https://ytao0869-source.github.io/mindlab/#chapter/294/free) | math.h.line3dist | 用投影去掉沿直线方向的移动，求出垂足和最短距离 | h.spacedist、h.proj | 高中25 · 选择性必修·空间向量的应用④，点到线与平行直线间的距离
[295 不放回抽样平均能抽中几个](https://ytao0869-source.github.io/mindlab/#chapter/295/free) | math.h.hypermean | 用逐个计数的对称性推导超几何分布均值，再与概率分布核对 | h.hypergeom、h.expect | 高中25 · 选择性必修·离散型随机变量及其分布列③，超几何分布的均值
[296 校园平面图怎样选比例尺和落点](https://ytao0869-source.github.io/mindlab/#chapter/296/free) | math.p.mapplan | 根据图纸大小选比例尺，用方向距离确定地点并检查边界 | p.gridzoom、p.bearing | 义教25 · 第三学段·综合与实践“校园平面图”，图纸选择与场所定位
[297 读水表、比较用量与设计节水方案](https://ytao0869-source.github.io/mindlab/#chapter/297/free) | math.p.waterplan | 用累计读数求日均用量，比较同一基准下的节水比例并检验目标 | p.avg、p.percent、p.decimalcalc | 义教25 · 第三学段·综合与实践项目“水是生命之源”，调查用量与制定方案
[298 设计调查问卷与检查样本偏差](https://ytao0869-source.github.io/mindlab/#chapter/298/free) | math.j.survey | 从调查目标确定对象与口径，识别选项重叠和漏项，区分回收与有效作答 | j.sample、j.freq | 义教25 · 第四学段·抽样与数据分析学业要求，按需要设计调查问卷、简单随机收集数据
[299 从原始数据画频数直方图](https://ytao0869-source.github.io/mindlab/#chapter/299/free) | math.j.freqhist | 划分等距区间，按左闭右开统计人数并画出相邻矩形 | j.freq、p.chart | 义教25 · 第四学段·抽样与数据分析（7），绘制和解释频数直方图
[300 用计算器求三角函数值与反求锐角](https://ytao0869-source.github.io/mindlab/#chapter/300/free) | math.j.anglecalc | 区分度与弧度模式，按边选函数，反查锐角并核验近似值 | j.trigratio、j.precision | 义教25 · 第四学段·图形的相似⑨，用计算器由锐角求值和由值求角
[301 从三个方向看积木与还原堆法](https://ytao0869-source.github.io/mindlab/#chapter/301/free) | math.p.stackviews | 区别占地、正面与右面的格数，利用遮挡约束还原可能的堆法 | p.figures、p.addsub | 义教25 · 例 34，从不同方向观察物体。反向还原为项目延伸，年级编排待核
[302 点在圆内、圆上还是圆外](https://ytao0869-source.github.io/mindlab/#chapter/302/free) | math.j.pointcircle | 比较点到圆心的距离与半径，按边界条件反求可行的半径 | j.circle、j.pyth | 义教25 · 第四学段·圆①，点与圆的位置关系，另核义教22原文
[303 直线的一般式与两点定线](https://ytao0869-source.github.io/mindlab/#chapter/303/free) | math.h.general | 由两点构造无除法的直线方程，识别等价系数和竖直特例 | h.lineeq、j.bracket | 高中25 · 选择性必修·直线与方程④，两点式和一般式
[304 用条件概率判断两个事件是否独立](https://ytao0869-source.github.io/mindlab/#chapter/304/free) | math.h.indcheck | 在有限等可能样本中比较条件概率与原概率，反求独立所需的交集大小 | h.conditional、h.ind | 高中25 · 选择性必修·条件概率②，条件概率与独立性的关系

## 逐节点索引

下表保留原 219 个节点。义教25 后的一、二、三、四指第一至第四学段。高中25 后的必、选指必修和选择性必修。括号编号是相应主题内的分项。主题相符不代表全条覆盖，拓展练习的深度、课时与适用年级仍需校对。序号对应 #chapter/序号/free。先修中省略公共前缀 math.。所有直接先修均可定位课堂。

### 小学必要基础

ID | 章节与能力 | 课堂 | 直接先修 | 核实范围
---|---|---|---|---
math.p.place | 数与运算 · 按数位读写自然数并比较大小 | [有课 119](https://ytao0869-source.github.io/mindlab/#chapter/119/free) | 无 | 义教25 · 一·数与运算（1–2）万以内数的意义、比较
math.p.addsub | 数与运算 · 用进位与退位处理整数加减 | [有课 120](https://ytao0869-source.github.io/mindlab/#chapter/120/free) | p.place | 义教25 · 一·数与运算（3–4）加减算理
math.p.multiply | 数与运算 · 用乘法表达相同加数的和 | [有课 121](https://ytao0869-source.github.io/mindlab/#chapter/121/free) | p.addsub | 义教25 · 一·数与运算（3、5）乘除意义与算法
math.p.divide | 数与运算 · 区分平均分与按组分并求商 | [有课 122](https://ytao0869-source.github.io/mindlab/#chapter/122/free) | p.multiply | 义教25 · 一·数与运算（3、5）乘除意义与算法
math.p.order | 数与运算 · 按优先级和括号完成混合运算 | [有课 123](https://ytao0869-source.github.io/mindlab/#chapter/123/free) | p.addsub、p.divide | 义教25 · 二·数与运算（3）整数四则混合
math.p.laws | 数与运算 · 用交换结合分配律简化计算 | [有课 124](https://ytao0869-source.github.io/mindlab/#chapter/124/free) | p.order | 义教25 · 二·数与运算（4）四则运算律
math.p.factor | 数与运算 · 列举因数和倍数并辨别质数合数 | [有课 125](https://ytao0869-source.github.io/mindlab/#chapter/125/free) | p.divide | 义教25 · 三·数与运算（1）质合数、公因数与公倍数
math.p.gcd | 数与运算 · 求最大公因数和最小公倍数 | [有课 126](https://ytao0869-source.github.io/mindlab/#chapter/126/free) | p.factor | 义教25 · 三·数与运算（1）质合数、公因数与公倍数
math.p.decimal | 数与运算 · 用位值理解小数并比较与四舍五入 | [有课 164](https://ytao0869-source.github.io/mindlab/#chapter/164/free) | p.place | 义教25 · 二·数与运算（2）分数单位，三·数与运算（2）小数和分数
math.p.decimalcalc | 数与运算 · 按规则计算小数并估算检验 | [有课 165](https://ytao0869-source.github.io/mindlab/#chapter/165/free) | p.decimal、p.order | 义教25 · 三·数与运算（4）小数与分数的四则及混合
math.p.fraction | 数与运算 · 用等分解释分数并区分分子分母 | [有课 127](https://ytao0869-source.github.io/mindlab/#chapter/127/free) | p.divide | 义教25 · 二·数与运算（2）分数单位，三·数与运算（2）小数和分数
math.p.fracequiv | 数与运算 · 约分通分并判断等值分数 | [有课 128](https://ytao0869-source.github.io/mindlab/#chapter/128/free) | p.fraction、p.gcd | 义教25 · 三·数与运算（2–4）分数意义与运算，等值变形是本课拆分
math.p.fracadd | 数与运算 · 通分并完成异分母分数加减 | [有课 6](https://ytao0869-source.github.io/mindlab/#chapter/6/free) | p.fracequiv、p.addsub | 义教25 · 三·数与运算（4）小数与分数的四则及混合
math.p.fracmul | 数与运算 · 用倒数和分数乘法完成乘除运算 | [有课 129](https://ytao0869-source.github.io/mindlab/#chapter/129/free) | p.fracequiv、p.multiply | 义教25 · 三·数与运算（4）小数与分数的四则及混合
math.p.percent | 数与运算 · 在小数分数百分数之间转换 | [有课 166](https://ytao0869-source.github.io/mindlab/#chapter/166/free) | p.fracequiv、p.decimalcalc | 义教25 · 三·数据的收集、整理与表达（4）百分数
math.p.ratio | 数与运算 · 化简比并利用比例求未知量 | [有课 167](https://ytao0869-source.github.io/mindlab/#chapter/167/free) | p.fracmul、p.percent | 义教25 · 三·数量关系（4）按比例分配
math.p.prop | 数与运算 · 根据数量变化识别比值或乘积是否恒定 | [有课 168](https://ytao0869-source.github.io/mindlab/#chapter/168/free) | p.ratio | 义教25 · 三·数量关系（4–5）比、比例及正比，反比例例题属衔接
math.p.unit | 数量关系 · 转换长度面积体积时间常见单位 | [有课 170](https://ytao0869-source.github.io/mindlab/#chapter/170/free) | p.place | 义教25 · 二·图形的认识与测量（3）单位换算，另见综合与实践
math.p.word | 数量关系 · 画线段图建立总量单价速度等数量关系 | [有课 171](https://ytao0869-source.github.io/mindlab/#chapter/171/free) | p.order、p.unit | 义教25 · 二·数量关系（3、5）常见量和结果解释
math.p.symbol | 数量关系 · 用字母表达数量关系和运算规律 | [有课 172](https://ytao0869-source.github.io/mindlab/#chapter/172/free) | p.laws、p.word | 义教25 · 三·数量关系（3）用字母表示关系
math.p.eq | 数量关系 · 用等式性质求未知量并验算 | [有课 173](https://ytao0869-source.github.io/mindlab/#chapter/173/free) | p.symbol、p.fracmul | 义教25 · 三·数量关系（1）等式性质，解方程的学段深度待核
math.p.angle | 图形与几何 · 借助量角器辨别角并测量角度 | [有课 176](https://ytao0869-source.github.io/mindlab/#chapter/176/free) | p.unit | 义教25 · 二·图形的认识与测量（2）比较与量角
math.p.perim | 图形与几何 · 计算多边形周长并解释计量单位 | [有课 177](https://ytao0869-source.github.io/mindlab/#chapter/177/free) | p.angle、p.addsub | 义教25 · 二·图形的认识与测量（5）周长
math.p.area | 图形与几何 · 借助割补推导矩形三角形平行四边形梯形面积 | [有课 178](https://ytao0869-source.github.io/mindlab/#chapter/178/free) | p.perim、p.fracmul | 义教25 · 二·图形的认识与测量（5），三·同主题（3）多边形面积
math.p.circle | 图形与几何 · 辨别直径半径并计算简单圆周长和面积 | [有课 179](https://ytao0869-source.github.io/mindlab/#chapter/179/free) | p.area、p.decimalcalc | 义教25 · 三·图形的认识与测量（2）圆周率、周长和面积
math.p.volume | 图形与几何 · 计算长方体正方体圆柱的表面积和体积 | [有课 180](https://ytao0869-source.github.io/mindlab/#chapter/180/free) | p.area、p.circle | 义教25 · 三·图形的认识与测量（4–5）体积和容积
math.p.motion | 图形与几何 · 识别轴对称平移旋转及其不变量 | [有课 181](https://ytao0869-source.github.io/mindlab/#chapter/181/free) | p.angle、p.perim | 义教25 · 二·图形的位置与运动（1），三·同主题（4）平移旋转和轴对称
math.p.coord | 图形与几何 · 用有序数对在网格上定位 | [有课 147](https://ytao0869-source.github.io/mindlab/#chapter/147/free) | p.place、p.motion | 义教25 · 三·图形的位置与运动（2）有序数对
math.p.collect | 统计与概率 · 分类并将数据填写到统计表 | [有课 205](https://ytao0869-source.github.io/mindlab/#chapter/205/free) | p.place | 义教25 · 二·数据的收集、整理与表达（1）记录数据
math.p.chart | 统计与概率 · 由条形折线扇形图提取并比较数据 | [有课 206](https://ytao0869-source.github.io/mindlab/#chapter/206/free) | p.collect、p.percent | 义教25 · 二·数据的收集、整理与表达（3），三·同主题（2）三类图
math.p.avg | 统计与概率 · 计算平均值并解释代表水平 | [有课 207](https://ytao0869-source.github.io/mindlab/#chapter/207/free) | p.collect、p.divide | 义教25 · 二·数据的收集、整理与表达（5）平均数
math.p.chance | 统计与概率 · 比较事件可能性并记录重复试验 | [有课 208](https://ytao0869-source.github.io/mindlab/#chapter/208/free) | p.collect、p.fraction | 义教25 · 三·随机现象发生的可能性（1）定性比较

### 初中

ID | 章节与能力 | 课堂 | 直接先修 | 核实范围
---|---|---|---|---
math.j.signed | 有理数 · 用符号表达相对量 | [有课 130](https://ytao0869-source.github.io/mindlab/#chapter/130/free) | p.place、p.word | 义教25 · 四·有理数①，正负数与数轴，第三学段相反意义的量共用
math.j.abs | 有理数 · 在数轴上定位并比较相反数绝对值 | [有课 131](https://ytao0869-source.github.io/mindlab/#chapter/131/free) | j.signed、p.coord | 义教25 · 四·有理数②，相反数和绝对值
math.j.ratadd | 有理数 · 按符号和绝对值完成加减 | [有课 7](https://ytao0869-source.github.io/mindlab/#chapter/7/free) | j.abs、p.fracadd | 义教25 · 四·有理数④，四则及简单混合运算
math.j.ratmul | 有理数 · 依据符号法则进行乘除 | [有课 132](https://ytao0869-source.github.io/mindlab/#chapter/132/free) | j.ratadd、p.fracmul | 义教25 · 四·有理数④，四则及简单混合运算
math.j.power | 有理数 · 理解底数指数并区分负数乘方括号 | [有课 8](https://ytao0869-source.github.io/mindlab/#chapter/8/free) | j.ratmul、p.order | 义教25 · 四·有理数③④，乘方
math.j.sci | 有理数 · 用科学记数法表示数量级 | [有课 169](https://ytao0869-source.github.io/mindlab/#chapter/169/free) | j.power、p.decimal | 义教25 · 四·代数式④，整数指数幂与科学记数法
math.j.expr | 整式 · 用代数式表达关系并代入求值 | [有课 136](https://ytao0869-source.github.io/mindlab/#chapter/136/free) | p.symbol、j.ratadd | 义教25 · 四·代数式①–③，用字母表示及代入
math.j.term | 整式 · 区分系数次数同类项并合并同类项 | [有课 137](https://ytao0869-source.github.io/mindlab/#chapter/137/free) | j.expr、j.power | 义教25 · 四·代数式④⑤，整式及简单乘法
math.j.bracket | 整式 · 去括号并合并同类项 | [有课 9](https://ytao0869-source.github.io/mindlab/#chapter/9/free) | j.term、j.ratadd | 义教25 · 四·代数式⑤，去括号与合并同类项
math.j.explaw | 整式 · 用整式乘法与幂运算律计算 | [有课 138](https://ytao0869-source.github.io/mindlab/#chapter/138/free) | j.bracket、j.power | 义教25 · 四·代数式④⑤，整式及简单乘法
math.j.ident | 整式 · 识别平方差与完全平方公式 | [有课 139](https://ytao0869-source.github.io/mindlab/#chapter/139/free) | j.explaw | 义教25 · 四·代数式⑥，乘法公式与几何背景
math.j.factor | 整式 · 选择提公因式与公式法分解多项式 | [有课 14](https://ytao0869-source.github.io/mindlab/#chapter/14/free) | j.ident | 义教25 · 四·代数式⑦，提公因式法和公式法
math.j.lineq | 方程与不等式 · 去分母去括号移项合并求解 | [有课 10](https://ytao0869-source.github.io/mindlab/#chapter/10/free) | p.eq、j.bracket、j.ratmul | 义教25 · 四·方程与方程组②，等式性质和一元一次
math.j.eqmodel | 方程与不等式 · 从数量关系设未知数列方程并检验 | [有课 174](https://ytao0869-source.github.io/mindlab/#chapter/174/free) | j.lineq、p.word | 义教25 · 四·方程与方程组①⑧，情境列式和检验
math.j.sys | 方程与不等式 · 建立方程组并用代入消元 | [有课 13](https://ytao0869-source.github.io/mindlab/#chapter/13/free) | j.lineq | 义教25 · 四·方程与方程组③，二元一次消元
math.j.syselim | 方程与不等式 · 用加减消元求交集并复核两式 | [复用 math.j.sys 13](https://ytao0869-source.github.io/mindlab/#chapter/13/free) | j.sys、j.explaw | 义教25 · 四·方程与方程组③，二元一次消元
math.j.ineq | 方程与不等式 · 依据性质求解并在数轴表示 | [有课 11](https://ytao0869-source.github.io/mindlab/#chapter/11/free) | j.lineq、j.abs | 义教25 · 四·不等式与不等式组①②，性质与数轴取解
math.j.ineqsys | 方程与不等式 · 用数轴交集求不等式组 | [有课 12](https://ytao0869-source.github.io/mindlab/#chapter/12/free) | j.ineq | 义教25 · 四·不等式与不等式组①②，性质与数轴取解
math.j.ineqmodel | 方程与不等式 · 把资源限制写成不等式并选择可行解 | [有课 175](https://ytao0869-source.github.io/mindlab/#chapter/175/free) | j.ineqsys、j.eqmodel | 义教25 · 四·不等式与不等式组③，解决实际问题
math.j.root | 实数与二次根式 · 辨别平方根算术平方根与立方根 | [有课 133](https://ytao0869-source.github.io/mindlab/#chapter/133/free) | j.power、j.abs | 义教25 · 四·实数④⑤，平方根、立方根、开方与乘方
math.j.real | 实数与二次根式 · 识别有理数无理数并比较 | [有课 134](https://ytao0869-source.github.io/mindlab/#chapter/134/free) | j.root、j.abs | 义教25 · 四·实数①②⑥，实数与数轴、估计范围
math.j.rad | 实数与二次根式 · 辨认有意义的范围并化为最简根式 | [有课 135](https://ytao0869-source.github.io/mindlab/#chapter/135/free) | j.real、j.factor | 义教25 · 四·实数⑧，二次根式及运算（根号下限于数）
math.j.radcalc | 实数与二次根式 · 正确完成同类根式及乘除运算 | [有课 140](https://ytao0869-source.github.io/mindlab/#chapter/140/free) | j.rad、j.ident | 义教25 · 四·实数⑧，二次根式及运算（根号下限于数）
math.j.rationalexpr | 分式 · 求有意义的范围并约分通分 | [有课 141](https://ytao0869-source.github.io/mindlab/#chapter/141/free) | j.factor、p.fracequiv | 义教25 · 四·代数式⑧，分式性质、约分通分
math.j.rationalcalc | 分式 · 完成分式四则混合运算 | [有课 142](https://ytao0869-source.github.io/mindlab/#chapter/142/free) | j.rationalexpr、p.fracmul | 义教25 · 四·代数式⑧，分式性质、约分通分
math.j.rationaleq | 分式 · 去分母求解并验增根 | [有课 15](https://ytao0869-source.github.io/mindlab/#chapter/15/free) | j.rationalcalc、j.lineq | 义教25 · 四·方程与方程组②，可化为一元一次方程的分式方程
math.j.quadeq | 一元二次方程 · 判断标准式并用开平方求根 | [有课 16](https://ytao0869-source.github.io/mindlab/#chapter/16/free) | j.root、j.lineq | 义教25 · 四·方程与方程组⑤，数字系数二次方程的三种解法
math.j.quadfactor | 一元二次方程 · 由两因式乘积为零解方程 | [复用 math.j.quadeq 16](https://ytao0869-source.github.io/mindlab/#chapter/16/free) | j.factor、j.quadeq | 义教25 · 四·方程与方程组⑤，数字系数二次方程的三种解法
math.j.complete | 一元二次方程 · 利用完全平方项将二次方程化为平方形式 | [有课 143](https://ytao0869-source.github.io/mindlab/#chapter/143/free) | j.ident、j.quadeq | 义教25 · 四·方程与方程组⑤，数字系数二次方程的三种解法
math.j.formula | 一元二次方程 · 由判别式判根的个数并计算根 | [有课 144](https://ytao0869-source.github.io/mindlab/#chapter/144/free) | j.complete、j.radcalc | 义教25 · 四·方程与方程组⑤⑥，公式法和根的判别式
math.j.vieta | 一元二次方程 · 利用根的和与积进行简单求值 | [有课 145](https://ytao0869-source.github.io/mindlab/#chapter/145/free) | j.formula | 义教25 · 四·方程与方程组⑦，根与系数的关系
math.j.quadmodel | 一元二次方程 · 建立面积增长模型并筛选实际根 | [有课 146](https://ytao0869-source.github.io/mindlab/#chapter/146/free) | j.formula、j.eqmodel | 义教25 · 四·方程与方程组①⑤⑧，列二次方程与验解
math.j.coord | 坐标系 · 辨认象限并根据有序坐标定位点 | [有课 148](https://ytao0869-source.github.io/mindlab/#chapter/148/free) | p.coord、j.signed | 义教25 · 四·图形的位置与坐标①②，建系和读点
math.j.coordchange | 坐标系 · 由图形平移方向求顶点坐标变化 | [有课 149](https://ytao0869-source.github.io/mindlab/#chapter/149/free) | j.coord、p.motion | 义教25 · 四·图形的运动与坐标①②，轴对称与平移
math.j.function | 函数 · 判断变量间是否存在唯一确定对应 | [有课 150](https://ytao0869-source.github.io/mindlab/#chapter/150/free) | j.expr、j.coord | 义教25 · 四·函数①，常量、变量与函数表示，另见人教24
math.j.domain | 函数 · 结合分母根式和实际条件判断取值 | [有课 20](https://ytao0869-source.github.io/mindlab/#chapter/20/free) | j.function、j.rationalexpr、j.rad、j.ineq | 义教25 · 四·函数③，自变量范围与函数值
math.j.graph | 函数 · 在表格图象解析式间转换并解释函数值 | [有课 151](https://ytao0869-source.github.io/mindlab/#chapter/151/free) | j.function、j.coord | 义教25 · 四·函数①②④，图象表示与分析
math.j.linearform | 一次函数 · 判断一次函数表达式并识别正比例特例 | [有课 152](https://ytao0869-source.github.io/mindlab/#chapter/152/free) | j.function、j.expr | 义教25 · 四·一次函数①②，待定系数、图象及性质
math.j.slope | 一次函数 · 由两点的变化量求斜率并解释增减 | [有课 17](https://ytao0869-source.github.io/mindlab/#chapter/17/free) | j.linearform、j.graph、p.ratio | 义教25 · 四·一次函数①②，待定系数、图象及性质
math.j.intercept | 一次函数 · 求坐标轴交点并解释纵截距 | [有课 153](https://ytao0869-source.github.io/mindlab/#chapter/153/free) | j.linearform、j.lineq | 义教25 · 四·一次函数①②，待定系数、图象及性质
math.j.linegraph | 一次函数 · 用两点绘制直线并判断性质 | [有课 154](https://ytao0869-source.github.io/mindlab/#chapter/154/free) | j.slope、j.intercept | 义教25 · 四·一次函数①②，待定系数、图象及性质
math.j.fitline | 一次函数 · 利用两个点解出一次函数参数 | [有课 155](https://ytao0869-source.github.io/mindlab/#chapter/155/free) | j.slope、j.intercept、j.sys | 义教25 · 四·一次函数①②，待定系数、图象及性质
math.j.linecross | 一次函数 · 用直线交点与代数方程理解解 | [有课 156](https://ytao0869-source.github.io/mindlab/#chapter/156/free) | j.fitline、j.syselim | 义教25 · 四·一次函数③，与二元一次方程的关系
math.j.linemodel | 一次函数 · 用分段或线性关系比较计费方案 | [有课 160](https://ytao0869-source.github.io/mindlab/#chapter/160/free) | j.fitline、j.domain、j.ineqmodel | 义教25 · 四·一次函数④，实际问题
math.j.inverse | 反比例函数 · 识别关系并确定比例系数 | [有课 157](https://ytao0869-source.github.io/mindlab/#chapter/157/free) | j.function、p.prop | 义教25 · 四·反比例函数①–③，表达式、图象和实际问题
math.j.inversegraph | 反比例函数 · 判断象限分布与同支单调性 | [有课 158](https://ytao0869-source.github.io/mindlab/#chapter/158/free) | j.inverse、j.graph | 义教25 · 四·反比例函数①–③，表达式、图象和实际问题
math.j.inversemodel | 反比例函数 · 由图表建立反比例关系并解释含义 | [有课 159](https://ytao0869-source.github.io/mindlab/#chapter/159/free) | j.inversegraph、j.domain | 义教25 · 四·反比例函数①–③，表达式、图象和实际问题
math.j.quadgraph | 二次函数 · 由顶点式确定开口顶点对称轴 | [有课 18](https://ytao0869-source.github.io/mindlab/#chapter/18/free) | j.complete、j.graph | 义教25 · 四·二次函数①②，图象及系数意义
math.j.quadzero | 二次函数 · 结合二次方程判断交点个数 | [有课 161](https://ytao0869-source.github.io/mindlab/#chapter/161/free) | j.quadgraph、j.formula | 义教25 · 四·二次函数④，二次方程与图象交点
math.j.quadfit | 二次函数 · 根据三个独立条件选择形式求参数 | [有课 162](https://ytao0869-source.github.io/mindlab/#chapter/162/free) | j.quadgraph、j.vieta | 义教25 · 四·二次函数①②，图象及系数意义
math.j.quadopt | 二次函数 · 在规定范围求最值 | [有课 163](https://ytao0869-source.github.io/mindlab/#chapter/163/free) | j.quadfit、j.domain | 义教25 · 四·二次函数③，求最值及实际意义
math.j.segment | 几何基础 · 辨别直线射线线段并计算角的和差 | [有课 182](https://ytao0869-source.github.io/mindlab/#chapter/182/free) | p.angle、p.perim | 义教25 · 四·点、线、面、角②–⑤，线段中点与距离
math.j.parallel | 几何基础 · 运用对顶角邻补角及平行线性质求角 | [有课 183](https://ytao0869-source.github.io/mindlab/#chapter/183/free) | j.segment | 义教25 · 四·相交线与平行线⑦–⑫，平行线判定及性质
math.j.proof | 几何基础 · 区分已知与结论并写清依据及逻辑链 | [有课 184](https://ytao0869-source.github.io/mindlab/#chapter/184/free) | j.parallel | 义教25 · 四·图形的性质·证明，必要性和推理
math.j.triangle | 三角形 · 使用三边关系内角和外角关系求量 | [有课 185](https://ytao0869-source.github.io/mindlab/#chapter/185/free) | j.parallel、p.perim | 义教25 · 四·三角形②③，内角和、外角与边长
math.j.congruent | 三角形 · 按对应顶点选择全等判定并证明 | [有课 186](https://ytao0869-source.github.io/mindlab/#chapter/186/free) | j.triangle、j.proof | 义教25 · 四·三角形④–⑧，全等三角形及判定
math.j.congprop | 三角形 · 从全等推导对应边角相等 | [有课 187](https://ytao0869-source.github.io/mindlab/#chapter/187/free) | j.congruent | 义教25 · 四·三角形④–⑧，全等三角形及判定
math.j.isosceles | 三角形 · 使用等腰三角形性质和判定推理 | [有课 188](https://ytao0869-source.github.io/mindlab/#chapter/188/free) | j.congprop | 义教25 · 四·三角形⑪，等腰三角形性质与判定
math.j.pyth | 三角形 · 辨认直角三角斜边并用勾股定理 | [有课 19](https://ytao0869-source.github.io/mindlab/#chapter/19/free) | j.triangle、j.root | 义教25 · 四·三角形⑬，勾股定理及逆定理
math.j.pythrev | 三角形 · 由三边平方关系判定是否直角三角形 | [有课 189](https://ytao0869-source.github.io/mindlab/#chapter/189/free) | j.pyth、j.proof | 义教25 · 四·三角形⑬，勾股定理及逆定理
math.j.sym | 图形的变化 · 依照中垂线性质证明距离相等 | [有课 190](https://ytao0869-source.github.io/mindlab/#chapter/190/free) | p.motion、j.congruent | 义教25 · 四·图形的变化·轴对称①②
math.j.rotate | 图形的变化 · 借助旋转角与对应点关系求边角 | [有课 191](https://ytao0869-source.github.io/mindlab/#chapter/191/free) | j.congprop、p.motion | 义教25 · 四·图形的变化·旋转及中心对称
math.j.simscale | 图形的变化 · 根据等角及边成比例辨别相似图形 | [有课 192](https://ytao0869-source.github.io/mindlab/#chapter/192/free) | p.ratio、j.triangle | 义教25 · 四·图形的相似①③，线段之比与比例
math.j.simprove | 图形的变化 · 用角相等或边比例证明相似 | [有课 193](https://ytao0869-source.github.io/mindlab/#chapter/193/free) | j.simscale、j.proof | 义教25 · 四·图形的相似④，相似三角形的判定
math.j.simarea | 图形的变化 · 根据相似比计算面积比与测量量 | [有课 194](https://ytao0869-source.github.io/mindlab/#chapter/194/free) | j.simprove、p.area | 义教25 · 四·图形的相似⑤，面积比与相似比
math.j.polygon | 四边形 · 通过分三角形推导运用内外角和 | [有课 195](https://ytao0869-source.github.io/mindlab/#chapter/195/free) | j.triangle | 义教25 · 四·四边形①，凸多边形内外角，角和具体表述待核
math.j.para | 四边形 · 运用性质和判定证明或求量 | [有课 196](https://ytao0869-source.github.io/mindlab/#chapter/196/free) | j.polygon、j.congruent | 义教25 · 四·四边形②③，平行四边形
math.j.specialquad | 四边形 · 辨认特殊四边形条件并用对角线性质 | [有课 197](https://ytao0869-source.github.io/mindlab/#chapter/197/free) | j.para | 义教25 · 四·四边形②⑤，矩形、菱形等
math.j.circle | 圆 · 辨别圆心角弧弦与相关对称性质 | [有课 198](https://ytao0869-source.github.io/mindlab/#chapter/198/free) | p.circle、j.congprop | 义教25 · 四·圆①②，基本概念和垂径定理
math.j.inscribed | 圆 · 同弧圆周角及直径所对角求量 | [有课 199](https://ytao0869-source.github.io/mindlab/#chapter/199/free) | j.circle、j.triangle | 义教25 · 四·圆③，圆周角与直径
math.j.tangent | 圆 · 利用半径垂直切线的性质与判定 | [有课 200](https://ytao0869-source.github.io/mindlab/#chapter/200/free) | j.circle、j.pythrev | 义教25 · 四·圆⑤，直线与圆、切线概念，带星作图与切线长另核
math.j.arcsector | 圆 · 由圆心角计算弧长扇形面积 | [有课 201](https://ytao0869-source.github.io/mindlab/#chapter/201/free) | j.circle、p.circle、p.percent | 义教25 · 四·圆⑨，弧长与扇形面积
math.j.trigratio | 锐角三角函数 · 按所选锐角辨认对邻斜边并求比值 | [有课 202](https://ytao0869-source.github.io/mindlab/#chapter/202/free) | j.pyth、p.ratio | 义教25 · 四·图形的相似⑧，锐角三角函数和特殊角
math.j.specialangle | 锐角三角函数 · 由特殊直角三角形推得三角比并计算 | [有课 203](https://ytao0869-source.github.io/mindlab/#chapter/203/free) | j.trigratio、j.radcalc | 义教25 · 四·图形的相似⑧，锐角三角函数和特殊角
math.j.solve_rt | 锐角三角函数 · 根据边角条件求未知量并应用测量 | [有课 204](https://ytao0869-source.github.io/mindlab/#chapter/204/free) | j.specialangle、j.simarea | 义教25 · 四·图形的相似⑩，解直角三角形
math.j.sample | 数据收集与描述 · 辨别调查方式并选择合理样本 | [有课 209](https://ytao0869-source.github.io/mindlab/#chapter/209/free) | p.collect | 义教25 · 四·抽样与数据分析（1）简单随机抽样
math.j.freq | 数据收集与描述 · 对数据分组并计算频数频率 | [有课 210](https://ytao0869-source.github.io/mindlab/#chapter/210/free) | j.sample、p.percent | 义教25 · 四·抽样与数据分析（7），频数与频数分布，另见人教24
math.j.statgraph | 数据收集与描述 · 选择适合数据类型的图表并解读 | [有课 211](https://ytao0869-source.github.io/mindlab/#chapter/211/free) | j.freq、p.chart | 义教25 · 四·抽样与数据分析·学业要求，统计图及直方图
math.j.center | 数据收集与描述 · 按数据结构计算并选择代表量 | [有课 212](https://ytao0869-source.github.io/mindlab/#chapter/212/free) | p.avg、j.freq | 义教25 · 四·抽样与数据分析（4）集中趋势
math.j.var | 数据收集与描述 · 计算方差并比较两组数据稳定程度 | [有课 213](https://ytao0869-source.github.io/mindlab/#chapter/213/free) | j.center、j.power | 义教25 · 四·抽样与数据分析（5）离差平方和与方差
math.j.quartile | 数据收集与描述 · 按所用规则定位四分位数并解释分布 | [有课 214](https://ytao0869-source.github.io/mindlab/#chapter/214/free) | j.center、j.statgraph | 义教25 · 四·抽样与数据分析（9），四分位数
math.j.event | 概率初步 · 区分必然不可能随机事件并理解概率范围 | [有课 215](https://ytao0869-source.github.io/mindlab/#chapter/215/free) | p.chance | 义教25 · 四·随机事件的概率·学业要求，等可能结果
math.j.listprob | 概率初步 · 列出等可能结果并算事件概率 | [有课 21](https://ytao0869-source.github.io/mindlab/#chapter/21/free) | j.event、p.fraction | 义教25 · 四·随机事件的概率（1）列表与树状图
math.j.tree | 概率初步 · 用列表或树状图计算多步实验概率 | [有课 216](https://ytao0869-source.github.io/mindlab/#chapter/216/free) | j.listprob | 义教25 · 四·随机事件的概率（1）列表与树状图
math.j.freqprob | 概率初步 · 用大量重复试验频率估计概率并解释误差 | [有课 217](https://ytao0869-source.github.io/mindlab/#chapter/217/free) | j.freq、j.event | 义教25 · 四·随机事件的概率（2）重复试验估计概率

### 初高中衔接

ID | 章节与能力 | 课堂 | 直接先修 | 核实范围
---|---|---|---|---
math.b.expression | 代数与函数基础复习 · 根式分式整式混合变形时检查定义域 | [有课 22](https://ytao0869-source.github.io/mindlab/#chapter/22/free) | j.radcalc、j.rationalcalc、j.factor | 项目衔接 · 非课标章节
math.b.sign | 代数与函数基础复习 · 根据因式零点分析乘积符号并写区间 | [有课 23](https://ytao0869-source.github.io/mindlab/#chapter/23/free) | j.ineqsys、j.factor、j.quadzero | 项目衔接 · 非课标章节
math.b.graph | 代数与函数基础复习 · 结合线性二次反比例函数比较交点 | [有课 24](https://ytao0869-source.github.io/mindlab/#chapter/24/free) | j.linecross、j.inversegraph、j.quadzero | 项目衔接 · 非课标章节
math.b.proof | 代数与函数基础复习 · 辨别充分推理依据并构造反例 | [有课 25](https://ytao0869-source.github.io/mindlab/#chapter/25/free) | j.proof、j.simprove | 项目衔接 · 非课标章节

### 高中必修

ID | 章节与能力 | 课堂 | 直接先修 | 核实范围
---|---|---|---|---
math.h.set | 集合与常用逻辑用语 · 用列举描述或区间写集合并判断元素关系 | [有课 1](https://ytao0869-source.github.io/mindlab/#chapter/1/free) | j.ineqsys | 高中25 · 必·集合（1）概念与表示
math.h.setrel | 集合与常用逻辑用语 · 判断子集真子集及集合相等 | [有课 2](https://ytao0869-source.github.io/mindlab/#chapter/2/free) | h.set | 高中25 · 必·集合（2）包含、相等和子集
math.h.setops | 集合与常用逻辑用语 · 进行并交补运算并用韦恩图解释 | [有课 3](https://ytao0869-source.github.io/mindlab/#chapter/3/free) | h.setrel | 高中25 · 必·集合（3）交并补与维恩图
math.h.logic | 集合与常用逻辑用语 · 判断蕴含方向及充分必要关系 | [有课 4](https://ytao0869-source.github.io/mindlab/#chapter/4/free) | h.setops、b.proof | 高中25 · 必·常用逻辑用语（1）必要、充分和充要条件
math.h.quant | 集合与常用逻辑用语 · 区分全称存在命题并写否定 | [有课 5](https://ytao0869-source.github.io/mindlab/#chapter/5/free) | h.logic | 高中25 · 必·常用逻辑用语（2–3）量词与命题否定
math.h.ineqprop | 一元二次函数、方程和不等式 · 判断等式不等式变形是否保持等价 | [有课 26](https://ytao0869-source.github.io/mindlab/#chapter/26/free) | j.ineq、b.expression | 高中25 · 必·等式与不等式的性质（1）
math.h.quadineq | 一元二次函数、方程和不等式 · 结合判别式根与开口确定解集 | [有课 27](https://ytao0869-source.github.io/mindlab/#chapter/27/free) | j.formula、b.sign、h.ineqprop | 高中25 · 必·从函数观点看一元二次方程和一元二次不等式
math.h.amgm | 一元二次函数、方程和不等式 · 识别正数和积条件并验证最值取等 | [有课 28](https://ytao0869-source.github.io/mindlab/#chapter/28/free) | h.ineqprop、j.radcalc | 高中25 · 必·等式与不等式（2）基本不等式
math.h.function | 函数的概念与性质 · 从集合映射角度判断函数三要素 | [有课 29](https://ytao0869-source.github.io/mindlab/#chapter/29/free) | h.set、j.function | 高中25 · 必·函数概念①②，集合语言与函数表示
math.h.dom | 函数的概念与性质 · 结合复合式和分段条件求定义域 | [有课 30](https://ytao0869-source.github.io/mindlab/#chapter/30/free) | h.function、b.expression、h.quadineq | 高中25 · 必·函数概念（1）①，定义域、值域的项目分解
math.h.range | 函数的概念与性质 · 借图象或代数式求给定范围的值域 | [有课 31](https://ytao0869-source.github.io/mindlab/#chapter/31/free) | h.dom、j.quadopt | 高中25 · 必·函数概念（1）①，定义域、值域的项目分解
math.h.monotone | 函数的概念与性质 · 按区间定义或图象证明函数增减 | [有课 32](https://ytao0869-source.github.io/mindlab/#chapter/32/free) | h.range、b.proof | 高中25 · 必·函数的性质①，单调性与最值
math.h.parity | 函数的概念与性质 · 先检查定义域对称再判断奇偶性 | [有课 33](https://ytao0869-source.github.io/mindlab/#chapter/33/free) | h.dom、h.function | 高中25 · 必·函数主题·学业要求，奇偶性
math.h.power | 函数的概念与性质 · 据指数考察定义域图象和性质 | [有课 34](https://ytao0869-source.github.io/mindlab/#chapter/34/free) | h.function、j.power | 高中25 · 必·幂函数（1）典型幂函数图象
math.h.piecewise | 函数的概念与性质 · 确定分段条件求值并处理边界 | [有课 35](https://ytao0869-source.github.io/mindlab/#chapter/35/free) | h.dom、h.range | 高中25 · 必·函数概念③，简单分段函数
math.h.exponent | 指数函数与对数函数 · 利用根式与有理指数幂规则等价运算 | [有课 36](https://ytao0869-source.github.io/mindlab/#chapter/36/free) | j.radcalc、j.explaw | 高中25 · 必·指数函数①，指数幂扩充
math.h.expfunc | 指数函数与对数函数 · 据底数变化判断图象单调性和范围 | [有课 37](https://ytao0869-source.github.io/mindlab/#chapter/37/free) | h.exponent、h.monotone | 高中25 · 必·指数函数，图象、单调性和特殊点
math.h.log | 指数函数与对数函数 · 在指数式对数式间转换并按性质化简 | [有课 38](https://ytao0869-source.github.io/mindlab/#chapter/38/free) | h.exponent、h.dom | 高中25 · 必·对数函数①，对数概念与运算
math.h.logfunc | 指数函数与对数函数 · 判断定义域值域及增减性 | [有课 39](https://ytao0869-source.github.io/mindlab/#chapter/39/free) | h.log、h.monotone、h.dom | 高中25 · 必·对数函数②，图象和性质
math.h.expmodel | 指数函数与对数函数 · 由实际增长衰减数据构建指数对数模型 | [有课 40](https://ytao0869-source.github.io/mindlab/#chapter/40/free) | h.expfunc、h.logfunc、p.percent | 高中25 · 必·函数与数学模型，指数增长的应用
math.h.zero | 指数函数与对数函数 · 联合图象与符号变化判断零点区间 | [有课 41](https://ytao0869-source.github.io/mindlab/#chapter/41/free) | h.monotone、h.piecewise、b.graph | 高中25 · 必·二分法与求方程近似解，零点定位
math.h.angle | 三角函数 · 用角度弧度表示任意角及弧长 | [有课 42](https://ytao0869-source.github.io/mindlab/#chapter/42/free) | p.circle、j.arcsector | 高中25 · 必·三角函数（1）角与弧度
math.h.trigdef | 三角函数 · 用单位圆求任意角三角函数值及符号 | [有课 43](https://ytao0869-source.github.io/mindlab/#chapter/43/free) | h.angle、j.trigratio、j.coord | 高中25 · 必·三角函数（2）①，单位圆
math.h.trigid | 三角函数 · 利用同角关系及象限化简三角式 | [有课 44](https://ytao0869-source.github.io/mindlab/#chapter/44/free) | h.trigdef、j.ident | 高中25 · 必·三角函数（3）同角基本关系
math.h.triggraph | 三角函数 · 由图象读周期幅度增减区间和对称性 | [有课 45](https://ytao0869-source.github.io/mindlab/#chapter/45/free) | h.trigdef、h.monotone | 高中25 · 必·三角函数（2）①②，图象和性质
math.h.sinadd | 三角函数 · 运用三角和差公式求值化简 | [有课 46](https://ytao0869-source.github.io/mindlab/#chapter/46/free) | h.trigid、j.radcalc | 高中25 · 必·三角函数（4）三角恒等变换
math.h.doubleangle | 三角函数 · 利用二倍角或单一正弦形式处理表达式 | [有课 47](https://ytao0869-source.github.io/mindlab/#chapter/47/free) | h.sinadd、h.triggraph | 高中25 · 必·三角函数（4）三角恒等变换
math.h.trigtransform | 三角函数 · 用振幅角频率初相位描述图象平移伸缩 | [有课 48](https://ytao0869-source.github.io/mindlab/#chapter/48/free) | h.triggraph、h.doubleangle | 高中25 · 必·三角函数（2）③，正弦型函数及参数
math.h.trigmodel | 三角函数 · 用观测周期极值建立简单三角模型 | [有课 49](https://ytao0869-source.github.io/mindlab/#chapter/49/free) | h.trigtransform | 高中25 · 必·三角函数应用，周期现象建模
math.h.vec | 平面向量及其应用 · 区分向量标量并完成向量相加相减 | [有课 50](https://ytao0869-source.github.io/mindlab/#chapter/50/free) | j.coordchange、j.parallel | 高中25 · 必·平面向量（1–2）概念、加减和数乘
math.h.vecscale | 平面向量及其应用 · 运用数乘向量判定非零向量共线 | [有课 51](https://ytao0869-source.github.io/mindlab/#chapter/51/free) | h.vec、p.ratio | 高中25 · 必·平面向量（1–2）概念、加减和数乘
math.h.veccoords | 平面向量及其应用 · 进行向量坐标运算及位置关系判断 | [有课 52](https://ytao0869-source.github.io/mindlab/#chapter/52/free) | h.vecscale、j.coord | 高中25 · 必·平面向量（3）②③，坐标表示
math.h.dot | 平面向量及其应用 · 借夹角坐标计算数量积并判断垂直 | [有课 53](https://ytao0869-source.github.io/mindlab/#chapter/53/free) | h.veccoords、h.trigdef | 高中25 · 必·平面向量（2）④⑥及（3）④，数量积
math.h.sine | 平面向量及其应用 · 运用正弦定理求一般三角形边角并检查多解 | [有课 54](https://ytao0869-source.github.io/mindlab/#chapter/54/free) | h.trigdef、j.simprove | 高中25 · 必·平面向量的应用②③，解三角形
math.h.cosine | 平面向量及其应用 · 运用余弦定理及三角形面积关系求未知量 | [有课 55](https://ytao0869-source.github.io/mindlab/#chapter/55/free) | h.dot、h.sine | 高中25 · 必·平面向量的应用②③，解三角形
math.h.complex | 复数 · 用实虚部判定复数相等并在复平面表示 | [有课 56](https://ytao0869-source.github.io/mindlab/#chapter/56/free) | j.real、j.coord | 高中25 · 必·复数（1）代数表示、几何意义和相等
math.h.complexops | 复数 · 完成复数四则和共轭化简并求模 | [有课 57](https://ytao0869-source.github.io/mindlab/#chapter/57/free) | h.complex、j.ident | 高中25 · 必·复数（2）四则运算
math.h.solid | 立体几何初步 · 辨认基本体与组合体并求常见面积体积 | [有课 58](https://ytao0869-source.github.io/mindlab/#chapter/58/free) | p.volume、j.arcsector | 高中25 · 必·立体几何初步（1）常见立体的结构
math.h.spacepos | 立体几何初步 · 由空间图及条件辨认相交平行异面 | [有课 59](https://ytao0869-source.github.io/mindlab/#chapter/59/free) | h.solid、j.parallel | 高中25 · 必·立体几何初步（2）①，点线面基本事实
math.h.parallel3 | 立体几何初步 · 用线面和面面平行判定写证据链 | [有课 60](https://ytao0869-source.github.io/mindlab/#chapter/60/free) | h.spacepos、j.proof | 高中25 · 必·立体几何初步（2）②，平行关系
math.h.perp3 | 立体几何初步 · 利用线面面面垂直定理证明 | [有课 61](https://ytao0869-source.github.io/mindlab/#chapter/61/free) | h.spacepos、h.parallel3 | 高中25 · 必·立体几何初步（2）③，垂直关系
math.h.solidcalc | 立体几何初步 · 构造平面截面求简单空间角与点面距 | [有课 62](https://ytao0869-source.github.io/mindlab/#chapter/62/free) | h.perp3、h.cosine、j.pyth | 高中25 · 必·立体几何初步（1）②，表面积和体积
math.h.sampling | 统计 · 比较简单随机分层等方法并设计抽样 | [有课 63](https://ytao0869-source.github.io/mindlab/#chapter/63/free) | j.sample、p.percent | 高中25 · 必·统计（2）简单和分层随机抽样
math.h.hist | 统计 · 由分组数据构建并解释柱面积 | [有课 64](https://ytao0869-source.github.io/mindlab/#chapter/64/free) | j.statgraph、j.freq | 高中25 · 必·统计（3）统计图表，直方图
math.h.est | 统计 · 用样本均值方差百分位数估计总体性质 | [有课 65](https://ytao0869-source.github.io/mindlab/#chapter/65/free) | j.var、j.quartile、h.hist | 高中25 · 必·统计（4）用样本估计总体
math.h.sample | 概率 · 描述样本空间和事件运算关系 | [有课 66](https://ytao0869-source.github.io/mindlab/#chapter/66/free) | j.tree、h.setops | 高中25 · 必·概率（1）①，样本空间与事件
math.h.classic | 概率 · 在有限等可能样本空间求事件概率 | [有课 67](https://ytao0869-source.github.io/mindlab/#chapter/67/free) | h.sample、j.listprob | 高中25 · 必·概率（1）②③，古典概型和运算
math.h.ind | 概率 · 辨别互斥独立并使用加乘运算 | [有课 68](https://ytao0869-source.github.io/mindlab/#chapter/68/free) | h.classic、h.sample | 高中25 · 必·概率（2）随机事件的独立性

### 高中选择性必修

ID | 章节与能力 | 课堂 | 直接先修 | 核实范围
---|---|---|---|---
math.h.vec3 | 空间向量与立体几何 · 利用空间基底和坐标完成加减数乘 | [有课 69](https://ytao0869-source.github.io/mindlab/#chapter/69/free) | h.veccoords、h.spacepos | 高中25 · 选·空间向量（1–3）坐标系与运算
math.h.dot3 | 空间向量与立体几何 · 运用三维坐标算数量积模及夹角 | [有课 70](https://ytao0869-source.github.io/mindlab/#chapter/70/free) | h.vec3、h.dot | 高中25 · 选·空间向量（3）③，数量积
math.h.normal | 空间向量与立体几何 · 从平面内两个不共线方向求法向量 | [有课 71](https://ytao0869-source.github.io/mindlab/#chapter/71/free) | h.dot3、h.perp3 | 高中25 · 选·空间向量的应用①，方向与法向量
math.h.spaceangle | 空间向量与立体几何 · 据方向和法向量求线面及二面角 | [有课 72](https://ytao0869-source.github.io/mindlab/#chapter/72/free) | h.normal、h.dot3 | 高中25 · 选·空间向量的应用②④，夹角
math.h.spacedist | 空间向量与立体几何 · 利用投影求点到平面距离 | [有课 73](https://ytao0869-source.github.io/mindlab/#chapter/73/free) | h.normal、h.dot3 | 高中25 · 选·空间向量的应用④，点面与平行面距离
math.h.lineslope | 直线和圆的方程 · 求倾斜角斜率并处理竖直直线 | [有课 74](https://ytao0869-source.github.io/mindlab/#chapter/74/free) | j.slope、h.angle | 高中25 · 选·直线与方程②，斜率及计算
math.h.lineeq | 直线和圆的方程 · 按点方向或截距选择方程形式 | [有课 75](https://ytao0869-source.github.io/mindlab/#chapter/75/free) | h.lineslope、j.fitline | 高中25 · 选·直线与方程④，方程的几种形式
math.h.linepos | 直线和圆的方程 · 用系数判平行垂直交点并求点线距 | [有课 76](https://ytao0869-source.github.io/mindlab/#chapter/76/free) | h.lineeq、h.dot | 高中25 · 选·直线与方程③⑤⑥，位置与距离
math.h.circleeq | 直线和圆的方程 · 求标准及一般方程参数 | [有课 77](https://ytao0869-source.github.io/mindlab/#chapter/77/free) | h.linepos、j.complete | 高中25 · 选·圆与方程①，方程的形式
math.h.linecircle | 直线和圆的方程 · 用圆心距半径或判别式判断交点 | [有课 78](https://ytao0869-source.github.io/mindlab/#chapter/78/free) | h.circleeq、h.linepos、j.quadzero | 高中25 · 选·圆与方程②，位置关系
math.h.circles | 直线和圆的方程 · 据圆心距与两半径判位置 | [有课 79](https://ytao0869-source.github.io/mindlab/#chapter/79/free) | h.circleeq、j.circle | 高中25 · 选·圆与方程②，位置关系
math.h.ellipse | 圆锥曲线的方程 · 从焦点定义建立标准方程求基本量 | [有课 80](https://ytao0869-source.github.io/mindlab/#chapter/80/free) | h.circleeq、j.radcalc | 高中25 · 选·圆锥曲线与方程②，椭圆
math.h.hyperbola | 圆锥曲线的方程 · 由定义建立标准方程求渐近线离心率 | [有课 81](https://ytao0869-source.github.io/mindlab/#chapter/81/free) | h.ellipse、h.lineeq | 高中25 · 选·圆锥曲线与方程③，双曲线、抛物线
math.h.parabola | 圆锥曲线的方程 · 由焦点准线条件确定标准方程方向 | [有课 82](https://ytao0869-source.github.io/mindlab/#chapter/82/free) | h.linepos、j.quadgraph | 高中25 · 选·圆锥曲线与方程③，双曲线、抛物线
math.h.conicline | 圆锥曲线的方程 · 用消元判别式及根系数处理交点弦长 | [有课 83](https://ytao0869-source.github.io/mindlab/#chapter/83/free) | h.ellipse、h.hyperbola、h.parabola、j.vieta | 高中25 · 选·圆锥曲线与方程④，数形结合的项目拓展，深度待核
math.h.conicparam | 圆锥曲线的方程 · 把几何量约束转成参数方程并验范围 | [有课 84](https://ytao0869-source.github.io/mindlab/#chapter/84/free) | h.conicline、h.amgm | 高中25 · 选·圆锥曲线与方程④，数形结合的项目拓展，深度待核
math.h.seq | 数列 · 区分通项递推及数列项数索引 | [有课 85](https://ytao0869-source.github.io/mindlab/#chapter/85/free) | h.function、j.expr | 高中25 · 选·数列（1）概念
math.h.arith | 数列 · 由通项与前项和计算参数 | [有课 86](https://ytao0869-source.github.io/mindlab/#chapter/86/free) | h.seq、j.syselim | 高中25 · 选·数列（2）等差数列
math.h.geom | 数列 · 用通项与前项和分析等比数列 | [有课 87](https://ytao0869-source.github.io/mindlab/#chapter/87/free) | h.seq、h.exponent | 高中25 · 选·数列（3）等比数列
math.h.sumseq | 数列 · 辨认拆项错位相减的适用结构并求和 | [有课 88](https://ytao0869-source.github.io/mindlab/#chapter/88/free) | h.arith、h.geom、b.expression | 高中25 · 选·数列（2–3），特殊求和与构造属项目拓展，深度待核
math.h.recur | 数列 · 由前项关系构造辅助数列求通项 | [有课 89](https://ytao0869-source.github.io/mindlab/#chapter/89/free) | h.arith、h.geom | 高中25 · 选·数列（2–3），特殊求和与构造属项目拓展，深度待核
math.h.derivdef | 一元函数的导数及其应用 · 由变化率理解某点的导数和切线斜率 | [有课 90](https://ytao0869-source.github.io/mindlab/#chapter/90/free) | h.monotone、h.lineslope | 高中25 · 选·一元函数导数及其应用（1）几何意义
math.h.derivcalc | 一元函数的导数及其应用 · 按常见函数及四则复合规则求导 | [有课 91](https://ytao0869-source.github.io/mindlab/#chapter/91/free) | h.derivdef、h.expfunc、h.logfunc、h.trigdef | 高中25 · 选·导数的运算，导数公式与运算法则，复合深度待核
math.h.derivmono | 一元函数的导数及其应用 · 根据导函数符号划分原函数增减区间 | [有课 92](https://ytao0869-source.github.io/mindlab/#chapter/92/free) | h.derivcalc、h.monotone、b.sign | 高中25 · 选·导数与函数的单调性
math.h.derivopt | 一元函数的导数及其应用 · 检查临界点定义域端点求最值 | [有课 93](https://ytao0869-source.github.io/mindlab/#chapter/93/free) | h.derivmono、h.range | 高中25 · 选·导数与函数极值、最值
math.h.derivparam | 一元函数的导数及其应用 · 结合导数符号零点及参数分类讨论 | [有课 94](https://ytao0869-source.github.io/mindlab/#chapter/94/free) | h.derivopt、h.zero | 高中25 · 选·导数研究函数性质的项目拓展，参数分类深度待核
math.h.count | 计数原理 · 判断互斥分类与连续分步并算方案数 | [有课 95](https://ytao0869-source.github.io/mindlab/#chapter/95/free) | j.tree、h.sample | 高中25 · 选·计数原理（1）分类与分步
math.h.perm | 计数原理 · 顺序影响结果时计算排列数 | [有课 96](https://ytao0869-source.github.io/mindlab/#chapter/96/free) | h.count | 高中25 · 选·计数原理（2）排列与组合
math.h.comb | 计数原理 · 不要求顺序时计算组合数 | [有课 97](https://ytao0869-source.github.io/mindlab/#chapter/97/free) | h.perm、h.count | 高中25 · 选·计数原理（2）排列与组合
math.h.binom | 计数原理 · 求二项展开式中指定项系数 | [有课 98](https://ytao0869-source.github.io/mindlab/#chapter/98/free) | h.comb、j.explaw | 高中25 · 选·计数原理（3）二项式定理
math.h.conditional | 随机变量及其分布 · 在给定事件发生条件下算概率 | [有课 99](https://ytao0869-source.github.io/mindlab/#chapter/99/free) | h.ind、h.classic | 高中25 · 选·随机事件的条件概率①–③，条件概率与乘法
math.h.totalprob | 随机变量及其分布 · 按互斥完备事件划分求总体概率 | [有课 100](https://ytao0869-source.github.io/mindlab/#chapter/100/free) | h.conditional、h.count | 高中25 · 选·随机事件的条件概率④，全概率
math.h.rv | 随机变量及其分布 · 列离散分布及检验概率和 | [有课 101](https://ytao0869-source.github.io/mindlab/#chapter/101/free) | h.classic、h.comb | 高中25 · 选·离散型随机变量及分布列①，均值和方差
math.h.expect | 随机变量及其分布 · 算离散分布均值方差并解释 | [有课 102](https://ytao0869-source.github.io/mindlab/#chapter/102/free) | h.rv、j.var | 高中25 · 选·离散型随机变量及分布列①，均值和方差
math.h.binomial | 随机变量及其分布 · 检查独立重复试验条件并算概率 | [有课 103](https://ytao0869-source.github.io/mindlab/#chapter/103/free) | h.rv、h.ind、h.comb | 高中25 · 选·离散型随机变量及分布列②，伯努利试验
math.h.hypergeom | 随机变量及其分布 · 对不放回抽样用组合计数建立分布 | [有课 104](https://ytao0869-source.github.io/mindlab/#chapter/104/free) | h.rv、h.comb | 高中25 · 选·离散型随机变量及分布列③，超几何概率
math.h.normaldist | 随机变量及其分布 · 读懂正态密度曲线并比较区间概率 | [有课 105](https://ytao0869-source.github.io/mindlab/#chapter/105/free) | h.expect、h.hist | 高中25 · 选·正态分布，均值、方差
math.h.correlation | 成对数据的统计分析 · 用散点图判关系方向及相关程度 | [有课 106](https://ytao0869-source.github.io/mindlab/#chapter/106/free) | h.est、j.graph | 高中25 · 选·统计分析（1）样本相关系数
math.h.regression | 成对数据的统计分析 · 解释回归直线参数并作有限范围预测 | [有课 107](https://ytao0869-source.github.io/mindlab/#chapter/107/free) | h.correlation、j.fitline | 高中25 · 选·统计分析（2）一元线性回归与预测
math.h.independtest | 成对数据的统计分析 · 解释列联表与独立性检验结论 | [有课 108](https://ytao0869-source.github.io/mindlab/#chapter/108/free) | h.classic、h.est | 高中25 · 选·统计分析（3）列联表与独立性检验

### 高考综合

ID | 章节与能力 | 课堂 | 直接先修 | 核实范围
---|---|---|---|---
math.g.mixfunction | 函数与方程不等式 · 综合单调奇偶分段与零点求未知条件 | [有课 109](https://ytao0869-source.github.io/mindlab/#chapter/109/free) | h.parity、h.piecewise、h.zero、h.logfunc | 项目衔接 · 非课标章节
math.g.mixderiv | 函数与方程不等式 · 将不等式转化成函数最值或单调性命题 | [有课 110](https://ytao0869-source.github.io/mindlab/#chapter/110/free) | h.derivopt、h.derivparam、h.amgm | 项目衔接 · 非课标章节
math.g.parameter | 函数与方程不等式 · 借参数临界值与图象划分可行解 | [有课 111](https://ytao0869-source.github.io/mindlab/#chapter/111/free) | h.derivparam、h.quadineq、b.sign | 项目衔接 · 非课标章节
math.g.trigvec | 几何与代数 · 联结向量数量积及三角恒等式求边角 | [有课 112](https://ytao0869-source.github.io/mindlab/#chapter/112/free) | h.doubleangle、h.dot、h.cosine | 项目衔接 · 非课标章节
math.g.spatial | 几何与代数 · 先证位置关系再用向量计算角距 | [有课 113](https://ytao0869-source.github.io/mindlab/#chapter/113/free) | h.parallel3、h.perp3、h.spaceangle、h.spacedist | 项目衔接 · 非课标章节
math.g.conic | 几何与代数 · 从弦长面积或定值条件构造参数关系 | [有课 114](https://ytao0869-source.github.io/mindlab/#chapter/114/free) | h.conicparam、h.conicline、h.amgm | 项目衔接 · 非课标章节
math.g.seq | 几何与代数 · 联合递推求和与不等式讨论项的范围 | [有课 115](https://ytao0869-source.github.io/mindlab/#chapter/115/free) | h.recur、h.sumseq、h.quadineq | 项目衔接 · 非课标章节
math.g.prob | 统计概率与建模 · 建立事件分类与分布列并计算期望 | [有课 116](https://ytao0869-source.github.io/mindlab/#chapter/116/free) | h.totalprob、h.binomial、h.hypergeom、h.expect | 项目衔接 · 非课标章节
math.g.data | 统计概率与建模 · 解释抽样局限比较统计量并选择拟合模型 | [有课 117](https://ytao0869-source.github.io/mindlab/#chapter/117/free) | h.est、h.regression、h.independtest | 项目衔接 · 非课标章节
math.g.model | 统计概率与建模 · 定义变量建模求解并用条件检验结论 | [有课 118](https://ytao0869-source.github.io/mindlab/#chapter/118/free) | h.expmodel、h.trigmodel、h.solidcalc、h.est | 项目衔接 · 非课标章节
