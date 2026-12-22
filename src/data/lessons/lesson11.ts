import { LessonHandout } from '../../types';

export const LESSON_11_HANDOUT: LessonHandout = {
  part: 11,
  bvid: 'BV1hK4y1S7hz',
  title: '副助词（1）',
  jpTitle: '副助詞（1）：は・も・だけ・しか・など・でも',
  intro: [
    '前面学完负责分工的 ',
    { term: '格助词' },
    '，接下来两节课专攻给句子加“语气滤镜”的 ',
    { term: '副助词' },
    '！这节先拿下日常出镜率最高的 6 位：',
    { blue: 'は、も、だけ、しか、など、でも' },
    '。',
  ],
  agenda: [
    '老朋友升级：「は」（主题 + 隐含对比）与「も」（也 + 强调数量多）',
    '一对经典反义情绪搭档：「だけ（仅仅/客观）」vs「しか＋否定（才……而已/嫌少）」',
    '举例二兄弟：「など（……等等）」与「でも（喝杯茶什么的 / 哪怕那样也行）」',
  ],
  sections: [
    {
      id: 'p11-sec-1',
      num: '01',
      title: '「は」与「も」的进阶用法',
      block: {
        type: 'items',
        items: [
          {
            label: 'は（主题 / 对比）',
            pattern: [{ text: '① 抛主题（还能叠在 に/で 后）　② 对比（含弦外之音）', accent: 'blue' }],
            notes: [
              ['叠用规律：「は」盖掉「が / を」，但接在「に / で / から」后面可以叠加（学校に', { blue: 'は' }, '先生がたくさんいます）。'],
              ['隐含对比：山田さんはドイツ語', { blue: 'は' }, '上手です（潜台词：德语倒是很擅长，但别的语言可能不太行哦！）。'],
            ],
            example: {
              jp: [
                { text: '山田', reading: 'やまだ' },
                { text: 'さんはドイツ' },
                { text: '語', reading: 'ご' },
                { text: 'は', accent: 'blue' },
                { text: '上手', reading: 'じょうず' },
                { text: 'です。' },
              ],
              plainJp: '山田さんはドイツ語は上手です。お父さんは新聞を読み、私はアニメを見る。',
              cn: '山田德语倒是挺擅长（隐含对比）。',
            },
          },
          {
            label: 'も（也 / 强调数量多）',
            pattern: [{ text: '① 同类“也”　② 数量词 ＋ も（竟然有这么多！）', accent: 'blue' }],
            notes: [['接在数量词后面表惊叹数量之多，语气像中文的“足足 / 竟然有……之多”！']],
            example: {
              jp: [
                { text: '何万人', reading: 'なんまんにん' },
                { text: 'も', accent: 'blue' },
                { text: '僕', reading: 'ぼく' },
                { text: 'の' },
                { text: '動画', reading: 'どうが' },
                { text: 'を' },
                { text: '見', reading: 'み' },
                { text: 'ました。' },
              ],
              plainJp: '何万人も僕の動画を見ました。',
              cn: '竟然有好几万人看了我的视频！',
            },
          },
        ],
      },
    },
    {
      id: 'p11-sec-2',
      num: '02',
      title: '「だけ」vs「しか…ない」：都是“只”，情绪大不同',
      block: {
        type: 'contrast',
        lead: ['同样表达“粉丝数只有 3000 人”，换一个词，说话人的心情立马不一样：'],
        columns: [
          {
            tag: 'だけ（客观限定）',
            title: '平淡陈述“只有 / 只要”',
            accent: 'blue',
            sentence: [
              { text: '登録者数', reading: 'とうろくしゃすう' },
              { text: 'は3000' },
              { text: '人', reading: 'にん' },
              { text: 'だけ', accent: 'blue' },
              { text: 'です。' },
            ],
            plainJp: '登録者数は三千人だけです。あとは寝るだけです。',
            cn: '粉丝数只有 3000 人。（后面接肯定）',
            scene: '也常接动词原形：あとは寝るだけです（接下来只剩睡觉了）',
            note: ['小细节：跟格助词「に」相遇时两种语序都行——「君', { blue: 'にだけ' }, '話します」＝「君', { blue: 'だけに' }, '話します」（只告诉你）。'],
          },
          {
            tag: 'しか ＋ 否定（嫌少）',
            title: '自带“才这么点儿啊”的遗憾',
            accent: 'red',
            sentence: [
              { text: '登録者数', reading: 'とうろくしゃすう' },
              { text: 'は3000' },
              { text: '人', reading: 'にん' },
              { text: 'しか', accent: 'red' },
              { text: 'いない', accent: 'red' },
              { text: 'です。' },
            ],
            plainJp: '登録者数は三千人しかいないです。私は肉しか食べません。',
            cn: '粉丝数才只有 3000 人啊……（嫌少！）',
            scene: '例2：私は肉しか食べません（我只吃肉，别的都不吃）',
            note: ['铁律：', { red: '「しか」后面 100% 必须接否定形式' }, '，否定＋否定翻成“只有/仅仅”。'],
          },
        ],
        rule: ['避坑口诀：', { blue: 'だけ' }, ' 接肯定表客观“只”，', { red: 'しか' }, ' 必配否定表嫌少“才……而已”！'],
      },
    },
    {
      id: 'p11-sec-3',
      num: '03',
      title: '「など」与「でも」：轻松举个例、定个底线',
      block: {
        type: 'items',
        items: [
          {
            label: 'など（……等等）',
            pattern: [{ text: 'A や B など（列举代表，表“之类的”）', accent: 'blue' }],
            example: {
              jp: [
                { text: '机', reading: 'つくえ' },
                { text: 'の' },
                { text: '上', reading: 'うえ' },
                { text: 'に' },
                { text: '本', reading: 'ほん' },
                { text: 'やノート' },
                { text: 'など', accent: 'blue' },
                { text: 'があります。' },
              ],
              plainJp: '机の上に本やノートなどがあります。',
              cn: '桌子上有书和笔记本等等。',
            },
          },
          {
            label: 'でも（随手提议 / 最低限度）',
            pattern: [{ text: '① “……什么的吧”（提议）　② “哪怕……也行”（底线）', accent: 'blue' }],
            notes: [
              ['提议时超好用：「お茶', { blue: 'でも' }, '飲もう」（喝点茶什么的吧——不强迫，喝咖啡也行，给对方留余地！）。'],
              ['最低限度：「それ', { blue: 'でも' }, '大丈夫です」（哪怕那样也没问题）。'],
            ],
            example: {
              jp: [
                { text: 'お' },
                { text: '茶', reading: 'ちゃ' },
                { text: 'でも', accent: 'blue' },
                { text: '飲', reading: 'の' },
                { text: 'もう。／ それ' },
                { text: 'でも', accent: 'blue' },
                { text: '大丈夫', reading: 'だいじょうぶ' },
                { text: 'です。' },
              ],
              plainJp: 'お茶でも飲もう。それでも大丈夫です。',
              cn: '喝杯茶什么的吧。哪怕那样也行。',
            },
          },
        ],
      },
    },
    {
      id: 'p11-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 6 大副助词速查表',
            headers: ['副助词', '核心语义', '搭配 / 情绪特点', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'は', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '主题 / 对比', bold: true, nowrap: true },
                  { text: '可暗含“别的就不一定”的对比' },
                  { text: 'ドイツ語は上手です', jp: true, speakText: '山田さんはドイツ語は上手です。' },
                ],
              },
              {
                cells: [
                  { text: 'も', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '也 / 竟然这么多', bold: true, nowrap: true },
                  { text: '接数量词感叹数量大' },
                  { text: '何万人も見ました', jp: true, speakText: '何万人も僕の動画を見ました。' },
                ],
              },
              {
                cells: [
                  { text: 'だけ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '只 / 只要', bold: true, nowrap: true },
                  { text: '客观陈述；君にだけ＝君だけに' },
                  { text: 'あとは寝るだけです', jp: true, speakText: 'あとは寝るだけです。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'しか…ない', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '才只有……（嫌少）', bold: true, nowrap: true },
                  { text: '句尾 100% 必须配否定！' },
                  { text: '肉しか食べません', jp: true, speakText: '私は肉しか食べません。' },
                ],
              },
              {
                cells: [
                  { text: 'など', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '……等等', bold: true, nowrap: true },
                  { text: '常与「や」搭档举例' },
                  { text: '本やノートなどがある', jp: true, speakText: '机の上に本やノートなどがあります。' },
                ],
              },
              {
                cells: [
                  { text: 'でも', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '……什么的 / 哪怕', bold: true, nowrap: true },
                  { text: '温和举一例提议；最低限度' },
                  { text: 'お茶でも飲もう', jp: true, speakText: 'お茶でも飲もう。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则',
        keyRules: [
          [{ strong: '「しか」决不单飞：' }, '看到「しか」马上找句尾否定（ない / ません），绝不能说 ', { red: '× 肉しか食べます' }, '。'],
          [{ strong: '提议用「でも」显情商：' }, '约朋友说「コーヒーでも飲もう（喝杯咖啡什么的吧）」比直接说「コーヒーを飲もう」委婉舒服得多。'],
        ],
      },
    },
  ],
  nextPreview: 'P12 · 副助词（2）：まで / さえ / こそ / くらい / ほど / ばかり',
};
