import { LessonHandout } from '../../types';

export const LESSON_24_HANDOUT: LessonHandout = {
  part: 24,
  bvid: 'BV1hK4y1S7hz',
  title: '接续助词（并列、一般条件、单纯接续）',
  jpTitle: '接続助詞（並立・一般条件・単純接続）',
  intro: [
    '搞定了 ',
    { term: '顺接' },
    ' 和 ',
    { term: '逆接' },
    '，这节把剩下的三大阵营一锅端：',
    { blue: '并列' },
    '（列特征、举例子、叠原因）、',
    { blue: '一般条件' },
    '（一按就出的恒常规律），以及礼貌对话里最爱用的“敲门砖”——',
    { red: '单纯接续' },
    '！',
  ],
  agenda: [
    '并列四连击：「て（で）／てから」「ば（非假设！）」「たり」「し」',
    '避坑重点：为什么「〜てから」不能连续串三个动作？',
    '一般条件「と」：自然规律与机械操作“一……就……”',
    '单纯接续「が」「け(れ)ど(も)」：不表转折，专当对话铺垫缓冲垫！',
  ],
  sections: [
    {
      id: 'p24-sec-1',
      num: '01',
      title: '并列四连击：「て（で）」「ば」「たり」「し」',
      block: {
        type: 'items',
        lead: ['同样是把好几件事摆在一起，4 个助词却各带不同风味：'],
        items: [
          {
            label: '① …て（で）& …てから（连用形＋て；名・形动词干＋で）',
            pattern: [
              { text: '背', reading: 'せ' },
              { text: 'が' },
              { text: '高', reading: 'たか' },
              { text: 'くて', accent: 'blue' },
              { text: '、カッコいい ／ ' },
              { text: '聴', reading: 'き' },
              { text: 'いて', accent: 'blue' },
              { text: '（から）、' },
              { text: '会社', reading: 'かいしゃ' },
              { text: 'へ' },
              { text: '行', reading: 'い' },
              { text: 'きます' },
            ],
            plainPattern: 'あの人は、背が高くて、カッコいいです。毎朝、音楽を聴いて、会社へ行きます。毎朝、音楽を聴いてから、会社へ行きます。',
            notes: [
              [
                { strong: '特征并列：' },
                '「あの人は、背が高くて、カッコいいです。」（那个人又高又帅。——直接 ',
                { term: '中顿' },
                ' 偏书面，加「て」偏口语）',
              ],
              [
                { strong: '微弱先后 vs 强化先后：' },
                '「毎朝、音楽を聴いて、会社へ行きます。」只有较弱时间先后；想强调“先做完 A 再做 B”，加上「から」→「毎朝、音楽を聴いて',
                { blue: 'から' },
                '、会社へ行きます。」',
              ],
            ],
            warning: [
              '加「から」时',
              { red: '不能连续超过两个动作' },
              '！例：「',
              { red: '× 毎朝、音楽を聴いてから、ジョギングをしてから、会社へ行きます。' },
              '」——一句里最多只能用一次「〜てから」！',
            ],
          },
          {
            label: '② …ば（假定形＋ば · 表并列，不是假设！）',
            pattern: [
              { text: '山', reading: 'やま' },
              { text: 'もあ' },
              { text: 'れば', accent: 'blue' },
              { text: '、' },
              { text: '川', reading: 'かわ' },
              { text: 'もある。' },
            ],
            plainPattern: '山もあれば、川もある。',
            notes: [['经典句式「〜も…ば、〜も…」翻译成“既有……也有……”，这里的「ば」纯属并列罗列，跟“如果”毫无关系！']],
          },
          {
            label: '③ …たり（连用形音便＋たり · 副词性质，举例“又…又…”）',
            pattern: [
              { text: 'テレビを' },
              { text: '見', reading: 'み' },
              { text: 'たり', accent: 'blue' },
              { text: '、' },
              { text: '本', reading: 'ほん' },
              { text: 'を' },
              { text: '読', reading: 'よ' },
              { text: 'んだり', accent: 'blue' },
              { text: 'します。' },
            ],
            plainPattern: '寒かったり暑かったり、気温差の激しい毎日ですね。日曜日は、テレビを見たり、本を読んだりします。わからないことは、インターネットで調べたりします。',
            notes: [
              [
                { strong: '状态反复：' },
                '「寒かったり暑かったり、気温差の激しい毎日ですね。」（一会儿冷一会儿热，温差真剧烈啊。）',
              ],
              [
                { strong: '成对列举：' },
                '「日曜日は、テレビを見たり、本を読んだりします。」（周日看看电视、读读书什么的。）',
              ],
              [
                { strong: '单个也能用：' },
                '「わからないことは、インターネットで調べたりします。」（不懂的事会上网查查什么的——举一反三、语气委婉！）',
              ],
            ],
            example: {
              jp: [
                { text: '寒', reading: 'さむ' },
                { text: 'かったり', accent: 'blue' },
                { text: '暑', reading: 'あつ' },
                { text: 'かったり', accent: 'blue' },
                { text: '、' },
                { text: '気温差', reading: 'きおんさ' },
                { text: 'の' },
                { text: '激', reading: 'はげ' },
                { text: 'しい' },
                { text: '毎日', reading: 'まいにち' },
                { text: 'ですね。' },
              ],
              plainJp: '寒かったり暑かったり、気温差の激しい毎日ですね。',
              cn: '一会儿冷一会儿热，真是温差剧烈的日子呢。',
            },
          },
          {
            label: '④ …し（终止形＋し · 单纯并列 & 原因并列）',
            pattern: [
              { text: '優', reading: 'やさ' },
              { text: 'しい' },
              { text: 'し', accent: 'blue' },
              { text: '、カッコいい' },
              { text: 'し', accent: 'blue' },
              { text: '、それに' },
              { text: '教', reading: 'おし' },
              { text: 'え' },
              { text: '方', reading: 'かた' },
              { text: 'も' },
              { text: '上手', reading: 'じょうず' },
              { text: 'です。' },
            ],
            plainPattern: '田中先生は優しいし、カッコいいし、それに教え方も上手です。漢字は多いし、文法は難しいし、私は日本語の勉強があまり好きではありません。',
            notes: [
              [
                { strong: '单纯并列（层层叠 buff）：' },
                '「田中先生は優しいし、カッコいいし、それに教え方も上手です。」（田中老师又温柔，又帅气，而且教得也好。）',
              ],
              [
                { strong: '原因并列（叠多个理由导出结论）：' },
                '「漢字は多いし、文法は難しいし、私は日本語の勉強があまり好きではありません。」（汉字又多，语法又难，所以我不太喜欢学日语。）',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p24-sec-2',
      num: '02',
      title: '一般条件「…と」：恒常不变的“一……就……”',
      block: {
        type: 'items',
        lead: ['接 ', { term: '终止形' }, ' ＋「と」，像物理定律或自动售货机按钮一样——只要触发前项，后项就会稳定、必然地发生：'],
        items: [
          {
            label: '① 自然规律（四季更替、物理现象）',
            pattern: [
              { text: '春', reading: 'はる' },
              { text: 'に' },
              { text: 'なると', accent: 'blue' },
              { text: '、' },
              { text: '桜', reading: 'さくら' },
              { text: 'が' },
              { text: '咲', reading: 'さ' },
              { text: 'きます。' },
            ],
            plainPattern: '春になると、桜が咲きます。',
            notes: [['一到春天，樱花就会盛开。（把水冷却就会结冰，也是同样道理！）']],
          },
          {
            label: '② 机械 / 固定操作结果',
            pattern: [
              { text: 'そのボタンを' },
              { text: '押', reading: 'お' },
              { text: 'すと', accent: 'blue' },
              { text: '、お' },
              { text: '金', reading: 'かね' },
              { text: 'が' },
              { text: '出', reading: 'で' },
              { text: 'ます。' },
            ],
            plainPattern: 'そのボタンを押すと、お金が出ます。',
            notes: [['一按那个按钮，钱就会出来。（指路、说明书、ATM 机指引里的绝对主角！）']],
          },
        ],
      },
    },
    {
      id: 'p24-sec-3',
      num: '03',
      title: '单纯接续「…が」「…け（れ）ど（も）」：日式礼貌缓冲垫',
      block: {
        type: 'items',
        lead: ['千万别看见「が / けれども」就条件反射翻译成“但是”！在日语交际里，它们经常完全没有转折意思，只充当“先轻轻铺垫背景，再引出正题”的润滑剂：'],
        items: [
          {
            label: '① …が（终止形 ＋ が）',
            pattern: [
              { text: 'すみません' },
              { text: 'が', accent: 'blue' },
              { text: '、トイレはどこですか。' },
            ],
            plainPattern: 'すみませんが、トイレはどこですか。',
            notes: [['不好意思打扰一下，请问洗手间在哪里？（不是“虽然对不起但是厕所哪儿”，而是自然地起承转合！）']],
          },
          {
            label: '② …け（れ）ど（も）（终止形 ＋ けれども）',
            pattern: [
              { text: 'レポートのことです' },
              { text: 'けれども', accent: 'blue' },
              { text: '、' },
              { text: '来週', reading: 'らいしゅう' },
              { text: 'の' },
              { text: '月曜日', reading: 'げつようび' },
              { text: 'に' },
              { text: '提出', reading: 'ていしゅつ' },
              { text: 'してください。' },
            ],
            plainPattern: 'レポートのことですけれども、来週の月曜日に提出してください。',
            notes: [['关于报告的事呢，请在下周一提交。（先报话题、留口气缓冲，听起来格外客气周到。）']],
          },
        ],
      },
    },
    {
      id: 'p24-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、并列 / 一般条件 / 单纯接续速查表',
            headers: ['类别', '助词', '接续', '核心功能 & 经典例句'],
            rows: [
              {
                cells: [
                  { text: '并列', bold: true, nowrap: true },
                  { text: '…て（で） / てから', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '连用形＋て；名/形动词干＋で' },
                  { text: '偏口语并列/弱先后；てから 强化先后且限用一次（音楽を聴いてから会社へ行く）', jp: true, speakText: '毎朝、音楽を聴いてから、会社へ行きます。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '并列', bold: true, nowrap: true },
                  { text: '…ば（非假设）', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '假定形 ＋ ば' },
                  { text: '「〜も…ば、〜も…」表“既有…也有…”（山もあれば、川もある）', jp: true, speakText: '山もあれば、川もある。' },
                ],
              },
              {
                cells: [
                  { text: '并列', bold: true, nowrap: true },
                  { text: '…たり', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '连用形(音便) ＋ たり' },
                  { text: '副词性质举例“又…又…”，可成对也可单用（テレビを見たり、本を読んだりします）', jp: true, speakText: '日曜日は、テレビを見たり、本を読んだりします。' },
                ],
              },
              {
                cells: [
                  { text: '并列', bold: true, nowrap: true },
                  { text: '…し', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '终止形 ＋ し' },
                  { text: '单纯并列 / 原因并列，叠多项特征或理由（漢字は多いし、文法は難しいし…）', jp: true, speakText: '漢字は多いし、文法は難しいし、私は日本語の勉強があまり好きではありません。' },
                ],
              },
              {
                cells: [
                  { text: '一般条件', bold: true, nowrap: true },
                  { text: '…と', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '终止形 ＋ と' },
                  { text: '“一…就…”自然规律/机械结果（そのボタンを押すと、お金が出ます）', jp: true, speakText: 'そのボタンを押すと、お金が出ます。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '单纯接续', bold: true, nowrap: true },
                  { text: '…が / け(れ)ど(も)', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '终止形 ＋ が / けれども' },
                  { text: '无转折义，作礼貌开场铺垫（すみませんが… / レポートのことですけれども…）', jp: true, speakText: 'すみませんが、トイレはどこですか。レポートのことですけれども、来週の月曜日に提出してください。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条必记避坑',
        keyRules: [
          [{ strong: '「〜てから」一山不容二虎：' }, '一句里绝不能连挂两个以上「〜てから」（超过两个动作改用「〜て、〜てから」或普通「〜て」）。'],
          [{ strong: '看见「ば / が / けれど」别死译：' }, '「山もあれば、川もある」是并列，「すみませんが…」是铺垫，先看语境别硬翻“如果”或“但是”！'],
          [{ strong: '「〜たり」不只是成对出现：' }, '单用一句「インターネットで調べたりします」也很地道，表示“查查资料什么的（不止这一种做法）”。'],
        ],
      },
    },
  ],
  nextPreview: 'P25 · 接续助词（其他、注意事项）（ながら・つつ・なら・たら & 条件四天王终极对决）',
};
