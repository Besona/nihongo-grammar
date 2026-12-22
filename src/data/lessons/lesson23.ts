import { LessonHandout } from '../../types';

export const LESSON_23_HANDOUT: LessonHandout = {
  part: 23,
  bvid: 'BV1hK4y1S7hz',
  title: '接续助词（逆接）',
  jpTitle: '接続助詞（逆接）',
  intro: [
    '上节顺着来，这节专门“拧着来”——全面拿下 ',
    { term: '逆接' },
    ' 大家族！从霸气硬扛的「就算……也……（うと／うが）」、日常最常用的「が・けれど・のに・ても」，到书面干练的「ながら・つつ」，一课把转折语气按强弱排好队！',
  ],
  agenda: [
    '霸气假定逆接「…と（も）」与「…が」：无论怎样都不动摇（含「〜うと〜まいと」）',
    '日常转折四强：「…が（确定）」「…け(れ)ど(も)」「…のに（委屈意外）」「…ても(でも)」',
    '固定搭配「…て（で）」与高阶转折「…ながら（も）」「…つつ（も）」',
    '全员接续 & 语域（口语 vs 书面）一站式速查整理',
  ],
  sections: [
    {
      id: 'p23-sec-1',
      num: '01',
      title: '霸气让步组：假定逆接「…と（も）」与「…が」',
      block: {
        type: 'items',
        lead: ['语气像拉满护盾：“管你前面发生什么极端状况，老子后半句照干不误！”——先用 ', { term: '推量助动词' }, ' 推一把，再挂上「と（も）」或「が」。'],
        items: [
          {
            label: '① …と（も）的 4 种接续配方',
            pattern: [
              { text: 'V未然形＋(よ)うと(も) · A連用形＋とも／語幹＋かろうと · N/Na語幹＋だろうと（であろうと）' },
            ],
            plainPattern: '何と言われようと、平気だ。値段が高かろうと何だろうと、欲しい物は欲しい。雪だろうと、雨だろうと、試合は行う。',
            notes: [
              [
                { strong: '动词（未然形＋(よ)うと(も)）：' },
                '「何と言われようと、平気だ。」（不管别人怎么说，我都无所谓。）／「たとえどんなに反対されようと、自分のことは自分で決める。」（就算遭到多强烈的反对，自己的事自己决定。）',
              ],
              [
                { strong: '形容词（连用形＋とも / 词干＋かろうと）：' },
                '「値段が高かろうと何だろうと、欲しい物は欲しい。」（不管价格贵还是怎样，想要的东西就是想要。）',
              ],
              [
                { strong: '名词・形容动词（词干＋だろうと / であろうと）：' },
                '「雪だろうと、雨だろうと、試合は行う。」（不管是下雪还是下雨，比赛照常举行。）',
              ],
            ],
            example: {
              jp: [
                { text: 'たとえどんなに' },
                { text: '反対', reading: 'はんたい' },
                { text: 'されようと', accent: 'red' },
                { text: '、' },
                { text: '自分', reading: 'じぶん' },
                { text: 'のことは' },
                { text: '自分', reading: 'じぶん' },
                { text: 'で' },
                { text: '決', reading: 'き' },
                { text: 'める。' },
              ],
              plainJp: 'たとえどんなに反対されようと、自分のことは自分で決める。',
              cn: '就算遭到多么强烈的反对，自己的事情也要自己决定。',
            },
          },
          {
            label: '② 特殊正反夹击：V未然形＋(よ)うと ＋ V终止形＋まいと',
            pattern: [
              { text: '雨', reading: 'あめ' },
              { text: 'が' },
              { text: '降', reading: 'ふ' },
              { text: 'ろうと', accent: 'red' },
              { text: '降', reading: 'ふ' },
              { text: 'るまいと', accent: 'red' },
              { text: '、' },
              { text: '試合', reading: 'しあい' },
              { text: 'は' },
              { text: '行', reading: 'おこな' },
              { text: 'う。' },
            ],
            plainPattern: '雨が降ろうと降るまいと、試合は行う。',
            notes: [['把肯定推量「(よ)うと」和否定推量「まいと」并排夹击，翻译成“不管下不下雨，比赛都照常举行！”。']],
          },
          {
            label: '③ …が（假定逆接）—— 把上面的「と」换成「が」',
            pattern: [
              { text: 'V未然形＋(よ)うが · A語幹＋かろうが · N/Na語幹＋だろうが（であろうが） · (よ)うが〜まいが' },
            ],
            plainPattern: '何と言われようが、平気だ。雨が降ろうが降るまいが、試合は行う。',
            notes: [
              ['接续与意义几乎是「…と」的镜像兄弟（注意形容词接「が」只用 ', { blue: '词干＋かろうが' }, '，不用「くが」）。'],
              ['同样有正反夹击版：', { red: '动词未然形＋(よ)うが＋动词终止形＋まいが' }, '（语气比「と」更直白强硬）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p23-sec-2',
      num: '02',
      title: '日常高频转折四强：「が」「けれど」「のに」「ても」',
      block: {
        type: 'items',
        lead: ['聊天、写作每天都在用的 4 位主力，记住谁带“情绪吐槽”、谁偏口语、谁能通吃假定与确定：'],
        items: [
          {
            label: '① …が（确定逆接）—— 终止形 ＋ が',
            pattern: [
              { text: '一生懸命', reading: 'いっしょうけんめい' },
              { text: '努力', reading: 'どりょく' },
              { text: 'しました' },
              { text: 'が', accent: 'blue' },
              { text: '、' },
              { text: '失敗', reading: 'しっぱい' },
              { text: 'しました。' },
            ],
            plainPattern: '一生懸命努力しましたが、失敗しました。',
            notes: [['最标准、客观平实的转折“虽然……但是……”，口语书面通吃（可接普通体，也可接敬体「しましたが」）。']],
          },
          {
            label: '② …け（れ）ど（も）（确定逆接）—— 终止形 ＋ けれども',
            pattern: [
              { text: '眠', reading: 'ねむ' },
              { text: 'い' },
              { text: 'けれど', accent: 'blue' },
              { text: '、' },
              { text: '勉強', reading: 'べんきょう' },
              { text: 'します。' },
            ],
            plainPattern: '眠いけれど、勉強します。',
            notes: [['主要在', { blue: '口语' }, '中使用！括号里的字可以越省越随便：けれども（最郑重）→ けれど → けども → けど（最口语）。']],
          },
          {
            label: '③ …のに（确定逆接 · 带委屈/意外）—— 连体形＋のに；名词＋な＋のに',
            pattern: [
              { text: '何度', reading: 'なんど' },
              { text: 'も' },
              { text: '練習', reading: 'れんしゅう' },
              { text: 'した' },
              { text: 'のに', accent: 'red' },
              { text: '、' },
              { text: '試合', reading: 'しあい' },
              { text: 'で' },
              { text: '負', reading: 'ま' },
              { text: 'けた。' },
            ],
            plainPattern: '何度も練習したのに、試合で負けた。',
            notes: [
              ['自带满满的“明明……却居然……”（遗憾、吃惊、埋怨）情绪！'],
              [{ red: '接续提醒：' }, '和上节「ので」一样接 ', { term: '连体形' }, '，名词和形容动词后面必须加「', { red: 'な' }, '」（例：静かなのに / 日曜日なのに）。'],
            ],
          },
          {
            label: '④ …ても（でも）—— 连用形＋ても；名・形动词干＋でも',
            pattern: [
              { text: 'つらく' },
              { text: 'ても', accent: 'blue' },
              { text: '、' },
              { text: '我慢', reading: 'がまん' },
              { text: 'しよう。 ／ ' },
              { text: '何度', reading: 'なんど' },
              { text: '見', reading: 'み' },
              { text: 'ても', accent: 'red' },
              { text: '、' },
              { text: '飽', reading: 'あ' },
              { text: 'きない。' },
            ],
            plainPattern: 'つらくても、我慢しよう。何度見ても、飽きない。',
            notes: [
              [{ strong: '假定逆接：' }, '「つらくても、我慢しよう。」（就算辛苦，也忍一忍吧。）'],
              [{ strong: '确定逆接：' }, '「何度見ても、飽きない。」（无论看多少次，都不会厌倦。——既成规律/亲身体验）'],
            ],
          },
        ],
      },
    },
    {
      id: 'p23-sec-3',
      num: '03',
      title: '固定搭配「て（で）」与高阶转折「ながら（も）」「つつ（も）」',
      block: {
        type: 'items',
        lead: ['最后这三位各有专长：一个靠固定搭配，另两个则是一对“口语 vs 书面”双胞胎：'],
        items: [
          {
            label: '① …て（で）（确定逆接 · 仅限固定搭配/语境）',
            pattern: [
              { text: '知', reading: 'し' },
              { text: 'って' },
              { text: 'いて', accent: 'blue' },
              { text: '知', reading: 'し' },
              { text: 'らないふりをする。' },
            ],
            plainPattern: '知っていて知らないふりをする。',
            notes: [['连用形＋て / 名・形动词干＋で。「明明知道却假装不知道」——平时「て」主要表顺接或并列，只有在这类前后语义鲜明反差的固定语境里才读出逆接味。']],
          },
          {
            label: '② …ながら（も）（确定逆接 · 口语常见）',
            pattern: [
              { text: '40' },
              { text: '度', reading: 'ど' },
              { text: 'の' },
              { text: '熱', reading: 'ねつ' },
              { text: 'があり' },
              { text: 'ながら', accent: 'blue' },
              { text: '、' },
              { text: '学校', reading: 'がっこう' },
              { text: 'へ' },
              { text: '来', reading: 'き' },
              { text: 'た。' },
            ],
            plainPattern: '40度の熱がありながら、学校へ来た。残念ながら、現実は残酷だ。',
            notes: [
              [
                { strong: '三路接续记牢：' },
                '动词',
                { blue: '连用形' },
                '＋ながら；形容词',
                { blue: '终止形' },
                '＋ながら；名词/形容动词',
                { blue: '词干' },
                '＋ながら！',
              ],
              ['经典高频句：', { blue: '残念ながら、現実は残酷だ。' }, '（虽然很遗憾，但现实就是残酷的。）'],
            ],
            example: {
              jp: [
                { text: '残念', reading: 'ざんねん' },
                { text: 'ながら', accent: 'blue' },
                { text: '、' },
                { text: '現実', reading: 'げんじつ' },
                { text: 'は' },
                { text: '残酷', reading: 'ざんこく' },
                { text: 'だ。' },
              ],
              plainJp: '残念ながら、現実は残酷だ。',
              cn: '虽然很遗憾，但现实是残酷的。',
            },
          },
          {
            label: '③ …つつ（も）（确定逆接 · 书面语常见）',
            pattern: [
              { text: '40' },
              { text: '度', reading: 'ど' },
              { text: 'の' },
              { text: '熱', reading: 'ねつ' },
              { text: 'があり' },
              { text: 'つつ', accent: 'red' },
              { text: '、' },
              { text: '学校', reading: 'がっこう' },
              { text: 'へ' },
              { text: '来', reading: 'き' },
              { text: 'た。' },
            ],
            plainPattern: '40度の熱がありつつ、学校へ来た。',
            notes: [['只接 ', { red: '动词连用形 ＋ つつ（も）' }, '！意思和「ながら（も）」几乎一致，但文风更偏书面、雅致。']],
          },
        ],
      },
    },
    {
      id: 'p23-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、逆接接续助词全员速查表',
            headers: ['助词', '性质', '接续方式', '语域 / 语气亮点'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '…と（も） / …が（假定）', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '假定逆接', nowrap: true },
                  { text: 'V(よ)う / Aかろう(くとも) / N・Naだろう(であろう) ＋ と/が；V(よ)う〜Vまい＋と/が' },
                  { text: '强硬让步“不管……都……”（何と言われようと平気だ）' },
                ],
              },
              {
                cells: [
                  { text: '…が（确定）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '确定逆接', nowrap: true },
                  { text: '终止形 ＋ が' },
                  { text: '中性通用，口语书面皆可（努力しましたが、失敗しました）' },
                ],
              },
              {
                cells: [
                  { text: '…け（れ）ど（も）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '确定逆接', nowrap: true },
                  { text: '终止形 ＋ けれども' },
                  { text: '主要口语使用，可缩略为 けれど / けど（眠いけれど、勉強します）' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '…のに', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '确定逆接', nowrap: true },
                  { text: '连体形 ＋ のに（N/Na＋な＋のに）' },
                  { text: '强烈意外/不满/遗憾“明明……却……”（練習したのに負けた）' },
                ],
              },
              {
                cells: [
                  { text: '…ても（でも）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '假定 / 确定', nowrap: true },
                  { text: '连用形＋ても；名・形动词干＋でも' },
                  { text: '假定“就算…也…” & 确定“无论多少次都…”（つらくても / 何度見ても）' },
                ],
              },
              {
                cells: [
                  { text: '…て（で）', jp: true, bold: true, nowrap: true },
                  { text: '确定逆接', nowrap: true },
                  { text: '连用形＋て；名・形动词干＋で' },
                  { text: '仅限固定搭配/语境（知っていて知らないふりをする）' },
                ],
              },
              {
                cells: [
                  { text: '…ながら（も）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '确定逆接', nowrap: true },
                  { text: 'V连用 / A终止 / N・Na词干 ＋ ながら' },
                  { text: '口语常见“虽然……却……”（熱がありながら / 残念ながら）' },
                ],
              },
              {
                cells: [
                  { text: '…つつ（も）', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '确定逆接', nowrap: true },
                  { text: '动词连用形 ＋ つつ（も）' },
                  { text: '书面语常见，只接动词！（40度の熱がありつつ、学校へ来た）' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条必考避坑',
        keyRules: [
          [{ strong: '「のに」和「ので」是连体形双胞胎：' }, '接名词和形容动词时，必须加「', { red: 'な' }, '」（静か', { red: 'な' }, 'のに / 休日', { red: 'な' }, 'のに），绝不加「だ」！'],
          [{ strong: '「ながら」能接四类词，「つつ」只接动词：' }, '可以说「残念ながら（形动词干＋ながら）」，但绝不能说「× 残念つつ」！'],
          [{ strong: '「〜うと〜まいと」正反打包：' }, '「降ろうと降るまいと」里前用未然形＋(よ)う，后用终止形＋まい，表“不管做不做都一样”。'],
        ],
      },
    },
  ],
  nextPreview: 'P24 · 接续助词（并列、一般条件、单纯接续）（て / ば / たり / し / と / が / けれど）',
};
