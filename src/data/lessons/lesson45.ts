import { LessonHandout } from '../../types';

export const LESSON_45_HANDOUT: LessonHandout = {
  part: 45,
  bvid: 'BV1hK4y1S7hz',
  title: '命题与情态',
  jpTitle: '命題とモダリティ',
  intro: [
    '欢迎进入现代日语语法的“上帝视角”篇章！学了四十多课零散的句尾表达（命令、禁止、推测、解释、礼貌……），今天用 ',
    { term: '命题' },
    ' 和 ',
    { term: '情态' },
    ' 这对黄金概念，把你脑子里的整个句尾语法体系一键串成一张全景地图！',
  ],
  agenda: [
    '秒懂核心概念：剥掉外衣是「命题」，说话人的态度外衣就是「情态」',
    '看穿日语的套娃内部结构：情态如何一层层包裹住命题',
    '全景扫描情态 4 大板块：表现类型 / 事态看法 / 上下文说明 / 听话人传达',
    '锁定 P46–P50 五连击学习路线图',
  ],
  sections: [
    {
      id: 'p45-sec-1',
      num: '01',
      title: '什么是「命题」？什么是「情态」？',
      block: {
        type: 'contrast',
        lead: [
          '一句日语就像一份包装好的礼物——里面那块客观不变的“裸事实”叫 ',
          { term: '命题' },
          '，外面包着的语气、情绪和态度纸叫 ',
          { term: '情态' },
          '：',
        ],
        columns: [
          {
            tag: '命题（命題）',
            title: '纯客观的“裸事实”',
            accent: 'blue',
            sentence: [
              { text: '富士山', reading: 'ふじさん' },
              { text: 'は' },
              { text: '美', reading: 'うつく', accent: 'blue' },
              { text: 'しい。', accent: 'blue' },
            ],
            plainJp: '富士山は美しい。',
            cn: '富士山很美。',
            scene: '不掺感叹、猜测、疑问，只客观摊出一个事实内核',
            note: ['你可以给同一个命题「富士山很美」换上各种不同包装：提问、猜测、感叹、解释……内核始终不变！'],
          },
          {
            tag: '情态（モダリティ）',
            title: '说话人的主观态度外衣',
            accent: 'red',
            sentence: [
              { text: '富士山', reading: 'ふじさん' },
              { text: 'はなんて' },
              { text: '美', reading: 'うつく' },
              { text: 'しい' },
              { text: 'んだろう！', accent: 'red' },
            ],
            plainJp: '富士山はなんて美しいんだろう！',
            cn: '富士山好美啊！（感叹）',
            scene: '在事实外面套上惊叹、赞美的主观情绪',
            note: ['只要带上了“惊叹、疑问、命令、猜测、劝告、解释、客气”等说话人态度，外层统统属于 ', { term: '情态' }, '。'],
          },
        ],
        rule: [
          '一句话口诀：',
          { blue: '命题 ＝ 说了什么事' },
          '，',
          { red: '情态 ＝ 说话人以什么心情/态度/方式来说这件事' },
          '！',
        ],
      },
    },
    {
      id: 'p45-sec-2',
      num: '02',
      title: '句子的套娃结构：情态包含了命题',
      block: {
        type: 'formula',
        parts: [
          { text: '【 命题 】', sub: '最内核：客观事态' },
          { text: '评价 / 认识', sub: '对事态的看法', accent: 'blue' },
          { text: '说明', sub: '挂钩上下文', accent: 'blue' },
          { text: '礼貌・传达', sub: '最外层：面向听话人', accent: 'red' },
        ],
        bullets: [
          [
            '日语的句子内部呈严谨的',
            { strong: '同心圆套娃结构' },
            '：',
            { red: '情态包含了命题' },
            '，而且越靠句尾，主观性和面向听话人的程度就越强！',
          ],
          [
            '记住这个顺序，你马上就能懂为什么日语说「来る（命题）＋ かもしれない（认识）＋ んです（说明＋礼貌）＋ よ（传达）」，顺序绝不会乱倒！',
          ],
        ],
        example: {
          jp: [
            { text: '明日', reading: 'あした' },
            { text: 'も' },
            { text: '雨', reading: 'あめ' },
            { text: 'が' },
            { text: '降', reading: 'ふ' },
            { text: 'る' },
            { text: 'かもしれない', accent: 'blue' },
            { text: 'んです', accent: 'red' },
            { text: 'よ', accent: 'red' },
            { text: '。' },
          ],
          plainJp: '明日も雨が降るかもしれないんですよ。',
          cn: '明天可能也要下雨的哦。',
          note: '逐层剥洋葱：明天也下雨（命题）→ 可能（认识）→ 解释一下（说明）→ 礼貌（です）→ 提醒你（よ）！',
        },
      },
    },
    {
      id: 'p45-sec-3',
      num: '03',
      title: '情态四大板块（一）：表现类型（表現類型）',
      block: {
        type: 'items',
        lead: [
          '先决定这句话要干嘛——传递信息、推动行动，还是抒发感叹？注意看清',
          { red: '哪些句型只允许意志动词出场' },
          '（下节 P46 精讲）：',
        ],
        items: [
          {
            label: '信息类 · 叙述（じょじゅつ）',
            pattern: [
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: '学生', reading: 'がくせい' },
              { text: 'だ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '私は学生だ。',
            notes: [['【信息类（情報系）】适用于', { strong: '所有谓语' }, '（动词、形容词、名词统统行）。叙述就是把信息直接告诉对方。']],
          },
          {
            label: '信息类 · 疑问（ぎもん）',
            pattern: [
              { text: 'あなたは' },
              { text: '学生', reading: 'がくせい' },
              { text: 'ですか', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'あなたは学生ですか。',
            notes: [['向对方索取未知信息或确认事实。']],
          },
          {
            label: '行为类 · 意志（いし）',
            pattern: [
              { text: '疲', reading: 'つか' },
              { text: 'れたな。' },
              { text: '今日', reading: 'きょう' },
              { text: 'はもう' },
              { text: '寝', reading: 'ね' },
              { text: 'よう', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '疲れたな。今日はもう寝よう。',
            notes: [
              ['【行为类（行為系）】专门适用于', { term: '意志动词' }, '——因为只有自己能控制的行为，才谈得上意志、邀请和要求！'],
              ['译：好累啊，今天早点睡吧。（表达自己“打算睡”的意志）'],
            ],
          },
          {
            label: '行为类 · 劝诱（かんゆう）',
            pattern: [
              { text: '一緒', reading: 'いっしょ' },
              { text: 'に' },
              { text: '帰', reading: 'かえ' },
              { text: 'ろう', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '一緒に帰ろう。',
            notes: [['拉着听话人一起做某事：“一起回去吧！”']],
          },
          {
            label: '行为类 · 行为要求',
            pattern: [
              { text: '部屋', reading: 'へや' },
              { text: 'に' },
              { text: '入', reading: 'はい' },
              { text: 'ってください', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '部屋に入ってください。',
            notes: [['要求听话人做（或别做）某事，包括命令、禁止与请求：“请进房间。”']],
          },
          {
            label: '感叹（かんたん）',
            pattern: [
              { text: '君', reading: 'きみ' },
              { text: 'がいてくれたら、' },
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: 'どんなに', accent: 'blue' },
              { text: '嬉', reading: 'うれ' },
              { text: 'しい' },
              { text: 'だろう', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '君がいてくれたら、私はどんなに嬉しいだろう。',
            notes: [['译：如果你能在身边，我该有多开心啊！——不求对方回答，纯粹宣泄内心惊叹。']],
          },
        ],
      },
    },
    {
      id: 'p45-sec-4',
      num: '04',
      title: '情态四大板块（二）：事态看法、说明与传达',
      block: {
        type: 'items',
        lead: ['剩下的三大板块，正好对应接下来 P47、P48、P49、P50 四节重头戏：'],
        items: [
          {
            label: '对事态的看法 · 评价',
            pattern: [
              { text: 'こんなところで' },
              { text: '寝', reading: 'ね' },
              { text: 'てはいけない', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'こんなところで寝てはいけない。',
            notes: [
              [
                '【',
                { term: '评价情态' },
                '】判断这件事“该不该做、允不允许做”（必要 / 许可 / 不必要 / 禁止）。译：不能在这种地方睡觉。',
              ],
            ],
          },
          {
            label: '对事态的看法 · 认识',
            pattern: [
              { text: '明日', reading: 'あした' },
              { text: 'も' },
              { text: '雨', reading: 'あめ' },
              { text: 'が' },
              { text: '降', reading: 'ふ' },
              { text: 'る' },
              { text: 'かもしれない', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '明日も雨が降るかもしれない。',
            notes: [
              [
                '【',
                { term: '认识情态' },
                '】判断这件事“有多大把握是真的”（断定 / 推量 / 可能性 / 证据性）。译：明天也许还会下雨。',
              ],
            ],
          },
          {
            label: '上下文关系 · 说明',
            pattern: [
              { text: '私', reading: 'わたし' },
              { text: '、' },
              { text: '明日', reading: 'あした' },
              { text: 'は' },
              { text: '来', reading: 'き' },
              { text: 'ません。' },
              { text: '用事', reading: 'ようじ' },
              { text: 'がある' },
              { text: 'んです', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '私、明日は来ません。用事があるんです。',
            notes: [
              [
                '【',
                { term: '说明情态' },
                '】把这句话和前文或现场情景挂钩（先行文脈と文との関係づけ）。译：我明天不来，（解释一下）因为有事。',
              ],
            ],
          },
          {
            label: '面向听话人 · 礼貌度',
            pattern: [
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: '学生', reading: 'がくせい' },
              { text: 'です', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '私は学生です。',
            notes: [
              [
                '【',
                { term: '传达情态' },
                ' — 丁寧さ】面向听话人切换 ',
                { term: '普通体' },
                ' 或 ',
                { term: '丁宁体' },
                '（です / ます）。',
              ],
            ],
          },
          {
            label: '面向听话人 · 传达态度',
            pattern: [
              { text: '私', reading: 'わたし' },
              { text: 'はまだ' },
              { text: '15歳', reading: 'じゅうごさい' },
              { text: 'です' },
              { text: 'よ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '私はまだ15歳ですよ。',
            notes: [['【传达态度】通过 ', { term: '终助词' }, '「よ / ね」或「ってば」等，表达提醒、确认或催促：“我才 15 岁哦！”']],
          },
        ],
      },
    },
    {
      id: 'p45-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、日语情态（モダリティ）全景地图',
            headers: ['四大维度', '下属类别', '经典例句', '精讲课程'],
            rows: [
              {
                cells: [
                  { text: '表现类型\n（表現類型）', bold: true, accent: 'blue', nowrap: true },
                  { text: '信息类：叙述 / 疑问' },
                  { text: '私は学生だ。／あなたは学生ですか。', jp: true, speakText: '私は学生だ。あなたは学生ですか。' },
                  { text: 'P46', bold: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '表现类型\n（表現類型）', bold: true, accent: 'blue', nowrap: true },
                  { text: '行为类：意志 / 劝诱 / 行为要求' },
                  { text: 'もう寝よう。／一緒に帰ろう。／入ってください。', jp: true, speakText: '今日はもう寝よう。一緒に帰ろう。部屋に入ってください。' },
                  { text: 'P46', bold: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '表现类型\n（表現類型）', bold: true, accent: 'blue', nowrap: true },
                  { text: '感叹' },
                  { text: '君がいてくれたら、どんなに嬉しいだろう。', jp: true, speakText: '君がいてくれたら、私はどんなに嬉しいだろう。' },
                  { text: 'P46', bold: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '对事态的看法', bold: true, accent: 'red', nowrap: true },
                  { rich: [{ term: '评价情态' }, '（该不该/可不可）'] },
                  { text: 'こんなところで寝てはいけない。', jp: true, speakText: 'こんなところで寝てはいけない。' },
                  { text: 'P47', bold: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '对事态的看法', bold: true, accent: 'red', nowrap: true },
                  { rich: [{ term: '认识情态' }, '（有多大把握）'] },
                  { text: '明日も雨が降るかもしれない。', jp: true, speakText: '明日も雨が降るかもしれない。' },
                  { text: 'P48', bold: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '上下文关系', bold: true, accent: 'blue', nowrap: true },
                  { rich: [{ term: '说明情态' }, '（解释/领会）'] },
                  { text: '明日は来ません。用事があるんです。', jp: true, speakText: '私、明日は来ません。用事があるんです。' },
                  { text: 'P49', bold: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '对听话人方式', bold: true, accent: 'red', nowrap: true },
                  { rich: [{ term: '传达情态' }, '（礼貌 / 态度）'] },
                  { text: '私は学生です。／まだ15歳ですよ。', jp: true, speakText: '私は学生です。私はまだ15歳ですよ。' },
                  { text: 'P50', bold: true, nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三大核心认知',
        keyRules: [
          [{ strong: '包心结构：' }, { term: '情态' }, ' 像洋葱外皮一样包在 ', { term: '命题' }, ' 外面，绝不会倒挂。'],
          [{ strong: '谓语门槛：' }, '表现类型里的「信息类」不挑词，「行为类（意志/劝诱/要求）」基本只接受 ', { term: '意志动词' }, '。'],
          [{ strong: '打通全局：' }, '以后背任何 N3–N1 句尾语法，只要先问一句“它是评价、认识、说明还是传达？”，意思和接续瞬间归位！'],
        ],
        takeaway: ['从下一课 P46 起，我们将一口气拆完这四大情态支柱，直接把你的日语表达力拉满！'],
      },
    },
  ],
  nextPreview: 'P46 · 情态-表现类型（叙述・疑问・意志・劝诱・命令请求・感叹）',
};
