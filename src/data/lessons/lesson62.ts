import { LessonHandout } from '../../types';

export const LESSON_62_HANDOUT: LessonHandout = {
  part: 62,
  bvid: 'BV1hK4y1S7hz',
  title: '语域-语旨（敬语）',
  jpTitle: 'レジスター「敬語①・尊敬語」',
  intro: [
    '终于迎来日语学习最让人又爱又怕的终极大关——',
    { strong: '敬语（けいご）' },
    '！其实敬语一点都不玄学，它就像一套精密的“社交升降梯”：今天先画清整座敬语大厦的',
    { blue: ' 4 大分类蓝图' },
    '，再把专门用来“抬高对方”的 ',
    { term: '尊敬语' },
    ' 词汇、五大句型与 5 个必考特殊变形动词一口气全部吃透！',
  ],
  agenda: [
    '敬语总论：两大方向（对听话人 vs 对话题人物）× 四大敬语分类',
    '尊敬语词法变身：专有名词 +「お／ご」接名词、形容词、形容动词的规律与例外',
    '尊敬语 11 组超高频特殊动词（特定形）全表',
    '尊敬语五大万能句型（れる／お〜になる／お〜なさる／ていらっしゃる／お〜だ）',
    '必背变形机关：5 个特殊ラ行五段敬语动词（ます形 & 命令形特例）',
    '本节整理：尊敬语全景速查与高频避错',
  ],
  sections: [
    {
      id: 'p62-sec-1',
      num: '01',
      title: '敬语总论：先分清“你在尊敬谁”！',
      block: {
        type: 'contrast',
        lead: [
          '学敬语最容易晕，是因为没分清敬意的箭头指向谁——其实只要按“',
          { blue: '面向听话人' },
          '”还是“',
          { red: '面向句子里的人' },
          '”一刀切开，整个体系瞬间透明：',
        ],
        columns: [
          {
            tag: '方向 A：说话人 → 听话人（聞き手）',
            title: '对面前“听你说话的人”表敬意',
            accent: 'blue',
            sentence: [
              { text: '丁寧語', reading: 'ていねいご', accent: 'blue' },
              { text: '（礼貌语）　・　' },
              { text: '丁重語', reading: 'ていちょうご', accent: 'blue' },
              { text: '／' },
              { text: '謙譲語', reading: 'けんじょうご' },
              { text: 'Ⅱ' },
            ],
            plainJp: '丁寧語。丁重語。謙譲語二。',
            cn: '丁宁语（です / ます）与 丁重语（いたします / まいります）',
            scene: '不管聊谁的事，只要对“听众”客气庄重就用这一组（下节 P63 精讲细则）',
            note: [
              '① ',
              { strong: '丁寧語（礼貌语）' },
              '：对听话人礼貌陈述；② ',
              { term: '丁重语' },
              '（又叫谦让语Ⅱ）：用更郑重谦逊的词，表明听话人比自己上位。',
            ],
          },
          {
            tag: '方向 B：己方 → 他人（相手方）',
            title: '对“动作相关人物”表敬意（不一定是听话人！）',
            accent: 'red',
            sentence: [
              { text: '尊敬語', reading: 'そんけいご', accent: 'red' },
              { text: '（尊他语）　・　' },
              { text: '謙譲語', reading: 'けんじょうご', accent: 'red' },
              { text: '／' },
              { text: '謙譲語', reading: 'けんじょうご' },
              { text: 'Ⅰ' },
            ],
            plainJp: '尊敬語。謙譲語。謙譲語一。',
            cn: '尊敬语（抬高对方动作）与 谦让语Ⅰ（压低己方动作）',
            scene: '哪怕老师不在场、你只是跟同学聊老师，也要对老师用尊敬语！',
            note: [
              '① ',
              { term: '尊敬语' },
              '（本节核心！）：直接抬高上位者的动作状态；② ',
              { term: '自谦语' },
              '（谦让语Ⅰ，P63 精讲）：放低自己来间接衬托对方。',
            ],
          },
        ],
        rule: [
          '记住这一句话就赢了一半：',
          { term: '尊敬语' },
          ' 是给“上位者（老师、上司、客户）”的动作和状态铺红毯——',
          { red: '动作或状态的主体必须比说话人地位高，绝不能用在自己身上！' },
        ],
      },
    },
    {
      id: 'p62-sec-2',
      num: '02',
      title: '尊敬语的词法变身：名词、形容词、形容动词',
      block: {
        type: 'items',
        lead: [
          '还没轮到动词出场，先学会用尊他专词和 ',
          { term: '接头辞' },
          '「',
          { blue: 'お／ご' },
          '」给对方的物品、身份和状态戴上优雅礼帽！',
        ],
        items: [
          {
            label: '① 尊敬语专有名词替换',
            pattern: [
              { text: '〜こ → ' },
              { text: '〜ちら', accent: 'blue' },
              { text: '　｜　' },
              { text: '人', reading: 'ひと' },
              { text: ' → ' },
              { text: '方', reading: 'かた', accent: 'blue' },
              { text: '　｜　〜' },
              { text: '様', reading: 'さま', accent: 'blue' },
              { text: '　｜　' },
              { text: '会社', reading: 'かいしゃ' },
              { text: ' → ' },
              { text: '貴社', reading: 'きしゃ', accent: 'blue' },
            ],
            plainPattern: 'こちら。あの方。お客様。貴社。',
            notes: [
              ['提到对方的人、方向或公司时直接升级：ここ→こちら、あの人→あの方、〜さん→〜様、对方公司→貴社（书面）/ 御社（口语）。'],
            ],
          },
          {
            label: '② 名词加帽：「お／ご ＋ 名词」的规律与例外',
            pattern: [
              { text: '和语词多用 ' },
              { text: 'お', accent: 'blue' },
              { text: '　｜　汉语词多用 ' },
              { text: 'ご', accent: 'red' },
            ],
            notes: [
              [
                '和语词倾向用「',
                { blue: 'お' },
                '」：お名前（おなまえ）、お仕事（おしごと）、お手紙（おてがみ）。',
              ],
              [
                '汉语词倾向用「',
                { red: 'ご' },
                '」：ご家族（ごかぞく）、ご意見（ごいけん）、ご出身（ごしゅっしん）。',
              ],
              [
                '高频“例外”（和词源习惯有关，并非全按中日出身一刀切）：',
                { red: 'お電話（おでんわ）、お洗濯（おせんたく）' },
                '（汉语词却习惯用 お！）；还有两者都能用的：',
                { blue: 'お返事 / ご返事' },
                '。',
              ],
            ],
          },
          {
            label: '③ 形容词尊他：「お ＋ 形容词」',
            pattern: [
              { text: 'お', accent: 'blue' },
              { text: '忙', reading: 'いそが' },
              { text: 'しい　／　' },
              { text: 'お', accent: 'blue' },
              { text: '詳', reading: 'くわ' },
              { text: 'しい' },
            ],
            plainPattern: 'お忙しい。お詳しい。',
            notes: [['形容词几乎清一色是和语词，所以一律戴「お」帽！（例：先生はお忙しいですか＝老师您忙吗？）']],
          },
          {
            label: '④ 形容动词尊他：「お／ご ＋ 形容动词」',
            pattern: [
              { text: 'お', accent: 'blue' },
              { text: '元気', reading: 'げんき' },
              { text: 'だ・' },
              { text: 'お', accent: 'blue' },
              { text: '好', reading: 'す' },
              { text: 'きだ　｜　' },
              { text: 'ご', accent: 'red' },
              { text: '立派', reading: 'りっぱ' },
              { text: 'だ・' },
              { text: 'ご', accent: 'red' },
              { text: '健康', reading: 'けんこう' },
              { text: 'だ' },
            ],
            plainPattern: 'お元気だ。お好きだ。ご立派だ。ご健康だ。ごもっともだ。',
            notes: [
              [
                '照样有反套路例外要留神：「',
                { red: 'ごもっともだ（您说得极是）' },
                '」明明是和语词，却固定配「ご」！',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p62-sec-3',
      num: '03',
      title: '尊他核心武器库：11 组尊敬语特殊动词（特定形）',
      block: {
        type: 'table',
        table: {
          heading: '这 11 组日常超高频动词有专属“VIP 尊他替换词”，不用套公式，直接整词换掉！',
          lead: [
            '标注 ',
            { red: '★' },
            ' 的三个（いらっしゃる・おっしゃる・なさる）属于',
            { strong: '特殊ラ行五段动词' },
            '，变形机关见本节第 05 部分！',
          ],
          headers: ['普通动词', '尊敬语特定形', '读音', '要点提示'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '行く・来る', jp: true, bold: true, nowrap: true },
                { text: 'いらっしゃる ★ ／ おいでになる', jp: true, accent: 'red', bold: true },
                { text: 'いらっしゃる / おいでになる', jp: true },
                { text: '三合一王牌：去/来/在都能用 いらっしゃる！' },
              ],
            },
            {
              cells: [
                { text: '来る', jp: true, bold: true, nowrap: true },
                { text: 'お越しになる ／ お見えになる', jp: true, accent: 'blue', bold: true },
                { text: 'おこしになる / おみえになる', jp: true },
                { text: '专用于“大驾光临 / 来到”' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'いる', jp: true, bold: true, nowrap: true },
                { text: 'いらっしゃる ★', jp: true, accent: 'red', bold: true },
                { text: 'いらっしゃる', jp: true },
                { text: '表示尊长“在场 / 在某处”' },
              ],
            },
            {
              cells: [
                { text: '食べる・飲む', jp: true, bold: true, nowrap: true },
                { text: '召し上がる', jp: true, accent: 'blue', bold: true },
                { text: 'めしあがる', jp: true },
                { text: '吃、喝通用（别再套 お〜になる 变二重敬语！）' },
              ],
            },
            {
              cells: [
                { text: '寝る', jp: true, bold: true, nowrap: true },
                { text: 'お休みになる', jp: true, accent: 'blue', bold: true },
                { text: 'おやすみになる', jp: true },
                { text: '就寝、休息（晚安 おやすみなさい 的本源）' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '言う', jp: true, bold: true, nowrap: true },
                { text: 'おっしゃる ★', jp: true, accent: 'red', bold: true },
                { text: 'おっしゃる', jp: true },
                { text: '高频必考！接 ます → おっしゃいます' },
              ],
            },
            {
              cells: [
                { text: '見る', jp: true, bold: true, nowrap: true },
                { text: 'ご覧になる', jp: true, accent: 'blue', bold: true },
                { text: 'ごらんになる', jp: true },
                { text: '请过目、观赏' },
              ],
            },
            {
              cells: [
                { text: '着る', jp: true, bold: true, nowrap: true },
                { text: 'お召しになる', jp: true, accent: 'blue', bold: true },
                { text: 'おめしになる', jp: true },
                { text: '穿戴衣物（如 コートをお召しになる）' },
              ],
            },
            {
              cells: [
                { text: '死ぬ', jp: true, bold: true, nowrap: true },
                { text: 'お亡くなりになる', jp: true, accent: 'blue', bold: true },
                { text: 'おなくなりになる', jp: true },
                { text: '逝世、去世（委婉尊称）' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'する', jp: true, bold: true, nowrap: true },
                { text: 'なさる ★', jp: true, accent: 'red', bold: true },
                { text: 'なさる', jp: true },
                { text: '既可单用，也可组成「お／ご〜なさる」句型' },
              ],
            },
            {
              cells: [
                { text: '知っている', jp: true, bold: true, nowrap: true },
                { text: 'ご存じだ', jp: true, accent: 'blue', bold: true },
                { text: 'ごぞんじだ', jp: true },
                { text: '注意是形容动词型！敬体说「ご存じですか」' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p62-sec-4',
      num: '04',
      title: '尊敬语五大核心句型：普通动词如何批量升舱？',
      block: {
        type: 'items',
        lead: ['没有专属特定形的普通动词，照下面这 5 套现成公式一穿，立刻升级成体面的尊他表达：'],
        items: [
          {
            label: '① 轻敬级：助动词「れる・られる」',
            pattern: [
              { text: '动词未然形 ＋ ' },
              { text: 'れる／られる', accent: 'blue' },
            ],
            notes: [
              [
                '形式和 ',
                { term: '被动' },
                ' / ',
                { term: '可能态' },
                ' 完全一样！敬意较轻、简洁干练，新闻报道和日常职场超爱用。',
              ],
            ],
            example: {
              jp: [
                { text: '田中', reading: 'たなか' },
                { text: 'さんが' },
                { text: '書', reading: 'か' },
                { text: 'かれます', accent: 'blue' },
                { text: '。／ ' },
                { text: '今日', reading: 'きょう' },
                { text: 'は' },
                { text: '田中先生', reading: 'たなかせんせい' },
                { text: 'が' },
                { text: '教', reading: 'おし' },
                { text: 'えられます', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '田中さんが書かれます。今日は田中先生が教えられます。',
              cn: '由田中先生来写。／ 今天由田中老师来授课。',
            },
          },
          {
            label: '② 标准王牌：「お／ご ＋ 连用形／汉语名词 ＋ になる」',
            pattern: [
              { text: 'お ＋ V连用形 ＋ になる', accent: 'blue' },
              { text: '　｜　' },
              { text: 'ご ＋ 汉语サ变动词词干 ＋ になる', accent: 'blue' },
            ],
            notes: [
              ['最正统、使用面最广的尊敬语大梁！和语动词前配「お」，两字汉语サ变动词（出席・利用等）前配「ご」。'],
            ],
            example: {
              jp: [
                { text: '田中先生', reading: 'たなかせんせい' },
                { text: 'は' },
                { text: 'お' },
                { text: '帰', reading: 'かえ', accent: 'blue' },
                { text: 'りになりました', accent: 'blue' },
                { text: '。／ ' },
                { text: '田中', reading: 'たなか' },
                { text: 'さんは' },
                { text: '結婚式', reading: 'けっこんしき' },
                { text: 'に' },
                { text: 'ご' },
                { text: '出席', reading: 'しゅっせき', accent: 'blue' },
                { text: 'になりますか', accent: 'blue' },
                { text: '？' },
              ],
              plainJp: '田中先生はお帰りになりました。田中さんは結婚式にご出席になりますか？',
              cn: '田中老师已经回去了。／ 田中先生您会出席婚礼吗？',
            },
          },
          {
            label: '③ 典雅高敬：「お／ご ＋ 连用形／汉语名词 ＋ なさる」',
            pattern: [
              { text: 'お／ご ＋ 连用形／汉语名词 ＋ ' },
              { text: 'なさる', accent: 'red' },
            ],
            notes: [['把「になる」换成尊他动词「なさる」，语气更显端庄考究（特别常配汉语サ变动词）。']],
            example: {
              jp: [
                { text: '明日', reading: 'あした' },
                { text: 'から' },
                { text: 'ご' },
                { text: '旅行', reading: 'りょこう', accent: 'red' },
                { text: 'なさる', accent: 'red' },
                { text: 'そうですね。' },
              ],
              plainJp: '明日からご旅行なさるそうですね。',
              cn: '听说您从明天开始要去旅行呢。',
            },
          },
          {
            label: '④ 尊他持续体：「ている → ていらっしゃる」',
            pattern: [
              { text: 'Vて形 ＋ ' },
              { text: 'いらっしゃる', accent: 'blue' },
            ],
            notes: [
              [
                '把持续 ',
                { term: '体' },
                '「〜ている」里的「いる」换成尊他版「いらっしゃる」，就能优雅表达尊长“正在做 / 处于某状态”！',
              ],
            ],
            example: {
              jp: [
                { text: '睡眠', reading: 'すいみん' },
                { text: 'は' },
                { text: '十分', reading: 'じゅうぶん' },
                { text: 'にとれ' },
                { text: 'ていらっしゃいますか', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '睡眠は十分にとれていらっしゃいますか。',
              cn: '您睡眠还充足吗？',
            },
          },
          {
            label: '⑤ 静态事实陈述：「お／ご ＋ 连用形／汉语名词 ＋ だ（です）」',
            pattern: [
              { text: 'お／ご ＋ 连用形／汉语名词 ＋ ' },
              { text: 'だ（です）', accent: 'red' },
            ],
            notes: [
              [
                '专门用来',
                { red: '简洁播报一个既成事实或状态' },
                '（如“社长找你”“客人已经到了”），一般不用来细致描写具体动作过程。',
              ],
            ],
            example: {
              jp: [
                { text: '社長', reading: 'しゃちょう' },
                { text: 'が' },
                { text: 'お' },
                { text: '呼', reading: 'よ', accent: 'red' },
                { text: 'びです', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '社長がお呼びです。',
              cn: '社长叫您呢。',
            },
          },
        ],
      },
    },
    {
      id: 'p62-sec-5',
      num: '05',
      title: '必考变形机关：5 个特殊ラ行五段活用敬语动词',
      block: {
        type: 'items',
        lead: [
          '敬语圈里有 5 位名气最大的“滑舌 ',
          { term: '五段动词' },
          '”：',
          { red: 'いらっしゃる・おっしゃる・くださる・なさる・ござる' },
          '。它们因为天天被念叨，尾巴在两个地方发生了著名的音变偷懒：',
        ],
        items: [
          {
            label: '① 接「ます」时：连用形末尾「り → い」',
            pattern: [
              { text: 'いらっしゃいます・おっしゃいます・くださいます・なさいます・ございます', accent: 'red' },
            ],
            plainPattern: 'いらっしゃいます。おっしゃいます。くださいます。なさいます。ございます。',
            notes: [
              [
                '本来五段动词接ます要变「り」（如 走る→走ります），但这 5 个词统统变「',
                { red: 'い' },
                '」！绝不能说 × いらっしゃります、× ござります！',
              ],
            ],
          },
          {
            label: '② 接「ます」以外的其他连用形：老实保留「り」！',
            pattern: [
              { text: 'おっしゃり、', accent: 'blue' },
              { text: '（中顿）　｜　' },
              { text: 'おっしゃりながら', accent: 'blue' },
              { text: '　｜　' },
              { text: 'おっしゃりたがった', accent: 'blue' },
            ],
            notes: [
              [
                '超多人踩的坑！只要后面接的',
                { strong: '不是「ます」' },
                '——比如 ',
                { term: '中顿' },
                '、接 ',
                { term: '接续助词' },
                '「ながら」、接希望助动词「たがる」——',
                { term: '连用形' },
                '必须乖乖变回原来的「',
                { blue: 'り' },
                '」！',
              ],
            ],
            example: {
              jp: [
                { text: '先生', reading: 'せんせい' },
                { text: 'はこのように' },
                { text: 'おっしゃり', accent: 'blue' },
                { text: '、すぐお' },
                { text: '帰', reading: 'かえ' },
                { text: 'りになりました。／ ' },
                { text: '先生', reading: 'せんせい' },
                { text: 'は' },
                { text: 'おっしゃりながら', accent: 'blue' },
                { text: '、コートをお' },
                { text: '召', reading: 'め' },
                { text: 'しになりました。／ ' },
                { text: '先生', reading: 'せんせい' },
                { text: 'はそのように' },
                { text: 'おっしゃりたがった', accent: 'blue' },
                { text: 'ようですが、' },
                { text: '結局', reading: 'けっきょく' },
                { text: '口', reading: 'くち' },
                { text: 'に' },
                { text: '出', reading: 'だ' },
                { text: 'されなかったです。' },
              ],
              plainJp:
                '先生はこのようにおっしゃり、すぐお帰りになりました。先生はおっしゃりながら、コートをお召しになりました。先生はそのようにおっしゃりたがったようですが、結局口に出されなかったです。',
              cn: '老师这样说完，马上就回去了。／ 老师一边说着，一边穿上了外套。／ 老师似乎很想那样说，但最终还是没有说出口。',
            },
          },
          {
            label: '③ 命令形：除「ござる」外 4 词末尾「れ → い」（＋ませ）',
            pattern: [
              { text: 'いらっしゃい（ませ）・おっしゃい（ませ）・ください（ませ）・なさい（ませ）', accent: 'red' },
            ],
            plainPattern: 'いらっしゃいませ。おっしゃいませ。くださいませ。なさいませ。',
            notes: [
              [
                '本来五段 ',
                { term: '命令形' },
                ' 变 え段「れ」，但这 4 个（不含 ござる）全都变「',
                { red: 'い' },
                '」，后面还能再挂礼貌助动词「ます」的命令形「',
                { red: 'ませ' },
                '」：いらっしゃいませ（欢迎光临）、おっしゃいませ（请讲）、くださいませ（请赐予/给我）、なさいませ（请做）！',
              ],
              [
                '因为它们本身就是敬语动词，所以哪怕用了「命令形」，表达的依然是',
                { strong: '非常客气礼貌的邀请或请求' },
                '，绝不是粗鲁发号施令！',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p62-sec-6',
      num: '06',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、敬语四大分类坐标（本节精讲尊敬语）',
            headers: ['尊敬方向', '敬语类别', '核心机制', '学习位置'],
            rows: [
              {
                cells: [
                  { text: '说话人 → 听话人', bold: true, accent: 'blue', nowrap: true },
                  { text: '丁寧語（礼貌语）', jp: true, bold: true },
                  { text: '对听话人礼貌陈述（です・ます）' },
                  { text: 'P63 精讲', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '说话人 → 听话人', bold: true, accent: 'blue', nowrap: true },
                  { rich: [{ term: '丁重语' }, '（謙譲語Ⅱ）'] },
                  { text: '庄重措辞，表明听话人比己上位' },
                  { text: 'P63 精讲', nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '己方 → 话题他人', bold: true, accent: 'red', nowrap: true },
                  { rich: [{ term: '尊敬语' }, '（尊他语）'] },
                  { text: '直接抬高上位者的动作或状态' },
                  { text: '本节 P62 ★', bold: true, accent: 'red', nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '己方 → 话题他人', bold: true, accent: 'red', nowrap: true },
                  { rich: [{ term: '自谦语' }, '（謙譲語Ⅰ）'] },
                  { text: '贬低己方动作以间接抬高对方' },
                  { text: 'P63 精讲', nowrap: true },
                ],
              },
            ],
          },
          {
            heading: '二、尊敬语五大句型 & 特殊ラ行五段变形速查',
            headers: ['项目', '公式 / 规则', '经典例句'],
            rows: [
              {
                cells: [
                  { text: '名 / 形 / 形动', bold: true, nowrap: true },
                  { text: '专词（方・様・貴社）＋ お（和）/ ご（汉）＋ 例外（お電話・お洗濯・ごもっともだ）' },
                  { text: 'お名前 / ご意見 / お忙しい / ご立派だ', jp: true, speakText: 'お名前。ご意見。お忙しい。ご立派だ。' },
                ],
              },
              {
                cells: [
                  { text: 'れる・られる', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '未然形＋れる／られる（轻敬）' },
                  { text: '田中さんが書かれます。', jp: true, speakText: '田中さんが書かれます。' },
                ],
              },
              {
                cells: [
                  { text: 'お／ご〜になる', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '最经典标准尊他句型' },
                  {
                    text: '田中先生はお帰りになりました。',
                    jp: true,
                    speakText: '田中先生はお帰りになりました。田中さんは結婚式にご出席になりますか？',
                  },
                ],
              },
              {
                cells: [
                  { text: 'お／ご〜なさる', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '敬意更高、更典雅' },
                  { text: '明日からご旅行なさるそうですね。', jp: true, speakText: '明日からご旅行なさるそうですね。' },
                ],
              },
              {
                cells: [
                  { text: '〜ていらっしゃる', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'ている 的尊他持续体' },
                  { text: '睡眠は十分にとれていらっしゃいますか。', jp: true, speakText: '睡眠は十分にとれていらっしゃいますか。' },
                ],
              },
              {
                cells: [
                  { text: 'お／ご〜だ', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '简洁陈述事实，不描具体动作' },
                  { text: '社長がお呼びです。', jp: true, speakText: '社長がお呼びです。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '5 特殊ラ行五段', bold: true, accent: 'red', nowrap: true },
                  { text: 'いらっしゃ・おっしゃ・くださ・なさ・ござ＋います；他连用留 り；4 词命令变 い（ませ）' },
                  {
                    text: 'いらっしゃいませ ／ おっしゃりながら',
                    jp: true,
                    speakText: 'いらっしゃいませ。先生はおっしゃりながら、コートをお召しになりました。',
                  },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、尊敬语铁律三记',
        keyRules: [
          [
            { strong: '尊他铁律：' },
            '只有',
            { red: '动作主体比说话人地位高' },
            '才能用尊敬语——绝不能对自己说「私がおっしゃいました」！',
          ],
          [
            { strong: '特定形优先：' },
            '像「行く・来る・いる・食べる・言う・見る・する」这 11 组有专属特定形，直接用特定形，',
            { red: '别再画蛇添足套「お〜になる」' },
            '（下节 P63 细聊二重敬语陷阱）。',
          ],
          [
            { strong: '「り」与「い」分界线：' },
            '5 大特殊ラ行五段动词只有在接「',
            { red: 'ます' },
            '」和变「',
            { red: '命令形（ませ）' },
            '」时才变「い」，中顿和接「ながら・たがる」时乖乖保留「',
            { blue: 'り' },
            '」！',
          ],
        ],
        takeaway: ['搞定了“抬高别人”的尊敬语，下一课 P63 立刻攻克另一半江山——谦让语Ⅰ/Ⅱ、丁宁语、授受敬语、美化语和职场必考避坑指南！'],
      },
    },
  ],
  nextPreview: 'P63 · 语域-语旨（敬语2：谦让语Ⅰ/Ⅱ、丁宁语、授受敬语、美化语与避坑指南）',
};
