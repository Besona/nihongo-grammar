import { LessonHandout } from '../../types';

export const LESSON_18_HANDOUT: LessonHandout = {
  part: 18,
  bvid: 'BV1hK4y1S7hz',
  title: '推测',
  jpTitle: '推量（だろう・でしょう・う/よう・まい）',
  intro: [
    '平时说话总不能句句都拍胸脯断定，表达“大概……吧 / 应该不会……吧”就轮到 ',
    { term: '推量助动词' },
    ' 登场！这节课专门理清现代日语最核心的 4 个推测助动词：',
    { blue: 'だろう、でしょう、（よ）う、まい' },
    '。',
  ],
  agenda: [
    '简体推测「だろう」与敬体推测「でしょう」接四大词类全示范',
    '声调小彩蛋：尾音上扬变“向对方确认（……对吧？）”',
    '「（よ）う」的推测用法与「まい（大概不会……吧）」的两种接续规则',
  ],
  sections: [
    {
      id: 'p18-sec-1',
      num: '01',
      title: '主力搭档：「だろう」（简体）vs「でしょう」（敬体）',
      block: {
        type: 'items',
        lead: ['记忆超省事：', { blue: '名词和形容动词直接去掉「だ」接 だろう/でしょう' }, '，形容词和动词直接用简体原形/过去形往后接！'],
        items: [
          {
            label: '接名词 / 形容动词（去掉 だ）',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'だろう / でしょう', accent: 'blue' },
              { text: '　｜　' },
              { text: '静', reading: 'しず' },
              { text: 'か' },
              { text: 'だろう / でしょう', accent: 'blue' },
            ],
            plainPattern: '佐藤さんは学生だろう。佐藤さんは学生でしょう。教室は静かでしょう。',
            notes: [
              ['声调玄机：降调读「学生だろう↘」是自己推测（大概是学生吧）；', { red: '声调上扬读「学生だろう↗ / 学生でしょう↗」则变成向对方确认（你是学生对吧？）' }, '！'],
            ],
            example: {
              jp: [
                { text: '佐藤', reading: 'さとう' },
                { text: 'さんは' },
                { text: '学生', reading: 'がくせい' },
                { text: 'でしょう', accent: 'blue' },
                { text: '。／ ' },
                { text: '教室', reading: 'きょうしつ' },
                { text: 'は' },
                { text: '静', reading: 'しず' },
                { text: 'か' },
                { text: 'だろう', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '佐藤さんは学生でしょう。教室は静かだろう。',
              cn: '佐藤大概是学生吧。教室大概很安静吧。',
            },
          },
          {
            label: '接形容词 / 动词（直接接简体）',
            pattern: [
              { text: '甘', reading: 'あま' },
              { text: 'い' },
              { text: 'だろう', accent: 'blue' },
              { text: '（古风：甘かろう）　｜　' },
              { text: '帰', reading: 'かえ' },
              { text: 'った' },
              { text: 'だろう / でしょう', accent: 'blue' },
            ],
            plainPattern: 'このリンゴは甘いだろう。彼は帰ったでしょう。',
            notes: [
              ['形容词偶见偏老派/书面的缩合形态「甘かろう（＝甘いだろう）」；动词过去推测直接「帰った＋だろう/でしょう（大概已经回去了吧）」。'],
            ],
            example: {
              jp: [
                { text: 'このリンゴは' },
                { text: '甘', reading: 'あま' },
                { text: 'い' },
                { text: 'だろう', accent: 'blue' },
                { text: '。／ ' },
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '帰', reading: 'かえ' },
                { text: 'った' },
                { text: 'でしょう', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'このリンゴは甘いだろう。彼は帰ったでしょう。',
              cn: '这苹果大概挺甜吧。他大概已经回去了吧。',
            },
          },
        ],
      },
    },
    {
      id: 'p18-sec-2',
      num: '02',
      title: '偏书面的两员老将：「（よ）う」与否定推量「まい」',
      block: {
        type: 'items',
        items: [
          {
            label: '（よ）う（推测用法）',
            pattern: [{ text: '彼は帰ろう ／ 彼は帰りましょう', accent: 'blue' }],
            plainPattern: '彼は帰ろう。彼は帰りましょう。',
            notes: [
              ['现代日语里「（よ）う」绝大多数时候用来表第一人称意志/劝诱（我要去 / 咱们走吧），拿来推测第三人称“他大概会回去吧”非常偏书面文学，日常直接用「帰るだろう」。'],
            ],
          },
          {
            label: 'まい（否定推测 ≈ ないだろう）',
            pattern: [{ text: '佐藤さんは来まい（佐藤大概不会来吧）', accent: 'red' }],
            plainPattern: '佐藤さんは来まい。言うまい。落ちまい。しまい。',
            notes: [
              ['书面感很强，日常口语不常用，但阅读和 N2/N1 考试常考它的', { red: '双轨接续规则' }, '：'],
              [{ strong: '① 五段动词 & 助动词「ます」→ 接终止形：' }, '言うまい、思いますまい。'],
              [{ strong: '② 一段、变格动词 & せる/れる → 接未然形：' }, '落ちまい、しまい（する→し）、来(こ)まい（现代也常有接终止形 来(く)るまい）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p18-sec-3',
      num: '03',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、四大推量助动词速查表',
            headers: ['推量词', '含义 / 文体', '接续要点', '例句'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: 'だろう / でしょう', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '大概吧（简体 / 敬体）' },
                  { text: '名词/形动去「だ」，形/动直接接' },
                  { text: '彼は帰ったでしょう', jp: true, speakText: '彼は帰ったでしょう。' },
                ],
              },
              {
                cells: [
                  { text: '〜（よ）う', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '推测（罕用，多表意志）' },
                  { text: '五段オ段＋う；一段＋よう' },
                  { text: '彼は帰ろう', jp: true, speakText: '彼は帰ろう。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'まい', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '大概不会吧（书面否定）' },
                  { text: '五段/ます接终止形；一段/サ变接未然形' },
                  { text: '言うまい / 落ちまい / しまい', jp: true, speakText: '佐藤さんは来まい。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记要点',
        keyRules: [
          [{ strong: '名词/形容动词接 だろう 绝不留 だ：' }, '说「学生だろう / 静かだろう」，绝不说 ', { red: '× 学生だだろう' }, '。'],
          [{ strong: '看语调辨意思：' }, '「〜でしょう↘」是推测“大概吧”，「〜でしょう↗」是拉着对方确认“……对吧！”。'],
        ],
      },
    },
  ],
  nextPreview: 'P19 · 样态、传闻、推定、比拟（そうだ / らしい / ようだ / みたいだ 终极区分）',
};
