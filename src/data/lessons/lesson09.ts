import { LessonHandout } from '../../types';

export const LESSON_09_HANDOUT: LessonHandout = {
  part: 9,
  bvid: 'BV1hK4y1S7hz',
  title: '动词连用形及其用法',
  jpTitle: '動詞の連用形とその使い方',
  intro: [
    '如果说 ',
    { term: '未然形' },
    ' 是“动词变身插座”，那 ',
    { term: '连用形' },
    ' 就是出场率第一的“万能连线头”——日常说的「ます」、把动词直接当名词用、拼出 ',
    { term: '复合动词' },
    '、以及书面 ',
    { term: '中顿' },
    '，全靠它！',
  ],
  agenda: [
    '连用形名词化：动词一变连用形就能直接当名词（+ 移动目的「〜に行く」）',
    '复合动词：两个动词靠连用形拼出新词（書き直す / 咲き誇る）',
    '连用形中顿：比「〜て」更干练的书面句中停顿法',
    '礼貌助动词「ます」：把简体动词秒变敬体（+ 记住它与 て/た 形的关系）',
  ],
  sections: [
    {
      id: 'p9-sec-1',
      num: '01',
      title: '连用形名词：动词变身当名词 & 表示“去干嘛”',
      block: {
        type: 'items',
        items: [
          {
            label: '直接当名词用',
            pattern: [
              { text: '走', reading: 'はし' },
              { text: 'る → ' },
              { text: '走', reading: 'はし' },
              { text: 'り', accent: 'blue' },
              { text: '（跑步 / 跑姿）' },
            ],
            plainPattern: '彼は走りが速い。',
            notes: [
              ['日语里大量常见名词其实就是动词连用形变出来的！比如 休む→休み（休息）、話す→話（话）、泳ぐ→泳ぎ（泳姿）。'],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '走', reading: 'はし' },
                { text: 'り', accent: 'blue' },
                { text: 'が' },
                { text: '速', reading: 'はや' },
                { text: 'い。' },
              ],
              plainJp: '彼は走りが速い。',
              cn: '他跑得很快。（直译：他的奔跑很快）',
            },
          },
          {
            label: '移动目的：连用形 / 名词 ＋ に ＋ 行く・来る',
            pattern: [
              { text: '会いに', accent: 'blue' },
              { text: '行く　／　' },
              { text: '旅行に', accent: 'blue' },
              { text: '行く　／　' },
              { text: '旅行しに', accent: 'blue' },
              { text: '行く' },
            ],
            plainPattern: '京都へ友達に会いに行く。京都へ旅行に行く。京都へ旅行しに行く。',
            notes: [
              ['还记得 P06「に」表目的吗？「に」本来只接名词（旅行に行く），但动词变成连用形（会う→会い、旅行する→旅行し）有了名词资格，就能无缝塞进「〜に行く」里！'],
            ],
            example: {
              jp: [
                { text: '京都', reading: 'きょうと' },
                { text: 'へ' },
                { text: '友達', reading: 'ともだち' },
                { text: 'に' },
                { text: '会', reading: 'あ' },
                { text: 'いに', accent: 'blue' },
                { text: '行', reading: 'い' },
                { text: 'く。' },
              ],
              plainJp: '京都へ友達に会いに行く。',
              cn: '去京都见朋友。',
            },
          },
        ],
      },
    },
    {
      id: 'p9-sec-2',
      num: '02',
      title: '复合动词、书面中顿与礼貌「ます」',
      block: {
        type: 'items',
        items: [
          {
            label: '复合动词（动词1连用形 ＋ 动词2）',
            pattern: [
              { text: '書', reading: 'か' },
              { text: 'き', accent: 'blue' },
              { text: '直', reading: 'なお' },
              { text: 'す　／　' },
              { text: '咲', reading: 'さ' },
              { text: 'き', accent: 'blue' },
              { text: '誇', reading: 'ほこ' },
              { text: 'る' },
            ],
            plainPattern: '書き直す。咲き誇る。',
            notes: [
              [
                '把两个动词拼成 ',
                { term: '复合动词' },
                '：書く（写）＋直す（修改）＝ 書き直す（重写）；咲く（开花）＋誇る（引以为傲）＝ 咲き誇る（盛开怒放）。学会拆前一半连用形，生词量直接翻倍！',
              ],
            ],
          },
          {
            label: '连用形中顿（书面并列）',
            pattern: [
              { text: '新聞を' },
              { text: '読', reading: 'よ' },
              { text: 'み', accent: 'blue' },
              { text: '、私はアニメを見る。' },
            ],
            plainPattern: 'お父さんは新聞を読み、私はアニメを見る。',
            notes: [
              [
                '口语里你常说「読んで、…」，写文章或正式表达时直接用连用形加逗号做 ',
                { term: '中顿' },
                '，画面立刻干练利落。',
              ],
            ],
            example: {
              jp: [
                { text: 'お' },
                { text: '父', reading: 'とう' },
                { text: 'さんは' },
                { text: '新聞', reading: 'しんぶん' },
                { text: 'を' },
                { text: '読', reading: 'よ' },
                { text: 'み', accent: 'blue' },
                { text: '、' },
                { text: '私', reading: 'わたし' },
                { text: 'はアニメを' },
                { text: '見', reading: 'み' },
                { text: 'る。' },
              ],
              plainJp: 'お父さんは新聞を読み、私はアニメを見る。',
              cn: '爸爸看报纸，我看动漫。',
            },
          },
          {
            label: '礼貌助动词「ます」',
            pattern: [
              { text: '连用形 ＋ ' },
              { text: 'ます / ません / ました / ませんでした', accent: 'blue' },
            ],
            plainPattern: '書きます。書きません。書きました。書きませんでした。',
            notes: [
              ['就像名词用「です」变礼貌，动词全部靠「连用形＋ます」变礼貌（敬体）！'],
              ['常见口语教材里叫它“ます形”，其实底层身份就是「动词连用形」，记住原名才能打通上面所有用法。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p9-sec-3',
      num: '03',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、动词连用形四大实战用法速查',
            headers: ['用法', '公式', '代表例句 / 例词'],
            rows: [
              {
                cells: [
                  { text: '连用形名词', bold: true, nowrap: true },
                  { text: '直接变名词 / ＋に行く', accent: 'blue', nowrap: true },
                  { text: '走りが速い ／ 友達に会いに行く', jp: true, speakText: '彼は走りが速い。京都へ友達に会いに行く。' },
                ],
              },
              {
                cells: [
                  { text: '复合动词', bold: true, nowrap: true },
                  { text: 'V1连用形 ＋ V2', accent: 'blue', nowrap: true },
                  { text: '書き直す（重写）／ 咲き誇る（盛开）', jp: true, speakText: '書き直す。咲き誇る。' },
                ],
              },
              {
                cells: [
                  { text: '连用形中顿', bold: true, nowrap: true },
                  { text: 'V连用形、后半句', accent: 'blue', nowrap: true },
                  { text: '父は新聞を読み、私はアニメを見る（书面）', jp: true, speakText: 'お父さんは新聞を読み、私はアニメを見る。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '敬体礼貌', bold: true, nowrap: true },
                  { text: 'V连用形 ＋ ます', accent: 'blue', nowrap: true },
                  { text: '読みます / 食べます / 来(き)ます / します', jp: true, speakText: '読みます。食べます。来ます。します。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、一句贯通秘诀',
        keyRules: [
          [{ strong: '别叫它“ます形”：' }, '「ます形」只是连用形的冰山一角——把名字记成「连用形」，名词化、复合动词、书面中顿、以及后面学的「〜たい」「〜ながら」「〜そうだ(样态)」就全都一脉相通了！'],
          [{ strong: '回顾怎么变连用形：' }, '五段调到 ', { blue: 'イ段' }, '（書く→書き），一段砍掉 ', { blue: 'る' }, '（食べる→食べ），カ变 ', { red: '来る→来(き)' }, '，サ变 ', { red: 'する→し' }, '。'],
        ],
      },
    },
  ],
  nextPreview: 'P10 · 时、体（绝对/相对时态 + 完成/持续/结果/习惯相）',
};
