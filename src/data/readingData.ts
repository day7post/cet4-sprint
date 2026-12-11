import type { BankedClozeDrill, CarefulReadingPassage, LongMatchDrill } from '../types/cet4';

export const READING_ROI_ORDER = [
  {
    rank: '1',
    name: '仔细阅读（Section C）',
    score: '14.2 分/题 × 10 题 = 142 分',
    timeBudget: '20 分钟（10 分钟/篇）',
    strategy: '最值钱！题文同序（第 1 题看第 1–2 段，依此类推），答案 90% 是原文某一句的“同义替换”，警惕拼凑原词的干扰项。',
  },
  {
    rank: '2',
    name: '长篇匹配（Section B）',
    score: '7.1 分/题 × 10 题 = 71 分',
    timeBudget: '13 分钟',
    strategy: '不要通读全文！先划 10 道题干里的“大写专有名词、数字年份、特殊名词”，再去 A–J 段里像雷达一样扫关键词，看到两个词同时出现基本秒选。',
  },
  {
    rank: '3',
    name: '选词填空（Section A）',
    score: '3.55 分/题 × 10 题 = 35.5 分',
    timeBudget: '最多 7 分钟（放最后！）',
    strategy: '分值最低！先给 15 个选项标词性（n. / v. / adj. / adv.），再看空缺处缺什么词性，通常 3–4 个候选项里靠单复数/时态/句意秒杀稳拿 5–6 个。',
  },
];

export const CAREFUL_PASSAGES: CarefulReadingPassage[] = [
  {
    id: 'cr-ai-thinking',
    title: '仔细阅读 A · 高校里的生成式 AI 与思考“外包”陷阱（2026 高频预测）',
    topicTag: 'AI 与高等教育',
    paragraphs: [
      {
        sentences: [
          {
            id: 'a-p1-s1',
            text: 'Walk into almost any university library today, and you will notice students working alongside conversational AI tools that summarize articles, draft outlines, and debug code in seconds.',
          },
          {
            id: 'a-p1-s2',
            text: 'For busy undergraduates, these tools feel like tireless study partners that take the pain out of staring at a blank page.',
          },
          {
            id: 'a-p1-s3',
            text: 'Yet a growing number of educators warn that convenience can quietly turn into cognitive offloading—letting software do the hard mental work that actually builds understanding.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'a-p2-s1',
            text: 'In a semester-long study at two Midwestern universities, researchers compared students who wrote essays entirely on their own with those who relied on AI drafts from the very first step.',
          },
          {
            id: 'a-p2-s2',
            text: 'Unsurprisingly, the AI-assisted group finished their assignments nearly forty percent faster and produced smoother sentences on the surface.',
          },
          {
            id: 'a-p2-s3',
            text: 'However, when both groups were asked two weeks later to defend their arguments in an oral quiz without digital aids, students who had skipped the messy early brainstorming struggled to explain why their essays reached certain conclusions.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'a-p3-s1',
            text: 'The solution, researchers argue, is not banning AI on campus, which has proven both impractical and out of step with future workplaces.',
          },
          {
            id: 'a-p3-s2',
            text: 'Instead, instructors are redesigning courses around “AI-second” workflows: students must first submit a rough hand-written argument map or raise critical questions before consulting an AI tool to challenge or expand their ideas.',
          },
          {
            id: 'a-p3-s3',
            text: 'Used as a sparring partner rather than a ghostwriter, technology reinforces human judgment instead of replacing it.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 1,
        stem: 'What concern do many educators have about students using conversational AI tools?',
        options: [
          'They cost universities too much money to maintain.',
          'They may prevent students from doing deep mental work.',
          'They frequently fail to summarize academic articles accurately.',
          'They discourage students from visiting physical libraries.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'a-p1-s3',
        explanation:
          '定位第 1 段末句：convenience can quietly turn into cognitive offloading—letting software do the hard mental work... 同义替换为 prevent students from doing deep mental work（选 B）。',
      },
      {
        id: 2,
        stem: 'What advantage did the AI-assisted group show in the Midwestern study?',
        options: [
          'They remembered their arguments much better two weeks later.',
          'They earned higher scores in the oral quiz without digital aids.',
          'They completed tasks faster with more polished wording.',
          'They spent more time brainstorming before writing.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'a-p2-s2',
        explanation:
          '定位第 2 段第 2 句：finished their assignments nearly forty percent faster and produced smoother sentences on the surface，对应 C（completed tasks faster with more polished wording）。',
      },
      {
        id: 3,
        stem: 'Why did some students perform poorly in the follow-up oral quiz?',
        options: [
          'They were nervous about speaking in front of professors.',
          'They had bypassed the initial process of forming ideas themselves.',
          'They were given unfamiliar topics outside their majors.',
          'They did not have enough time to review their AI drafts.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'a-p2-s3',
        explanation:
          '定位第 2 段末句：students who had skipped the messy early brainstorming struggled to explain...，skipped early brainstorming 同义替换为 bypassed the initial process of forming ideas（选 B）。',
      },
      {
        id: 4,
        stem: 'Why do researchers oppose a total ban on AI on campus?',
        options: [
          'Students would simply find ways to hide their usage.',
          'Most employers already expect graduates to work with AI.',
          'AI software companies sponsor university libraries.',
          'Banning AI would increase teachers’ grading workload.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'a-p3-s1',
        explanation:
          '定位第 3 段首句：out of step with future workplaces（与未来职场脱节），对应 B 项“未来雇主/职场期待毕业生会用 AI”。',
      },
      {
        id: 5,
        stem: 'What is the core idea of the “AI-second” workflow recommended in Paragraph 3?',
        options: [
          'Checking grammar errors with AI only after grading.',
          'Replacing traditional written essays with oral exams.',
          'Forming one’s own framework before bringing in AI.',
          'Letting AI generate multiple outlines for students to vote on.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'a-p3-s2',
        explanation:
          '定位第 3 段第 2 句：first submit a rough hand-written argument map... before consulting an AI tool，即先形成自己的框架再引入 AI（选 C）。',
      },
    ],
  },
  {
    id: 'cr-green-space',
    title: '仔细阅读 B · 城市口袋公园与青年情绪恢复（社会生活高频题材）',
    topicTag: '城市生态与心理',
    paragraphs: [
      {
        sentences: [
          {
            id: 'b-p1-s1',
            text: 'For young adults working or studying in crowded cities, spending an entire weekend hiking in distant mountains is often an unrealistic luxury.',
          },
          {
            id: 'b-p1-s2',
            text: 'Fortunately, urban planners are discovering that small “pocket parks”—tiny green corners tucked between office blocks and apartment buildings—deliver surprisingly strong mental health benefits.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'b-p2-s1',
            text: 'A recent survey tracked eight hundred urban residents who spent just fifteen minutes during their lunch break sitting on a shaded bench surrounded by trees.',
          },
          {
            id: 'b-p2-s2',
            text: 'Heart-rate monitors and mood scores showed that these brief visits lowered stress nearly as effectively as an hour-long indoor workout.',
          },
          {
            id: 'b-p2-s3',
            text: 'The catch, however, was that participants who scrolled through work emails while sitting in the park lost more than half of that restorative effect.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'b-p3-s1',
            text: 'Beyond personal relaxation, well-maintained pocket parks encourage casual conversations among neighbors who otherwise never cross paths.',
          },
          {
            id: 'b-p3-s2',
            text: 'City officials note that converting unused concrete lots into mini-gardens requires only a fraction of the budget of a major highway project, yet raises surrounding neighborhood satisfaction dramatically.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 1,
        stem: 'Why are “pocket parks” especially valuable for young urban residents?',
        options: [
          'They offer mountain-climbing facilities inside downtown areas.',
          'They provide accessible nature for people too busy for long trips.',
          'They replace crowded indoor gyms completely.',
          'They are built exclusively next to university campuses.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'b-p1-s1',
        explanation:
          '第 1 段指出年轻人周末去远山徒步是 unrealistic luxury，口袋公园夹在写字楼与公寓之间即可带来心理益处，对应 B（为没时间长途出游的人提供近在咫尺的自然）。',
      },
      {
        id: 2,
        stem: 'What did the survey find about a 15-minute lunch-break visit to a pocket park?',
        options: [
          'It helped reduce stress almost as much as an hour of indoor exercise.',
          'It was only effective when combined with intense running.',
          'It raised heart rates due to midday traffic noise.',
          'It made office workers feel sleepier in the afternoon.',
        ],
        answerIndex: 0,
        evidenceSentenceId: 'b-p2-s2',
        explanation:
          '定位第 2 段第 2 句：lowered stress nearly as effectively as an hour-long indoor workout，nearly as... as 对应 almost as much as（选 A）。',
      },
      {
        id: 3,
        stem: 'What weakened the relaxing effect of the park visit according to Paragraph 2?',
        options: [
          'Sitting in direct sunlight without shade.',
          'Talking to strangers on neighboring benches.',
          'Checking work-related messages on the phone.',
          'Staying in the park for less than half an hour.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'b-p2-s3',
        explanation:
          '定位第 2 段末句：The catch（美中不足的是）, however, was that participants who scrolled through work emails... lost more than half of that restorative effect，对应 C。',
      },
      {
        id: 4,
        stem: 'What social benefit of pocket parks is mentioned in the final paragraph?',
        options: [
          'They lower housing prices in nearby apartment blocks.',
          'They foster friendly interactions among neighbors.',
          'They reduce traffic congestion along major highways.',
          'They create full-time gardening jobs for college graduates.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'b-p3-s1',
        explanation:
          '定位第 3 段首句：encourage casual conversations among neighbors，同义替换为 foster friendly interactions among neighbors（选 B）。',
      },
      {
        id: 5,
        stem: 'What makes mini-gardens attractive to city officials?',
        options: [
          'They generate direct ticket revenue from tourists.',
          'They achieve high resident satisfaction at relatively low cost.',
          'They eliminate the need to repair major highways.',
          'They require almost no maintenance once planted.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'b-p3-s2',
        explanation:
          '定位第 3 段末句：requires only a fraction of the budget（预算极少）... yet raises surrounding neighborhood satisfaction dramatically，对应 B。',
      },
    ],
  },
  {
    id: 'cr-remote-retail',
    title: '仔细阅读 C · 远程办公兴起与城市中心商圈转型',
    topicTag: '经济与城市转型',
    paragraphs: [
      {
        sentences: [
          {
            id: 'c-p1-s1',
            text: 'For decades, downtown business districts relied on a predictable weekday rhythm: millions of office commuters poured off trains at eight, bought coffee and lunch from street-level shops, and vanished by six.',
          },
          {
            id: 'c-p1-s2',
            text: 'The widespread adoption of hybrid and remote work has permanently disrupted that formula, leaving office towers half-empty on Mondays and Fridays and cutting weekday foot traffic by roughly a third in several major cities.',
          },
          {
            id: 'c-p1-s3',
            text: 'Small cafés, dry cleaners, and lunch counters that once thrived on routine commuter spending have been hit hardest, forcing commercial landlords to rethink what a city center is actually for.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'c-p2-s1',
            text: 'Rather than waiting in vain for five-day office attendance to return, forward-looking urban economists argue that downtowns must shift from single-purpose work zones to mixed-use neighborhoods.',
          },
          {
            id: 'c-p2-s2',
            text: 'In cities such as Toronto and Melbourne, municipal incentives are helping developers convert aging office floors into affordable apartments, community art studios, and evening dining spaces.',
          },
          {
            id: 'c-p2-s3',
            text: 'Early data suggest that neighborhoods with a higher share of permanent residents weather work-from-home trends far better, because locals shop, dine, and attend cultural events on weekends as well as weekdays.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'c-p3-s1',
            text: 'Still, turning glass skyscrapers into livable housing is neither cheap nor simple, as deep floor plates often lack the natural light and plumbing layouts residential buildings require.',
          },
          {
            id: 'c-p3-s2',
            text: 'Critics also caution that without strict affordability rules, downtown revivals risk creating luxury enclaves that price out the very service workers who keep restaurants and transit running.',
          },
          {
            id: 'c-p3-s3',
            text: 'Even so, most planners remain cautiously optimistic that flexible, people-centered districts will eventually prove more resilient than the commuter-only centers of the past.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 1,
        stem: 'How has hybrid and remote work affected traditional downtown business districts?',
        options: [
          'It has caused severe train overcrowding on Mondays and Fridays.',
          'It has reduced weekday foot traffic and hurt commuter-dependent shops.',
          'It has prompted most office workers to move permanently to rural farms.',
          'It has forced major corporations to shut down their online services.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'c-p1-s2',
        explanation:
          '定位第 1 段第 2–3 句：cutting weekday foot traffic by roughly a third 且 small cafés... that once thrived on routine commuter spending have been hit hardest，对应 B（减少工作日客流并冲击依赖通勤客的小店）。',
      },
      {
        id: 2,
        stem: 'What do forward-looking urban economists suggest city centers should do?',
        options: [
          'Offer tax penalties to companies that allow working from home.',
          'Wait patiently until five-day office attendance fully recovers.',
          'Transform from office-only hubs into multifunctional living spaces.',
          'Demolish all aging skyscrapers to build wider suburban highways.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'c-p2-s1',
        explanation:
          '定位第 2 段首句：Rather than waiting in vain（排除 B）... shift from single-purpose work zones to mixed-use neighborhoods，同义替换为 transform from office-only hubs into multifunctional living spaces（选 C）。',
      },
      {
        id: 3,
        stem: 'Why do districts with more permanent residents cope better with remote-work shifts?',
        options: [
          'Permanent residents spend money consistently throughout the entire week.',
          'They receive higher government subsidies than commercial landlords.',
          'They prefer buying coffee from mobile delivery trucks.',
          'They rarely travel outside the city during public holidays.',
        ],
        answerIndex: 0,
        evidenceSentenceId: 'c-p2-s3',
        explanation:
          '定位第 2 段末句：locals shop, dine, and attend cultural events on weekends as well as weekdays，同义替换为 spend money consistently throughout the entire week（选 A）。',
      },
      {
        id: 4,
        stem: 'What concern do critics raise about downtown redevelopment in Paragraph 3?',
        options: [
          'Glass skyscrapers cannot support evening dining spaces safely.',
          'Converted apartments may become too expensive for essential service staff.',
          'Art studios will attract noisy crowds that disturb office workers.',
          'Public transit systems will stop operating after six in the evening.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'c-p3-s2',
        explanation:
          '定位第 3 段第 2 句：price out the very service workers who keep restaurants and transit running（把服务业员工挤出市中心），对应 B（改造后的公寓可能让基层服务人员负担不起）。',
      },
      {
        id: 5,
        stem: 'What is most planners’ overall attitude toward the future of transformed downtowns?',
        options: [
          'Deeply pessimistic.',
          'Completely indifferent.',
          'Cautiously hopeful.',
          'Strongly disapproving.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'c-p3-s3',
        explanation:
          '态度题定位第 3 段末句：most planners remain cautiously optimistic...，cautiously optimistic 直接同义替换为 cautiously hopeful（选 C）。',
      },
    ],
  },
  {
    id: 'cr-ultra-processed',
    title: '仔细阅读 D · 超加工食品与青年注意力营养学研究',
    topicTag: '健康与营养科学',
    paragraphs: [
      {
        sentences: [
          {
            id: 'd-p1-s1',
            text: 'Between back-to-back lectures and late-night library sessions, packaged snacks, sweetened iced teas, and instant noodles have become dietary staples for millions of college students.',
          },
          {
            id: 'd-p1-s2',
            text: 'Nutritionists classify many of these ready-to-eat items as ultra-processed foods—industrial formulations rich in refined starches, added sugars, and flavor enhancers but stripped of natural fiber.',
          },
          {
            id: 'd-p1-s3',
            text: 'While their links to weight gain are widely recognized, emerging cognitive research suggests that heavy consumption may also quietly undermine sustained attention and daytime alertness.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'd-p2-s1',
            text: 'In a controlled six-week trial involving three hundred university volunteers, researchers assigned half the participants to replace packaged afternoon snacks with whole foods such as nuts, fruit, and plain yogurt.',
          },
          {
            id: 'd-p2-s2',
            text: 'Even though both groups consumed virtually the same number of daily calories, students on the whole-food menu showed steadier blood-sugar levels and made twenty percent fewer errors on late-afternoon concentration tests.',
          },
          {
            id: 'd-p2-s3',
            text: 'Researchers explain that rapid blood-sugar spikes followed by sharp crashes trigger sluggishness, making it far harder for students to stay engaged during complex reading or problem-solving.',
          },
        ],
      },
      {
        sentences: [
          {
            id: 'd-p3-s1',
            text: 'Dietitians stress that young adults do not need to pursue an unrealistic “zero-processed” lifestyle, especially when campus budgets and cooking facilities are limited.',
          },
          {
            id: 'd-p3-s2',
            text: 'Instead, they recommend simple swaps—such as pairing convenience meals with a side of vegetables or choosing unsweetened drinks—to blunt glucose swings without adding hours in the kitchen.',
          },
          {
            id: 'd-p3-s3',
            text: 'Several universities have also begun stocking library vending machines with roasted chickpeas and fresh fruit cups, demonstrating that healthier campus choices depend as much on environment as on individual willpower.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 1,
        stem: 'What new finding about ultra-processed foods is highlighted in Paragraph 1?',
        options: [
          'They are more expensive than fresh campus dining meals.',
          'They contain higher levels of natural fiber than previously thought.',
          'Frequent intake may weaken students’ ability to maintain focus.',
          'They only affect students who stay in libraries after midnight.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'd-p1-s3',
        explanation:
          '定位第 1 段末句：heavy consumption may also quietly undermine sustained attention and daytime alertness，undermine sustained attention 同义替换为 weaken students’ ability to maintain focus（选 C）。',
      },
      {
        id: 2,
        stem: 'What was notable about the two groups in the six-week university trial?',
        options: [
          'The whole-food group ate far fewer daily calories than the control group.',
          'Both groups had similar calorie intake, yet the whole-food group focused better.',
          'The packaged-snack group performed better on late-afternoon reading tests.',
          'Volunteers were required to cook three full meals from scratch every day.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'd-p2-s2',
        explanation:
          '定位第 2 段第 2 句：consumed virtually the same number of daily calories，但 whole-food 组在下午专注力测试中错误率低 20%，对应 B。',
      },
      {
        id: 3,
        stem: 'According to the researchers, why do sugary packaged snacks harm afternoon study performance?',
        options: [
          'They cause sharp rises and drops in blood sugar that lead to tiredness.',
          'They prevent students from drinking enough water during lectures.',
          'They permanently damage memory cells within six weeks.',
          'They require too much chewing time during short breaks.',
        ],
        answerIndex: 0,
        evidenceSentenceId: 'd-p2-s3',
        explanation:
          '定位第 2 段末句：rapid blood-sugar spikes followed by sharp crashes trigger sluggishness（血糖骤升骤降引发困倦乏力），对应 A。',
      },
      {
        id: 4,
        stem: 'What practical advice do dietitians offer to busy college students?',
        options: [
          'Eliminate all packaged and convenience foods immediately.',
          'Spend several hours each weekend preparing complex gourmet meals.',
          'Make small, manageable dietary adjustments rather than aiming for perfection.',
          'Skip afternoon snacks altogether to keep blood sugar low.',
        ],
        answerIndex: 2,
        evidenceSentenceId: 'd-p3-s2',
        explanation:
          '定位第 3 段第 1–2 句：do not need to pursue an unrealistic “zero-processed” lifestyle... recommend simple swaps，对应 C（做简单可行的微调而非追求极致完美）。',
      },
      {
        id: 5,
        stem: 'What does the example of library vending machines in the last sentence illustrate?',
        options: [
          'Students refuse to buy fresh fruit unless it is given away for free.',
          'Supportive food environments matter just as much as personal self-control.',
          'Vending machine companies make higher profits from roasted chickpeas.',
          'Universities should ban all snack machines inside academic buildings.',
        ],
        answerIndex: 1,
        evidenceSentenceId: 'd-p3-s3',
        explanation:
          '定位第 3 段末句：healthier campus choices depend as much on environment as on individual willpower，同义替换为 supportive food environments matter just as much as personal self-control（选 B）。',
      },
    ],
  },
];

export const LONG_MATCH_DRILL: LongMatchDrill = {
  id: 'lm-digital-minimalism',
  title: '长篇匹配特训 · 数字极简主义与注意力夺回战（完整 10 段真题标准模拟）',
  topicTag: '数字生活与专注力',
  paragraphs: [
    {
      label: 'A',
      text: 'Five years ago, Clara Lin felt she was reading dozens of articles every week yet retaining almost nothing. Between constant pop-up alerts and endless short videos, her evening reading habit had quietly shrank to scanning headlines.',
    },
    {
      label: 'B',
      text: 'The problem is rarely a lack of willpower. Modern apps are engineered by behavioral economists to deliver unpredictable rewards—likes, breaking alerts, and infinite feeds—which keep our brains in a state of mild emergency.',
    },
    {
      label: 'C',
      text: 'In response, a movement called “digital minimalism” has gained traction on college campuses. Rather than throwing away smartphones, participants perform a 30-day audit: they delete non-essential apps and reintroduce only tools that serve a clear personal goal.',
    },
    {
      label: 'D',
      text: 'One surprising obstacle is social guilt. Many students fear that turning off instant notifications will make them seem rude to friends or miss urgent club notices, even though true emergencies almost always come via a phone call.',
    },
    {
      label: 'E',
      text: 'Universities are also stepping in with low-tech zones. Several libraries have converted quiet reading rooms into “signal-free” spaces where laptops stay in lockers and students use paper notebooks for two-hour deep study blocks.',
    },
    {
      label: 'F',
      text: 'Early results from campus surveys are encouraging: students who batch-check messages twice a day report lower anxiety and finish homework earlier without sacrificing their friendships.',
    },
    {
      label: 'G',
      text: 'The push for digital boundaries has also reached young professionals entering the workforce. Several European nations and progressive tech firms have introduced “right-to-disconnect” policies, discouraging managers from sending non-urgent emails after 7 p.m. so employees can genuinely recharge.',
    },
    {
      label: 'H',
      text: 'Cognitive scientists point to a phenomenon known as “attention residue” to explain why even brief glances at a phone are so costly. Each time a person switches from a dense textbook to a ten-second message, part of their mental bandwidth remains stuck on the interruption for up to twenty minutes.',
    },
    {
      label: 'I',
      text: 'Filling the newly reclaimed hours is just as important as deleting apps. Across major cities, weekend “offline clubs” are booming, inviting young adults to lock their phones in a pouch and spend Sunday afternoons knitting, sketching, or playing board games with strangers.',
    },
    {
      label: 'J',
      text: 'Ultimately, advocates stress that digital minimalism is not anti-technology nostalgia. The true aim is intentional ownership: deciding in advance when and why a screen enters your day, rather than letting algorithms quietly auction off your spare hours.',
    },
  ],
  statements: [
    {
      id: 1,
      statement: 'Some college libraries have set up areas without digital devices for focused study.',
      answerLabel: 'E',
      keywords: ['libraries', 'without digital devices', 'focused study'],
      explanation: 'E 段直接出现 libraries, “signal-free” spaces, laptops stay in lockers, two-hour deep study blocks。',
    },
    {
      id: 2,
      statement: 'Tech companies deliberately design app features that trigger continuous brain alertness.',
      answerLabel: 'B',
      keywords: ['engineered', 'unpredictable rewards', 'brain'],
      explanation: 'B 段说明 App 由行为经济学家设计，利用不确定奖励让大脑处于轻度警觉状态。',
    },
    {
      id: 3,
      statement: 'Worrying about appearing impolite stops many young people from silencing alerts.',
      answerLabel: 'D',
      keywords: ['social guilt', 'rude', 'notifications'],
      explanation: 'D 段提到 social guilt 和 seem rude to friends 阻止学生关闭即时通知。',
    },
    {
      id: 4,
      statement: 'Checking messages only at fixed times helps students reduce stress and maintain social ties.',
      answerLabel: 'F',
      keywords: ['batch-check', 'lower anxiety', 'friendships'],
      explanation: 'F 段明确指出 batch-check messages twice a day 降低焦虑且不损害友谊（without sacrificing their friendships）。',
    },
    {
      id: 5,
      statement: 'A student noticed that frequent notifications reduced her reading to merely skimming titles.',
      answerLabel: 'A',
      keywords: ['Clara Lin', 'notifications', 'scanning headlines'],
      explanation: 'A 段提到 Clara Lin 在弹窗与短视频干扰下，阅读萎缩成只扫标题（scanning headlines = skimming titles）。',
    },
    {
      id: 6,
      statement: 'Digital minimalists test a month-long reset before carefully selecting useful apps to keep.',
      answerLabel: 'C',
      keywords: ['30-day audit', 'digital minimalism', 'clear personal goal'],
      explanation: 'C 段介绍 30-day audit（一月重置自查）并只重新引入服务明确目标的工具。',
    },
    {
      id: 7,
      statement: 'In-person weekend gatherings are growing popular for young people seeking hands-on hobbies away from phones.',
      answerLabel: 'I',
      keywords: ['offline clubs', 'weekend', 'knitting', 'board games'],
      explanation: 'I 段描述大城市兴起 weekend “offline clubs”，年轻人锁起手机一起做手工、素描或玩桌游。',
    },
    {
      id: 8,
      statement: 'Some governments and employers are limiting after-hours work messages to protect staff rest.',
      answerLabel: 'G',
      keywords: ['European nations', 'right-to-disconnect', 'after 7 p.m.', 'recharge'],
      explanation: 'G 段提到欧洲多国与科技公司推行“离线权”政策，不鼓励晚 7 点后发非紧急工作邮件。',
    },
    {
      id: 9,
      statement: 'Supporters emphasize that the movement is about deliberate screen use rather than rejecting modern tech.',
      answerLabel: 'J',
      keywords: ['not anti-technology', 'intentional ownership', 'algorithms'],
      explanation: 'J 段总结数字极简主义并非反科技怀旧，而是主动掌控使用屏幕的时机与目的。',
    },
    {
      id: 10,
      statement: 'Briefly checking a message during study can linger in the mind and impair concentration for many minutes.',
      answerLabel: 'H',
      keywords: ['attention residue', 'ten-second message', 'twenty minutes'],
      explanation: 'H 段解释“注意力残留”现象：哪怕看 10 秒消息，也会在长达 20 分钟内占用思维带宽。',
    },
  ],
};

export const BANKED_CLOZE_DRILL: BankedClozeDrill = {
  id: 'bc-renewable-grid',
  title: '选词填空特训 · 词性秒杀法练手（清洁能源并网）',
  topicTag: '能源与科学',
  segments: [
    { type: 'text', text: 'Solar and wind power have become remarkably ' },
    { type: 'blank', blankId: 1 },
    { type: 'text', text: ' over the past decade, often costing less than coal. Yet engineers face a stubborn ' },
    { type: 'blank', blankId: 2 },
    { type: 'text', text: ': the sun does not shine at midnight, and winds do not always blow when factories need power most. To ' },
    { type: 'blank', blankId: 3 },
    { type: 'text', text: ' supply with demand, energy grids must store surplus electricity ' },
    { type: 'blank', blankId: 4 },
    { type: 'text', text: '. Today, giant battery stations are being ' },
    { type: 'blank', blankId: 5 },
    { type: 'text', text: ' near wind farms to absorb extra energy during breezy afternoons. Meanwhile, smart meters help households ' },
    { type: 'blank', blankId: 6 },
    { type: 'text', text: ' heavy tasks like charging electric cars to off-peak hours. Scientists are also testing green hydrogen as a ' },
    { type: 'blank', blankId: 7 },
    { type: 'text', text: ' fuel for ships and steel plants that batteries cannot easily power. While upgrading old transmission lines requires huge ' },
    { type: 'blank', blankId: 8 },
    { type: 'text', text: ', experts believe clean storage technology will ' },
    { type: 'blank', blankId: 9 },
    { type: 'text', text: ' lower long-term electricity bills and protect our planet from severe climate ' },
    { type: 'blank', blankId: 10 },
    { type: 'text', text: '.' },
  ],
  wordBank: [
    { letter: 'A', word: 'affordable', pos: 'adj.', zh: '负担得起的/便宜的' },
    { letter: 'B', word: 'balance', pos: 'v.', zh: '平衡' },
    { letter: 'C', word: 'challenge', pos: 'n.', zh: '挑战' },
    { letter: 'D', word: 'constructed', pos: 'v.', zh: '建造（过去分词）' },
    { letter: 'E', word: 'damage', pos: 'n.', zh: '损害/破坏' },
    { letter: 'F', word: 'efficiently', pos: 'adv.', zh: '高效地' },
    { letter: 'G', word: 'eventually', pos: 'adv.', zh: '最终' },
    { letter: 'H', word: 'investment', pos: 'n.', zh: '投资' },
    { letter: 'I', word: 'promising', pos: 'adj.', zh: '有前景的' },
    { letter: 'J', word: 'shift', pos: 'v.', zh: '转移/切换' },
    { letter: 'K', word: 'avoid', pos: 'v.', zh: '避免' },
    { letter: 'L', word: 'briefly', pos: 'adv.', zh: '简短地' },
    { letter: 'M', word: 'crowded', pos: 'adj.', zh: '拥挤的' },
    { letter: 'N', word: 'permission', pos: 'n.', zh: '允许' },
    { letter: 'O', word: 'rarely', pos: 'adv.', zh: '极少地' },
  ],
  blanks: [
    { id: 1, expectedPos: 'adj.', answerLetter: 'A', explanation: 'become + 形容词表“变得便宜/负担得起”，后文 often costing less than coal 提示 affordable。' },
    { id: 2, expectedPos: 'n.', answerLetter: 'C', explanation: 'a stubborn + 单数名词，冒号后解释棘手难题，选 challenge。' },
    { id: 3, expectedPos: 'v.', answerLetter: 'B', explanation: 'To + 动词原形，balance supply with demand（平衡供需）为固定搭配。' },
    { id: 4, expectedPos: 'adv.', answerLetter: 'F', explanation: '修饰动词 store 需用副词，选 efficiently（高效地）。' },
    { id: 5, expectedPos: 'v.', answerLetter: 'D', explanation: 'are being + 过去分词构成被动，电池站被“建造”，选 constructed。' },
    { id: 6, expectedPos: 'v.', answerLetter: 'J', explanation: 'help sb do sth，把用电任务“转移”到非高峰时段（shift ... to ...），选 shift。' },
    { id: 7, expectedPos: 'adj.', answerLetter: 'I', explanation: 'a + 形容词 + fuel，表“有前景的燃料”，选 promising。' },
    { id: 8, expectedPos: 'n.', answerLetter: 'H', explanation: 'requires huge + 不可数/复数名词，“巨额投资”选 investment。' },
    { id: 9, expectedPos: 'adv.', answerLetter: 'G', explanation: 'will + 副词 + 动词原形 lower，“最终降低”选 eventually。' },
    { id: 10, expectedPos: 'n.', answerLetter: 'E', explanation: 'climate damage（气候破坏），名词放于介词短语末尾，选 damage。' },
  ],
};
