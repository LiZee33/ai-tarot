// 22张大阿卡纳牌 (Major Arcana) 数据定义
const TAROT_DECK = [
  {
    id: 0,
    name: "愚人",
    englishName: "The Fool",
    keywordsUpright: ["冒险", "开端", "自由", "纯真", "自发性"],
    keywordsReversed: ["鲁莽", "疏忽", "狂妄", "迟疑", "不负责任"],
    description: "一个手持玫瑰、肩背行囊的旅人，正无忧无虑地走向悬崖边缘，代表生命的起点与无限可能。",
    // 极简几何SVG: 悬崖、斜线、圆圈（太阳）和飞鸟
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20,120 L40,110 L60,115 L80,95 L100,105" /> <!-- 悬崖起伏 -->
        <circle cx="80" cy="40" r="12" /> <!-- 太阳 -->
        <path d="M80,28 L80,20 M92,40 L100,40 M88,48 L94,54" /> <!-- 阳光 -->
        <path d="M35,60 C40,55 45,55 50,60 C55,55 60,55 65,60" /> <!-- 飞鸟 -->
        <circle cx="30" cy="90" r="4" fill="currentColor" /> <!-- 行囊 -->
        <line x1="30" y1="90" x2="55" y2="70" /> <!-- 权杖 -->
      </g>
    `
  },
  {
    id: 1,
    name: "魔术师",
    englishName: "The Magician",
    keywordsUpright: ["创造力", "意志力", "专注", "行动", "掌控力"],
    keywordsReversed: ["欺骗", "幻觉", "怀才不遇", "意志薄弱", "计划受阻"],
    description: "桌上摆放着圣杯、宝剑、星币与权杖，头顶是无限符号，代表连接物质与精神世界的创造力量。",
    // 极简几何SVG: 无限符号、发光的法杖、桌子四元素
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M35,40 C25,40 25,55 35,55 C45,55 45,40 55,40 C65,40 65,55 55,55 C45,55 45,40 35,40 Z" /> <!-- 无限符号 -->
        <line x1="50" y1="65" x2="50" y2="105" stroke-width="2.5" /> <!-- 法杖 -->
        <circle cx="50" cy="62" r="3" fill="currentColor" /> <!-- 法杖顶端 -->
        <path d="M25,115 L75,115 M30,115 L30,135 M70,115 L70,135" /> <!-- 祭坛/桌子 -->
        <circle cx="38" cy="110" r="4" /> <!-- 星币 -->
        <path d="M48,107 L52,107 L50,113 Z" /> <!-- 圣杯/三角形 -->
        <line x1="60" y1="106" x2="64" y2="112" /> <!-- 宝剑 -->
      </g>
    `
  },
  {
    id: 2,
    name: "女祭司",
    englishName: "The High Priestess",
    keywordsUpright: ["直觉", "潜意识", "神秘", "内心智慧", "静止"],
    keywordsReversed: ["秘密泄露", "流于表面", "忽视直觉", "自负", "浮躁"],
    description: "端坐在黑白双柱之间，手握卷轴，脚踏新月，代表深沉的直觉与被动的智慧。",
    // 极简几何SVG: 黑白双柱（B/J）、双月、新月
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <rect x="20" y="40" width="10" height="90" fill="currentColor" opacity="0.1" /> <!-- 黑柱 -->
        <rect x="20" y="40" width="10" height="90" />
        <rect x="70" y="40" width="10" height="90" /> <!-- 白柱 -->
        <text x="22" y="90" font-family="'Cinzel', serif" font-size="10" fill="currentColor" stroke="none">B</text>
        <text x="72" y="90" font-family="'Cinzel', serif" font-size="10" fill="currentColor" stroke="none">J</text>
        <path d="M35,30 C42,30 45,35 45,42 C45,49 42,54 35,54 C40,50 40,44 35,42 C30,40 30,34 35,30 Z" fill="currentColor" /> <!-- 冠冕上的新月 -->
        <circle cx="50" cy="42" r="6" /> <!-- 满月 -->
        <path d="M65,30 C58,30 55,35 55,42 C55,49 58,54 65,54 C60,50 60,44 65,42 C70,40 70,34 65,30 Z" fill="currentColor" /> <!-- 冠冕上的残月 -->
        <path d="M40,120 C45,125 55,125 60,120" /> <!-- 脚下新月 -->
      </g>
    `
  },
  {
    id: 3,
    name: "女皇",
    englishName: "The Empress",
    keywordsUpright: ["丰饶", "自然", "母爱", "感官享受", "孕育"],
    keywordsReversed: ["创造力受阻", "依赖性", "过度保护", "贫瘠", "虚荣"],
    description: "身穿画满石榴花纹的长袍，手持金色权杖，头戴十二星冠，代表大地的丰饶与孕育的生命力。",
    // 极简几何SVG: 十二星、金星符号、麦穗、皇冠
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M30,50 L50,30 L70,50 L60,80 L40,80 Z" /> <!-- 宝座盾牌 -->
        <circle cx="50" cy="110" r="10" /> <!-- 金星符号圆 -->
        <line x1="50" y1="120" x2="50" y2="135" /> <!-- 金星符号十字竖 -->
        <line x1="43" y1="128" x2="57" y2="128" /> <!-- 金星符号十字横 -->
        <path d="M25,25 Q50,15 75,25" /> <!-- 星冠弧线 -->
        <circle cx="25" cy="25" r="1.5" fill="currentColor" />
        <circle cx="37" cy="20" r="1.5" fill="currentColor" />
        <circle cx="50" cy="18" r="1.5" fill="currentColor" />
        <circle cx="63" cy="20" r="1.5" fill="currentColor" />
        <circle cx="75" cy="25" r="1.5" fill="currentColor" />
        <path d="M35,65 Q50,55 65,65 M40,75 Q50,68 60,75" /> <!-- 麦穗折线 -->
      </g>
    `
  },
  {
    id: 4,
    name: "皇帝",
    englishName: "The Emperor",
    keywordsUpright: ["权威", "秩序", "稳定", "保护", "意志力"],
    keywordsReversed: ["专制", "控制狂", "软弱", "无序", "强权压迫"],
    description: "威严的帝王坐在雕刻着公羊头的红色宝座上，手持象征权力的安卡十字架，代表世俗的秩序与绝对掌控。",
    // 极简几何SVG: 公羊角宝座、安卡十字、王冠
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M25,40 L75,40 L75,120 L25,120 Z" /> <!-- 宝座 -->
        <path d="M25,50 C15,45 15,35 25,40 M75,50 C85,45 85,35 75,40" /> <!-- 公羊角 -->
        <!-- 安卡(Ankh)十字架 -->
        <circle cx="50" cy="70" r="6" />
        <line x1="50" y1="76" x2="50" y2="95" />
        <line x1="42" y1="83" x2="58" y2="83" />
        <!-- 皇冠 -->
        <path d="M40,35 L43,25 L50,30 L57,25 L60,35 Z" fill="currentColor" opacity="0.5" />
      </g>
    `
  },
  {
    id: 5,
    name: "教皇",
    englishName: "The Hierophant",
    keywordsUpright: ["传统", "精神向导", "信仰", "社会认同", "教育"],
    keywordsReversed: ["反叛", "教条主义", "不合群", "打破常规", "盲从"],
    description: "身穿红袍的宗教领袖，手持三重十字架，座下有两位侍从，代表精神秩序、传统建制与道德约束。",
    // 极简几何SVG: 三重十字、双钥匙
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <line x1="50" y1="30" x2="50" y2="100" stroke-width="2" /> <!-- 竖梁 -->
        <line x1="35" y1="45" x2="65" y2="45" stroke-width="2" /> <!-- 第一横 -->
        <line x1="30" y1="55" x2="70" y2="55" stroke-width="2" /> <!-- 第二横（最长） -->
        <line x1="40" y1="65" x2="60" y2="65" stroke-width="2" /> <!-- 第三横 -->
        <!-- 交叉的钥匙 -->
        <path d="M35,115 L65,95 M65,115 L35,95" />
        <circle cx="35" cy="115" r="3" />
        <circle cx="65" cy="115" r="3" />
        <path d="M60,98 L64,101 M36,101 L40,98" />
      </g>
    `
  },
  {
    id: 6,
    name: "恋人",
    englishName: "The Lovers",
    keywordsUpright: ["爱情", "和谐", "选择", "价值观一致", "伴侣关系"],
    keywordsReversed: ["失衡", "冲突", "错误抉择", "貌合神离", "逃避责任"],
    description: "在天使的祝福下，亚当与夏娃站在生命树与知善恶树旁，代表情感的结合、道德的选择与内心和谐。",
    // 极简几何SVG: 天使之翼、爱心、两棵树
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50,75 C50,75 35,55 35,45 C35,35 45,30 50,40 C55,30 65,35 65,45 C65,55 50,75 50,75 Z" /> <!-- 核心爱心 -->
        <path d="M25,35 Q15,45 28,60 C22,65 18,75 30,80" /> <!-- 左翼 -->
        <path d="M75,35 Q85,45 72,60 C78,65 82,75 70,80" /> <!-- 右翼 -->
        <path d="M25,120 L25,95 M20,95 L30,95 L25,85 Z M75,120 L75,95 M70,95 L80,95 L75,85 Z" /> <!-- 两侧树木 -->
      </g>
    `
  },
  {
    id: 7,
    name: "战车",
    englishName: "The Chariot",
    keywordsUpright: ["意志力", "胜利", "自控", "决心", "克服困难"],
    keywordsReversed: ["失控", "方向错误", "侵略性", "受挫", "缺乏意志"],
    description: "手持权杖的勇士驾驶着由黑白双狮拉着的战车，冲向前方，代表用意志力克服内部分歧与外界障碍。",
    // 极简几何SVG: 战车轮廓、星冠、双头狮盾牌/羽翼
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <rect x="30" y="70" width="40" height="40" rx="2" /> <!-- 车厢 -->
        <circle cx="25" cy="90" r="10" /> <!-- 左轮 -->
        <circle cx="75" cy="90" r="10" /> <!-- 右轮 -->
        <circle cx="25" cy="90" r="3" fill="currentColor" />
        <circle cx="75" cy="90" r="3" fill="currentColor" />
        <line x1="50" y1="35" x2="50" y2="70" stroke-width="2" /> <!-- 勇士身躯/长矛 -->
        <path d="M40,55 L50,45 L60,55" /> <!-- 车篷/三角盾 -->
        <path d="M45,85 L55,85 M50,80 L50,90" /> <!-- 盾面符号 -->
      </g>
    `
  },
  {
    id: 8,
    name: "力量",
    englishName: "Strength",
    keywordsUpright: ["勇气", "耐力", "温柔的掌控", "同理心", "内在力量"],
    keywordsReversed: ["虚弱", "自我怀疑", "粗暴", "情绪失控", "怯懦"],
    description: "一位头戴花冠的温柔女性，正平静地抚摸并驯服一头凶猛的狮子，代表以柔克刚的内在心性与慈悲。",
    // 极简几何SVG: 无限符号、狮子（几何轮廓）、花冠
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- 头部无限符号 -->
        <path d="M40,30 C33,30 33,40 40,40 C47,40 47,30 54,30 C61,30 61,40 54,40 C47,40 47,30 40,30 Z" />
        <!-- 几何狮子 -->
        <path d="M25,100 L45,85 L65,85 L75,105 L65,115 L35,115 Z" /> <!-- 狮身 -->
        <circle cx="65" cy="75" r="10" /> <!-- 狮头 -->
        <path d="M68,68 C75,68 78,75 72,80" /> <!-- 鬃毛 -->
        <path d="M35,60 Q45,55 55,60" /> <!-- 抚摸的手 -->
      </g>
    `
  },
  {
    id: 9,
    name: "隐士",
    englishName: "The Hermit",
    keywordsUpright: ["内省", "孤独", "寻求真理", "精神向导", "慎重"],
    keywordsReversed: ["孤立", "偏执", "逃避现实", "愚蠢", "自封于外"],
    description: "身穿灰色斗篷的老人站在冰雪山巅，高举提灯，手拄权杖，代表在孤独中探寻真理与自我反省。",
    // 极简几何SVG: 六角星提灯、高耸山峰、拐杖
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15,125 L35,100 L55,115 L85,90 L100,105" /> <!-- 山脊线 -->
        <!-- 提灯 (几何) -->
        <polygon points="35,45 45,45 48,60 32,60" />
        <line x1="40" y1="40" x2="40" y2="45" />
        <circle cx="40" cy="52" r="3" fill="currentColor" /> <!-- 提灯之光 -->
        <line x1="28" y1="48" x2="35" y2="35" /> <!-- 提着的手 -->
        <!-- 拐杖 -->
        <line x1="65" y1="50" x2="50" y2="110" />
      </g>
    `
  },
  {
    id: 10,
    name: "命运之轮",
    englishName: "Wheel of Fortune",
    keywordsUpright: ["好运", "转折点", "命运", "不可控的改变", "生命周期"],
    keywordsReversed: ["坏运", "抗拒改变", "恶性循环", "突发波折", "被动妥协"],
    description: "巨大的轮盘悬浮在云端之上，轮旁环绕着各种神兽与符号，代表命运的无常、周期循环与不可抗的因果。",
    // 极简几何SVG: 双重圆环、轮辐、星座符号
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="50" cy="75" r="32" /> <!-- 外轮 -->
        <circle cx="50" cy="75" r="22" /> <!-- 内轮 -->
        <circle cx="50" cy="75" r="4" fill="currentColor" /> <!-- 轴心 -->
        <!-- 轮辐八条线 -->
        <line x1="50" y1="43" x2="50" y2="53" />
        <line x1="50" y1="97" x2="50" y2="107" />
        <line x1="18" y1="75" x2="28" y2="75" />
        <line x1="72" y1="75" x2="82" y2="75" />
        <line x1="27" y1="52" x2="34" y2="59" />
        <line x1="73" y1="98" x2="66" y2="91" />
        <line x1="73" y1="52" x2="66" y2="59" />
        <line x1="27" y1="98" x2="34" y2="91" />
        <!-- 四周的几何云彩 -->
        <path d="M15,40 C15,35 25,35 28,42 C32,38 38,40 37,45" />
        <path d="M70,110 C70,105 80,105 83,112 C87,108 93,110 92,115" />
      </g>
    `
  },
  {
    id: 11,
    name: "正义",
    englishName: "Justice",
    keywordsUpright: ["公正", "诚实", "因果报应", "真理", "法律与决断"],
    keywordsReversed: ["不公", "偏见", "拒绝承担责任", "诉讼失败", "失衡"],
    description: "庄严的法官端坐，一手持天平，一手持利剑，代表绝对客观的真相、正义的裁决与因果律。",
    // 极简几何SVG: 悬挂的天平、向上的利剑
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <line x1="50" y1="35" x2="50" y2="115" /> <!-- 审判之柱 -->
        <!-- 天平横梁 -->
        <line x1="25" y1="55" x2="75" y2="55" stroke-width="2" />
        <!-- 左盘 -->
        <line x1="25" y1="55" x2="20" y2="75" />
        <line x1="25" y1="55" x2="30" y2="75" />
        <path d="M17,75 L33,75 C33,80 17,80 17,75 Z" fill="currentColor" opacity="0.3" />
        <!-- 右盘 -->
        <line x1="75" y1="55" x2="70" y2="75" />
        <line x1="75" y1="55" x2="80" y2="75" />
        <path d="M67,75 L83,75 C83,80 67,80 67,75 Z" fill="currentColor" opacity="0.3" />
        <!-- 宝剑 (正立放置在前) -->
        <line x1="50" y1="70" x2="50" y2="105" stroke-width="2.5" />
        <line x1="45" y1="100" x2="55" y2="100" />
      </g>
    `
  },
  {
    id: 12,
    name: "倒吊人",
    englishName: "The Hanged Man",
    keywordsUpright: ["牺牲", "换个角度", "停滞", "放手", "顿悟"],
    keywordsReversed: ["无谓的牺牲", "拖延", "逃避现状", "思想死板", "白费力气"],
    description: "双腿交叉、倒吊在生命之树上的男子，脸上洋溢着平静与宁静，代表通过牺牲与改变视角获得解脱与顿悟。",
    // 极简几何SVG: 倒十字、交叉腿、发光的头部（三角形）
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20,30 L80,30 M50,30 L50,120" /> <!-- T字形木架 -->
        <!-- 倒吊的人体几何 -->
        <circle cx="50" cy="95" r="8" /> <!-- 头部 -->
        <circle cx="50" cy="95" r="14" stroke-dasharray="2,2" /> <!-- 头部神圣光环 -->
        <line x1="50" y1="40" x2="50" y2="87" /> <!-- 身体/躯干 -->
        <line x1="50" y1="40" x2="35" y2="55" /> <!-- 左腿折起 -->
        <line x1="35" y1="55" x2="50" y2="70" />
        <line x1="50" y1="40" x2="65" y2="60" /> <!-- 右腿直伸挂在木架上 -->
        <line x1="40" y1="75" x2="50" y2="80" x2="60" y2="75" /> <!-- 交叉的手臂 -->
      </g>
    `
  },
  {
    id: 13,
    name: "死神",
    englishName: "Death",
    keywordsUpright: ["结束", "转变", "新生", "彻底改变", "放手"],
    keywordsReversed: ["恐惧改变", "抗拒结束", "停滞不前", "苟延残喘", "死灰复燃"],
    description: "身穿黑色铠甲、手持黑色旗帜的死神骑着白马踏过国王与平民，代表旧事物的终结与无法避免的新生转折。",
    // 极简几何SVG: 镰刀、枯骨/骷髅面具、升起的太阳
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M70,120 L75,100 L85,90 L90,110 Z" /> <!-- 远山 -->
        <circle cx="85" cy="85" r="5" /> <!-- 冉冉升起的旭日 -->
        <line x1="85" y1="80" x2="85" y2="75" />
        <line x1="90" y1="85" x2="95" y2="85" />
        <!-- 镰刀 -->
        <line x1="30" y1="120" x2="45" y2="40" stroke-width="2" /> <!-- 刀柄 -->
        <path d="M45,40 C45,40 15,30 20,60 C25,50 35,45 45,40" fill="currentColor" opacity="0.3" /> <!-- 弯刀刃 -->
        <!-- 凋零的花朵 -->
        <circle cx="65" cy="115" r="3" />
        <line x1="65" y1="115" x2="65" y2="125" />
        <path d="M60,118 L70,112" />
      </g>
    `
  },
  {
    id: 14,
    name: "节制",
    englishName: "Temperance",
    keywordsUpright: ["平衡", "融合", "耐心", "治愈", "调和"],
    keywordsReversed: ["失衡", "冲突", "过度纵容", "缺乏远见", "沟通不畅"],
    description: "双脚一在水中一在陆地上的天使，正在将圣杯中的水倒向另一个圣杯，代表物质与精神的融合、炼金术般的和谐。",
    // 极简几何SVG: 两个圣杯、流动的弧线水流、天使双翼
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20,50 Q10,70 30,85 Q10,95 25,120" /> <!-- 左翼 -->
        <path d="M80,50 Q90,70 70,85 Q90,95 75,120" /> <!-- 右翼 -->
        <!-- 圣杯A (上方) -->
        <path d="M30,55 L42,55 L36,65 Z M36,65 L36,73 M32,73 L40,73" />
        <!-- 圣杯B (下方，偏移) -->
        <path d="M58,85 L70,85 L64,95 Z M64,95 L64,103 M60,103 L68,103" />
        <!-- 流动的水线 (螺旋折线) -->
        <path d="M36,60 C42,65 50,70 64,88" stroke-dasharray="3,3" stroke-width="2" />
        <circle cx="50" cy="50" r="4" /> <!-- 胸口三角形/符号 -->
        <polygon points="46,52 54,52 50,45" />
      </g>
    `
  },
  {
    id: 15,
    name: "恶魔",
    englishName: "The Devil",
    keywordsUpright: ["束缚", "沉溺", "物质欲望", "阴影自我", "强迫症"],
    keywordsReversed: ["解脱", "觉醒", "打破束缚", "重获自由", "直面恐惧"],
    description: "长着山羊角与蝙蝠翅膀的恶魔站在石柱上，座下用铁链锁着一男一女，代表对物欲的沉溺、无知的自我束缚。",
    // 极简几何SVG: 恶魔羊角、锁链、倒立五角星
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- 倒立五角星 -->
        <polygon points="50,47 43,30 60,38 40,38 57,30" />
        <!-- 羊角 -->
        <path d="M35,45 C25,35 25,20 30,15 C33,25 38,35 42,42 M65,45 C75,35 75,20 70,15 C67,25 62,35 58,42" />
        <!-- 恶魔底座石柱 -->
        <rect x="40" y="80" width="20" height="40" />
        <!-- 铁链弧线 -->
        <path d="M25,110 Q50,95 75,110" />
        <path d="M28,112 Q50,100 72,112" />
        <circle cx="25" cy="110" r="3" fill="currentColor" />
        <circle cx="75" cy="110" r="3" fill="currentColor" />
      </g>
    `
  },
  {
    id: 16,
    name: "高塔",
    englishName: "The Tower",
    keywordsUpright: ["骤变", "崩塌", "启示", "幻觉破灭", "劫后余生"],
    keywordsReversed: ["躲过一劫", "恐惧改变", "慢性折磨", "重建艰难", "逃避灾难"],
    description: "耸立的高塔被天降闪电击中，王冠掉落，塔中人纷纷坠落，代表旧结构的毁灭与突如其来的清醒震荡。",
    // 极简几何SVG: 崩塌的几何塔、劈下的闪电、掉落的皇冠
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- 闪电 -->
        <polyline points="65,15 45,45 58,45 35,80" stroke-width="2" />
        <!-- 倾斜的塔身 -->
        <path d="M30,120 L40,55 L60,50 L65,120 Z" />
        <line x1="35" y1="85" x2="62" y2="80" />
        <!-- 掉落的王冠 -->
        <path d="M68,35 L76,28 L72,43" />
        <circle cx="72" cy="35" r="1" fill="currentColor" />
        <!-- 坠落的人形(几何) -->
        <circle cx="23" cy="70" r="3" />
        <line x1="23" y1="73" x2="18" y2="85" />
      </g>
    `
  },
  {
    id: 17,
    name: "星星",
    englishName: "The Star",
    keywordsUpright: ["希望", "信心", "宁静", "指引", "心灵复苏"],
    keywordsReversed: ["失望", "迷茫", "缺乏信心", "心灰意冷", "错失良机"],
    description: "夜空下，少女正将生命之水倒入池塘与大地，头顶闪耀着巨大的八角星，代表绝境中的希望与纯净的灵性治愈。",
    // 极简几何SVG: 八角主星、小星环绕、倾倒的水瓶
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- 八角星 (主星) -->
        <path d="M50,15 L53,30 L68,33 L53,36 L50,51 L47,36 L32,33 L47,30 Z" fill="currentColor" opacity="0.7" />
        <!-- 四周的小星 -->
        <polygon points="25,25 27,29 25,33 23,29" />
        <polygon points="75,25 77,29 75,33 73,29" />
        <polygon points="78,55 80,59 78,63 76,59" />
        <!-- 倾倒的水罐与水流 -->
        <circle cx="35" cy="90" r="6" />
        <path d="M38,94 C45,100 50,90 65,105 C70,108 75,105 85,110" stroke-dasharray="2,2" />
        <path d="M32,94 C35,105 40,110 42,120" />
      </g>
    `
  },
  {
    id: 18,
    name: "月亮",
    englishName: "The Moon",
    keywordsUpright: ["焦虑", "恐惧", "幻觉", "直觉", "未知的旅途"],
    keywordsReversed: ["释怀", "真相大白", "战胜恐惧", "解除误会", "直觉清晰"],
    description: "夜空中降下露珠的月亮俯瞰着大地，一条小径通向远方，两旁是狂吠的狼与家犬，水池中爬出一只龙虾，代表潜意识中的恐惧与迷茫。",
    // 极简几何SVG: 满月加新月组合、两座塔楼、小龙虾/折线小径
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- 满月带人脸侧面 -->
        <circle cx="50" cy="40" r="18" />
        <path d="M50,22 C40,22 40,58 50,58 C55,50 55,30 50,22 Z" fill="currentColor" opacity="0.3" />
        <!-- 两侧的高塔 -->
        <rect x="15" y="60" width="8" height="60" />
        <rect x="77" y="60" width="8" height="60" />
        <!-- 蜿蜒的小径 -->
        <path d="M50,120 Q45,100 55,90 T48,70" stroke-dasharray="2,2" />
        <!-- 仰望的野兽 (简笔画) -->
        <path d="M30,95 L34,85 L38,92" />
        <path d="M70,95 L66,85 L62,92" />
      </g>
    `
  },
  {
    id: 19,
    name: "太阳",
    englishName: "The Sun",
    keywordsUpright: ["成功", "喜悦", "活力", "真理", "自信与荣耀"],
    keywordsReversed: ["短暂延误", "盲目乐观", "缺乏活力", "虚荣心", "骄傲自大"],
    description: "灿烂的骄阳下，一个赤裸的孩童骑在白马上，背后是盛开的向日葵，代表生命力的顶峰、纯粹的快乐与光明磊落。",
    // 极简几何SVG: 巨大的太阳、放射光芒、向日葵花瓣轮廓
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="50" cy="55" r="20" /> <!-- 太阳核心 -->
        <circle cx="50" cy="55" r="10" fill="currentColor" opacity="0.4" />
        <!-- 太阳光芒 (直射与波浪) -->
        <line x1="50" y1="30" x2="50" y2="20" />
        <line x1="50" y1="80" x2="50" y2="90" />
        <line x1="25" y1="55" x2="15" y2="55" />
        <line x1="75" y1="55" x2="85" y2="55" />
        <path d="M32,37 L24,29 M68,73 L76,81 M68,37 L76,29 M32,73 L24,81" />
        <path d="M43,32 Q50,25 57,32" /> <!-- 波浪光线 -->
        <path d="M43,78 Q50,85 57,78" />
        <!-- 骑马的童子/白马剪影 -->
        <circle cx="35" cy="110" r="5" /> <!-- 头 -->
        <path d="M30,120 L50,115 L60,120" /> <!-- 马背 -->
      </g>
    `
  },
  {
    id: 20,
    name: "审判",
    englishName: "Judgement",
    keywordsUpright: ["觉醒", "重生", "使命召唤", "宽恕", "重大决策"],
    keywordsReversed: ["自我怀疑", "拒绝召唤", "拖延决策", "内疚自责", "错失转折点"],
    description: "天使在云端吹响挂着十字旗的号角，棺木中的人们纷纷站起合掌倾听，代表灵魂的觉醒、审判与重生的契机。",
    // 极简几何SVG: 云端的天使号角、十字旗帜、张开双手的人影
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20,25 C30,15 70,15 80,25" /> <!-- 云端 -->
        <!-- 号角 -->
        <line x1="50" y1="20" x2="50" y2="60" stroke-width="2" />
        <polygon points="45,60 55,60 62,80 38,80" fill="currentColor" opacity="0.3" />
        <!-- 十字旗 -->
        <rect x="25" y="32" width="25" height="18" fill="currentColor" opacity="0.1" />
        <rect x="25" y="32" width="25" height="18" />
        <line x1="37" y1="32" x2="37" y2="50" />
        <line x1="25" y1="41" x2="50" y2="41" />
        <!-- 重生张开双手的人形 -->
        <path d="M45,115 L50,100 L55,115 M35,108 L50,103 L65,108" />
      </g>
    `
  },
  {
    id: 21,
    name: "世界",
    englishName: "The World",
    keywordsUpright: ["圆满", "完成", "旅途终点", "融合", "自由与成功"],
    keywordsReversed: ["未完成", "受阻", "捷径失败", "抗拒结束", "美中不足"],
    description: "舞者在一圈由桂冠编织成的椭圆花环中翩翩起舞，四角围绕着象征四大元素的守护神兽，代表大圆满、融会贯通与绝对自由。",
    // 极简几何SVG: 椭圆花环、舞者（核心十字交叉）、四角的小元素
    svgIcon: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- 椭圆花环 -->
        <ellipse cx="50" cy="75" rx="25" ry="40" stroke-dasharray="5,3" />
        <!-- 舞者几何姿态 (象征十字与三角) -->
        <circle cx="50" cy="52" r="4" fill="currentColor" /> <!-- 头 -->
        <line x1="50" y1="56" x2="50" y2="90" stroke-width="2" /> <!-- 躯干 -->
        <line x1="35" y1="68" x2="65" y2="68" /> <!-- 张开的双手 -->
        <line x1="50" y1="78" x2="40" y2="95" /> <!-- 右腿支地 -->
        <line x1="50" y1="68" x2="60" y2="85 L50,90" /> <!-- 左腿折叠交叉 -->
        <!-- 四角的四元素点缀 -->
        <circle cx="20" cy="30" r="3" /> <!-- 人 (风) -->
        <polygon points="77,27 83,27 80,33" /> <!-- 鹰 (水) -->
        <rect x="17" y="117" width="5" height="5" /> <!-- 牛 (地) -->
        <polygon points="80,117 77,123 83,123" fill="currentColor" /> <!-- 狮 (火) -->
      </g>
    `
  }
];
