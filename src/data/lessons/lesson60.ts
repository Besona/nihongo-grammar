import { LessonHandout } from '../../types';

export const LESSON_60_HANDOUT: LessonHandout = {
  part: 60,
  bvid: 'BV1hK4y1S7hz',
  title: '复合格助词-其他',
  jpTitle: '複合格助詞「その他」',
  intro: [
    '欢迎来到 ',
    { term: '复合格助词' },
    ' 专题的大结局！今天认识 11 位还处在“半 ',
    { term: '语法化' },
    '”状态的实用表达——它们骨子里还留着原动词的画面感，所以特别好猜好用；最后再补上两位“漏网猛将”「',
    { blue: '〜につき' },
    '」和「',
    { red: '〜にして（双重身份）' },
    '」，彻底通关！',
  ],
  agenda: [
    '半语法化表达（上）：替代、对比（に vs と）、饱含、顺带、排除',
    '半语法化表达（下）：立足、标准、参照、遵照、响应、沉溺忙于',
    '一表分清易混“基准四兄弟”：を踏まえて / に準じて / に照らして / に則って',
    '其他压轴表达：「〜につき（按份分配）」&「〜にして（双重状态并存）」',
    '本节整理：13 大表达全貌速查',
  ],
  sections: [
    {
      id: 'p60-sec-1',
      num: '01',
      title: '尚未完全语法化（上）：替代、对比、饱含、顺带、排除',
      block: {
        type: 'items',
        lead: [
          '所谓“未完全 ',
          { term: '语法化' },
          '”，就像实习转正中的员工——既能像助词一样搭句架，又保留了原动词的直观动作画面，顺着原动词意思一秒就能记牢！',
        ],
        items: [
          {
            label: '① 〜に代わって（代替……）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'に' },
              { text: '代', reading: 'か', accent: 'blue' },
              { text: 'わって', accent: 'blue' },
              { text: '　｜　', accent: 'muted' },
              { text: '连体：', accent: 'muted' },
              { text: 'に' },
              { text: '代', reading: 'か', accent: 'blue' },
              { text: 'わる', accent: 'blue' },
              { text: ' ＋ ' },
              { text: '名詞', reading: 'めいし' },
            ],
            notes: [['构成：', { strong: 'に＋代わる' }, '。顶替某人的位子去办事，或用新事物取代旧事物。']],
            example: {
              jp: [
                { text: '課長', reading: 'かちょう' },
                { text: 'に' },
                { text: '代', reading: 'か', accent: 'blue' },
                { text: 'わって', accent: 'blue' },
                { text: '私', reading: 'わたし' },
                { text: 'が' },
                { text: '会議', reading: 'かいぎ' },
                { text: 'に' },
                { text: '出席', reading: 'しゅっせき' },
                { text: 'します。' },
              ],
              plainJp: '課長に代わって私が会議に出席します。',
              cn: '我代替课长出席会议。',
            },
          },
          {
            label: '② 〜に比べて／と比べて／に比べると／と比べると（与……相比）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'に／と' },
              { text: '比', reading: 'くら', accent: 'blue' },
              { text: 'べて（', accent: 'blue' },
              { text: '比', reading: 'くら', accent: 'blue' },
              { text: 'べると）', accent: 'blue' },
            ],
            notes: [
              ['构成：', { strong: 'に／と＋比べる' }, '。'],
              [
                '微妙差别：用 ',
                { term: '格助词' },
                '「',
                { blue: 'に' },
                '」是把前项当作',
                { strong: '对立面/参照靶子' },
                '来比；用「',
                { strong: 'と' },
                '」则没有对立感，只是平起平坐地',
                { strong: '相互比较' },
                '。',
              ],
            ],
            example: {
              jp: [
                { text: '若', reading: 'わか' },
                { text: 'いころ' },
                { text: 'に' },
                { text: '比', reading: 'くら', accent: 'blue' },
                { text: 'べると', accent: 'blue' },
                { text: '月日', reading: 'つきひ' },
                { text: 'の' },
                { text: '流', reading: 'なが' },
                { text: 'れが' },
                { text: '速', reading: 'はや' },
                { text: 'く' },
                { text: '感', reading: 'かん' },
                { text: 'じるようになった。' },
              ],
              plainJp: '若いころに比べると月日の流れが速く感じるようになった。',
              cn: '和年轻时候相比，越来越觉得岁月流逝得飞快。',
            },
          },
          {
            label: '③ 〜を込めて（饱含着……）',
            pattern: [
              { text: '情感/心意 ＋ ' },
              { text: 'を' },
              { text: '込', reading: 'こ', accent: 'red' },
              { text: 'めて', accent: 'red' },
              { text: '　｜　', accent: 'muted' },
              { text: '连体：', accent: 'muted' },
              { text: 'を' },
              { text: '込', reading: 'こ', accent: 'red' },
              { text: 'めた', accent: 'red' },
              { text: ' ＋ ' },
              { text: '名詞', reading: 'めいし' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'を＋込める（注入、装满）' },
                '。把爱意、感谢、祝福、真心统统“塞进”某个动作或礼物里！',
              ],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'への' },
                { text: '愛', reading: 'あい' },
                { text: 'をこめて', accent: 'red' },
                { text: '、チョコレートを' },
                { text: '作', reading: 'つく' },
                { text: 'りました。' },
              ],
              plainJp: '彼への愛をこめて、チョコレートを作りました。',
              cn: '满怀着对他的爱意，我亲手做了巧克力。',
            },
          },
          {
            label: '④ 〜を兼ねて（顺带…… / 兼作……）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '兼', reading: 'か', accent: 'blue' },
              { text: 'ねて', accent: 'blue' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'を＋兼ねる（兼顾）' },
                '。一箭双雕——做一件事顺便达成前项的目的！',
              ],
              [
                '小细节：例句末尾用「チャットしています」这一持续 ',
                { term: '体' },
                '，表达每天都在坚持的',
                { strong: '习惯性动作' },
                '。',
              ],
            ],
            example: {
              jp: [
                { text: '日本語', reading: 'にほんご' },
                { text: 'の' },
                { text: '勉強', reading: 'べんきょう' },
                { text: 'を' },
                { text: '兼', reading: 'か', accent: 'blue' },
                { text: 'ねて', accent: 'blue' },
                { text: '、' },
                { text: '毎日', reading: 'まいにち' },
                { text: '日本人', reading: 'にほんじん' },
                { text: 'の' },
                { text: '友達', reading: 'ともだち' },
                { text: 'と' },
                { text: '日本語', reading: 'にほんご' },
                { text: 'でチャットしています。' },
              ],
              plainJp: '日本語の勉強を兼ねて、毎日日本人の友達と日本語でチャットしています。',
              cn: '顺带着学习日语，我每天都和日本朋友用日语聊天。',
            },
          },
          {
            label: '⑤ 〜を除いて（除了……之外）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '除', reading: 'のぞ', accent: 'red' },
              { text: 'いて', accent: 'red' },
            ],
            notes: [['构成：', { strong: 'を＋除く（のぞく，剔除）' }, '。把某一个例外单独拎出去，剩下全满足后项。']],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'を' },
                { text: '除', reading: 'のぞ', accent: 'red' },
                { text: 'いて', accent: 'red' },
                { text: '、' },
                { text: '全員', reading: 'ぜんいん' },
                { text: '来', reading: 'き' },
                { text: 'ています。' },
              ],
              plainJp: '彼を除いて、全員来ています。',
              cn: '除了他之外，全员都到齐了。',
            },
          },
        ],
      },
    },
    {
      id: 'p60-sec-2',
      num: '02',
      title: '尚未完全语法化（下）：基准四兄弟、响应与“忙于忽略”',
      block: {
        type: 'items',
        lead: ['接下来 6 个都是职场汇报、公文写作和 N1 语法题里的超高频硬通货，特别留意最后两个的语感彩蛋！'],
        items: [
          {
            label: '⑥ 〜を踏まえて（立足于…… / 基于……）',
            pattern: [
              { text: '事实/结果 ＋ ' },
              { text: 'を' },
              { text: '踏', reading: 'ふ', accent: 'blue' },
              { text: 'まえて', accent: 'blue' },
              { text: '　｜　', accent: 'muted' },
              { text: '连体：', accent: 'muted' },
              { text: 'を' },
              { text: '踏', reading: 'ふ', accent: 'blue' },
              { text: 'まえた', accent: 'blue' },
              { text: ' ＋ ' },
              { text: '名詞', reading: 'めいし' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'を＋踏まえる（双脚稳稳踩住）' },
                '。把调查结果、现状、教训当作“坚实跳板”，在其基础上展开下一步动作。',
              ],
            ],
            example: {
              jp: [
                { text: 'アンケートの' },
                { text: '結果', reading: 'けっか' },
                { text: 'を' },
                { text: '踏', reading: 'ふ', accent: 'blue' },
                { text: 'まえて', accent: 'blue' },
                { text: '、' },
                { text: '商品', reading: 'しょうひん' },
                { text: 'のデザインを' },
                { text: '見直', reading: 'みなお' },
                { text: 'します。' },
              ],
              plainJp: 'アンケートの結果を踏まえて、商品のデザインを見直します。',
              cn: '立足于问卷调查的结果，我们重新审视商品的设计。',
            },
          },
          {
            label: '⑦ 〜に準じて（比照……标准 / 依照……）',
            pattern: [
              { text: '标准 ＋ ' },
              { text: 'に' },
              { text: '準', reading: 'じゅん', accent: 'blue' },
              { text: 'じて', accent: 'blue' },
              { text: '　｜　', accent: 'muted' },
              { text: '连体：', accent: 'muted' },
              { text: 'に' },
              { text: '準', reading: 'じゅん', accent: 'blue' },
              { text: 'じた', accent: 'blue' },
              { text: ' ＋ ' },
              { text: '名詞', reading: 'めいし' },
            ],
            notes: [['构成：', { strong: 'に＋準じる（じゅんじる，以……为准）' }, '。把某项指标或先例当成衡量标尺来定夺。']],
            example: {
              jp: [
                { text: '収入', reading: 'しゅうにゅう' },
                { text: 'に' },
                { text: '準', reading: 'じゅん', accent: 'blue' },
                { text: 'じて', accent: 'blue' },
                { text: '会費', reading: 'かいひ' },
                { text: 'を' },
                { text: '出', reading: 'だ' },
                { text: 'す。' },
              ],
              plainJp: '収入に準じて会費を出す。',
              cn: '按照收入标准缴纳会费。',
            },
          },
          {
            label: '⑧ 〜に照らして（对照…… / 参照……）',
            pattern: [
              { text: '法律/经验 ＋ ' },
              { text: 'に' },
              { text: '照', reading: 'て', accent: 'blue' },
              { text: 'らして', accent: 'blue' },
              { text: '　｜　', accent: 'muted' },
              { text: '连体：', accent: 'muted' },
              { text: 'に' },
              { text: '照', reading: 'て', accent: 'blue' },
              { text: 'らした', accent: 'blue' },
              { text: ' ＋ ' },
              { text: '名詞', reading: 'めいし' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'に＋照らす（用手电筒照着核对）' },
                '。把眼前的事拿去和法律、规章、常识或过往经验“一对照”来作判断。',
              ],
            ],
            example: {
              jp: [
                { text: '法律', reading: 'ほうりつ' },
                { text: 'に' },
                { text: '照', reading: 'て', accent: 'blue' },
                { text: 'らして', accent: 'blue' },
                { text: '処分', reading: 'しょぶん' },
                { text: 'する。' },
              ],
              plainJp: '法律に照らして処分する。',
              cn: '参照法律予以处分。',
            },
          },
          {
            label: '⑨ 〜に則って（遵照…… / 严格恪守……）',
            pattern: [
              { text: '规则/惯例 ＋ ' },
              { text: 'に' },
              { text: '則', reading: 'のっと', accent: 'red' },
              { text: 'って', accent: 'red' },
              { text: '　｜　', accent: 'muted' },
              { text: '连体：', accent: 'muted' },
              { text: 'に' },
              { text: '則', reading: 'のっと', accent: 'red' },
              { text: 'った', accent: 'red' },
              { text: ' ＋ ' },
              { text: '名詞', reading: 'めいし' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'に＋則る（のっとる，严守规矩）' },
                '。读音务必记牢！强调一丝不苟地沿着规则、传统、国际惯例的轨道执行。',
              ],
            ],
            example: {
              jp: [
                { text: '国際慣例', reading: 'こくさいかんれい' },
                { text: 'に' },
                { text: '則', reading: 'のっと', accent: 'red' },
                { text: 'って', accent: 'red' },
                { text: '処理', reading: 'しょり' },
                { text: 'する。' },
              ],
              plainJp: '国際慣例に則って処理する。',
              cn: '遵照国际惯例进行处理。',
            },
          },
          {
            label: '⑩ 〜に応えて（响应…… / 回应期待）',
            pattern: [
              { text: '期待/呼声 ＋ ' },
              { text: 'に' },
              { text: '応', reading: 'こた', accent: 'blue' },
              { text: 'えて（', accent: 'blue' },
              { text: '応', reading: 'こた', accent: 'blue' },
              { text: 'え）', accent: 'blue' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'に＋応える（こたえる，回应）' },
                '。注意例句把「て」省掉、直接用 ',
                { term: '连用形' },
                '「応え」作 ',
                { term: '中顿' },
                '，这是偏书面、正式的优雅写法！',
              ],
            ],
            example: {
              jp: [
                { text: 'アンコールに' },
                { text: '応', reading: 'こた', accent: 'blue' },
                { text: 'え', accent: 'blue' },
                { text: '、もう1' },
                { text: '曲', reading: 'きょく' },
                { text: '歌', reading: 'うた' },
                { text: 'ってくれました。' },
              ],
              plainJp: 'アンコールに応え、もう1曲歌ってくれました。',
              cn: '回应观众的安可呼声，又为我们加唱了一首歌。',
            },
          },
          {
            label: '⑪ 〜にかまけて（一味忙于……而顾不上正事）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'にかまけて', accent: 'red' },
            ],
            notes: [
              [
                '构成：',
                { strong: 'に＋かまける（纠缠/一头扎进）' },
                '。暗含',
                { red: '“后项本来应该做，却因为忙于/沉溺于前项而给耽误了”' },
                '的愧疚或批评语感！',
              ],
            ],
            example: {
              jp: [
                { text: '仕事', reading: 'しごと' },
                { text: 'にかまけて', accent: 'red' },
                { text: '返事', reading: 'へんじ' },
                { text: 'を' },
                { text: '書', reading: 'か' },
                { text: 'く' },
                { text: '暇', reading: 'ひま' },
                { text: 'がありません。' },
              ],
              plainJp: '仕事にかまけて返事を書く暇がありません。',
              cn: '一味忙于工作，连写回信的工夫都没有。',
            },
          },
        ],
      },
    },
    {
      id: 'p60-sec-3',
      num: '03',
      title: '易混速辨：“基准依据四兄弟”怎么挑？',
      block: {
        type: 'table',
        table: {
          heading: '把原动词画面一拆开，4 个高大上书面词瞬间不脸盲',
          headers: ['表达', '原动词画面', '连体修饰', '典型搭配'],
          rows: [
            {
              cells: [
                { text: '〜を踏まえて', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '踏まえる＝双脚踩稳基础再往前迈' },
                { text: 'を踏まえた＋N', jp: true, nowrap: true },
                { text: '结果・现状・教训', nowrap: true },
              ],
            },
            {
              cells: [
                { text: '〜に準じて', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '準じる＝按比例/档次向某标准看齐' },
                { text: 'に準じた＋N', jp: true, nowrap: true },
                { text: '收入・规则・前例', nowrap: true },
              ],
            },
            {
              cells: [
                { text: '〜に照らして', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '照らす＝拿尺子/探照灯对着核验' },
                { text: 'に照らした＋N', jp: true, nowrap: true },
                { text: '法律・常识・经验', nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '〜に則って', jp: true, accent: 'red', bold: true, nowrap: true },
                { text: '則る（のっとる）＝沿着规范严格执行' },
                { text: 'に則った＋N', jp: true, nowrap: true },
                { text: '法律・仪式・国际惯例', nowrap: true },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p60-sec-4',
      num: '04',
      title: '其他高频复合格助词：「〜につき」&「〜にして（同时并存）」',
      block: {
        type: 'items',
        lead: ['最后把两位压轴选手收入囊中——注意第二个「〜にして」和 P57 那个表时间的「〜にして」长得一模一样，但含义大变身！'],
        items: [
          {
            label: '① 〜につき（每…… / 按照……分配）',
            pattern: [
              { text: '单位数量 ＋ ' },
              { text: 'につき', accent: 'blue' },
            ],
            notes: [
              [
                '用来标明“每 1 个单位对应多少配额或费用”（如每人一次、每小时 1000 日元），公告牌、店规和考试须知里超级常见！',
              ],
            ],
            example: {
              jp: [
                { text: 'チャンスは' },
                { text: '一人', reading: 'ひとり' },
                { text: 'につき', accent: 'blue' },
                { text: '一回', reading: 'いっかい' },
                { text: 'までです。' },
              ],
              plainJp: 'チャンスは一人につき一回までです。',
              cn: '机会每人仅限一次。',
            },
          },
          {
            label: '② 〜にして（既是 A 又是 B：双重状态并存）',
            pattern: [
              { text: '状态A ＋ ' },
              { text: 'にして', accent: 'red' },
              { text: ' ＋ 状态B' },
            ],
            notes: [
              [
                '像一座“双身份桥梁”，表示前后的两种状态或身份',
                { red: '同时集于一身' },
                '，自带一种郑重、浪漫或敬佩的书面色彩！',
              ],
              [
                '别和 P57 的时间感叹「今にしてようやく分かった（直到现在才……）」搞混——这里前后常是两个并列的名词/定语哦！',
              ],
            ],
            example: {
              jp: [
                { text: '最初', reading: 'さいしょ' },
                { text: 'にして', accent: 'red' },
                { text: '最後', reading: 'さいご' },
                { text: 'のキス ／ ' },
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '経営者', reading: 'けいえいしゃ' },
                { text: 'にして', accent: 'red' },
                { text: '政治家', reading: 'せいじか' },
                { text: 'でもある。' },
              ],
              plainJp: '最初にして最後のキス。彼は経営者にして政治家でもある。',
              cn: '最初也是最后的吻。／ 他既是企业家，同时也是一名政治家。',
            },
          },
        ],
      },
    },
    {
      id: 'p60-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 13 大表达速查全表',
            headers: ['表达', '核心含义', '连体修饰 / 要点', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜に代わって', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '代替……' },
                  { text: 'に代わる＋N', jp: true },
                  { text: '課長に代わって出席します。', jp: true, speakText: '課長に代わって私が会議に出席します。' },
                ],
              },
              {
                cells: [
                  { text: '〜に比べて／と比べて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '与……相比' },
                  { text: 'に＝对立面比；と＝相互比' },
                  {
                    text: '若いころに比べると速く感じる。',
                    jp: true,
                    speakText: '若いころに比べると月日の流れが速く感じるようになった。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を込めて', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '饱含……' },
                  { text: 'を込めた＋N', jp: true },
                  { text: '彼への愛をこめて作りました。', jp: true, speakText: '彼への愛をこめて、チョコレートを作りました。' },
                ],
              },
              {
                cells: [
                  { text: '〜を兼ねて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '顺带……' },
                  { text: 'を＋兼ねる（一举两得）' },
                  {
                    text: '勉強を兼ねてチャットしています。',
                    jp: true,
                    speakText: '日本語の勉強を兼ねて、毎日日本人の友達と日本語でチャットしています。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を除いて', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '除去……' },
                  { text: 'を＋除く（のぞく）' },
                  { text: '彼を除いて、全員来ています。', jp: true, speakText: '彼を除いて、全員来ています。' },
                ],
              },
              {
                cells: [
                  { text: '〜を踏まえて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '立足于……' },
                  { text: 'を踏まえた＋N', jp: true },
                  {
                    text: '結果を踏まえて見直します。',
                    jp: true,
                    speakText: 'アンケートの結果を踏まえて、商品のデザインを見直します。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜に準じて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '以……为标准' },
                  { text: 'に準じた＋N', jp: true },
                  { text: '収入に準じて会費を出す。', jp: true, speakText: '収入に準じて会費を出す。' },
                ],
              },
              {
                cells: [
                  { text: '〜に照らして', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '参照……' },
                  { text: 'に照らした＋N', jp: true },
                  { text: '法律に照らして処分する。', jp: true, speakText: '法律に照らして処分する。' },
                ],
              },
              {
                cells: [
                  { text: '〜に則って', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '遵照……' },
                  { text: 'に則った＋N（のっとる）', jp: true },
                  { text: '国際慣例に則って処理する。', jp: true, speakText: '国際慣例に則って処理する。' },
                ],
              },
              {
                cells: [
                  { text: '〜に応えて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '响应……' },
                  { text: '连用形「応え」不加て更书面' },
                  {
                    text: 'アンコールに応え、歌ってくれた。',
                    jp: true,
                    speakText: 'アンコールに応え、もう1曲歌ってくれました。',
                  },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜にかまけて', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '忙于……而顾不上' },
                  { text: '暗含“耽误了本该做的事”' },
                  {
                    text: '仕事にかまけて返事を書く暇がない。',
                    jp: true,
                    speakText: '仕事にかまけて返事を書く暇がありません。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜につき', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '每……（按份分配）' },
                  { text: '前接数量单位' },
                  { text: '一人につき一回までです。', jp: true, speakText: 'チャンスは一人につき一回までです。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜にして', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '既是……又是……' },
                  { text: '两种状态/身份同时并存' },
                  {
                    text: '最初にして最後のキス',
                    jp: true,
                    speakText: '最初にして最後のキス。彼は経営者にして政治家でもある。',
                  },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、本节收官要点',
        keyRules: [
          [
            { strong: '会变连体形才算真会用：' },
            '本节的 ',
            { blue: 'に代わる / を込めた / を踏まえた / に準じた / に照らした / に則った' },
            ' 都保留着原动词活力，修饰名词时直接换「る / た」形即可！',
          ],
          [
            { strong: '「〜にして」两面孔：' },
            'P57 是时间感叹（今にしてようやく），P60 是双重并存（最初にして最後、経営者にして政治家）。看前后词性一眼秒辨！',
          ],
        ],
        takeaway: ['P54–P60 复合格助词大关圆满通关！从下一节 P61 起，我们将踏入极具魅力的新世界——日语的「语域与敬语体系」！'],
      },
    },
  ],
  nextPreview: 'P61 · 语域基础概念（情景语境三要素：语旨・语式・语场）',
};
