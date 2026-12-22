import { LessonHandout } from '../../types';

export const LESSON_13_HANDOUT: LessonHandout = {
  part: 13,
  bvid: 'BV1hK4y1S7hz',
  title: '补助动词',
  jpTitle: '補助動詞（て形＋语法插件）',
  intro: [
    '「いる（在）」「おく（放）」「みる（看）」「いく（去）」本来各有实在意思，但一旦接在其他动词的 ',
    { blue: 'て形' },
    ' 后面，就立刻甩掉本义、转行兼职当 ',
    { term: '补助动词' },
    '（书写时通常写成平假名）！记住这 6 组插件，你的日语立马地道一大截。',
  ],
  agenda: [
    '黄金对比：「ている（自然状态/进行）」vs「てある（有人故意做完并留着结果）」',
    '提前备好「ておく」与 彻底/遗憾/决心「てしまう」',
    '「てみる（试试看）」vs「てみせる（做给你看！）」',
    '时间与空间箭头：「ていく」vs「てくる」+ 请求「てください」',
  ],
  sections: [
    {
      id: 'p13-sec-1',
      num: '01',
      title: '「ている」vs「てある」：无意志状态 vs 有人刻意留下的结果',
      block: {
        type: 'contrast',
        lead: ['看这句日语初学者最爱混的双胞胎——同样是“窗户开着”，背后有没有“人的意图”全靠它区分：'],
        columns: [
          {
            tag: '自动词 ＋ ている',
            title: '客观描述眼前状态（不管谁开的）',
            accent: 'blue',
            sentence: [
              { text: '窓', reading: 'まど' },
              { text: 'が' },
              { text: '開', reading: 'あ' },
              { text: 'いている', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '窓が開いている。',
            cn: '窗户开着呢。',
            scene: '搭配自动词「開く」（无意志）',
            note: ['只汇报眼前画面：“我一看，窗子是开的”（可能是风吹开的，也不管是谁开的）。另外搭他动词「本を読んでいる」则表正在进行。'],
          },
          {
            tag: '他动词 ＋ てある',
            title: '有人为了某种目的特意开着',
            accent: 'red',
            sentence: [
              { text: '窓', reading: 'まど' },
              { text: 'が' },
              { text: '開', reading: 'あ' },
              { text: 'けてある', accent: 'red' },
              { text: '。' },
            ],
            plainJp: '窓が開けてある。',
            cn: '窗户（特意）打开着呢。',
            scene: '搭配他动词「開ける」（有意志行为的结果留存）',
            note: ['自带“有人为了通风特意把它打开并保持开着”的意图！注意原宾语「窓を」常改用「', { red: 'が' }, '」标出。'],
          },
        ],
        rule: ['一眼秒判：', { blue: '自动词＋ている' }, '＝客观状态；', { red: '他动词＋てある' }, '＝有人刻意做好并保留状态！'],
      },
    },
    {
      id: 'p13-sec-2',
      num: '02',
      title: '「ておく」「てしまう」「てみる / てみせる」',
      block: {
        type: 'items',
        items: [
          {
            label: 'ておく（提前准备好）',
            pattern: [{ text: '为了接下来的事，事先做好某准备', accent: 'blue' }],
            notes: [['口语里「ておく」常缩读成「とく」（復習しとく）。']],
            example: {
              jp: [
                { text: '授業', reading: 'じゅぎょう' },
                { text: 'の' },
                { text: '前', reading: 'まえ' },
                { text: 'に、' },
                { text: '復習', reading: 'ふくしゅう' },
                { text: 'しておきました', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '授業の前に、復習しておきました。',
              cn: '上课前，已经提前复习好了。',
            },
          },
          {
            label: 'てしまう（彻底完成 / 遗憾 / 决心）',
            pattern: [{ text: '① 全做完　② 惨了/遗憾　③ 干脆利落决心', accent: 'red' }],
            notes: [
              [{ strong: '① 彻底完成：' }, 'ご飯は全部食べてしまった（饭全都吃光了）。'],
              [{ strong: '② 遗憾懊恼（最高频！）：' }, '電車に傘を忘れてしまいました（惨了，把伞忘在电车上了！）。'],
              [{ strong: '③ 干脆决心：' }, '夕ご飯は毎日四時に食べてしまいます（晚饭每天四点就干脆吃完了）。口语常缩读成「ちゃう / じゃう」。'],
            ],
            example: {
              jp: [
                { text: '電車', reading: 'でんしゃ' },
                { text: 'に' },
                { text: '傘', reading: 'かさ' },
                { text: 'を' },
                { text: '忘', reading: 'わす' },
                { text: 'れてしまいました', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '電車に傘を忘れてしまいました。ご飯は全部食べてしまった。',
              cn: '（不小心）把伞忘在电车上了。',
            },
          },
          {
            label: 'てみる vs てみせる',
            pattern: [
              { text: '着てみる', accent: 'blue' },
              { text: '（试试看）　vs　' },
              { text: '成功してみせる', accent: 'red' },
              { text: '（做给你看！）' },
            ],
            plainPattern: '着てみます。絶対に成功してみせます！',
            notes: [
              ['「てみる」＝ 试一试看结果（着てみます 试穿一下）；「てみせる」＝ 拍胸脯立 flag、充满决心地说“一定做给你看”！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p13-sec-3',
      num: '03',
      title: '「ていく」vs「てくる」& 礼貌请求「てください」',
      block: {
        type: 'items',
        lead: ['「ていく（去）」和「てくる（来）」永远以', { blue: '“说话人此刻的位置 / 此刻的时间”' }, '为原点画箭头：'],
        items: [
          {
            label: '空间方位（远去 vs 靠近）',
            pattern: [
              { text: '飛んでいった', accent: 'blue' },
              { text: '（由近到远）　vs　' },
              { text: '飛んできた', accent: 'red' },
              { text: '（由远到近）' },
            ],
            plainPattern: '鳥が飛んでいった。鳥が飛んできた。',
            notes: [['鸟朝远处飞走 → 飛んでいった；鸟朝我这边飞过来 → 飛んできた。']],
          },
          {
            label: '时间轴 & 抽象延续',
            pattern: [
              { text: '過去 → 現在（てくる）　｜　現在 → 将来（ていく）', accent: 'blue' },
            ],
            plainPattern: 'どんどん熱くなってきた。どんどん熱くなっていく。',
            notes: [
              ['「どんどん熱くなってきた」（从刚才到现在越来越热了）vs「どんどん熱くなっていく」（从现在往后会越来越热）。'],
              ['抽象持续：日本語を6年間教えてきました（过去6年一直教到现在）｜ これから教えていきます（今后继续教下去）。'],
            ],
            example: {
              jp: [
                { text: '日本語', reading: 'にほんご' },
                { text: 'を6' },
                { text: '年間', reading: 'ねんかん' },
                { text: '教', reading: 'おし' },
                { text: 'えてきました', accent: 'red' },
                { text: '。これから' },
                { text: '教', reading: 'おし' },
                { text: 'えていきます', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '日本語を六年間教えてきました。これから教えていきます。',
              cn: '我已经教了 6 年日语。今后也会继续教下去。',
            },
          },
          {
            label: 'てくださる（请……）',
            pattern: [{ text: 'ちょっと待ってください', accent: 'blue' }],
            plainPattern: 'ちょっと待ってください。',
            notes: [['熟悉的「〜てください（请……）」本质就是补助动词「くださる」的命令形「ください」——下节课授受关系会讲它的家族！']],
          },
        ],
      },
    },
    {
      id: 'p13-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、核心补助动词速查表（全部接「动词て形」后）',
            headers: ['补助动词', '核心含义', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜ている', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '正在进行 / 自动词客观状态' },
                  { text: '本を読んでいる / 窓が開いている', jp: true, speakText: '窓が開いている。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜てある', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '他动词有意志行为的结果留存' },
                  { text: '窓が開けてある（特意开着）', jp: true, speakText: '窓が開けてある。' },
                ],
              },
              {
                cells: [
                  { text: '〜ておく', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '事先准备好（口语：とく）' },
                  { text: '授業の前に復習しておきました', jp: true, speakText: '授業の前に、復習しておきました。' },
                ],
              },
              {
                cells: [
                  { text: '〜てしまう', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '彻底完成 / 遗憾懊恼 / 决心（口语：ちゃう）' },
                  { text: '電車に傘を忘れてしまいました', jp: true, speakText: '電車に傘を忘れてしまいました。' },
                ],
              },
              {
                cells: [
                  { text: '〜てみる / みせる', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '尝试试试看 / 充满决心做给你看' },
                  { text: '着てみます / 絶対に成功してみせます', jp: true, speakText: '絶対に成功してみせます！' },
                ],
              },
              {
                cells: [
                  { text: '〜てくる / いく', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '过去→现在、由远及近 / 现在→将来、由近及远' },
                  { text: '熱くなってきた / 熱くなっていく', jp: true, speakText: 'どんどん熱くなってきた。' },
                ],
              },
              {
                cells: [
                  { text: '〜てください', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '礼貌请求“请……”' },
                  { text: 'ちょっと待ってください', jp: true, speakText: 'ちょっと待ってください。', nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则',
        keyRules: [
          [{ strong: '写平假名不写汉字：' }, '作 ', { term: '补助动词' }, ' 时已经失去原意，习惯写成平假名（× 食べて見る → ○ 食べてみる）。'],
          [{ strong: '画好时间箭头：' }, '一路走到现在用 ', { red: 'てくる' }, '，从现在迈向未来用 ', { blue: 'ていく' }, '，永远别搞反！'],
        ],
      },
    },
  ],
  nextPreview: 'P14 · 授受关系（あげる / もらう / くれる 的内外视角与敬语）',
};
