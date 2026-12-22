import { LessonHandout } from '../../types';

export const LESSON_07_HANDOUT: LessonHandout = {
  part: 7,
  bvid: 'BV1hK4y1S7hz',
  title: '格助词（2）',
  jpTitle: '格助詞（2）：で・の・と・や',
  intro: [
    '接着上节，这节课把剩余 4 位超高频 ',
    { term: '格助词' },
    ' 全部拿下：动作大舞台「',
    { blue: 'で' },
    '」、万能粘合剂「',
    { blue: 'の' },
    '」、同伴与引用「',
    { blue: 'と' },
    '」、以及举例「',
    { blue: 'や' },
    '」，顺便彻底理清初学者最容易混的两组经典对比！',
  ],
  agenda: [
    '「で」的 8 大场景：动态舞台、手段工具、一眼看得出的材料、原因与人数状态',
    '一招秒分「に vs で」（静态落点 vs 动态舞台）与「から vs で」（原材料）',
    '「の」的三种面孔：所属“的”、方位连接，以及定语句里替代「が」',
    '「と」（同格 / 同伴 / 比较基准 / 引用）与「や」（不完全举例）',
  ],
  sections: [
    {
      id: 'p7-sec-1',
      num: '01',
      title: '「で」—— 动作舞台、手段工具、原因与状态',
      block: {
        type: 'items',
        lead: ['上节学「に」是静静落在一个“点”，这节「で」则是圈出一个', { blue: '“干活的舞台 / 借用的工具 / 触发的条件”' }, '：'],
        items: [
          {
            label: '动作场所 & 成立条件',
            pattern: [{ text: '在哪里干活 / 在什么范围内成立', accent: 'blue' }],
            example: {
              jp: [
                { text: '食堂', reading: 'しょくどう' },
                { text: 'で', accent: 'blue' },
                { text: 'ご' },
                { text: '飯', reading: 'はん' },
                { text: 'を' },
                { text: '食', reading: 'た' },
                { text: 'べる。／ ' },
                { text: '日本', reading: 'にほん' },
                { text: 'で', accent: 'blue' },
                { text: 'は3月から5月までは春です。' },
              ],
              plainJp: '食堂でご飯を食べる。日本では三月から五月までは春です。',
              cn: '在食堂吃饭。在日本，3月到5月是春天。',
            },
          },
          {
            label: '手段、方式 & 一眼看得出原样的材料',
            pattern: [{ text: '用工具 / 靠自己 / 物理材料做成品', accent: 'blue' }],
            notes: [
              ['抽象手段也用「で」：その仕事は自分', { blue: 'で' }, 'やる（那工作自己来干）。'],
              ['材料对比：木头做桌子一眼看得出是木头 → 木', { blue: 'で' }, '机を作る；葡萄酿红酒变了质看不出葡萄 → ブドウ', { red: 'から' }, 'ワインを作る！'],
            ],
            example: {
              jp: [
                { text: 'ペン' },
                { text: 'で', accent: 'blue' },
                { text: '字', reading: 'じ' },
                { text: 'を' },
                { text: '書', reading: 'か' },
                { text: 'く。／ ' },
                { text: '木', reading: 'き' },
                { text: 'で', accent: 'blue' },
                { text: '机', reading: 'つくえ' },
                { text: 'を' },
                { text: '作', reading: 'つく' },
                { text: 'る。' },
              ],
              plainJp: 'ペンで字を書く。木で机を作る。',
              cn: '用笔写字。用木头做桌子。',
            },
          },
          {
            label: '人数、状态、原因 & 花费时间',
            pattern: [{ text: '几个人做 / 什么状态 / 因何请假 / 花了多久', accent: 'blue' }],
            notes: [
              [{ strong: '执行人数：' }, '一人', { blue: 'で' }, 'やる（一个人干）。'],
              [{ strong: '原因：' }, '病気', { blue: 'で' }, '学校を休む（因为生病向学校请假）。'],
              [{ strong: '状态：' }, '裸足（はだし）', { blue: 'で' }, '歩く（光着脚走路）。'],
              [{ strong: '花费时间：' }, '日本語が一年間', { blue: 'で' }, '上手になった（花了一年日语变好了）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p7-sec-2',
      num: '02',
      title: '「に」vs「で」：静态存在 vs 动态干活',
      block: {
        type: 'contrast',
        lead: ['中文都翻译成“在……”，但日语把“静静待着”和“在里面折腾动作”分得清清楚楚：'],
        columns: [
          {
            tag: 'に（静态落点）',
            title: '事物/人静静待在某处',
            accent: 'blue',
            sentence: [
              { text: '部屋', reading: 'へや' },
              { text: 'に', accent: 'blue' },
              { text: '机', reading: 'つくえ' },
              { text: 'がある。' },
            ],
            plainJp: '部屋に机がある。',
            cn: '房间里有桌子。',
            scene: '搭配存在动词 ある / いる、住む 等',
            note: ['只关心“东西/人在哪儿”，没有折腾出动态动作。'],
          },
          {
            tag: 'で（动态舞台）',
            title: '在某处进行某个动作',
            accent: 'red',
            sentence: [
              { text: '食堂', reading: 'しょくどう' },
              { text: 'で', accent: 'red' },
              { text: 'ご' },
              { text: '飯', reading: 'はん' },
              { text: 'を' },
              { text: '食', reading: 'た' },
              { text: 'べる。' },
            ],
            plainJp: '食堂でご飯を食べる。',
            cn: '在食堂吃饭。',
            scene: '搭配具体动作动词 食べる / 勉強する / 遊ぶ 等',
            note: ['把场所当成“舞台”，重点是人在舞台上干了啥。'],
          },
        ],
        rule: ['极简口诀：只说“在/有”用 ', { blue: 'に' }, '，在里面“干活”用 ', { red: 'で' }, '！'],
      },
    },
    {
      id: 'p7-sec-3',
      num: '03',
      title: '「の · と · や」—— 连接、同伴、引用与举例',
      block: {
        type: 'items',
        items: [
          {
            label: 'の（连接名词 / 替代 が）',
            pattern: [{ text: '名词 ＋ の ＋ 名词　／　定语小句里的主语', accent: 'blue' }],
            notes: [
              ['① 表所属、位置：会社の人（公司的人）、机の上（桌子上）。'],
              ['② 进阶高频：在 ', { term: '连体修饰' }, ' 小句里，「の」可以替换主语的「が」——「雨が降る日」＝「雨', { blue: 'の' }, '降る日」（下雨的日子），听起来更有书卷味！'],
            ],
            example: {
              jp: [
                { text: '雨', reading: 'あめ' },
                { text: 'が／' },
                { text: 'の', accent: 'blue' },
                { text: '降', reading: 'ふ' },
                { text: 'る' },
                { text: '日', reading: 'ひ' },
              ],
              plainJp: '雨が降る日。雨の降る日。',
              cn: '下雨的日子。',
            },
          },
          {
            label: 'と（和 / 同伴 / 比较 / 引用）',
            pattern: [{ text: '完全并列 / 一起做 / 与…相同 / 引出原话想法', accent: 'blue' }],
            notes: [
              [{ strong: '① 同格“和”：' }, '田中さん', { blue: 'と' }, '吉田さん（全列出来，只有这俩）。'],
              [{ strong: '② 动作同伴：' }, '真由美さん', { blue: 'と' }, '結婚します（和真由美结婚）。'],
              [{ strong: '③ 比较异同基准：' }, 'あのカバンは私のカバン', { blue: 'と' }, '同じだ（那个包和我的一样）。'],
              [{ strong: '④ 引用内容（超重要！）：' }, '说话「言う」或思考「思う」的具体内容，末尾必挂「と」。'],
            ],
            example: {
              jp: [
                { text: 'これはいいアイデアだ' },
                { text: 'と', accent: 'blue' },
                { text: '思', reading: 'おも' },
                { text: 'います。' },
              ],
              plainJp: '朝起きた時に、「おはよう」と言います。これはいいアイデアだと思います。',
              cn: '我觉得这是个好主意。（例：早上起床时说“早上好”）',
            },
          },
          {
            label: 'や（不完全举例）',
            pattern: [{ text: 'A や B（など）—— 举几个例子，“……呀……什么的”', accent: 'blue' }],
            notes: [['对比「と」：「本とノート」表示桌上只有书和本子；「本', { blue: 'や' }, 'ノート（など）」暗示桌上还有笔呀橡皮呀等其他东西，只挑两样举例子。']],
            example: {
              jp: [
                { text: '机', reading: 'つくえ' },
                { text: 'の' },
                { text: '上', reading: 'うえ' },
                { text: 'に' },
                { text: '本', reading: 'ほん' },
                { text: 'や', accent: 'blue' },
                { text: 'ノート（など）がある。' },
              ],
              plainJp: '机の上に本やノートなどがある。',
              cn: '桌子上有书啊笔记本之类的东西。',
            },
          },
        ],
      },
    },
    {
      id: 'p7-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 4 大格助词速查表',
            headers: ['格助词', '核心画面感', '主要用法', '代表例句'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: 'で', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '舞台 / 工具 / 原因', bold: true, nowrap: true },
                  { text: '动作地点、成立条件、人数、手段、物理材料、原因、状态、耗时' },
                  { text: '食堂で食べる / ペンで書く', jp: true, speakText: '食堂でご飯を食べる。ペンで字を書く。' },
                ],
              },
              {
                cells: [
                  { text: 'の', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '粘合剂“的”', bold: true, nowrap: true },
                  { text: '连接名词（所属/方位）、定语小句中替换主语「が」' },
                  { text: '雨の降る日', jp: true, speakText: '雨の降る日', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'と', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '拉手 / 引用框', bold: true, nowrap: true },
                  { text: '完全并列、动作同伴、异同基准、引用「言う/思う」' },
                  { text: 'いいアイデアだと思う', jp: true, speakText: 'これはいいアイデアだと思います。' },
                ],
              },
              {
                cells: [
                  { text: 'や', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '挑代表举例', bold: true, nowrap: true },
                  { text: '不完全列举（常配副助词 など）' },
                  { text: '本やノートがある', jp: true, speakText: '机の上に本やノートなどがある。', nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三组最易混对比一句话秒杀',
        keyRules: [
          [{ strong: 'に vs で（地点）：' }, '静静“在/有”用 ', { blue: 'に' }, '（机の上に本がある），动态“干活”用 ', { red: 'で' }, '（食堂でご飯を食べる）。'],
          [{ strong: 'から vs で（材料）：' }, '看不出原样（化学变化，葡萄→红酒）用 ', { blue: 'から' }, '，一眼看得出原样（物理加工，木头→桌子）用 ', { red: 'で' }, '。'],
          [{ strong: 'と vs や（列举）：' }, '全部点名一个不落用 ', { blue: 'と' }, '，只挑两三个举例子用 ', { red: 'や（…など）' }, '。'],
        ],
      },
    },
  ],
  nextPreview: 'P08 · 动词未然形及其用法（否定/可能/被动/使役/意志）',
};
