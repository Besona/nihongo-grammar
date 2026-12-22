import { LessonHandout } from '../../types';

export const LESSON_93_HANDOUT: LessonHandout = {
  part: 93,
  bvid: 'BV1hK4y1S7hz',
  title: '副词、接续词、独立词',
  jpTitle: '副詞・接続詞・独立語',
  intro: [
    '把日语的句子拆到最后，除了主角名词和动词，还有三大“隐形操盘手”决定你的日语顺不顺耳：给动作加滤镜的',
    { blue: '副词' },
    '（外加超地道「数量词游离」）、串起段落逻辑的',
    { red: '16 大类接续词' },
    '、以及自带情绪开场的',
    { strong: '独立语' },
    '！今天一张地图全打通！',
  ],
  agenda: [
    '副词三大功能（状态 / 程度 / 呼应 7 连击）＋ 让语感瞬间升级的「数量词游离」',
    '核心辨析：接续助词 vs 接续词（句内胶水 vs 句间桥梁）',
    '接续词 16 大句间逻辑全景速查表（从顺接、逆接到注目、教示、变转、结论）',
    '接续词三大踩坑提醒（多义 / 句中句间站位 / 文体语域）＆ 独立语五大成员',
  ],
  sections: [
    {
      id: 'p93-sec-1',
      num: '01',
      title: '副词三大功能 ＆「数量词游离」绝技',
      block: {
        type: 'items',
        lead: [
          '副词主要做 ',
          { term: '连用修饰' },
          '，但本领可不止修饰动词——它分三大流派，而且数词还能像“游侠”一样溜出名词前去修饰动词！',
        ],
        items: [
          {
            label: '① 状态副词｜给动作画上动态和拟声拟态',
            pattern: [
              { text: 'ゆっくり' },
              { text: '歩', reading: 'ある' },
              { text: 'きます　／　' },
              { text: '犬', reading: 'いぬ' },
              { text: 'がわんわん' },
              { text: '吠', reading: 'ほ' },
              { text: 'える' },
            ],
            plainPattern: 'ゆっくり歩きます。犬がわんわん吠える。',
            notes: [['描绘动作的速度、姿态、声音或样子（如 ゆっくり 慢慢地、わんわん 汪汪地）。']],
          },
          {
            label: '② 程度副词｜能修饰用言、部分体言、甚至其他副词！',
            pattern: [
              { text: '極', reading: 'きわ', accent: 'blue' },
              { text: 'めて', accent: 'blue' },
              { text: '残念', reading: 'ざんねん' },
              { text: 'だ ／ ' },
              { text: 'かなり', accent: 'blue' },
              { text: '前', reading: 'まえ' },
              { text: 'の' },
              { text: '話', reading: 'はなし' },
              { text: ' ／ ' },
              { text: 'もっと', accent: 'blue' },
              { text: 'ゆっくり' },
            ],
            plainPattern: 'この結果は極めて残念だ。かなり前の話だ。次はもっとゆっくり話しなさい。',
            notes: [
              [
                '别以为副词只能修饰动词！程度副词三大通吃：',
              ],
              [
                '• 修饰 ',
                { term: '用言' },
                '：',
                { blue: 'この結果は極めて残念だ。' },
                '（这个结果极其遗憾。）',
              ],
              [
                '• 修饰时间/方位 ',
                { term: '体言' },
                '：',
                { blue: 'かなり前の話だ。' },
                '（那是相当久以前的事了。）',
              ],
              [
                '• 修饰其他副词：',
                { blue: '次はもっとゆっくり話しなさい。' },
                '（下次再说慢一点！）',
              ],
            ],
          },
          {
            label: '③ 呼应副词（陈述副词）｜和句尾打暗号的 7 组铁CP',
            pattern: [
              { text: '決', reading: 'けっ', accent: 'blue' },
              { text: 'して', accent: 'blue' },
              { text: '〜ない ／ ' },
              { text: '恐', reading: 'おそ', accent: 'blue' },
              { text: 'らく', accent: 'blue' },
              { text: '〜だろう ／ たとえ〜ても ／ まるで〜ようだ' },
            ],
            plainPattern: '彼は退職のことは決して口にしない。恐らく元には戻らないだろう。たとえ反対されてもあきらめない。どうしてそんなに急いでいるんですか。私の願いをどうか聞いてください。まるで子供のようだ。まさか君一人で行くんじゃないだろうね。',
            notes: [
              [
                '只要句首亮出这些副词，听话人还没听完就已经猜到句尾语气！七大经典 CP 一次记牢：',
              ],
              [
                '• 否定：',
                { blue: '彼は退職のことは決して口にしない。' },
                '（他绝口不提辞职的事。）',
              ],
              [
                '• 推测：',
                { blue: '恐らく元には戻らないだろう。' },
                '（恐怕回不到从前了吧。）',
              ],
              [
                '• 假定逆接：',
                { blue: 'たとえ反対されてもあきらめない。' },
                '（就算遭到反对也不放弃。）',
              ],
              [
                '• 疑问：',
                { blue: 'どうしてそんなに急いでいるんですか。' },
                '（为什么这么着急呀？）',
              ],
              [
                '• 恳求：',
                { blue: '私の願いをどうか聞いてください。' },
                '（请务必听听我的心愿。）',
              ],
              [
                '• 比喻：',
                { blue: 'まるで子供のようだ。' },
                '（简直像个小孩子一样。）',
              ],
              [
                '• 惊诧反问：',
                { red: 'まさか君一人で行くんじゃないだろうね。' },
                '（你该不会打算一个人去吧？）',
              ],
            ],
          },
          {
            label: '④ 数量词游离（数量詞の遊離）｜从定语变副词状语，秒变地道！',
            pattern: [
              { text: '男', reading: 'おとこ' },
              { text: '4人', reading: 'よにん' },
              { text: 'がビール' },
              { text: '10本', reading: 'じゅっぽん' },
              { text: 'を' },
              { text: '飲', reading: 'の' },
              { text: 'んだ → ' },
              { text: '男', reading: 'おとこ', accent: 'red' },
              { text: 'が', accent: 'red' },
              { text: '4人', reading: 'よにん', accent: 'red' },
              { text: '、ビールを', accent: 'red' },
              { text: '10本', reading: 'じゅっぽん', accent: 'red' },
              { text: '飲', reading: 'の', accent: 'red' },
              { text: 'んだ', accent: 'red' },
            ],
            plainPattern: '4人の男が10本のビールを飲んだ。男4人がビール10本を飲んだ。男が4人、ビールを10本飲んだ。',
            notes: [
              [
                '中文习惯说“4 个男人喝了 10 瓶啤酒”（',
                { blue: '4人の男が10本のビールを飲んだ' },
                '），直译虽然语法没错，但略带翻译腔。',
              ],
              [
                '日语母语者更爱让数量词脱离名词“游离”到 ',
                { term: '格助词' },
                ' 后面做状语，节奏瞬间丝滑地道！',
              ],
            ],
            example: {
              jp: [
                { text: '男', reading: 'おとこ' },
                { text: 'が' },
                { text: '4人', reading: 'よにん', accent: 'red' },
                { text: '、ビールを' },
                { text: '10本', reading: 'じゅっぽん', accent: 'red' },
                { text: '飲', reading: 'の' },
                { text: 'んだ。' },
              ],
              plainJp: '男が4人、ビールを10本飲んだ。',
              cn: '四个男人喝了十瓶啤酒。',
            },
          },
        ],
      },
    },
    {
      id: 'p93-sec-2',
      num: '02',
      title: '接续助词 vs 接续词：句内胶水 vs 句间桥梁',
      block: {
        type: 'contrast',
        lead: [
          '名字只差两个字，分工完全不同——一眼看清谁在句子内部干活，谁在两个独立句子之间架桥：',
        ],
        columns: [
          {
            tag: '接续助词（接続助詞）',
            title: '句内胶水：把词或分句粘成一句话',
            accent: 'blue',
            sentence: [
              { text: '天気', reading: 'てんき' },
              { text: 'がいい' },
              { text: 'から', accent: 'blue' },
              { text: '、' },
              { text: '散歩', reading: 'さんぽ' },
              { text: 'しましょう。' },
            ],
            plainJp: 'のどが渇いている。天気がいいから、散歩しましょう。',
            cn: '因为天气好，去散步吧。（另：のどが渇いている 中「て」连接补助动词）',
            scene: '活动范围：同一句号内部（粘合补助动词，或连接前后分句）',
            note: ['紧跟在前项词尾后面，不能独立成词站在句号之后（参见 ', { term: '接续助词' }, '）。'],
          },
          {
            tag: '接续词（接続詞）',
            title: '句间桥梁：承接上一句，引出下一句',
            accent: 'red',
            sentence: [
              { text: '頑張', reading: 'がんば' },
              { text: 'って' },
              { text: '勉強', reading: 'べんきょう' },
              { text: 'した。' },
              { text: 'だから', accent: 'red' },
              { text: '、' },
              { text: '成績', reading: 'せいせき' },
              { text: 'が' },
              { text: '伸', reading: 'の' },
              { text: 'びた。' },
            ],
            plainJp: '頑張って勉強した。だから、成績が伸びた。',
            cn: '努力学习了。所以，成绩提高了。',
            scene: '活动范围：通常立在句号「。」后面，担当独立品词串起两句逻辑',
            note: ['本身是独立词类，偶尔也插在句中或连接两个名词（见下表特例标注）。'],
          },
        ],
        rule: [
          '一句话秒分：',
          { blue: '接续助词 ＝ 句内粘合剂（のどが渇いている / 天気がいいから、…）' },
          '；',
          { red: '接续词 ＝ 句间立交桥（…。だから、…）' },
          '！',
        ],
      },
    },
    {
      id: 'p93-sec-3',
      num: '03',
      title: '接续词 16 大句间逻辑全景速查表',
      block: {
        type: 'table',
        table: {
          heading: 'N1 阅读刷题提速神器：读懂接续词，一眼预判下句走向！',
          lead: ['日语文章逻辑全靠接续词指路，把这 16 大类标杆词和真实场景例句一次装进大脑：'],
          headers: ['逻辑类别', '代表接续词', '经典例句（点击可朗读）', '译文与特例说明'],
          rows: [
            {
              cells: [
                { text: '1. 顺接', bold: true, accent: 'blue', nowrap: true },
                { text: 'だから', jp: true, bold: true, nowrap: true },
                { text: 'たくさん食べた。だから、お腹がいっぱいだ。', jp: true, speakText: 'たくさん食べた。だから、お腹がいっぱいだ。' },
                { text: '吃了很多。所以肚子饱了。' },
              ],
            },
            {
              cells: [
                { text: '2. 逆接', bold: true, accent: 'red', nowrap: true },
                { text: 'しかし', jp: true, bold: true, nowrap: true },
                { text: '誰かを呼んだ。しかし、返事がなかった。', jp: true, speakText: '誰かを呼んだ。しかし、返事がなかった。' },
                { text: '叫了人，然而没有回应。' },
              ],
            },
            {
              cells: [
                { text: '3. 并列', bold: true, accent: 'blue', nowrap: true },
                { text: 'そして', jp: true, bold: true, nowrap: true },
                { text: '友達と喧嘩をした。そして、仲直りした。', jp: true, speakText: '友達と喧嘩をした。そして、仲直りした。' },
                { text: '和朋友吵了一架，然后和好了。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '4. 添加', bold: true, accent: 'blue', nowrap: true },
                { text: '及び（および）', jp: true, bold: true, nowrap: true },
                { text: '身分証明書及び印鑑をご持参ください。', jp: true, speakText: '身分証明書及び印鑑をご持参ください。' },
                { text: '请携带身份证及印章。（少见特例：直接连接两个事物而非两句！）' },
              ],
            },
            {
              cells: [
                { text: '5. 对比', bold: true, accent: 'blue', nowrap: true },
                { text: '一方で', jp: true, bold: true, nowrap: true },
                { text: 'この商店街は繁盛している。一方で、あの商店街は人気がない。', jp: true, speakText: 'この商店街は繁盛している。一方で、あの商店街は人気がない。' },
                { text: '这条商业街生意兴隆（はんじょう）；另一方面，那条却冷冷清清。' },
              ],
            },
            {
              cells: [
                { text: '6. 选择', bold: true, accent: 'blue', nowrap: true },
                { text: 'それとも', jp: true, bold: true, nowrap: true },
                { text: 'おにぎりが好きですか。それとも、パンが好きですか。', jp: true, speakText: 'おにぎりが好きですか。それとも、パンが好きですか。' },
                { text: '你喜欢饭团呢，还是喜欢面包？' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '7. 列举', bold: true, accent: 'blue', nowrap: true },
                { text: '第一に', jp: true, bold: true, nowrap: true },
                { text: '職場に入ったら、第一に、挨拶をする。', jp: true, speakText: '職場に入ったら、第一に、挨拶をする。' },
                { text: '进入职场后，第一件事是打招呼。（特例：插在句中使用）' },
              ],
            },
            {
              cells: [
                { text: '8. 说明', bold: true, accent: 'blue', nowrap: true },
                { text: 'なぜなら', jp: true, bold: true, nowrap: true },
                { text: '新しいゲームを買いたい。なぜなら、興味があるからだ。', jp: true, speakText: '新しいゲームを買いたい。なぜなら、興味があるからだ。' },
                { text: '我想买新游戏，因为我很感兴趣。' },
              ],
            },
            {
              cells: [
                { text: '9. 补足', bold: true, accent: 'blue', nowrap: true },
                { text: 'ちなみに', jp: true, bold: true, nowrap: true },
                { text: '本店舗のセールは来週の水曜日から始まります。ちなみに、全品30％OFFでご提供いたします。', jp: true, speakText: '本店舗のセールは来週の水曜日から始まります。ちなみに、全品30％オフでご提供いたします。' },
                { text: '本店促销下周三开始。顺便一提，全场享七折优惠。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '10. 换言', bold: true, accent: 'blue', nowrap: true },
                { text: 'つまり', jp: true, bold: true, nowrap: true },
                { text: 'この人は母の兄、つまり、私の伯父です。', jp: true, speakText: 'この人は母の兄、つまり、私のおじです。' },
                { text: '这位是妈妈的哥哥，也就是说，是我的舅舅。（插在句中换种说法）' },
              ],
            },
            {
              cells: [
                { text: '11. 例示', bold: true, accent: 'blue', nowrap: true },
                { text: '具体的には', jp: true, bold: true, nowrap: true },
                { text: '私は花が好きだ。具体的には、向日葵だ。', jp: true, speakText: '私は花が好きだ。具体的には、向日葵だ。' },
                { text: '我喜欢花，具体来说就是向日葵。' },
              ],
            },
            {
              cells: [
                { text: '12. 注目', bold: true, accent: 'red', nowrap: true },
                { text: 'とりわけ', jp: true, bold: true, nowrap: true },
                { text: '子供が小学生から中学生になるときに勉強につまずく子が多い。とりわけ、英語・数学の勉強につまずきそのままその2教科が苦手になってしまう子が多い。', jp: true, speakText: '子供が小学生から中学生になるときに勉強につまずく子が多い。とりわけ、英語・数学の勉強につまずきそのままその2教科が苦手になってしまう子が多い。' },
                { text: '小升初时不少孩子学习受挫，尤其是英语和数学受挫后容易就此偏科。' },
              ],
            },
            {
              cells: [
                { text: '13. 教示', bold: true, accent: 'blue', nowrap: true },
                { text: 'そのためには', jp: true, bold: true, nowrap: true },
                { text: '僕はあの会社で働きたい。そのためには、その資格が必要だ。', jp: true, speakText: '僕はあの会社で働きたい。そのためには、その資格が必要だ。' },
                { text: '我想去那家公司工作。为此，必须考取那个资格证。（指明必要条件）' },
              ],
            },
            {
              cells: [
                { text: '14. 变转', bold: true, accent: 'blue', nowrap: true },
                { text: 'そうすれば', jp: true, bold: true, nowrap: true },
                { text: '僕はその資格を取ってやる。そうすれば、あの会社で働ける。', jp: true, speakText: '僕はその資格を取ってやる。そうすれば、あの会社で働ける。' },
                { text: '我一定要拿下那个证。那样一来，就能去那家公司工作了！' },
              ],
            },
            {
              cells: [
                { text: '15. 转换', bold: true, accent: 'blue', nowrap: true },
                { text: 'では', jp: true, bold: true, nowrap: true },
                { text: 'ここは読み終わった。では、次に進もう。', jp: true, speakText: 'ここは読み終わった。では、次に進もう。' },
                { text: '这里读完了。那么，咱们进入下一部分吧。' },
              ],
            },
            {
              cells: [
                { text: '16. 结论', bold: true, accent: 'red', nowrap: true },
                { text: 'このように', jp: true, bold: true, nowrap: true },
                { text: '物語を読むことで、物語の登場人物となり、物語の中で様々な人と出会い、様々なことを経験することができます。このように、子供にとって読書とは、さまざまな発見や感動、知る喜びをもたらし、子供自身の世界を広げてくれるものです。', jp: true, speakText: '物語を読むことで、物語の登場人物となり、物語の中で様々な人と出会い、様々なことを経験することができます。このように、子供にとって読書とは、さまざまな発見や感動、知る喜びをもたらし、子供自身の世界を広げてくれるものです。' },
                { text: '读故事能让孩子化身主角结识众人、体验百态。综上所述，对孩子而言阅读带来发现、感动与求知之乐，拓宽他们的世界。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p93-sec-4',
      num: '04',
      title: '接续词三大避坑指南：多义、站位与文体',
      block: {
        type: 'items',
        lead: ['接续词看着简单，写作文和选词填空最容易在这三个细节上翻车：'],
        items: [
          {
            label: '① 语义一词多面｜同一个词在不同句里功能会变',
            pattern: [
              { text: 'これは' },
              { text: 'つまり', accent: 'blue' },
              { text: 'お' },
              { text: '前', reading: 'まえ' },
              { text: 'のためだ。' },
            ],
            plainPattern: 'これはつまりお前のためだ。',
            notes: [
              [
                '「つまり」刚才当“换言”用，在这句里则摇身一变担当',
                { blue: '“结论（归根结底）”' },
                '：“说到底，这全都是为了你好。”——千万别把一个接续词死锁在单一标签里！',
              ],
            ],
          },
          {
            label: '② 站位区别｜句中用「ゆえに」vs 句间用「それ故に」',
            pattern: [
              { text: '句中：〜である' },
              { text: 'ゆえに', accent: 'blue' },
              { text: '　｜　句间：〜。' },
              { text: 'それ', accent: 'red' },
              { text: '故', reading: 'ゆえ', accent: 'red' },
              { text: 'に', accent: 'red' },
              { text: '、〜' },
            ],
            plainPattern: '横綱であるゆえに負けることは許されない。日本は島国である。それ故に、大陸の文化の影響を受けつつも、日本独自の文化が大きく発展していった。',
            notes: [
              [
                '句中顺接：',
                { blue: '横綱（よこづな）であるゆえに負けることは許されない。' },
                '（正因为身为横纲，绝不允许落败。）',
              ],
              [
                '句间起承：前面先加指代词「それ」撑起完整接续词「',
                { red: 'それ故に' },
                '」！',
              ],
            ],
            example: {
              jp: [
                { text: '日本', reading: 'にほん' },
                { text: 'は' },
                { text: '島国', reading: 'しまぐに' },
                { text: 'である。' },
                { text: 'それ', accent: 'red' },
                { text: '故', reading: 'ゆえ', accent: 'red' },
                { text: 'に', accent: 'red' },
                { text: '、' },
                { text: '大陸', reading: 'たいりく' },
                { text: 'の' },
                { text: '文化', reading: 'ぶんか' },
                { text: 'の' },
                { text: '影響', reading: 'えいきょう' },
                { text: 'を' },
                { text: '受', reading: 'う' },
                { text: 'けつつも、' },
                { text: '日本独自', reading: 'にほんどくじ' },
                { text: 'の' },
                { text: '文化', reading: 'ぶんか' },
                { text: 'が' },
                { text: '大', reading: 'おお' },
                { text: 'きく' },
                { text: '発展', reading: 'はってん' },
                { text: 'していった。' },
              ],
              plainJp: '日本は島国である。それ故に、大陸の文化の影響を受けつつも、日本独自の文化が大きく発展していった。',
              cn: '日本是岛国。正因如此，它在吸收大陆文化影响的同时，也大力发展出了日本独有的文化。',
            },
          },
          {
            label: '③ 文体与语域必须门当户对！',
            pattern: [
              { text: '普通体 → ' },
              { text: 'だから', accent: 'blue' },
              { text: '　｜　丁宁体 → ' },
              { text: 'ですから', accent: 'blue' },
              { text: '　｜　极硬名言 → ' },
              { text: '故に', reading: 'ゆえに', accent: 'red' },
            ],
            plainPattern: '今日は雨だ。だから、家にいよう。遅刻しそうなんです。ですから、急いでください。我思う。故に我あり。',
            notes: [
              [
                '上下句的 ',
                { term: '语域' },
                ' 必须一致：',
                { term: '普通体' },
                '配「',
                { blue: '今日は雨だ。だから、家にいよう。' },
                '」；',
                { term: '丁宁体' },
                '配「',
                { blue: '遅刻しそうなんです。ですから、急いでください。' },
                '」（快要迟到了，所以请快一点！）。',
              ],
              [
                '极度生硬的「',
                { red: '故に（ゆえに）' },
                '」单独放句首几乎只活在哲学格言等特殊语境里：',
                { red: '我思う。故に我あり。' },
                '（我思，故我在。）',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p93-sec-5',
      num: '05',
      title: '独立语五大成员：不靠修饰，自成一格',
      block: {
        type: 'items',
        lead: ['不担任主谓宾、不修饰任何成分，但一开口就定住全场节奏和情绪的，就是「独立語」五大派系：'],
        items: [
          {
            label: '① 感动（情感流露）',
            pattern: [
              { text: 'おや', accent: 'blue' },
              { text: '、まだ' },
              { text: '起', reading: 'お' },
              { text: 'きていたの？' },
            ],
            plainPattern: 'おや、まだ起きていたの？',
            notes: [['译：“哎呀，还没睡呀？”——表达惊讶、感叹、叹息等瞬时情绪。']],
          },
          {
            label: '② 呼唤（呼びかけ）',
            pattern: [
              { text: 'さあ', accent: 'blue' },
              { text: '、' },
              { text: '出', reading: 'で' },
              { text: 'かけよう。' },
            ],
            plainPattern: 'さあ、出かけよう。',
            notes: [['译：“来吧，咱们出门吧！”——招呼、催促或引起对方注意。']],
          },
          {
            label: '③ 应答（応答）',
            pattern: [
              { text: 'A：' },
              { text: '日本人', reading: 'にほんじん' },
              { text: 'の' },
              { text: '方', reading: 'かた' },
              { text: 'ですか？　B：' },
              { text: 'いいえ', accent: 'blue' },
              { text: '、' },
              { text: '違', reading: 'ちが' },
              { text: 'います。' },
            ],
            plainPattern: '日本人の方ですか？いいえ、違います。',
            notes: [['回应提问的「はい / いいえ / うん / ううん」都属于独立语！']],
          },
          {
            label: '④ 寒暄（挨拶）',
            pattern: [
              { text: 'こんにちは', accent: 'blue' },
              { text: '、いいお' },
              { text: '天気', reading: 'てんき' },
              { text: 'ですね。' },
            ],
            plainPattern: 'こんにちは、いいお天気ですね。',
            notes: [['日常问候开场白：“你好，今天天气真不错呢。”']],
          },
          {
            label: '⑤ 名词化身独立语（主题提示修辞）',
            pattern: [
              { text: 'わがまま', accent: 'red' },
              { text: '、それが' },
              { text: '嫌', reading: 'きら' },
              { text: 'われる' },
              { text: '原因', reading: 'げんいん' },
              { text: 'ではないか。' },
            ],
            plainPattern: 'わがまま、それが嫌われる原因ではないか。',
            notes: [
              [
                '把一个关键词直接扔在句首独立亮牌，再用「それ」回指强调！译：“任性，那不正是讨人嫌的原因吗？”——演说与评论文章极爱用这招抓眼球！',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p93-sec-6',
      num: '06',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、副词・接续词・独立语全景总览',
            headers: ['板块', '核心分类', '代表关键词 / 绝技'],
            rows: [
              {
                cells: [
                  { text: '副词', bold: true, accent: 'blue', nowrap: true },
                  { text: '状态 / 程度 / 呼应' },
                  { text: 'ゆっくり・わんわん｜極めて・かなり・もっと（修用言/体言/副词）｜決して〜ない・恐らく〜だろう・たとえ〜ても・まるで〜ようだ・まさか〜ないだろうね', jp: false },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '数量词游离', bold: true, accent: 'red', nowrap: true },
                  { text: '定语 → 副词状语' },
                  { text: '男が4人、ビールを10本飲んだ（比「4人の男が10本のビールを…」更自然！）', jp: true, speakText: '男が4人、ビールを10本飲んだ。' },
                ],
              },
              {
                cells: [
                  { text: '接续词（16类）', bold: true, accent: 'blue', nowrap: true },
                  { text: '句间逻辑立交桥' },
                  { text: '顺接だから / 逆接しかし / 并列そして / 添加及び / 对比一方で / 选择それとも / 列举第一に / 说明なぜなら / 补足ちなみに / 换言つまり / 例示具体的には / 注目とりわけ / 教示そのためには / 变转そうすれば / 转换では / 结论このように', jp: false },
                ],
              },
              {
                cells: [
                  { text: '接续词三注意', bold: true, accent: 'red', nowrap: true },
                  { text: '多义 / 站位 / 文体' },
                  { text: 'つまり可表换言或结论｜句中「ゆえに」vs句间「それ故に」｜简体だから vs 敬体ですから vs 生硬格言「故に」', jp: false },
                ],
              },
              {
                cells: [
                  { text: '独立语（5类）', bold: true, accent: 'blue', nowrap: true },
                  { text: '不修饰任何成分' },
                  { text: '感动（おや）/ 呼唤（さあ）/ 应答（いいえ）/ 寒暄（こんにちは）/ 名词提示（わがまま、それが…）', jp: true, speakText: 'おや、まだ起きていたの？さあ、出かけよう。わがまま、それが嫌われる原因ではないか。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、本节三大高分秘诀',
        keyRules: [
          [{ strong: '看见呼应副词立刻锁死句尾：' }, '「決して」找否定、「たとえ」找「ても」、「まさか」找反问否定——听力阅读直接秒杀一半选项！'],
          [{ strong: '写地道日语多用“数量词游离”：' }, '把数词从「〜の」里解放出来放到助词后面（ビールを10本飲んだ），母语感飙升！'],
          [{ strong: '接续词必配文体档位：' }, '普通体用「だから」，丁宁体用「ですから」，千万别在「です・ます」正装句里突然蹦出一句大白话「だから」或极硬的「故に」！'],
        ],
        takeaway: ['三大句法粘合件完美入库！下一课重返「こ・そ・あ」指示代词的高阶战场——解锁让人拍案叫绝的「文脉指示」心理距离法则！'],
      },
    },
  ],
  nextPreview: 'P94 · 指示代词（2）（文脉指示与心理距离全解析）',
};
