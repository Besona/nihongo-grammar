import { LessonHandout } from '../../types';

export const LESSON_06_HANDOUT: LessonHandout = {
  part: 6,
  bvid: 'BV1hK4y1S7hz',
  title: '格助词（1）',
  jpTitle: '格助詞（1）：が・を・に・へ・から・まで・より',
  intro: [
    '前面我们把 ',
    { term: '格助词' },
    ' 比喻成剧组的“岗位胸牌”——有了胸牌，每个名词在句子里演主语、宾语、时间还是目的地就一清二楚！这节课先一口气拿下前 7 位高频主力：',
    { blue: 'が、を、に、へ、から、まで、より' },
    '。',
  ],
  agenda: [
    '主格「が」的 3 个用法：不只是主语，还标情感/能力对象',
    '宾格「を」的 3 大场景：动作对象、出发起点、经过路线（+ 与「は」的替换）',
    '全能王「に」的核心画面感：锁定“点”（对象/附着/终点/存在/具体时间点/目的/原因）',
    '方向「へ」、起点「から」、终点「まで」与比较「より」',
  ],
  sections: [
    {
      id: 'p6-sec-1',
      num: '01',
      title: '「が」—— 标主语，也标“想要/擅长”的对象',
      block: {
        type: 'items',
        items: [
          {
            label: '① 标主语',
            pattern: [{ text: '谁做动作 / 什么怎么样 / 有什么', accent: 'blue' }],
            example: {
              jp: [
                { text: '山田', reading: 'やまだ' },
                { text: 'さん' },
                { text: 'が', accent: 'blue' },
                { text: '走', reading: 'はし' },
                { text: 'る。／ ' },
                { text: '空', reading: 'そら' },
                { text: 'が', accent: 'blue' },
                { text: '青', reading: 'あお' },
                { text: 'い。／ ' },
                { text: '本', reading: 'ほん' },
                { text: 'が', accent: 'blue' },
                { text: 'ある。' },
              ],
              plainJp: '山田さんが走る。空が青い。本がある。',
              cn: '山田跑。天空蓝。有书。',
            },
          },
          {
            label: '② 愿望 / 状态的对象',
            pattern: [{ text: '对象 ＋ が ＋ 欲しい / 〜たい', accent: 'blue' }],
            notes: [['表达“想要某物”“想喝/想吃某物”时，渴望的那个对象常挂「が」胸牌！']],
            example: {
              jp: [
                { text: 'パソコン' },
                { text: 'が', accent: 'blue' },
                { text: '欲', reading: 'ほ' },
                { text: 'しい。／ ' },
                { text: '水', reading: 'みず' },
                { text: 'が', accent: 'blue' },
                { text: '飲', reading: 'の' },
                { text: 'みたい。' },
              ],
              plainJp: 'パソコンが欲しい。水が飲みたい。',
              cn: '想要电脑。想喝水。',
            },
          },
          {
            label: '③ 能力的对象',
            pattern: [{ text: '对象 ＋ が ＋ 上手だ / 話せる', accent: 'blue' }],
            notes: [['表达“擅长什么、会说某种语言”时，能力对应的对象也挂「が」。']],
            example: {
              jp: [
                { text: 'ピアノ' },
                { text: 'が', accent: 'blue' },
                { text: '上手', reading: 'じょうず' },
                { text: 'だ。／ ' },
                { text: '英語', reading: 'えいご' },
                { text: 'が', accent: 'blue' },
                { text: '話', reading: 'はな' },
                { text: 'せる。' },
              ],
              plainJp: 'ピアノが上手だ。英語が話せる。',
              cn: '钢琴弹得好。会说英语。',
            },
          },
        ],
      },
    },
    {
      id: 'p6-sec-2',
      num: '02',
      title: '「を」—— 宾语之外，还能标“离开”和“穿过”',
      block: {
        type: 'items',
        items: [
          {
            label: '① 动作对象（宾语）',
            pattern: [{ text: '对象 ＋ を ＋ 他动词', accent: 'blue' }],
            example: {
              jp: [
                { text: '山田', reading: 'やまだ' },
                { text: 'さんが' },
                { text: '本', reading: 'ほん' },
                { text: 'を', accent: 'blue' },
                { text: '読', reading: 'よ' },
                { text: 'む。' },
              ],
              plainJp: '山田さんが本を読む。',
              cn: '山田读书。',
            },
          },
          {
            label: '② 离开的起点',
            pattern: [{ text: '离开的场所 ＋ を ＋ 出る / 休む', accent: 'blue' }],
            notes: [['跟“出门、下车、请假缺席”连用时，离开的那个地方用「を」（学校を休む 是抽象引申）。']],
            example: {
              jp: [
                { text: '家', reading: 'いえ' },
                { text: 'を', accent: 'blue' },
                { text: '出', reading: 'で' },
                { text: 'る。／ ' },
                { text: '学校', reading: 'がっこう' },
                { text: 'を', accent: 'blue' },
                { text: '休', reading: 'やす' },
                { text: 'む。' },
              ],
              plainJp: '家を出る。学校を休む。',
              cn: '出门。向学校请假。',
            },
          },
          {
            label: '③ 经过的空间 / 时间',
            pattern: [{ text: '经过之处 ＋ を ＋ 曲がる / 飛ぶ / 過ごす', accent: 'blue' }],
            example: {
              jp: [
                { text: '飛行機', reading: 'ひこうき' },
                { text: 'が' },
                { text: '空', reading: 'そら' },
                { text: 'を', accent: 'blue' },
                { text: '飛', reading: 'と' },
                { text: 'ぶ。／ ' },
                { text: '十字路', reading: 'じゅうじろ' },
                { text: 'を', accent: 'blue' },
                { text: '曲', reading: 'ま' },
                { text: 'がる。' },
              ],
              plainJp: '飛行機が空を飛ぶ。十字路を曲がる。',
              cn: '飞机在天空飞过。在十字路口转弯。（例：楽しい一日を過ごす 度过愉快的一天）',
            },
          },
          {
            label: '④ 遇到副助词「は」',
            pattern: [
              { text: 'パンを', accent: 'blue' },
              { text: '食べる　vs　' },
              { text: 'パンは', accent: 'red' },
              { text: '食べる' },
            ],
            plainPattern: 'パンを食べる。パンは食べる。',
            notes: [
              [
                '就像「も」会顶替「は/が」，当宾语变成已知话题或带对比时，',
                { term: '副助词' },
                '「は」会直接盖掉「を」：「パンを食べる」（新信息：吃的是面包）vs「パンは食べる」（旧信息/对比：面包嘛我是吃的，别的不一定）。',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p6-sec-3',
      num: '03',
      title: '全能王「に」—— 记住一个核心意象：精准“落点”',
      block: {
        type: 'items',
        lead: ['「に」是日语用法最多的格助词，别被十几条吓到！它们底层都在瞄准一个“点”（落在谁身上、贴在哪个点、落在几点钟）：'],
        items: [
          {
            label: '空间落点（存在 / 附着 / 终点）',
            pattern: [{ text: '静静待在某点 / 贴上去 / 抵达终点', accent: 'blue' }],
            example: {
              jp: [
                { text: '机', reading: 'つくえ' },
                { text: 'の' },
                { text: '上', reading: 'うえ' },
                { text: 'に', accent: 'blue' },
                { text: '本', reading: 'ほん' },
                { text: 'がある。／ ' },
                { text: '壁', reading: 'かべ' },
                { text: 'に', accent: 'blue' },
                { text: '写真', reading: 'しゃしん' },
                { text: 'を' },
                { text: '貼', reading: 'は' },
                { text: 'る。／ ' },
                { text: '東京', reading: 'とうきょう' },
                { text: 'に', accent: 'blue' },
                { text: '行', reading: 'い' },
                { text: 'く。' },
              ],
              plainJp: '机の上に本がある。壁に写真を貼る。東京に行く。',
              cn: '桌上有书。往墙上贴照片。去东京。',
            },
          },
          {
            label: '对象 & 动作发出者',
            pattern: [{ text: '自动词对象 / 被动・使役的执行者 / 比较基准', accent: 'blue' }],
            notes: [
              [
                '见某人（趙さんに会う）、像某人（父さんに似ている），以及 ',
                { term: '被动' },
                '（被谁表扬）和 ',
                { term: '使役' },
                '（让谁去做）的人都挂「に」。',
              ],
            ],
            example: {
              jp: [
                { text: '趙', reading: 'ちょう' },
                { text: 'さん' },
                { text: 'に', accent: 'blue' },
                { text: '会', reading: 'あ' },
                { text: 'う。／ ' },
                { text: '先生', reading: 'せんせい' },
                { text: 'に', accent: 'blue' },
                { text: '褒', reading: 'ほ' },
                { text: 'められる。' },
              ],
              plainJp: '趙さんに会う。先生に褒められる。',
              cn: '见小赵。被老师表扬。（使役：山田さんに本を読ませる 让山田读书）',
            },
          },
          {
            label: '时间点 & 频率',
            pattern: [{ text: '具体数字时间点 ＋ に ／ 4年に1度', accent: 'blue' }],
            example: {
              jp: [
                { text: '7時', reading: 'しちじ' },
                { text: 'に', accent: 'blue' },
                { text: '学校', reading: 'がっこう' },
                { text: 'に' },
                { text: '行', reading: 'い' },
                { text: 'く。' },
              ],
              plainJp: '7時に学校に行く。オリンピックは4年に1度開催される。',
              cn: '7 点去学校。（频率：奥运会每 4 年举办 1 次）',
            },
            warning: [
              '高频大坑：「今日 / 明日 / 来週」这类没有具体数字的相对时间词直接当副词用，绝不加「に」！（× 来週に学校に行く → ○ 来週学校に行く）',
            ],
          },
          {
            label: '变化结果 / 目的 / 范围 / 原因 / 追加',
            pattern: [{ text: '变成什么 / 去做啥 / 对谁有影响 / 因何吃惊', accent: 'blue' }],
            notes: [
              [{ strong: '变化结果：' }, '氷が水', { blue: 'に' }, 'なった。（冰变成了水）'],
              [{ strong: '移动目的：' }, 'シャツを買い', { blue: 'に' }, '行く。（去买衬衫）'],
              [{ strong: '范围 / 原因：' }, 'テレビは目', { blue: 'に' }, '悪い（对眼睛不好）｜人の多さ', { blue: 'に' }, 'びっくりした（被人数之多吓了一跳）'],
              [{ strong: '并列追加：' }, '山田さん', { blue: 'に' }, '佐藤さん', { blue: 'に' }, '田中さんが来る（山田呀佐藤呀还有田中要来）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p6-sec-4',
      num: '04',
      title: '「へ · から · まで · より」—— 方向、起终点与比较',
      block: {
        type: 'items',
        items: [
          {
            label: 'へ（读 e）',
            pattern: [{ text: '朝向某个方向 / 目的地', accent: 'blue' }],
            notes: [['写作「へ」，作助词时读 ', { red: 'e' }, '！「に」强调落在终点，「へ」更有“朝着那个方向飞/走去”的画面感。']],
            example: {
              jp: [
                { text: '飛行機', reading: 'ひこうき' },
                { text: 'は' },
                { text: '南', reading: 'みなみ' },
                { text: 'へ', accent: 'blue' },
                { text: '飛', reading: 'と' },
                { text: 'んでいく。／ ' },
                { text: '学校', reading: 'がっこう' },
                { text: 'へ', accent: 'blue' },
                { text: '行', reading: 'い' },
                { text: 'く。' },
              ],
              plainJp: '飛行機は南へ飛んでいく。学校へ行く。',
              cn: '飞机向南飞去。去学校。',
            },
          },
          {
            label: 'から（起点 / 原料）',
            pattern: [{ text: '时间・地点・抽象起点 ／ 看不出原样的原料', accent: 'blue' }],
            notes: [
              ['时间/地点/发出者：中国から来た（从中国来）、明日から夏休みだ（明天开始放暑假）、私から説明する（由我来说明）。'],
              ['也可用作 ', { term: '被动' }, ' / ', { term: '使役' }, ' 的来源（先生から褒められる）；还能标经化学变化、看不出原样的原料（ブドウからワインを作る 用葡萄酿红酒）。'],
            ],
            example: {
              jp: [
                { text: 'ブドウ' },
                { text: 'から', accent: 'blue' },
                { text: 'ワインを' },
                { text: '作', reading: 'つく' },
                { text: 'る。' },
              ],
              plainJp: 'ブドウからワインを作る。',
              cn: '用葡萄酿造葡萄酒。（对比下节课 P07：一眼看得出原样的材料用「で」！）',
            },
          },
          {
            label: 'まで（终点 / 范围上限）',
            pattern: [{ text: '一直到……为止（地点 / 时间 / 范围）', accent: 'blue' }],
            example: {
              jp: [
                { text: '家', reading: 'いえ' },
                { text: 'まで', accent: 'blue' },
                { text: '歩', reading: 'ある' },
                { text: 'く。／ ' },
                { text: '子供', reading: 'こども' },
                { text: 'から' },
                { text: '大人', reading: 'おとな' },
                { text: 'まで', accent: 'blue' },
                { text: '人気', reading: 'にんき' },
                { text: 'がある。' },
              ],
              plainJp: '家まで歩く。子供から大人まで人気がある。',
              cn: '一直走到家。从小孩到大人都很受欢迎。',
            },
          },
          {
            label: 'より（比较 / 书面起点）',
            pattern: [{ text: 'A は B より 〜（A 比 B 更……）', accent: 'blue' }],
            notes: [['① 标出比较的基准（谁比谁）；② 书面正式语里还能当「から」用，表示“从此刻起”（これより会議を始める 会议现在开始）。']],
            example: {
              jp: [
                { text: '北京', reading: 'ペキン' },
                { text: 'は' },
                { text: '東京', reading: 'とうきょう' },
                { text: 'より', accent: 'blue' },
                { text: '人', reading: 'ひと' },
                { text: 'が' },
                { text: '多', reading: 'おお' },
                { text: 'い。' },
              ],
              plainJp: '北京は東京より人が多い。',
              cn: '北京比东京人多。',
            },
          },
        ],
      },
    },
    {
      id: 'p6-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 7 大格助词速查表',
            headers: ['格助词', '核心画面感', '高频核心用法', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'が', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '主角 / 渴望能力对象', bold: true, nowrap: true },
                  { text: '主语、想要/擅长/能做的对象' },
                  { text: '英語が話せる', jp: true, speakText: '英語が話せる。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'を', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '承受者 / 离开 / 穿过', bold: true, nowrap: true },
                  { text: '他动词宾语、出发点、经过路径' },
                  { text: '家を出る / 空を飛ぶ', jp: true, speakText: '家を出る。空を飛ぶ。', nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'に', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '精准“落点”', bold: true, nowrap: true },
                  { text: '存在、附着、终点、具体时间、对象、被动/使役、变化结果、目的' },
                  { text: '7時に東京に行く', jp: true, speakText: '7時に東京に行く。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'へ (e)', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '朝向箭头 →', bold: true, nowrap: true },
                  { text: '方向、目的地（读 e）' },
                  { text: '南へ飛んでいく', jp: true, speakText: '南へ飛んでいく。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'から', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '出发起点', bold: true, nowrap: true },
                  { text: '时空起点、发出者、看不出原样的原料' },
                  { text: '中国から来た', jp: true, speakText: '中国から来た。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'まで', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '截止终点', bold: true, nowrap: true },
                  { text: '地点终点、时间/范围上限' },
                  { text: '家まで歩く', jp: true, speakText: '家まで歩く。', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'より', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '比较基准 / 书面起点', bold: true, nowrap: true },
                  { text: '“比……”；书面语表“自此”' },
                  { text: '東京より人が多い', jp: true, speakText: '北京は東京より人が多い。', nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则与三大避坑',
        keyRules: [
          [
            { strong: '相对时间不加「に」：' },
            '具体钟点/日期加「に」（7時に），但 ',
            { red: '今日 / 明日 / 来週' },
            ' 绝不加「に」（○ 来週学校に行く）。',
          ],
          [
            { strong: '「へ」作助词读 e：' },
            '不要读成 he！就像「は」作助词读 wa、「を」读 o，是日语三大助词特殊读音。',
          ],
          [
            { strong: '「を」会被「は」盖掉：' },
            '强调对比或已知话题时，「パンを食べる」会变成「パンは食べる」，别以为漏了宾语助词！',
          ],
        ],
        takeaway: ['下节 P07《格助词（2）》将继续拿下剩余 4 位格助词：で、の、と、や（重点对比「に vs で」和「から vs で」）。'],
      },
    },
  ],
  nextPreview: 'P07 · 格助词（2）：で / の / と / や',
};
