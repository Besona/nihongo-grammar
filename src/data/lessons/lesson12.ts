import { LessonHandout } from '../../types';

export const LESSON_12_HANDOUT: LessonHandout = {
  part: 12,
  bvid: 'BV1hK4y1S7hz',
  title: '副助词（2）',
  jpTitle: '副助詞（2）：まで・さえ・こそ・くらい・ほど・ばかり',
  intro: [
    '这节课把剩下的 6 位进阶 ',
    { term: '副助词' },
    ' 全部拿下——从“连……都”的 ',
    { blue: 'まで / さえ' },
    '、“才是”的 ',
    { blue: 'こそ' },
    '，到衡量大约与极限程度的 ',
    { blue: 'くらい / ほど' },
    '，以及自带吐槽味的 ',
    { red: 'ばかり' },
    '！',
  ],
  agenda: [
    '“连……都”两兄弟：「まで（范围扩大/变化程度）」vs「さえ（本不该出现也出现了）」',
    '霸气强调「こそ」（“……才是！”）',
    '程度与大约：「くらい / ぐらい」vs「ほど」（+ 否定比较「去年ほど寒くない」）',
    '“全是 / 光是”：「ばかり」（限定 + 不满吐槽「嘘ばっかり！」）',
  ],
  sections: [
    {
      id: 'p12-sec-1',
      num: '01',
      title: '「まで」「さえ」「こそ」：连……都 & ……才是！',
      block: {
        type: 'items',
        items: [
          {
            label: 'まで（连……都 / 到……地步）',
            pattern: [{ text: '① 范围扩大“连…都”　② 变化程度“到了…的地步”', accent: 'blue' }],
            notes: [
              ['注意跨界身份：「まで」在 P06 里是 ', { term: '格助词' }, '（表终点“直到家”），在这里摇身一变当 ', { term: '副助词' }, '（表“甚至连……”）！'],
              ['变化程度：日本語を勉強し、留学生試験に合格する', { blue: 'まで' }, 'になりました（学日语学到了能通过留考的程度）。'],
            ],
            example: {
              jp: [
                { text: '佐藤', reading: 'さとう' },
                { text: 'さんや' },
                { text: '田中', reading: 'たなか' },
                { text: 'さんが' },
                { text: '来', reading: 'き' },
                { text: 'ました。' },
                { text: '山田', reading: 'やまだ' },
                { text: 'さん' },
                { text: 'まで', accent: 'blue' },
                { text: '来', reading: 'き' },
                { text: 'ました。' },
              ],
              plainJp: '佐藤さんや田中さんが来ました。山田さんまで来ました。',
              cn: '佐藤和田中来了，竟然连山田也来了！（前面人来得够多了，范围又往外扩了一圈）',
            },
          },
          {
            label: 'さえ（本不该出现也出现了）',
            pattern: [{ text: '连最不可能/最基本的那位也……', accent: 'red' }],
            notes: [
              ['对比「まで」：「山田さん', { blue: 'まで' }, '来ました」强调人数越扩越大，居然扩到了山田；「山田さん', { red: 'さえ' }, '来ました」则带“平时压根不可能来的山田居然也破天荒来了！”的意外感。'],
            ],
            example: {
              jp: [
                { text: '山田', reading: 'やまだ' },
                { text: 'さん' },
                { text: 'さえ', accent: 'red' },
                { text: '来', reading: 'き' },
                { text: 'ました。' },
              ],
              plainJp: '佐藤さんや田中さんが来ました。山田さんさえ来ました。',
              cn: '连（平时绝不会来的）山田竟然都来了！',
            },
          },
          {
            label: 'こそ（……才是！）',
            pattern: [{ text: '强烈强调唯一对象（中二台词最爱）', accent: 'blue' }],
            example: {
              jp: [
                { text: '俺様', reading: 'おれさま' },
                { text: 'こそ', accent: 'blue' },
                { text: 'が' },
                { text: '神', reading: 'かみ' },
                { text: 'だ。' },
              ],
              plainJp: '俺様こそが神だ。',
              cn: '本大爷才是神！（小昊子课堂灵魂例句；日常高频：こちらこそ 彼此彼此/我才要感谢您）',
            },
          },
        ],
      },
    },
    {
      id: 'p12-sec-2',
      num: '02',
      title: '「くらい / ぐらい」vs「ほど」：大约、比较与极限程度',
      block: {
        type: 'items',
        items: [
          {
            label: 'くらい / ぐらい（左右 / 这种程度）',
            pattern: [{ text: '① 大约数量　② 大约程度（常带“这点小事”味）', accent: 'blue' }],
            notes: [['「くらい」和「ぐらい」意思几乎一样，口语里接名词后常浊化成「ぐらい」。']],
            example: {
              jp: [
                { text: '10' },
                { text: '人', reading: 'にん' },
                { text: 'くらい', accent: 'blue' },
                { text: '来', reading: 'き' },
                { text: 'ました。／ その' },
                { text: 'くらい', accent: 'blue' },
                { text: 'のことは' },
                { text: '自分', reading: 'じぶん' },
                { text: 'でできます。' },
              ],
              plainJp: '十人くらい来ました。そのくらいのことは自分でできます。',
              cn: '大约来了 10 个人。那种程度的小事我自己就能搞定。',
            },
          },
          {
            label: 'ほど（左右 / 否定比较 / 极限程度）',
            pattern: [{ text: '① 5分ほど　② AはBほど〜ない（不如）　③ 死ぬほど（极限！）', accent: 'blue' }],
            notes: [
              [{ strong: '① 左右（比くらい稍正式）：' }, '5分', { blue: 'ほど' }, '待ちます（等 5 分钟左右）。'],
              [{ strong: '② 否定比较基准（超高频必考！）：' }, '今年の冬は去年', { blue: 'ほど' }, '寒くない（今年冬天', { strong: '不如' }, '去年冷）。'],
              [{ strong: '③ 一般 vs 极限程度：' }, '一般程度两者都能用（泣きたいくらい／ほど感動した 感动得想哭）；', { red: '夸张到极限必须用「ほど」' }, '——「死ぬ', { red: 'ほど' }, '疲れた」（累得要死）！'],
            ],
            example: {
              jp: [
                { text: '今年', reading: 'ことし' },
                { text: 'の' },
                { text: '冬', reading: 'ふゆ' },
                { text: 'は' },
                { text: '去年', reading: 'きょねん' },
                { text: 'ほど', accent: 'blue' },
                { text: '寒', reading: 'さむ' },
                { text: 'くない。／ ' },
                { text: '死', reading: 'し' },
                { text: 'ぬ' },
                { text: 'ほど', accent: 'red' },
                { text: '疲', reading: 'つか' },
                { text: 'れた。' },
              ],
              plainJp: '今年の冬は去年ほど寒くない。死ぬほど疲れた。',
              cn: '今年冬天没去年那么冷。累得要命。',
            },
          },
        ],
      },
    },
    {
      id: 'p12-sec-3',
      num: '03',
      title: '「ばかり」（口语：ばっかり）—— 全是…… / 净是……',
      block: {
        type: 'items',
        items: [
          {
            label: '全是（偏负面吐槽 / 嫌单一）',
            pattern: [{ text: '肉ばかり食べる　／　嘘ばっかり！', accent: 'red' }],
            plainPattern: '肉ばかり食べる。嘘ばっかり！',
            notes: [
              ['和「だけ（只）」不同，「ばかり」强调“满眼全是这个、老是干同一件事”，经常自带挑食、嫌弃或生气的吐槽情绪！'],
            ],
            example: {
              jp: [
                { text: '肉', reading: 'にく' },
                { text: 'ばかり', accent: 'red' },
                { text: '食', reading: 'た' },
                { text: 'べる。／ ' },
                { text: '嘘', reading: 'うそ' },
                { text: 'ばっかり', accent: 'red' },
                { text: '！' },
              ],
              plainJp: '肉ばかり食べる。嘘ばっかり！',
              cn: '光吃肉（不吃菜）！净胡说八道！',
            },
          },
        ],
      },
    },
    {
      id: 'p12-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 6 大副助词速查表',
            headers: ['副助词', '核心语义', '关键区别 / 场景', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'まで', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '连……都 / 到了…地步', bold: true, nowrap: true },
                  { text: '范围往外扩；变化到达某程度' },
                  { text: '山田さんまで来ました', jp: true, speakText: '山田さんまで来ました。' },
                ],
              },
              {
                cells: [
                  { text: 'さえ', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '连（最不该的）也', bold: true, nowrap: true },
                  { text: '突出意外性：本不该出现却出现了' },
                  { text: '山田さんさえ来ました', jp: true, speakText: '山田さんさえ来ました。' },
                ],
              },
              {
                cells: [
                  { text: 'こそ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '……才是！', bold: true, nowrap: true },
                  { text: '强烈凸显唯一对象' },
                  { text: '俺様こそが神だ', jp: true, speakText: '俺様こそが神だ。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'くらい/ぐらい', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '左右 / 这种程度', bold: true, nowrap: true },
                  { text: '约数、偏轻的程度（这点小事）' },
                  { text: '10人くらい来ました', jp: true, speakText: '十人くらい来ました。', nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'ほど', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '左右 / 不如 / 极限', bold: true, nowrap: true },
                  { text: 'AはBほど〜ない；夸张极限（死ぬほど）' },
                  { text: '去年ほど寒くない', jp: true, speakText: '今年の冬は去年ほど寒くない。' },
                ],
              },
              {
                cells: [
                  { text: 'ばかり', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '净是 / 光是', bold: true, nowrap: true },
                  { text: '全是同一类，常带不满吐槽（口语ばっかり）' },
                  { text: '肉ばかり食べる / 嘘ばっかり', jp: true, speakText: '肉ばかり食べる。嘘ばっかり！' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、两句记忆口诀',
        keyRules: [
          [{ strong: '「くらい」看轻，「ほど」看重：' }, '说“这点小事”用 ', { blue: 'くらい' }, '，说“累得要死 / 不如去年冷”用 ', { red: 'ほど' }, '。'],
          [{ strong: '「だけ / しか / ばかり」三胞胎：' }, '「だけ」客观说只，「しか…ない」嫌太少，「ばかり」嫌太单一/满眼全是。'],
        ],
        takeaway: ['知识网延伸：更多书面/高级副助词将在 P81《副助词（3）》与 P70–73《复合副助词》继续扩展。'],
      },
    },
  ],
  nextPreview: 'P13 · 补助动词（ている / てある / ておく / てしまう / てみる / ていく・くる）',
};
