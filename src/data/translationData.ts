import type { TranslationDrill, TranslationRule, TranslationTheme } from '../types/cet4';

export const TRANSLATION_THEMES: TranslationTheme[] = [
  {
    id: 'tech',
    name: '科技与数字生活',
    desc: '2026.12 押题第一顺位：移动支付、AI 应用、在线平台、智慧出行。',
    terms: [
      { id: 't-tech-1', themeId: 'tech', zh: '人工智能', en: 'artificial intelligence (AI)' },
      { id: 't-tech-2', themeId: 'tech', zh: '移动支付', en: 'mobile payment' },
      { id: 't-tech-3', themeId: 'tech', zh: '扫描二维码', en: 'scan a QR code' },
      { id: 't-tech-4', themeId: 'tech', zh: '科技进步', en: 'scientific and technological advances' },
      { id: 't-tech-5', themeId: 'tech', zh: '广泛普及', en: 'widespread popularity / adoption' },
      { id: 't-tech-6', themeId: 'tech', zh: '极大地方便了……', en: 'make it much easier for ... to ...' },
      { id: 't-tech-7', themeId: 'tech', zh: '数字经济', en: 'the digital economy' },
      { id: 't-tech-8', themeId: 'tech', zh: '云计算与大数据', en: 'cloud computing and big data' },
      { id: 't-tech-9', themeId: 'tech', zh: '远程医疗 / 在线问诊', en: 'telemedicine / online consultation' },
      { id: 't-tech-10', themeId: 'tech', zh: '自动驾驶', en: 'autonomous driving' },
      { id: 't-tech-11', themeId: 'tech', zh: '信息安全 / 隐私保护', en: 'information security / privacy protection' },
      { id: 't-tech-12', themeId: 'tech', zh: '提高工作效率', en: 'improve work efficiency' },
      { id: 't-tech-13', themeId: 'tech', zh: '创新驱动发展', en: 'innovation-driven development' },
      { id: 't-tech-14', themeId: 'tech', zh: '生成式人工智能', en: 'generative AI' },
      { id: 't-tech-15', themeId: 'tech', zh: '智慧城市', en: 'smart cities' },
      { id: 't-tech-16', themeId: 'tech', zh: '无现金社会', en: 'a cashless society' },
      { id: 't-tech-17', themeId: 'tech', zh: '电子政务 / 一网通办', en: 'e-government / online public services' },
    ],
  },
  {
    id: 'eco',
    name: '绿色环保与新能源',
    desc: '每年必考大类：新能源汽车、低碳出行、生态修复、垃圾分类。',
    terms: [
      { id: 't-eco-1', themeId: 'eco', zh: '新能源汽车', en: 'new energy vehicles (NEVs)' },
      { id: 't-eco-2', themeId: 'eco', zh: '低碳生活方式', en: 'a low-carbon lifestyle' },
      { id: 't-eco-3', themeId: 'eco', zh: '碳排放', en: 'carbon emissions' },
      { id: 't-eco-4', themeId: 'eco', zh: '可持续发展', en: 'sustainable development' },
      { id: 't-eco-5', themeId: 'eco', zh: '可再生能源', en: 'renewable energy' },
      { id: 't-eco-6', themeId: 'eco', zh: '充电桩 / 充电设施', en: 'charging facilities / charging piles' },
      { id: 't-eco-7', themeId: 'eco', zh: '空气质量显著改善', en: 'air quality has improved remarkably' },
      { id: 't-eco-8', themeId: 'eco', zh: '生态保护', en: 'ecological conservation' },
      { id: 't-eco-9', themeId: 'eco', zh: '垃圾分类', en: 'waste sorting / garbage classification' },
      { id: 't-eco-10', themeId: 'eco', zh: '减少一次性塑料', en: 'reduce single-use plastics' },
      { id: 't-eco-11', themeId: 'eco', zh: '绿水青山', en: 'lucid waters and lush mountains' },
      { id: 't-eco-12', themeId: 'eco', zh: '能源转型', en: 'energy transition' },
      { id: 't-eco-13', themeId: 'eco', zh: '碳中和 / 碳达峰', en: 'carbon neutrality / carbon peaking' },
      { id: 't-eco-14', themeId: 'eco', zh: '光伏与风力发电', en: 'solar and wind power generation' },
      { id: 't-eco-15', themeId: 'eco', zh: '节能减排', en: 'energy conservation and emission reduction' },
      { id: 't-eco-16', themeId: 'eco', zh: '人与自然和谐共生', en: 'harmony between humanity and nature' },
      { id: 't-eco-17', themeId: 'eco', zh: '可循环包装', en: 'recyclable packaging' },
    ],
  },
  {
    id: 'culture',
    name: '传统文化与非遗工艺',
    desc: '三套卷必有一两套：茶文化、礼仪、非遗工艺、传统节日与饮食。',
    terms: [
      { id: 't-cul-1', themeId: 'culture', zh: '非物质文化遗产', en: 'intangible cultural heritage' },
      { id: 't-cul-2', themeId: 'culture', zh: '有着悠久的历史', en: 'have / boast a long history of' },
      { id: 't-cul-3', themeId: 'culture', zh: '代代相传', en: 'be passed down from generation to generation' },
      { id: 't-cul-4', themeId: 'culture', zh: '象征团圆与和谐', en: 'symbolize reunion and harmony' },
      { id: 't-cul-5', themeId: 'culture', zh: '待客之道', en: 'hospitality' },
      { id: 't-cul-6', themeId: 'culture', zh: '精雕细琢 / 精湛工艺', en: 'exquisite craftsmanship' },
      { id: 't-cul-7', themeId: 'culture', zh: '备受国内外游客喜爱', en: 'be well received by tourists at home and abroad' },
      { id: 't-cul-8', themeId: 'culture', zh: '文化底蕴', en: 'rich cultural heritage' },
      { id: 't-cul-9', themeId: 'culture', zh: '文创产品', en: 'cultural and creative products' },
      { id: 't-cul-10', themeId: 'culture', zh: '融入现代生活', en: 'be integrated into modern life' },
      { id: 't-cul-11', themeId: 'culture', zh: '春节 / 端午 / 中秋', en: 'the Spring / Dragon Boat / Mid-Autumn Festival' },
      { id: 't-cul-12', themeId: 'culture', zh: '瓷器 / 丝绸 / 剪纸 / 书法', en: 'porcelain / silk / paper-cutting / calligraphy' },
      { id: 't-cul-13', themeId: 'culture', zh: '礼尚往来', en: 'reciprocity / returning kindness with kindness' },
      { id: 't-cul-14', themeId: 'culture', zh: '餐桌礼仪', en: 'table manners / dining etiquette' },
      { id: 't-cul-15', themeId: 'culture', zh: '二十四节气', en: 'the 24 Solar Terms' },
      { id: 't-cul-16', themeId: 'culture', zh: '尊老爱幼', en: 'respect the elderly and care for the young' },
      { id: 't-cul-17', themeId: 'culture', zh: '文化自信', en: 'cultural confidence' },
    ],
  },
  {
    id: 'edu',
    name: '教育、阅读与青年',
    desc: '四级极亲切题材：在线慕课、高校科研、全民阅读、青年志愿。',
    terms: [
      { id: 't-edu-1', themeId: 'edu', zh: '优质教育资源', en: 'high-quality educational resources' },
      { id: 't-edu-2', themeId: 'edu', zh: '在线学习平台', en: 'online learning platforms' },
      { id: 't-edu-3', themeId: 'edu', zh: '偏远地区的学生', en: 'students in remote areas' },
      { id: 't-edu-4', themeId: 'edu', zh: '全民阅读', en: 'nationwide reading' },
      { id: 't-edu-5', themeId: 'edu', zh: '终身学习', en: 'lifelong learning' },
      { id: 't-edu-6', themeId: 'edu', zh: '培养创新精神', en: 'cultivate the spirit of innovation' },
      { id: 't-edu-7', themeId: 'edu', zh: '减轻学业负担', en: 'reduce academic burden' },
      { id: 't-edu-8', themeId: 'edu', zh: '实践能力', en: 'practical ability' },
      { id: 't-edu-9', themeId: 'edu', zh: '尊师重教', en: 'respect teachers and value education' },
      { id: 't-edu-10', themeId: 'edu', zh: '拓宽视野', en: 'broaden one’s horizons' },
      { id: 't-edu-11', themeId: 'edu', zh: '职业教育', en: 'vocational education' },
      { id: 't-edu-12', themeId: 'edu', zh: '缩小城乡教育差距', en: 'narrow the urban-rural education gap' },
      { id: 't-edu-13', themeId: 'edu', zh: '素质教育 / 全面发展', en: 'well-rounded education / all-round development' },
      { id: 't-edu-14', themeId: 'edu', zh: '跨文化交流', en: 'intercultural communication' },
      { id: 't-edu-15', themeId: 'edu', zh: '学术诚信', en: 'academic integrity' },
      { id: 't-edu-16', themeId: 'edu', zh: '自主学习能力', en: 'independent learning ability' },
    ],
  },
  {
    id: 'infra',
    name: '交通基建与文旅经济',
    desc: '高铁网、大桥隧道、博物馆热、城市漫步与夜间消费。',
    terms: [
      { id: 't-inf-1', themeId: 'infra', zh: '高铁网络', en: 'high-speed rail network' },
      { id: 't-inf-2', themeId: 'infra', zh: '基础设施', en: 'infrastructure' },
      { id: 't-inf-3', themeId: 'infra', zh: '缩短城市间距离', en: 'shorten the distance between cities' },
      { id: 't-inf-4', themeId: 'infra', zh: '促进区域经济发展', en: 'promote regional economic development' },
      { id: 't-inf-5', themeId: 'infra', zh: '文旅融合', en: 'the integration of culture and tourism' },
      { id: 't-inf-6', themeId: 'infra', zh: '提前线上预约', en: 'make online reservations in advance' },
      { id: 't-inf-7', themeId: 'infra', zh: '沉浸式体验', en: 'an immersive experience' },
      { id: 't-inf-8', themeId: 'infra', zh: '夜经济', en: 'the night economy' },
      { id: 't-inf-9', themeId: 'infra', zh: '快递业 / 物流', en: 'the express delivery industry / logistics' },
      { id: 't-inf-10', themeId: 'infra', zh: '当天送达', en: 'same-day delivery' },
      { id: 't-inf-11', themeId: 'infra', zh: '带动当地就业', en: 'create local jobs' },
      { id: 't-inf-12', themeId: 'infra', zh: '交通枢纽', en: 'a transportation hub' },
      { id: 't-inf-13', themeId: 'infra', zh: '区域协同发展', en: 'coordinated regional development' },
      { id: 't-inf-14', themeId: 'infra', zh: '城市漫步', en: 'city walk' },
      { id: 't-inf-15', themeId: 'infra', zh: '跨海大桥与隧道', en: 'cross-sea bridges and tunnels' },
      { id: 't-inf-16', themeId: 'infra', zh: '冷链物流', en: 'cold-chain logistics' },
      { id: 't-inf-17', themeId: 'infra', zh: '高速铁路运营里程', en: 'operating mileage of high-speed railways' },
    ],
  },
  {
    id: 'society',
    name: '社会民生与乡村振兴',
    desc: '社区养老、全民健身、电子商务助农、居民生活品质。',
    terms: [
      { id: 't-soc-1', themeId: 'society', zh: '乡村振兴', en: 'rural revitalization' },
      { id: 't-soc-2', themeId: 'society', zh: '直播带货 / 电商助农', en: 'live-streaming e-commerce' },
      { id: 't-soc-3', themeId: 'society', zh: '农产品', en: 'agricultural products' },
      { id: 't-soc-4', themeId: 'society', zh: '增加农民收入', en: 'increase farmers’ income' },
      { id: 't-soc-5', themeId: 'society', zh: '社区养老服务', en: 'community-based elderly care services' },
      { id: 't-soc-6', themeId: 'society', zh: '全民健身', en: 'national fitness' },
      { id: 't-soc-7', themeId: 'society', zh: '生活水平显著提高', en: 'living standards have risen significantly' },
      { id: 't-soc-8', themeId: 'society', zh: '老年食堂', en: 'canteens for the elderly' },
      { id: 't-soc-9', themeId: 'society', zh: '满足人民美好生活需求', en: 'meet people’s needs for a better life' },
      { id: 't-soc-10', themeId: 'society', zh: '便捷高效的公共服务', en: 'convenient and efficient public services' },
      { id: 't-soc-11', themeId: 'society', zh: '志愿服务', en: 'volunteer service' },
      { id: 't-soc-12', themeId: 'society', zh: '老龄化社会', en: 'an aging society' },
      { id: 't-soc-13', themeId: 'society', zh: '特色农产品', en: 'local specialty agricultural products' },
      { id: 't-soc-14', themeId: 'society', zh: '返乡创业', en: 'return to one’s hometown to start a business' },
      { id: 't-soc-15', themeId: 'society', zh: '医疗保障体系', en: 'medical security system' },
      { id: 't-soc-16', themeId: 'society', zh: '共同富裕', en: 'common prosperity' },
    ],
  },
];

export const TRANSLATION_RULES: TranslationRule[] = [
  {
    id: 'rule-1',
    title: '口诀 1：先抓“谁干什么”，再挂时间地点方式',
    summary: '中文常把背景和修饰语堆在前面。翻译时先找主语 + 谓语 + 宾语，时间和地点放句尾（或最前）。',
    badExample: '误：With the economy development China people living standard in recent years become high.',
    goodExample: '稳：In recent years, people’s living standards in China have improved with economic development.',
  },
  {
    id: 'rule-2',
    title: '口诀 2：中文流水句 → 拆成两句或用“非谓语/which”',
    summary: '四级汉译英最怕逗号连着写一串动词！遇到“……，不仅……，而且……”果断切句，或者第二动作改成 `, doing...` / `which enables...`。',
    badExample: '误：Mobile payment is very fast, people do not bring cash, it makes shopping easy.',
    goodExample: '稳：Mobile payment is very fast, allowing people to shop easily without carrying cash.',
  },
  {
    id: 'rule-3',
    title: '口诀 3：不会的高级词，立刻降级为“四级初中词汇”',
    summary: '阅卷看重语法完整和意思准确，拼错一个高级词反而扣分！想不起“无与伦比 / 促进 / 显著”，换成 great / help / clearly 照样拿高分。',
    badExample: '险：显而易见 / 蓬勃发展 → 强拼显然拼不对的复杂词（如 booming/prosperous 拼错）。',
    goodExample: '稳：显而易见 → It is clear that...；蓬勃发展 → develop rapidly；不可或缺 → very important。',
  },
  {
    id: 'rule-4',
    title: '口诀 4：无主句“随着/近年来/越来越多”怎么起手',
    summary: '遇到没有主语的中文句，直接套用三大安全主语：1) We / People；2) There be；3) 动名词作主语（如 Developing green energy helps...）。',
    badExample: '误：越来越重视环保 → More and more pay attention to environment.',
    goodExample: '稳：More and more people pay attention to environmental protection. / People attach greater importance to...',
  },
  {
    id: 'rule-5',
    title: '口诀 5：专有名词用拼音，必要时加小逗号解释',
    summary: '遇上地名、菜名、传统节日或实在想不起的器物名，首字母大写拼音不丢基础分（如 Jiaozi, Tangyuan, Qipao）。',
    badExample: '误：留白不写，或者硬翻成奇怪的词。',
    goodExample: '稳：青瓷 → celadon / green porcelain；火锅 → hot pot；粽子 → Zongzi, a traditional rice dish。',
  },
];

export const TRANSLATION_DRILLS: TranslationDrill[] = [
  {
    id: 'drill-smart-travel',
    title: '移动支付与智慧出行',
    tag: '2026.12 押题',
    category: '科技与数字生活',
    sentences: [
      {
        id: 'st-1',
        zh: '近年来，随着智能手机的普及，移动支付已深入中国人的日常生活。',
        keyTerms: [
          { zh: '普及', en: 'popularity' },
          { zh: '移动支付', en: 'mobile payment' },
          { zh: '深入日常生活', en: 'become a part of daily life' },
        ],
        structureHint: 'In recent years, with the popularity of..., mobile payment has...',
        referenceEn:
          'In recent years, with the popularity of smartphones, mobile payment has become deeply integrated into Chinese people’s daily lives.',
      },
      {
        id: 'st-2',
        zh: '无论是在大型商场还是街边小店，人们只需扫描二维码就能在几秒钟内完成付款。',
        keyTerms: [
          { zh: '无论是……还是……', en: 'whether ... or ...' },
          { zh: '扫描二维码', en: 'scan a QR code' },
          { zh: '几秒钟内', en: 'within seconds' },
        ],
        structureHint: 'Whether in A or at B, people only need to... to complete payment...',
        referenceEn:
          'Whether in large shopping malls or at small street stores, people only need to scan a QR code to complete payment within seconds.',
      },
      {
        id: 'st-3',
        zh: '与此同时，智慧出行应用让市民能够实时查询公交路线并提前预约网约车。',
        keyTerms: [
          { zh: '实时查询', en: 'check ... in real time' },
          { zh: '公交路线', en: 'bus routes' },
          { zh: '网约车', en: 'ride-hailing services' },
        ],
        structureHint: 'Meanwhile, smart travel apps enable citizens to... and book...',
        referenceEn:
          'Meanwhile, smart travel apps enable citizens to check bus routes in real time and book ride-hailing services in advance.',
      },
      {
        id: 'st-4',
        zh: '这些数字服务不仅节省了出行时间，还让城市生活变得更加便捷高效。',
        keyTerms: [
          { zh: '不仅……还……', en: 'not only ... but also ...' },
          { zh: '便捷高效', en: 'convenient and efficient' },
        ],
        structureHint: 'These digital services not only save..., but also make + 宾语 + 宾补.',
        referenceEn:
          'These digital services not only save travel time, but also make urban life much more convenient and efficient.',
      },
    ],
  },
  {
    id: 'drill-green-ev',
    title: '新能源汽车与绿色转型',
    tag: '2026.12 押题',
    category: '绿色环保与新能源',
    sentences: [
      {
        id: 'ev-1',
        zh: '为了应对气候变化并减少碳排放，中国大力推动新能源汽车产业的发展。',
        keyTerms: [
          { zh: '应对气候变化', en: 'address climate change' },
          { zh: '减少碳排放', en: 'reduce carbon emissions' },
          { zh: '新能源汽车', en: 'new energy vehicles' },
        ],
        structureHint: 'To address... and reduce..., China has vigorously promoted the development of...',
        referenceEn:
          'To address climate change and reduce carbon emissions, China has vigorously promoted the development of the new energy vehicle industry.',
      },
      {
        id: 'ev-2',
        zh: '如今，城市和高速公路沿线安装了越来越多的充电桩，极大缓解了车主的顾虑。',
        keyTerms: [
          { zh: '高速公路沿线', en: 'along expressways' },
          { zh: '充电桩', en: 'charging piles' },
          { zh: '缓解顾虑', en: 'ease drivers’ concerns' },
        ],
        structureHint: '用被动语态：More and more charging piles have been installed..., greatly easing...',
        referenceEn:
          'Nowadays, more and more charging piles have been installed in cities and along expressways, greatly easing drivers’ concerns.',
      },
      {
        id: 'ev-3',
        zh: '与传统燃油车相比，电动汽车不仅更加环保，而且使用成本更低。',
        keyTerms: [
          { zh: '与……相比', en: 'compared with' },
          { zh: '传统燃油车', en: 'traditional fuel-powered cars' },
          { zh: '使用成本', en: 'operating costs' },
        ],
        structureHint: 'Compared with..., electric vehicles are not only more..., but also have lower...',
        referenceEn:
          'Compared with traditional fuel-powered cars, electric vehicles are not only more environmentally friendly, but also have lower operating costs.',
      },
      {
        id: 'ev-4',
        zh: '选择绿色出行正逐渐成为越来越多中国家庭的日常习惯。',
        keyTerms: [
          { zh: '绿色出行', en: 'green travel' },
          { zh: '日常习惯', en: 'a daily habit' },
        ],
        structureHint: '动名词作主语：Choosing green travel is gradually becoming...',
        referenceEn:
          'Choosing green travel is gradually becoming a daily habit for an increasing number of Chinese families.',
      },
    ],
  },
  {
    id: 'drill-tea-heritage',
    title: '中国茶文化与待客之道',
    tag: '2026.12 押题',
    category: '传统文化与非遗',
    sentences: [
      {
        id: 'tea-1',
        zh: '中国是茶的故乡，有着数千年的种茶和饮茶历史。',
        keyTerms: [
          { zh: '茶的故乡', en: 'the birthplace / home of tea' },
          { zh: '有着……历史', en: 'boast / have a history of' },
        ],
        structureHint: 'China is the home of tea, with a history of thousands of years in growing and drinking it.',
        referenceEn:
          'China is the home of tea and has a history of growing and drinking tea that dates back thousands of years.',
      },
      {
        id: 'tea-2',
        zh: '对中国人而言，茶不仅是一种日常饮品，更承载着深厚的礼仪和文化精神。',
        keyTerms: [
          { zh: '日常饮品', en: 'a daily beverage' },
          { zh: '承载', en: 'carry' },
          { zh: '文化精神', en: 'cultural spirit' },
        ],
        structureHint: 'For Chinese people, tea is not only..., but also carries...',
        referenceEn:
          'For Chinese people, tea is not only a daily beverage, but also carries profound etiquette and cultural spirit.',
      },
      {
        id: 'tea-3',
        zh: '每当有客人来访，主人通常会奉上一杯热茶以表达尊重与欢迎。',
        keyTerms: [
          { zh: '每当……', en: 'whenever' },
          { zh: '奉上一杯热茶', en: 'serve a cup of hot tea' },
          { zh: '表达尊重与欢迎', en: 'show respect and hospitality' },
        ],
        structureHint: 'Whenever guests visit, hosts usually serve... to express...',
        referenceEn:
          'Whenever guests visit, the host usually serves a cup of hot tea to express respect and hospitality.',
      },
      {
        id: 'tea-4',
        zh: '如今，融合传统茶艺与现代审美的年轻茶馆正受到越来越多年轻人的喜爱。',
        keyTerms: [
          { zh: '融合……与……', en: 'combine ... with ...' },
          { zh: '茶艺', en: 'tea art' },
          { zh: '受到喜爱', en: 'grow in popularity among' },
        ],
        structureHint: 'Modern teahouses combining A with B are gaining popularity among...',
        referenceEn:
          'Today, modern teahouses that combine traditional tea art with contemporary aesthetics are gaining popularity among more and more young people.',
      },
    ],
  },
  {
    id: 'drill-museum-boom',
    title: '“博物馆热”与文旅融合',
    tag: '2026.12 押题',
    category: '交通基建与文旅',
    sentences: [
      {
        id: 'mu-1',
        zh: '近年来，中国各地掀起了一股“博物馆热”，许多知名博物馆在节假日期间一票难求。',
        keyTerms: [
          { zh: '掀起热潮', en: 'see a surge in popularity / boom' },
          { zh: '一票难求', en: 'tickets are hard to come by / sell out quickly' },
        ],
        structureHint: 'In recent years, China has witnessed a “museum boom”, with tickets to famous museums selling out quickly...',
        referenceEn:
          'In recent years, China has witnessed a “museum boom,” with tickets to many famous museums selling out quickly during holidays.',
      },
      {
        id: 'mu-2',
        zh: '为了提升参观体验，许多博物馆引入了虚拟现实等数字技术，让文物“活”起来。',
        keyTerms: [
          { zh: '虚拟现实', en: 'virtual reality (VR)' },
          { zh: '文物', en: 'cultural relics' },
          { zh: '“活”起来', en: 'come alive' },
        ],
        structureHint: 'To improve the visiting experience, many museums have introduced..., bringing cultural relics to life.',
        referenceEn:
          'To improve the visiting experience, many museums have introduced digital technologies such as virtual reality, bringing cultural relics to life.',
      },
      {
        id: 'mu-3',
        zh: '同时，设计精巧的文创产品也深受年轻游客青睐，成为传播传统文化的新方式。',
        keyTerms: [
          { zh: '文创产品', en: 'cultural and creative products' },
          { zh: '受青睐', en: 'be favored by' },
        ],
        structureHint: 'Meanwhile, well-designed cultural and creative products are favored by..., becoming...',
        referenceEn:
          'Meanwhile, well-designed cultural and creative products are also favored by young visitors, becoming a new way to spread traditional culture.',
      },
    ],
  },
  {
    id: 'drill-ai-education',
    title: '在线教育与智慧课堂（真题同源）',
    tag: '真题同源',
    category: '教育与社会',
    sentences: [
      {
        id: 'ae-1',
        zh: '随着互联网和人工智能的发展，中国的在线教育在过去几年取得了长足进步。',
        keyTerms: [
          { zh: '长足进步', en: 'remarkable progress' },
          { zh: '在线教育', en: 'online education' },
        ],
        structureHint: 'With the development of..., China’s online education has made remarkable progress...',
        referenceEn:
          'With the development of the Internet and artificial intelligence, China’s online education has made remarkable progress over the past few years.',
      },
      {
        id: 'ae-2',
        zh: '通过在线课程平台，偏远地区的学生能够接触到全国名校的优质教学资源。',
        keyTerms: [
          { zh: '偏远地区', en: 'remote areas' },
          { zh: '接触到', en: 'have access to' },
          { zh: '优质教学资源', en: 'high-quality teaching resources' },
        ],
        structureHint: 'Through online course platforms, students in remote areas have access to...',
        referenceEn:
          'Through online course platforms, students in remote areas can have access to high-quality teaching resources from top universities across the country.',
      },
      {
        id: 'ae-3',
        zh: '这种灵活的学习方式不仅有助于缩小城乡教育差距，也鼓励了人们坚持终身学习。',
        keyTerms: [
          { zh: '缩小……差距', en: 'narrow the gap between ... and ...' },
          { zh: '终身学习', en: 'lifelong learning' },
        ],
        structureHint: 'This flexible way of learning not only helps narrow..., but also encourages...',
        referenceEn:
          'This flexible way of learning not only helps narrow the urban-rural education gap, but also encourages people to pursue lifelong learning.',
      },
    ],
  },
  {
    id: 'drill-etiquette-2026',
    title: '尊师重教与餐桌礼仪',
    tag: '真题同源',
    category: '传统文化与非遗',
    sentences: [
      {
        id: 'et-1',
        zh: '自古以来，尊师重教和讲究礼仪就是中华民族的优良传统。',
        keyTerms: [
          { zh: '自古以来', en: 'since ancient times' },
          { zh: '尊师重教', en: 'respecting teachers and valuing education' },
          { zh: '优良传统', en: 'fine traditions' },
        ],
        structureHint: 'Since ancient times, 动名词短语 A and B have been fine traditions of the Chinese nation.',
        referenceEn:
          'Since ancient times, respecting teachers, valuing education, and observing proper etiquette have been fine traditions of the Chinese nation.',
      },
      {
        id: 'et-2',
        zh: '在家庭聚餐或正式宴会上，人们通常先请长辈和贵宾入座并动筷，以示尊敬。',
        keyTerms: [
          { zh: '家庭聚餐', en: 'family gatherings / dinners' },
          { zh: '长辈和贵宾', en: 'elders and honored guests' },
          { zh: '以示尊敬', en: 'to show respect' },
        ],
        structureHint: 'At family dinners or formal banquets, people usually invite... to be seated and start eating first to show respect.',
        referenceEn:
          'At family dinners or formal banquets, people usually invite elders and honored guests to take their seats and start eating first to show respect.',
      },
      {
        id: 'et-3',
        zh: '此外，中国餐桌礼仪强调分享与节俭，鼓励大家使用公筷并避免浪费粮食。',
        keyTerms: [
          { zh: '餐桌礼仪', en: 'table manners' },
          { zh: '公筷', en: 'serving chopsticks' },
          { zh: '避免浪费粮食', en: 'avoid food waste' },
        ],
        structureHint: 'In addition, Chinese table manners emphasize A and B, encouraging everyone to use... and avoid...',
        referenceEn:
          'In addition, Chinese table manners emphasize sharing and thrift, encouraging everyone to use serving chopsticks and avoid food waste.',
      },
      {
        id: 'et-4',
        zh: '这些代代相传的礼节不仅增进了人际和谐，也让世界更好地了解中国文化。',
        keyTerms: [
          { zh: '代代相传', en: 'passed down from generation to generation' },
          { zh: '人际和谐', en: 'interpersonal harmony' },
        ],
        structureHint: 'These customs passed down... not only promote..., but also help the world better understand...',
        referenceEn:
          'These customs, passed down from generation to generation, not only promote interpersonal harmony, but also help the world gain a better understanding of Chinese culture.',
      },
    ],
  },
  {
    id: 'drill-high-speed-rail',
    title: '中国高铁网络与区域协同发展',
    tag: '2026.12 押题',
    category: '交通基建与文旅',
    sentences: [
      {
        id: 'hsr-1',
        zh: '经过十余年的快速发展，中国已建成世界上规模最大、最现代化的高速铁路网络。',
        keyTerms: [
          { zh: '十余年', en: 'more than a decade' },
          { zh: '规模最大', en: 'the largest' },
          { zh: '高速铁路网络', en: 'high-speed rail network' },
        ],
        structureHint: 'After more than a decade of rapid development, China has built the world’s largest and most modern...',
        referenceEn:
          'After more than a decade of rapid development, China has built the world’s largest and most modern high-speed rail network.',
      },
      {
        id: 'hsr-2',
        zh: '凭借安全、准点和舒适的优势，高铁极大地缩短了主要城市之间的旅行时间。',
        keyTerms: [
          { zh: '凭借……优势', en: 'with the advantages of' },
          { zh: '准点', en: 'punctuality' },
          { zh: '缩短旅行时间', en: 'shorten travel time' },
        ],
        structureHint: 'With the advantages of safety, punctuality, and comfort, high-speed trains have greatly shortened...',
        referenceEn:
          'With the advantages of safety, punctuality, and comfort, high-speed rail has greatly shortened travel time between major cities.',
      },
      {
        id: 'hsr-3',
        zh: '它不仅方便了数亿人的日常出行与探亲，还促进了沿线城市的旅游业和贸易往来。',
        keyTerms: [
          { zh: '探亲', en: 'visiting relatives' },
          { zh: '沿线城市', en: 'cities along the routes' },
          { zh: '贸易往来', en: 'trade exchanges' },
        ],
        structureHint: 'It not only facilitates... for hundreds of millions of people, but also boosts tourism and trade in...',
        referenceEn:
          'It not only facilitates daily commuting and family visits for hundreds of millions of people, but also boosts tourism and trade exchanges in cities along the routes.',
      },
      {
        id: 'hsr-4',
        zh: '如今，四通八达的高铁网正成为推动中国区域协同发展的重要引擎。',
        keyTerms: [
          { zh: '四通八达的', en: 'well-connected' },
          { zh: '区域协同发展', en: 'coordinated regional development' },
          { zh: '重要引擎', en: 'a vital engine' },
        ],
        structureHint: 'Today, the well-connected high-speed rail network is serving as a vital engine driving...',
        referenceEn:
          'Today, the well-connected high-speed rail network is serving as a vital engine driving China’s coordinated regional development.',
      },
    ],
  },
  {
    id: 'drill-rural-ecommerce',
    title: '直播电商助力乡村振兴',
    tag: '2026.12 押题',
    category: '社会民生与乡村振兴',
    sentences: [
      {
        id: 're-1',
        zh: '近年来，直播电商迅速兴起，为推动中国乡村振兴注入了新活力。',
        keyTerms: [
          { zh: '直播电商', en: 'live-streaming e-commerce' },
          { zh: '乡村振兴', en: 'rural revitalization' },
          { zh: '注入新活力', en: 'inject new vitality into' },
        ],
        structureHint: 'In recent years, live-streaming e-commerce has risen rapidly, injecting new vitality into...',
        referenceEn:
          'In recent years, live-streaming e-commerce has risen rapidly, injecting new vitality into China’s rural revitalization.',
      },
      {
        id: 're-2',
        zh: '借助一部智能手机，农民可以直接向全国各地的消费者展示并销售新鲜的特色农产品。',
        keyTerms: [
          { zh: '借助', en: 'with the help of' },
          { zh: '全国各地的消费者', en: 'consumers across the country' },
          { zh: '特色农产品', en: 'local specialty agricultural products' },
        ],
        structureHint: 'With just a smartphone, farmers can directly showcase and sell... to consumers across the country.',
        referenceEn:
          'With just a smartphone, farmers can directly showcase and sell fresh local specialty agricultural products to consumers across the country.',
      },
      {
        id: 're-3',
        zh: '与此同时，日益完善的冷链物流和快递网络确保这些商品能够快速、完好地送达买家手中。',
        keyTerms: [
          { zh: '日益完善的', en: 'increasingly improved' },
          { zh: '冷链物流', en: 'cold-chain logistics' },
          { zh: '完好地送达', en: 'be delivered intact / in good condition' },
        ],
        structureHint: 'Meanwhile, increasingly improved... ensure that these goods can be delivered quickly and in good condition to buyers.',
        referenceEn:
          'Meanwhile, increasingly improved cold-chain logistics and express delivery networks ensure that these goods can be delivered quickly and in good condition to buyers.',
      },
      {
        id: 're-4',
        zh: '这种新模式不仅显著增加了农民收入，也吸引了越来越多年轻人返乡创业。',
        keyTerms: [
          { zh: '增加农民收入', en: 'increase farmers’ income' },
          { zh: '返乡创业', en: 'return to their hometowns to start businesses' },
        ],
        structureHint: 'This new model not only significantly increases..., but also attracts more and more young people to...',
        referenceEn:
          'This new model not only significantly increases farmers’ income, but also attracts an increasing number of young people to return to their hometowns to start businesses.',
      },
    ],
  },
];
