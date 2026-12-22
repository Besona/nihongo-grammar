import { LessonHandout } from '../../types';

export const LESSON_41_HANDOUT: LessonHandout = {
  part: 41,
  bvid: 'BV1hK4y1S7hz',
  title: '形式名词「きっかけ、違い、間、きらい、恐れ」',
  jpTitle: '形式名詞：きっかけ・違い・間・きらい・恐れ',
  intro: [
    '这节课的五个 ',
    { term: '形式名词' },
    ' 个个都是 JLPT 考试的“常驻嘉宾”！不仅要收服表导火索的 ',
    { blue: 'きっかけ' },
    '、拍胸脯断定的 ',
    { blue: 'に違いない' },
    ' 和两个自带警报灯的 ',
    { blue: 'きらい / 恐れ' },
    '，还要彻底打通无数人踩坑的 ',
    { red: '「間」vs「間に」' },
    ' 终极秘密！',
  ],
  agenda: [
    '「きっかけ」与「に違いない」：命运的导火索 & 强硬断定（附正式书面替代词）',
    '必考神级辨析：「間」vs「間に」——多一个「に」，线段瞬间变时间点！',
    '举一反三：用同一套底层逻辑秒懂「まで」vs「までに」',
    '负面预警双兄弟：「〜きらいがある（不良倾向）」与「〜恐れがある（坏事风险）」',
  ],
  sections: [
    {
      id: 'p41-sec-1',
      num: '01',
      title: '「きっかけ」与「に違いない」：契机起点 & 笃定拍板',
      block: {
        type: 'items',
        items: [
          {
            label: 'きっかけ（切っ掛け）｜以……为契机 / 动机',
            pattern: [
              { text: 'N が' },
              { text: 'きっかけで', accent: 'blue' },
              { text: '　／　N を' },
              { text: 'きっかけに（して）', accent: 'blue' },
            ],
            plainPattern: '共通の趣味がきっかけで付き合い始めた。失恋をきっかけにして髪を切った。',
            notes: [
              ['汉字写「切っ掛け」，本义是“开端、话头、契机”（例：', { blue: '話の切っ掛けが見つからない' }, ' 找不到话头；', { blue: '話の切っ掛けを作る' }, ' 制造契机）。'],
              ['就像推倒第一块多米诺骨牌的“导火索”，引发后面全新变化的开始！'],
              ['书面升级：更正式的文章或新闻里，常替换为 ', { blue: '契機（けいき）' }, ' 或 ', { blue: '機（き）' }, '（如「〜を契機に / 〜を機に」）。'],
            ],
            example: {
              jp: [
                { text: '共通', reading: 'きょうつう' },
                { text: 'の' },
                { text: '趣味', reading: 'しゅみ' },
                { text: 'が' },
                { text: 'きっかけで', accent: 'blue' },
                { text: '付', reading: 'つ' },
                { text: 'き' },
                { text: '合', reading: 'あ' },
                { text: 'い' },
                { text: '始', reading: 'はじ' },
                { text: 'めた。' },
              ],
              plainJp: '共通の趣味がきっかけで付き合い始めた。失恋をきっかけに髪を切った。',
              cn: '以共同的爱好为契机开始交往了。（另例：以失恋为契机剪了头发。）',
            },
          },
          {
            label: 'に違いない｜肯定……、一定错不了',
            pattern: [{ text: '普通形（名词/形动词干） ＋ に違いない', accent: 'blue' }],
            plainPattern: 'あのレストランはいつも人が多いから、人気があるに違いない。',
            notes: [
              ['「違い」本义是“不同、差错”（例：', { blue: '違いがある' }, ' 有差别）。说“没有差错”，引申为说话人强烈的判断和断定（高确信度 ', { term: '认识情态' }, '）。'],
              ['书面升级：在极其正式的报告或论文中，可换为 ', { red: '〜に相違（そうい）ない' }, '。'],
            ],
            example: {
              jp: [
                { text: 'あのレストランはいつも' },
                { text: '人', reading: 'ひと' },
                { text: 'が' },
                { text: '多', reading: 'おお' },
                { text: 'いから、' },
                { text: '人気', reading: 'にんき' },
                { text: 'がある' },
                { text: 'に', accent: 'blue' },
                { text: '違', reading: 'ちが', accent: 'blue' },
                { text: 'いない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'あのレストランはいつも人が多いから、人気があるに違いない。',
              cn: '那家餐厅总是很多人，肯定很受欢迎。',
            },
          },
        ],
      },
    },
    {
      id: 'p41-sec-2',
      num: '02',
      title: '「間」vs「間に」：有无「に」，整条线段变单个时间点！',
      block: {
        type: 'contrast',
        lead: [
          '「間（あいだ）」本义可指空间之间（',
          { blue: 'ビルの間' },
          ' 大楼之间）、时间之间（',
          { blue: '仕事の間' },
          ' 工作期间）和人际关系（',
          { blue: '彼との間' },
          ' 和他的关系）。当它表时间时，加不加 ',
          { term: '格助词' },
          '「に」，画面截然不同：',
        ],
        columns: [
          {
            tag: '〜間（无 に）｜持续一整段',
            title: '从头到尾一直持续（线段 ——）',
            accent: 'blue',
            sentence: [
              { text: '休', reading: 'やす' },
              { text: 'みの' },
              { text: '間', reading: 'あいだ', accent: 'blue' },
              { text: '、ずっと' },
              { text: '髪', reading: 'かみ' },
              { text: 'を' },
              { text: '染', reading: 'そ' },
              { text: 'めていました。' },
            ],
            plainJp: '休みの間、ずっと髪を染めていました。',
            cn: '整个休息期间，一直都在染头发。',
            scene: '夏休みの間 ＝ 整个暑假期间、直到暑假结束一直持续',
            note: ['后半句多搭配 ', { blue: 'ずっと / ている' }, ' 等持续性动作——这句的画面是整个假期啥也没干，一直不停在染头！'],
          },
          {
            tag: '〜間に（有 に）｜趁空戳一点',
            title: '区间内某个时间点完成（点 •）',
            accent: 'red',
            sentence: [
              { text: '休', reading: 'やす' },
              { text: 'みの' },
              { text: '間', reading: 'あいだ', accent: 'red' },
              { text: 'に', accent: 'red' },
              { text: '髪', reading: 'かみ' },
              { text: 'を' },
              { text: '染', reading: 'そ' },
              { text: 'めたいです。' },
            ],
            plainJp: '休みの間に髪を染めたいです。',
            cn: '想趁着放假的时候把头发染了。',
            scene: '夏休みの間に ＝ 暑假里的某个时间、在暑假结束之前',
            note: ['格助词「に」像一枚图钉，把动作钉在假期中的', { red: '某一个时间点' }, '上完成，干完该玩玩去！'],
          },
        ],
        rule: ['图钉定律：', { blue: '不加「に」＝ 持续一整条线' }, '；', { red: '加上「に」＝ 在区间里钉下完成的一个点' }, '！'],
      },
    },
    {
      id: 'p41-sec-3',
      num: '03',
      title: '举一反三：「まで」vs「までに」的同款底层逻辑',
      block: {
        type: 'table',
        table: {
          lead: ['记住上面那枚“时间图钉 に”，你就顺手把初级的「まで vs までに」也彻底悟透了：'],
          headers: ['形式', '时间画面', '经典例句', '中文含义'],
          rows: [
            {
              cells: [
                { text: '〜まで', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '持续线段（一直做到那刻）', bold: true },
                { text: '午後３時まで、ずっと日本語を勉強していました。', jp: true, speakText: '午後三時まで、ずっと日本語を勉強していました。' },
                { text: '直到下午 3 点，一直都在学日语。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '〜までに', jp: true, accent: 'red', bold: true, nowrap: true },
                { text: '截止时间点（此前完成即可）', bold: true },
                { text: '午後３時までに、レポートを提出してください。', jp: true, speakText: '午後三時までに、レポートを提出してください。' },
                { text: '请于下午 3 点前提交报告。' },
              ],
            },
          ],
          note: ['一句话串通：只要看到时间范围后面多了个 ', { red: '「に」' }, '（間に / までに），就是在期限内', { strong: '找个点把事办完' }, '！'],
        },
      },
    },
    {
      id: 'p41-sec-4',
      num: '04',
      title: '负面预警双兄弟：「〜きらいがある」与「〜恐れがある」',
      block: {
        type: 'items',
        lead: ['这两位都自带“不太妙”的滤镜，但分工极清：一个点评', { red: '人的不良倾向/毛病' }, '，一个预警', { red: '坏事发生的危险' }, '！'],
        items: [
          {
            label: 'きらい（嫌い）｜有……的不良倾向',
            pattern: [{ text: 'V 辞书形 / V ない形 / N の ＋ きらいがある', accent: 'red' }],
            plainPattern: '今の子供は野菜をあまり食べないきらいがある。',
            notes: [
              ['汉字写「嫌い」（原义：讨厌），语法化后通常写平假名「きらい」。'],
              ['专门用来指出某人或某群体“有某种不太好的毛病、偏颇倾向”，语气偏书面、克制。'],
            ],
            example: {
              jp: [
                { text: '今', reading: 'いま' },
                { text: 'の' },
                { text: '子供', reading: 'こども' },
                { text: 'は' },
                { text: '野菜', reading: 'やさい' },
                { text: 'をあまり' },
                { text: '食', reading: 'た' },
                { text: 'べない' },
                { text: 'きらいがある', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '今の子供は野菜をあまり食べないきらいがある。',
              cn: '现在的孩子有不怎么吃蔬菜的倾向。',
            },
          },
          {
            label: '恐れ（おそれ）｜有……的危险 / 恐怕会……',
            pattern: [{ text: 'V 辞书形 / N の ＋ 恐れがある', accent: 'red' }],
            plainPattern: '戦争になる恐れがある。恐れを抱く。',
            notes: [
              ['本义是“恐惧”（例：', { blue: '恐れを抱く' }, ' 心怀恐惧）。'],
              ['「〜恐れがある」带有明显的担心和警示语感，表示“存在发生坏事的可能性”，在天气预警、新闻播报中超高频！'],
            ],
            example: {
              jp: [
                { text: '戦争', reading: 'せんそう' },
                { text: 'になる' },
                { text: '恐', reading: 'おそ', accent: 'red' },
                { text: 'れがある', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '戦争になる恐れがある。',
              cn: '有爆发战争的危险（可能会发生战争）。',
            },
          },
        ],
      },
    },
    {
      id: 'p41-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 5 大形式名词速查表',
            headers: ['形式名词', '经典句型', '核心含义 / 书面升级', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'きっかけ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '〜がきっかけで ／ 〜をきっかけに' },
                  { text: '导火索、契机（正式：契機・機）' },
                  { text: '失恋をきっかけに髪を切った', jp: true, speakText: '失恋をきっかけに髪を切った。' },
                ],
              },
              {
                cells: [
                  { text: '違い', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '〜に違いない' },
                  { text: '强烈断定“肯定没错”（正式：に相違ない）' },
                  { text: '人気があるに違いない', jp: true, speakText: 'あのレストランはいつも人が多いから、人気があるに違いない。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '間 / 間に', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '〜間（持续） vs 〜間に（某点）' },
                  { text: '整段时间持续 vs 期限内某点完成' },
                  { text: '休みの間に髪を染めたいです', jp: true, speakText: '休みの間に髪を染めたいです。' },
                ],
              },
              {
                cells: [
                  { text: 'きらい', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '〜きらいがある' },
                  { text: '有某种不良倾向、毛病' },
                  { text: '野菜をあまり食べないきらいがある', jp: true, speakText: '今の子供は野菜をあまり食べないきらいがある。' },
                ],
              },
              {
                cells: [
                  { text: '恐れ', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '〜恐れがある' },
                  { text: '存在发生坏事的可能性与担忧' },
                  { text: '戦争になる恐れがある', jp: true, speakText: '戦争になる恐れがある。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则',
        keyRules: [
          [{ strong: '秒杀「間 / 間に」与「まで / までに」：' }, '带 ', { red: '「に」' }, ' 管', { strong: '瞬间/截止点' }, '（趁空干完一件事），不带「に」管', { strong: '持续一整条线' }, '（从头做到尾）。'],
          [{ strong: '两个“不良”别混用：' }, '说人身上“有点偏食、爱拖延”的毛病倾向用 ', { red: 'きらいがある' }, '；预报“可能发生战争、台风、事故”的危险用 ', { red: '恐れがある' }, '。'],
          [{ strong: '正式书面替换顺手记：' }, '「きっかけ」→「契機 / 機」；「に違いない」→「に相違（そうい）ない」。'],
        ],
      },
    },
  ],
  nextPreview: 'P42 · 形式名词「次第、気味、ふり、よそ、余儀」',
};
