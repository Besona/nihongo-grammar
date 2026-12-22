import { LessonHandout } from '../../types';

export const LESSON_10_HANDOUT: LessonHandout = {
  part: 10,
  bvid: 'BV1hK4y1S7hz',
  title: '时、体',
  jpTitle: 'テンスとアスペクト Ⅰ',
  intro: [
    '学日语最容易懵的一件事：“明明是过去发生的事，为什么从句里用原形「る」？”“为什么「結婚している」不是正在办婚礼，而是已经结了婚？”这节课把 ',
    { blue: '时（テンス）' },
    ' 和 ',
    { term: '体' },
    ' 两个维度拆开，瞬间打通任督二脉！',
  ],
  agenda: [
    '「时（テンス）」的两把尺子：绝对时态（看现在）vs 相对时态（看主句）',
    '日语只有两套时间形式：非过去（现在/将来）与过去（〜た）',
    '「体（アスペクト）」的四副面孔：完成相、持续相、结果相、习惯相',
    '为什么「ている」既能表“正在做”，又能表“状态留着”？',
  ],
  sections: [
    {
      id: 'p10-sec-1',
      num: '01',
      title: '「时（テンス）」：绝对时态 vs 相对时态',
      block: {
        type: 'contrast',
        lead: ['日语没有单独的“将来时”，动词只分', { blue: '非过去（る，管现在和将来）' }, '与', { red: '过去（た）' }, '。关键在于——你的时钟以谁为基准？'],
        columns: [
          {
            tag: '绝对时态（絶対テンス）',
            title: '以“说话的现在”为原点',
            accent: 'blue',
            sentence: [
              { text: '昨日', reading: 'きのう' },
              { text: '本', reading: 'ほん' },
              { text: 'を' },
              { text: '読', reading: 'よ' },
              { text: 'んだ', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '昨日本を読んだ。明日東京へ行く。',
            cn: '昨天读了书。（明天去东京：明日東京へ行く）',
            scene: '主句（整句话句尾）一律用绝对时态',
            note: ['比此刻早发生 → 用 ', { term: '绝对时态' }, '「た」；此刻或未来发生 → 用原形「る」。'],
          },
          {
            tag: '相对时态（相対テンス）',
            title: '以“主句那一刻”为原点',
            accent: 'red',
            sentence: [
              { text: '日本', reading: 'にほん' },
              { text: 'へ' },
              { text: '行', reading: 'い' },
              { text: 'く', accent: 'red' },
              { text: '前', reading: 'まえ' },
              { text: 'にカメラを' },
              { text: '買', reading: 'か' },
              { text: 'った。' },
            ],
            plainJp: '日本へ行く前に、カメラを買った。',
            cn: '去日本之前，买了相机。',
            scene: '时间从句、定语小句常看相对时态',
            note: ['在“买相机”那一刻，还没去日本！所以相对于主句，“去日本”当时属于未来，从句必须用原形「', { red: '行く' }, '」（', { term: '相对时态' }, '）。'],
          },
        ],
        rule: ['极简判断法：句尾大谓语看', { blue: '说话的现在' }, '，句中修饰小句常看', { red: '主句动作发生的那一刻' }, '（P53 会展开更多经典特例）。'],
      },
    },
    {
      id: 'p10-sec-2',
      num: '02',
      title: '「体（アスペクト）」：动作进度条的 4 种状态',
      block: {
        type: 'items',
        lead: ['「时」看日历，', { term: '体' }, '看动作进度条——同一套「ている」，搭在不同性质的动词上，会呈现出完全不同的画面：'],
        items: [
          {
            label: '① 完成相（基本形 / た形）',
            pattern: [
              { text: '読', reading: 'よ' },
              { text: 'む', accent: 'blue' },
              { text: '　／　' },
              { text: '読', reading: 'よ' },
              { text: 'んだ', accent: 'blue' },
            ],
            plainPattern: '本を読む。本を読んだ。',
            notes: [['把动作打包看成一个完整整体（“将要读完 / 已经读完”），不切进过程内部。']],
          },
          {
            label: '② 持续相（动作动词 ＋ ている）',
            pattern: [
              { text: '読', reading: 'よ' },
              { text: 'んでいる', accent: 'blue' },
              { text: '　／　' },
              { text: '読', reading: 'よ' },
              { text: 'んでいた', accent: 'blue' },
            ],
            plainPattern: '今本を読んでいる。さっき本を読んでいた。',
            notes: [['搭配能持续花时间做的动词（読む、食べる、走る）时，「ている」＝', { blue: '正在进行中' }, '（相当于英语 be doing）。']],
          },
          {
            label: '③ 结果相（瞬间变化动词 ＋ ている）',
            pattern: [
              { text: '結婚', reading: 'けっこん' },
              { text: 'している', accent: 'red' },
              { text: '（已婚状态！）' },
            ],
            plainPattern: '彼は結婚している。',
            notes: [
              ['像「結婚する、死ぬ、開く、着く」这类一瞬间就完成的动词，根本没法“正在持续”，所以加「ている」表示', { red: '动作结束后留下的结果状态' }, '（“结了婚、正处于已婚状态”，不是正在办婚礼！）。'],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'はもう' },
                { text: '結婚', reading: 'けっこん' },
                { text: 'している', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '彼はもう結婚している。',
              cn: '他已经结婚了。（同理：窓が開いている 窗户开着 / 猫が死んでいる 猫死了躺在那）',
            },
          },
          {
            label: '④ 习惯相（反复动作 ＋ ている）',
            pattern: [
              { text: '毎日', reading: 'まいにち' },
              { text: '本', reading: 'ほん' },
              { text: 'を' },
              { text: '読', reading: 'よ' },
              { text: 'んでいる', accent: 'blue' },
            ],
            plainPattern: '毎日本を読んでいる。',
            notes: [['配时间频率词（毎日、毎週）时，「ている」表示长期坚持的习惯或反复经历（“每天都在坚持看书”）。']],
          },
        ],
      },
    },
    {
      id: 'p10-sec-3',
      num: '03',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、「时」与「体」核心框架速查',
            headers: ['维度', '核心分类', '代表形式', '一句秒懂'],
            rows: [
              {
                cells: [
                  { text: '时（テンス）', accent: 'blue', bold: true, nowrap: true },
                  { text: '绝对时态', bold: true, nowrap: true },
                  { text: '読む / 読んだ', jp: true, nowrap: true },
                  { text: '以“说话的现在”为原点看过去/非过去。' },
                ],
              },
              {
                cells: [
                  { text: '时（テンス）', accent: 'blue', bold: true, nowrap: true },
                  { text: '相对时态', bold: true, nowrap: true },
                  { text: '行く前に買った', jp: true, nowrap: true },
                  { text: '从句以“主句那一刻”为基准决定用 る 还是 た。' },
                ],
              },
              {
                cells: [
                  { text: '体（アスペクト）', accent: 'red', bold: true, nowrap: true },
                  { text: '完成相', bold: true, nowrap: true },
                  { text: '読む / 読んだ', jp: true, nowrap: true },
                  { text: '把动作当成一个完整整体。' },
                ],
              },
              {
                cells: [
                  { text: '体（アスペクト）', accent: 'red', bold: true, nowrap: true },
                  { text: '持续相', bold: true, nowrap: true },
                  { text: '読んでいる', jp: true, speakText: '本を読んでいる。', nowrap: true },
                  { text: '持续动词 + ている ＝ 正在进行。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '体（アスペクト）', accent: 'red', bold: true, nowrap: true },
                  { text: '结果相 ※高频坑', bold: true, nowrap: true },
                  { text: '結婚している', jp: true, speakText: '結婚している。', nowrap: true },
                  { text: '瞬间变化动词 + ている ＝ 动作后留下的结果状态。' },
                ],
              },
              {
                cells: [
                  { text: '体（アスペクト）', accent: 'red', bold: true, nowrap: true },
                  { text: '习惯相', bold: true, nowrap: true },
                  { text: '毎日本を読んでいる', jp: true, speakText: '毎日本を読んでいる。' },
                  { text: '配频率词 ＝ 长期反复的习惯。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则',
        keyRules: [
          [{ strong: '先看动词是不是“一瞬间”：' }, '「食べる / 読む」要花时间，加 ている 表正在；「結婚する / 開く / 死ぬ」一瞬间就完了，加 ている 表结果状态留着。'],
          [{ strong: '别死磕中文直译：' }, '看见从句用「〜る前に…た」不要奇怪，因为日语从句常遵循 ', { term: '相对时态' }, '！'],
        ],
        takeaway: ['知识网延伸：时与体的进阶专题将在 P53《时、体（2）》与 P69《时、体（3）》继续深入。'],
      },
    },
  ],
  nextPreview: 'P11 · 副助词（1）：は / も / だけ / しか / など / でも',
};
