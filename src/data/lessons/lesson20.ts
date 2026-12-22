import { LessonHandout } from '../../types';

export const LESSON_20_HANDOUT: LessonHandout = {
  part: 20,
  bvid: 'BV1hK4y1S7hz',
  title: '感情形容（动）词、希望',
  jpTitle: '感情形容（動）詞・希望表現',
  intro: [
    '中文可以顺口说“小王很开心 / 她想去旅游”，但在日语里直接这样说却会撞上一堵隐形墙——',
    { red: '“人称结界”' },
    '！因为你钻不进别人的脑子，表达他人内心的 ',
    { term: '感情形容词' },
    ' 与“想要”必须换挡加 ',
    { blue: '「〜がる」' },
    '！',
  ],
  agenda: [
    '感情形容(动)词的人称结界：为什么不能直接说「× 佐藤さんは嬉しい」？',
    '破壁钥匙「〜がる」：变身五段动词，描写第三人称的外在流露',
    '希望三连击：自己想做「〜たい」、想要某物「欲しい」、想让别人做「〜てほしい」',
    '两大高频陷阱：欲しがる 助词变「を」& 补助形容词「てほしい」不写汉字',
  ],
  sections: [
    {
      id: 'p20-sec-1',
      num: '01',
      title: '感情形容（动）词的“人称结界”与「〜がる」',
      block: {
        type: 'contrast',
        lead: ['像「嬉しい（开心）、悲しい（难过）、怖い（害怕）、不思議だ（纳闷）」这类内心感受词，日语卡死了人称：'],
        columns: [
          {
            tag: '第一人称陈述 / 第二人称发问',
            title: '直接用原词',
            accent: 'blue',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: '嬉', reading: 'うれ' },
              { text: 'しい', accent: 'blue' },
              { text: '。／ 怖いですか？' },
            ],
            plainJp: '私は嬉しい。怖いですか？',
            cn: '我很开心。／ 你害怕吗？',
            scene: '只有自己最懂自己的心，对“你”则只能发问不能替你断定',
            note: ['绝不能直接陈述第三人称的内心（', { red: '× 佐藤さんは嬉しい' }, '）。'],
          },
          {
            tag: '第二 / 第三人称陈述',
            title: '词干 ＋ がる（流露出……的样子）',
            accent: 'red',
            sentence: [
              { text: '佐藤', reading: 'さとう' },
              { text: 'さんは' },
              { text: 'うれしがっている', accent: 'red' },
              { text: '。' },
            ],
            plainJp: '佐藤さんはうれしがっている。不思議がる。',
            cn: '佐藤看起来挺开心的。',
            scene: '去掉「い / だ」加「がる」变成五段动词，常配「〜ている」',
            note: ['意思从“心里开心”变成“从表情动作看流露出开心的样子”，既客观又地道！'],
          },
        ],
        rule: ['记忆逻辑：你不是别人肚子里的蛔虫——说自己用原词，说别人必须加 ', { red: '〜がる' }, '（或用上节的 ようだ / そうだ 推测）！'],
      },
    },
    {
      id: 'p20-sec-2',
      num: '02',
      title: '希望表达三连击：「〜たい」「欲しい」「〜てほしい」',
      block: {
        type: 'items',
        items: [
          {
            label: '① 自己想做某事：动词连用形 ＋ たい',
            pattern: [
              { text: '食', reading: 'た' },
              { text: 'べ' },
              { text: 'たい', accent: 'blue' },
              { text: '（第一人称）　｜　' },
              { text: '行', reading: 'い' },
              { text: 'き' },
              { text: 'たがっている', accent: 'red' },
              { text: '（第三人称）' },
            ],
            plainPattern: 'リンゴが食べたい。リンゴが食べたくない。彼女は海外旅行に行きたがっています。',
            notes: [
              ['按形容词型活用（食べたい / 食べたくない / 食べたかった）；同样受人称限制，只能说自己想做或问对方「食べたいですか？」。'],
              ['说别人想做某事 → 变「', { red: '〜たがる' }, '」（彼女は海外旅行に行きたがっています 她很想去海外旅游）。'],
            ],
            example: {
              jp: [
                { text: 'リンゴが' },
                { text: '食', reading: 'た' },
                { text: 'べたい', accent: 'blue' },
                { text: '。／ ' },
                { text: '彼女', reading: 'かのじょ' },
                { text: 'は' },
                { text: '海外旅行', reading: 'かいがいりょこう' },
                { text: 'に' },
                { text: '行', reading: 'い' },
                { text: 'きたがっています', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'リンゴが食べたい。彼女は海外旅行に行きたがっています。',
              cn: '我想吃苹果。她很想去海外旅游。',
            },
          },
          {
            label: '② 想要某样东西：名词 ＋ が ＋ 欲しい',
            pattern: [
              { text: '友達' },
              { text: 'が欲しい', accent: 'blue' },
              { text: '　vs　冷蔵庫' },
              { text: 'を欲しがっている', accent: 'red' },
            ],
            plainPattern: '同じ趣味がある友達が欲しい。母は大きい冷蔵庫を欲しがっています。',
            notes: [
              ['想要具体东西或人时，可以写汉字「欲しい」。'],
              [
                { red: '超级必考助词切换：' },
                '「欲しい」是形容词，对象用 ',
                { blue: 'が' },
                '（友達',
                { blue: 'が' },
                '欲しい）；一旦给别人加上「がる」变成他动词「欲しがる」，对象助词立刻切换成 ',
                { red: 'を' },
                '（冷蔵庫',
                { red: 'を' },
                '欲しがっています）！',
              ],
            ],
            example: {
              jp: [
                { text: '母', reading: 'はは' },
                { text: 'は' },
                { text: '大', reading: 'おお' },
                { text: 'きい' },
                { text: '冷蔵庫', reading: 'れいぞうこ' },
                { text: 'を', accent: 'red' },
                { text: '欲', reading: 'ほ' },
                { text: 'しがっています', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '母は大きい冷蔵庫を欲しがっています。',
              cn: '妈妈一直想要一台大冰箱。',
            },
          },
          {
            label: '③ 想让别人做某事：动词て形 ＋ ほしい',
            pattern: [
              { text: '彼に早く' },
              { text: '謝', reading: 'あやま' },
              { text: 'ってほしい', accent: 'blue' },
              { text: '　／　早く' },
              { text: '晴', reading: 'は' },
              { text: 'れてほしい', accent: 'blue' },
            ],
            plainPattern: '彼に早く謝ってほしい。早く晴れてほしい。',
            notes: [
              ['希望某人做某事（对象用「に」），甚至可以对自然天气许愿（早く晴れてほしい 希望早点放晴）。'],
              ['书写规范：接在「て」后面作 ', { term: '补助形容词' }, ' 时', { red: '不写汉字' }, '，直接写平假名「〜てほしい」！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p20-sec-3',
      num: '03',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、感情与希望表达（第一人称 vs 第三人称）速查',
            headers: ['表达类型', '第一人称（我）', '第三人称（他/她）', '关键助词 / 写法注意'],
            rows: [
              {
                cells: [
                  { text: '内心感情', bold: true, nowrap: true },
                  { text: '嬉しい / 不思議だ', jp: true, accent: 'blue', nowrap: true },
                  { text: '嬉しがっている / 不思議がる', jp: true, accent: 'red' },
                  { text: '词干＋がる（变五段动词）' },
                ],
              },
              {
                cells: [
                  { text: '想做某事', bold: true, nowrap: true },
                  { text: 'V连用形＋たい', jp: true, accent: 'blue', nowrap: true },
                  { text: 'V连用形＋たがっている', jp: true, accent: 'red' },
                  { text: 'リンゴが(を)食べたい' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '想要某物', bold: true, nowrap: true },
                  { text: 'N が 欲しい', jp: true, accent: 'blue', speakText: '同じ趣味がある友達が欲しい。', nowrap: true },
                  { text: 'N を 欲しがっている', jp: true, accent: 'red', speakText: '母は大きい冷蔵庫を欲しがっています。' },
                  { rich: ['形容词用 ', { blue: 'が' }, '，变动词欲しがる改用 ', { red: 'を' }, '！'] },
                ],
              },
              {
                cells: [
                  { text: '希望别人做', bold: true, nowrap: true },
                  { text: '人に Vて＋ほしい', jp: true, accent: 'blue', speakText: '彼に早く謝ってほしい。', nowrap: true },
                  { text: '—（可配 そうだ/ようだ）' },
                  { rich: ['作补助形容词 ', { red: '写平假名 ほしい' }, '，不写汉字！'] },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三大必考避坑',
        keyRules: [
          [{ strong: '人称结界别硬闯：' }, '直接说「× 彼は嬉しい / × 彼女は行きたい」在标准日语里很别扭，记得加「', { red: '〜がる' }, '」。'],
          [{ strong: '「欲しい」vs「欲しがる」助词翻脸：' }, '「友達', { blue: 'が' }, '欲しい」→「冷蔵庫', { red: 'を' }, '欲しがっている」，因为词性从形容词变成了他动词！'],
          [{ strong: '汉字开关：' }, '想要东西可写「欲しい」，想让别人做某事写平假名「〜てほしい」。'],
        ],
        takeaway: ['恭喜完成前 20 课！你已经打通了现代日语词法、核心助词、动词活用、时体授受、句法修饰与初阶情态的完整地基！'],
      },
    },
  ],
  nextPreview: 'P21 · 几个需要注意使用方法的用言',
};
