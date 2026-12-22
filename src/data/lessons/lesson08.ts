import { LessonHandout } from '../../types';

export const LESSON_08_HANDOUT: LessonHandout = {
  part: 8,
  bvid: 'BV1hK4y1S7hz',
  title: '动词未然形及其用法',
  jpTitle: '動詞の未然形とその使い方',
  intro: [
    'P05 里我们说动词的 6 个活用形就像“通用插座”。这节课专门把 ',
    { term: '未然形' },
    ' 这个超级插座插满——日语最核心的 5 大动词变身（否定、',
    { term: '可能态' },
    '、',
    { term: '被动' },
    '、',
    { term: '使役' },
    '、意志）全从这里出发！',
  ],
  agenda: [
    '① 否定：未然形（ア段）＋ 打消助动词「ない」',
    '② 可能态：未然形 ＋ れる / られる（五段约音 + サ变「できる」）',
    '③ 被动态：未然形 ＋ れる / られる（含日语特有的“受害被动”）',
    '④ 使役态（せる / させる）与 ⑤ 意志推量（オ段未然形 ＋ う / よう）',
  ],
  sections: [
    {
      id: 'p8-sec-1',
      num: '01',
      title: '否定（不……）与可能态（能……）',
      block: {
        type: 'items',
        items: [
          {
            label: '① 否定（未然形 ＋ ない）',
            pattern: [
              { text: '行かない', accent: 'blue' },
              { text: ' · 起きない · ' },
              { text: '来', reading: 'こ' },
              { text: 'ない · しない' },
            ],
            plainPattern: '行かない。起きない。来ない。しない。',
            notes: [
              [
                '五段动词用 ',
                { blue: 'ア段未然形' },
                ' ＋ ',
                { term: '打消助动词' },
                '「ない」（注意 わ行 買う → 買わない，カ变 来る → 来(こ)ない）。',
              ],
            ],
          },
          {
            label: '② 可能态（能 / 会做某事）',
            pattern: [
              { text: '行ける', accent: 'blue' },
              { text: ' · 起きられる · ' },
              { text: '来', reading: 'こ' },
              { text: 'られる · ' },
              { text: 'できる', accent: 'red' },
            ],
            plainPattern: '行ける。起きられる。来られる。できる。',
            notes: [
              [
                { strong: '五段约音秘诀：' },
                '本是「行か＋れる」，「か＋れ」念快约音成「け」→ 直接把尾巴调到 ',
                { blue: 'エ段＋る' },
                ' 就行（行く→行ける、話す→話せる）！',
              ],
              ['一段/カ变接「られる」（起きられる / 来られる）；サ变动词「する」有专属特例，直接换成「', { red: 'できる' }, '」！'],
            ],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は' },
                { text: '日本語', reading: 'にほんご' },
                { text: 'が', accent: 'blue' },
                { text: '話', reading: 'はな' },
                { text: 'せる', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '私は日本語が話せる。',
              cn: '我会说日语。（能力对象常配合格助词「が」！）',
            },
          },
        ],
      },
    },
    {
      id: 'p8-sec-2',
      num: '02',
      title: '被动态（被……）—— 特别留意日语“倒霉被动”',
      block: {
        type: 'items',
        lead: ['接法：五段用ア段未然形＋「', { blue: 'れる' }, '」，一段/カ变＋「', { blue: 'られる' }, '」，サ变用未然形「さ」＋「れる」→「', { red: 'される' }, '」。'],
        items: [
          {
            label: '直接被动 & 作品/建造',
            pattern: [
              { text: '行かれる', accent: 'blue' },
              { text: ' · 起きられる · 来られる · ' },
              { text: 'される', accent: 'red' },
            ],
            plainPattern: '私は先生に叱られる。この橋は十年前に建てられた。',
            notes: [
              ['动作发出者一般用「に」（先生に叱られる 被老师批评）；发明/创作/写作的作者常用「によって」（魯迅によって書かれた 由鲁迅所写）。'],
              ['建房子/修桥不强调具体谁建的，直接物作主语：この橋は十年前に建てられた（这座桥建于十年前）。'],
            ],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は' },
                { text: '先生', reading: 'せんせい' },
                { text: 'に', accent: 'blue' },
                { text: '叱', reading: 'しか' },
                { text: 'られる', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '私は先生に叱られる。この作品は魯迅によって書かれた。',
              cn: '我被老师批评。（例2：这部作品由鲁迅所写）',
            },
          },
          {
            label: '日语特色：受害被动',
            pattern: [
              { text: '足', reading: 'あし' },
              { text: 'を' },
              { text: '踏', reading: 'ふ' },
              { text: 'まれる', accent: 'red' },
              { text: '　／　' },
              { text: '父', reading: 'ちち' },
              { text: 'に' },
              { text: '死', reading: 'し' },
              { text: 'なれた', accent: 'red' },
            ],
            plainPattern: '私は電車で隣の人に足を踏まれる。父に死なれた。',
            notes: [
              [
                '这就是日语大名鼎鼎的 ',
                { term: '受害被动' },
                '：哪怕「死ぬ」是自动词，只要这件事让“我”蒙受损失、难过倒霉，就能说「父に死なれた（痛失父亲）」「電車で隣の人に足を踏まれた（在电车上被旁边人踩了脚）」。',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p8-sec-3',
      num: '03',
      title: '使役态（让某人做）与意志推量（做吧！）',
      block: {
        type: 'items',
        items: [
          {
            label: '④ 使役态（せる / させる）',
            pattern: [
              { text: '行かせる', accent: 'blue' },
              { text: ' · 起きさせる · 来させる · ' },
              { text: 'させる', accent: 'red' },
            ],
            plainPattern: '父は私を留学させた。先生は私に日本語を勉強させた。',
            notes: [
              [
                '五段ア段未然形＋「せる」，一段/カ变＋「させる」，サ变「さ＋せる → させる」。',
              ],
              [
                { strong: '助词小规律（超好用）：' },
                '原句是自动词（没有 を）→ 被指使的人用 ',
                { blue: 'を' },
                '（父は私',
                { blue: 'を' },
                '留学させた）；原句已有宾语「を」→ 为避免两个「を」撞车，被指使的人改用 ',
                { red: 'に' },
                '（先生は私',
                { red: 'に' },
                '日本語を勉強させた）！',
              ],
            ],
            example: {
              jp: [
                { text: '先生', reading: 'せんせい' },
                { text: 'は、' },
                { text: '私', reading: 'わたし' },
                { text: 'に', accent: 'red' },
                { text: '日本語', reading: 'にほんご' },
                { text: 'を' },
                { text: '勉強', reading: 'べんきょう' },
                { text: 'させた', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '先生は私に日本語を勉強させた。',
              cn: '老师让我学习日语。',
            },
          },
          {
            label: '⑤ 意志 / 推量（う / よう）',
            pattern: [
              { text: '行こう', accent: 'blue' },
              { text: ' · 起きよう · ' },
              { text: '来', reading: 'こ' },
              { text: 'よう · ' },
              { text: 'しよう', accent: 'red' },
            ],
            plainPattern: '行こう。起きよう。来よう。しよう。',
            notes: [
              [
                '表示“我要做…… / 咱们一起……吧”。',
                { red: '唯一换挡提醒：' },
                '五段动词接「う」时改用 ',
                { blue: 'オ段未然形' },
                '（行こ＋う → 行こう）；サ变动词用未然形「し」＋「よう」→ しよう！',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p8-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、未然形五大用法变形总表',
            headers: ['用法', '五段（行く）', '一段（起きる）', 'カ变（来る）', 'サ变（する）'],
            rows: [
              {
                cells: [
                  { text: '否定（＋ない）', bold: true, nowrap: true },
                  { text: '行かない', jp: true, accent: 'blue', nowrap: true },
                  { text: '起きない', jp: true, nowrap: true },
                  { text: '来(こ)ない', jp: true, nowrap: true },
                  { text: 'しない', jp: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '可能（能/会）', bold: true, nowrap: true },
                  { text: '行ける ※约音', jp: true, accent: 'red', nowrap: true },
                  { text: '起きられる', jp: true, nowrap: true },
                  { text: '来(こ)られる', jp: true, nowrap: true },
                  { text: 'できる ※特例', jp: true, accent: 'red', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '被动（被……）', bold: true, nowrap: true },
                  { text: '行かれる', jp: true, accent: 'blue', nowrap: true },
                  { text: '起きられる', jp: true, nowrap: true },
                  { text: '来(こ)られる', jp: true, nowrap: true },
                  { text: 'される', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '使役（让……）', bold: true, nowrap: true },
                  { text: '行かせる', jp: true, accent: 'blue', nowrap: true },
                  { text: '起きさせる', jp: true, nowrap: true },
                  { text: '来(こ)させる', jp: true, nowrap: true },
                  { text: 'させる', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '意志（做吧）', bold: true, nowrap: true },
                  { text: '行こう ※オ段', jp: true, accent: 'red', nowrap: true },
                  { text: '起きよう', jp: true, nowrap: true },
                  { text: '来(こ)よう', jp: true, nowrap: true },
                  { text: 'しよう', jp: true, nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则与避坑',
        keyRules: [
          [{ strong: '五段未然形有两套：' }, '接 ない / れる / せる 用 ', { blue: 'ア段' }, '（行か），接意志「う」用 ', { red: 'オ段' }, '（行こ）。'],
          [{ strong: '变形后秒变一段动词：' }, '变出来的可能态、被动态、使役态（行ける / 行かれる / 行かせる）全都按下一段动词继续变形！'],
          [{ strong: '一段的可能与被动长得一样：' }, '「起きられる」既可能是“能起床”也可能是“被叫醒”，靠上下文与助词区分。'],
        ],
      },
    },
  ],
  nextPreview: 'P09 · 动词连用形及其用法（名词化/复合动词/中顿/ます）',
};
