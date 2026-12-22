import { LessonHandout } from '../../types';

export const LESSON_89_HANDOUT: LessonHandout = {
  part: 89,
  bvid: 'BV1hK4y1S7hz',
  title: '包含助词「と」的复合表达',
  jpTitle: '助詞「と」を使った複合表現',
  intro: [
    '紧接上一课的「に」，今天轮到引用与并列高手 ',
    { term: '格助词' },
    '「と」带队出场！从聊天的“要说为什么呀（かというと）”、新闻标配的“普遍被认为（と見られている）”，到吐槽狂飙的“简直没法说（といったらありはしない）”与「思う＋もの」三连击，12 个地道表达一次收齐！',
  ],
  agenda: [
    '精准定位与评价：「〜かというと / 〜かといえば」「〜というより」「〜といっても過言ではない」',
    '舆论共识、理所当然与相辅相成：「〜と言われている / 〜と見られている」「〜ときているから（ときたら）」「〜とあいまって」',
    '极致强调与人设崩塌：「〜といったら」「〜といったら（ありはし）ない」「〜ともあろうものが」',
    '「思う」＋「もの」三连击：「〜と思ったものだから」「〜ものと思われる」「〜ものと思っていた」',
  ],
  sections: [
    {
      id: 'p89-sec-1',
      num: '01',
      title: '精准定位与修辞评价：「かというと」「というより」「過言ではない」',
      block: {
        type: 'items',
        lead: ['先收三个聊天、辩论和写小作文的王牌转折与评价句型，把你的措辞瞬间调到“精准高级档”！'],
        items: [
          {
            label: '〜かというと／〜かといえば｜① 要说原因嘛　② 要说是否……倒也未必',
            pattern: [
              { text: '疑問詞 ＋ ' },
              { text: 'かというと', accent: 'blue' },
              { text: ' 〜からだ　｜　普通形（形動去だ）＋ ' },
              { text: 'かというと', accent: 'red' },
              { text: '、そうでもない' },
            ],
            plainPattern: '彼女は英語がペラペラだ。どうしてかというと、アメリカに留学していたからだ。日本料理が好きだが、寿司が好きかというと、そうでもない。仕事はとても大変だが、辞めたいかというと、そんなことはない。',
            notes: [
              [
                '① 自问自答抛原因（前配 どうして / なぜ，后接 〜からだ）：',
                { blue: 'A：なぜ日本語を勉強していますか？　B：なぜかというと、日本のアニメが大好きだからです。' },
              ],
              [
                '② 后接委婉否定（そうでもない / そんなことはない）：',
                { red: '仕事はとても大変だが、辞めたいかというと、そんなことはない。' },
                '（工作很辛苦，但要说想辞职吧，倒也没那回事。）',
              ],
            ],
            example: {
              jp: [
                { text: '日本料理', reading: 'にほんりょうり' },
                { text: 'が' },
                { text: '好', reading: 'す' },
                { text: 'きだが、' },
                { text: '寿司', reading: 'すし' },
                { text: 'が' },
                { text: '好', reading: 'す' },
                { text: 'き', accent: 'red' },
                { text: 'かというと', accent: 'red' },
                { text: '、そうでもない。' },
              ],
              plainJp: '日本料理が好きだが、寿司が好きかというと、そうでもない。',
              cn: '我喜欢日本料理，但要说喜不喜欢寿司嘛，倒也一般。',
            },
            warning: [
              '接续小心机：形容动词词尾「だ」和疑问助词「か」打架时，',
              { red: '去掉「だ」保留「か」' },
              '（× 好きだかというと → ○ ',
              { blue: '好きかというと' },
              '）！',
            ],
          },
          {
            label: '〜というより｜与其说 A，不如说 B',
            pattern: [
              { text: 'A ＋ ' },
              { text: 'というより', accent: 'blue' },
              { text: '（むしろ）＋ B' },
            ],
            plainPattern: 'クーラーが強すぎて涼しいというより、むしろ寒い。このアニメは子供向けというより大人向けだ。',
            notes: [
              [
                '把原本不太贴切的描述 A 轻轻推开，换上更精准的 B（常配副词「むしろ」呼应）。',
              ],
              [
                '名词例：',
                { blue: 'このアニメは子供向けというより大人向けだ。' },
                '（这部动画与其说是给孩子看的，不如说是面向大人的。）',
              ],
            ],
            example: {
              jp: [
                { text: 'クーラーが' },
                { text: '強', reading: 'つよ' },
                { text: 'すぎて' },
                { text: '涼', reading: 'すず' },
                { text: 'しい' },
                { text: 'というより', accent: 'blue' },
                { text: '、むしろ' },
                { text: '寒', reading: 'さむ' },
                { text: 'い。' },
              ],
              plainJp: 'クーラーが強すぎて涼しいというより、むしろ寒い。',
              cn: '空调开得太猛了，与其说凉快，不如说冷。',
            },
          },
          {
            label: '〜といっても過言ではない｜说……也毫不为过',
            pattern: [
              { text: '普通形 ＋ ' },
              { text: 'といっても', accent: 'blue' },
              { text: '過言', reading: 'かごん', accent: 'blue' },
              { text: 'ではない', accent: 'blue' },
            ],
            plainPattern: '彼は天才だといっても過言ではない。私が成功したのは、彼女のおかげだといっても過言ではありません。',
            notes: [
              [
                '「過言（かごん）」＝言过其实的话；双重否定“并非言过其实”，用来做出极具分量的高度评价！',
              ],
              [
                '敬体例：',
                { blue: '私が成功したのは、彼女のおかげだといっても過言ではありません。' },
                '（说我的成功全靠她，也毫不为过。）',
              ],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '天才', reading: 'てんさい' },
                { text: 'だ' },
                { text: 'といっても', accent: 'blue' },
                { text: '過言', reading: 'かごん', accent: 'blue' },
                { text: 'ではない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '彼は天才だといっても過言ではない。',
              cn: '说他是天才也一点不为过。',
            },
          },
        ],
      },
    },
    {
      id: 'p89-sec-2',
      num: '02',
      title: '舆论共识、理所当然与相辅相成',
      block: {
        type: 'items',
        lead: ['看新闻、读评论文章时几乎篇篇露脸的三员大将：'],
        items: [
          {
            label: '〜と言われている ＆ 〜と見られている｜普遍被说 / 普遍被认为',
            pattern: [
              { text: '普通形 ＋ と' },
              { text: '言', reading: 'い', accent: 'blue' },
              { text: 'われている ／ と' },
              { text: '見', reading: 'み', accent: 'blue' },
              { text: 'られている' },
            ],
            plainPattern: '彼は、今一番人気のあるアイドルだと言われている。あの事件は事故ではなく、殺人である可能性が高いと見られている。',
            notes: [
              [
                '借用 ',
                { term: '被动' },
                ' ＋ 持续体把个人判断隐身，表达社会大众或专家媒体的普遍共识。',
              ],
              [
                '「と言われている」侧重“人们普遍这么说”（例：',
                { blue: '彼は、今一番人気のあるアイドルだと言われている。' },
                ' 他被公认为当下最具人气的偶像）；「と見られている」多用于新闻研判“外界普遍如此看待/推测”。',
              ],
            ],
            example: {
              jp: [
                { text: 'あの' },
                { text: '事件', reading: 'じけん' },
                { text: 'は' },
                { text: '事故', reading: 'じこ' },
                { text: 'ではなく、' },
                { text: '殺人', reading: 'さつじん' },
                { text: 'である' },
                { text: '可能性', reading: 'かのうせい' },
                { text: 'が' },
                { text: '高', reading: 'たか' },
                { text: 'い' },
                { text: 'と', accent: 'blue' },
                { text: '見', reading: 'み', accent: 'blue' },
                { text: 'られている', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'あの事件は事故ではなく、殺人である可能性が高いと見られている。',
              cn: '那起案件普遍被认为并非意外，而是他杀的可能性很高。',
            },
          },
          {
            label: '〜ときているから（＆ 〜ときたら）｜因为自带这特质，理所当然……',
            pattern: [
              { text: '普通形（形動・名去だ）＋ ' },
              { text: 'ときているから', accent: 'blue' },
              { text: '　｜　N ＋ ' },
              { text: 'ときたら', accent: 'blue' },
            ],
            plainPattern: 'このスマホは操作がすごく簡単ときているから、お年寄りに人気がある。寿司ときたら、日本酒でしょう！',
            notes: [
              [
                '画面感：前面摆出一个显而易见的鲜明卖点或特征，“正因为这样，后面那个结果简直水到渠成”！',
              ],
              [
                '搭配口语王牌「〜ときたら」（说到……那当然得配……）：',
                { blue: '寿司ときたら、日本酒でしょう！' },
                '（说到寿司，那必须配日本酒啊！）',
              ],
            ],
            example: {
              jp: [
                { text: 'このスマホは' },
                { text: '操作', reading: 'そうさ' },
                { text: 'がすごく' },
                { text: '簡単', reading: 'かんたん' },
                { text: 'ときているから', accent: 'blue' },
                { text: '、お' },
                { text: '年寄', reading: 'としよ' },
                { text: 'りに' },
                { text: '人気', reading: 'にんき' },
                { text: 'がある。' },
              ],
              plainJp: 'このスマホは操作がすごく簡単ときているから、お年寄りに人気がある。',
              cn: '这款手机因为操作极其简单，自然很受老年人欢迎。',
            },
          },
          {
            label: '〜とあいまって（相まって）｜和……相辅相成、共同作用',
            pattern: [
              { text: 'A と B が' },
              { text: '相', reading: 'あい', accent: 'blue' },
              { text: 'まって', accent: 'blue' },
              { text: ' ／ N と' },
              { text: '相', reading: 'あい', accent: 'blue' },
              { text: 'まって', accent: 'blue' },
            ],
            plainPattern: 'あのレストランはきれいな夜景と音楽があいまって、ロマンチックだった。きれいな海とあいまって、素晴らしい景色だった。',
            notes: [
              [
                '1 + 1 > 2 的神仙化学反应！两种因素相互叠加，把整体效果拉满（多用于好效果，有时也用于坏因素叠加）。',
              ],
              [
                '另例：',
                { blue: 'きれいな海とあいまって、素晴らしい景色だった。' },
                '（与蔚蓝大海相映成趣，景色美极了。）',
              ],
            ],
            example: {
              jp: [
                { text: 'あのレストランはきれいな' },
                { text: '夜景', reading: 'やけい' },
                { text: 'と' },
                { text: '音楽', reading: 'おんがく' },
                { text: 'が' },
                { text: 'あいまって', accent: 'blue' },
                { text: '、ロマンチックだった。' },
              ],
              plainJp: 'あのレストランはきれいな夜景と音楽があいまって、ロマンチックだった。',
              cn: '那家餐厅美丽的夜景和音乐相得益彰，特别浪漫。',
            },
          },
        ],
      },
    },
    {
      id: 'p89-sec-3',
      num: '03',
      title: '极致强调与人设崩塌：「といったら」「といったらない」「ともあろうものが」',
      block: {
        type: 'items',
        lead: ['这一组情绪拉满——死犟到底、夸张到极致、以及痛斥大人物干出掉价事，个个带劲！'],
        items: [
          {
            label: '〜といったら〜｜说……就是……（强硬死犟）',
            pattern: [
              { text: 'A ＋ と' },
              { text: '言', reading: 'い', accent: 'red' },
              { text: 'ったら', accent: 'red' },
              { text: ' ＋ A' },
            ],
            plainPattern: '行かないと言ったら行かないんだ。嫌と言ったら嫌！',
            notes: [
              [
                '前后重复同一个词，态度极其坚决，寸步不让！注意',
                { red: '形容动词必须去掉「だ」' },
                '：',
                { red: '嫌と言ったら嫌！' },
                '（说讨厌就是讨厌！）',
              ],
            ],
            example: {
              jp: [
                { text: '行', reading: 'い', accent: 'red' },
                { text: 'かないと' },
                { text: '言', reading: 'い', accent: 'red' },
                { text: 'ったら', accent: 'red' },
                { text: '行', reading: 'い', accent: 'red' },
                { text: 'かないんだ。' },
              ],
              plainJp: '行かないと言ったら行かないんだ。',
              cn: '说不去就是不去！',
            },
          },
          {
            label: '〜といったら（ありはし）ない｜简直……得没法说（最高程度）',
            pattern: [
              { text: 'N / い形・な形 ＋ と' },
              { text: '言', reading: 'い', accent: 'red' },
              { text: 'ったら（ありはし）ない', accent: 'red' },
            ],
            plainPattern: '北海道の寒さと言ったらない。北海道は寒いと言ったらない。N1の難しさと言ったらありはしない。お母さんの料理は美味しいと言ったらない。',
            notes: [
              [
                '程度爆表，口语感十足！名词、形容词均可接：',
                { blue: '北海道の寒さと言ったらない' },
                ' / ',
                { blue: '北海道は寒いと言ったらない' },
                '（北海道简直冷得没法说）。',
              ],
              [
                '高频口语缩略：',
                { blue: 'と言ったらない → ったらない' },
                '；',
                { blue: 'ありはしない → ありゃしない' },
                '。',
              ],
            ],
            example: {
              jp: [
                { text: 'N1の' },
                { text: '難', reading: 'むずか' },
                { text: 'しさと' },
                { text: '言', reading: 'い', accent: 'red' },
                { text: 'ったらありはしない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'N1の難しさと言ったらありはしない。',
              cn: 'N1 简直难得没法说！',
            },
            warning: [
              'N1 黄金陷阱！加上「',
              { red: 'ありはしない' },
              '」时',
              { red: '只能用于消极评价' },
              '！夸奖妈妈做菜好吃只能说 ○ ',
              { blue: 'お母さんの料理は美味しいと言ったらない' },
              '，绝不能说 ',
              { red: '× お母さんの料理は美味しいと言ったらありはしない' },
              '！',
            ],
          },
          {
            label: '〜ともあろうものが｜堂堂……竟然……',
            pattern: [
              { text: '高地位・受敬重 N ＋ ' },
              { text: 'ともあろうものが', accent: 'red' },
            ],
            plainPattern: '社長ともあろうものが、会社のお金を使い込んでいたとは信じがたい。',
            notes: [
              [
                '“人设大崩塌”专用吐槽！前项必须是社会地位高、理应以身作则的身份（社长、老师、政治家、冠军等），后项怒斥与其身份极不相称的丢人举动。',
              ],
            ],
            example: {
              jp: [
                { text: '社長', reading: 'しゃちょう' },
                { text: 'ともあろうものが', accent: 'red' },
                { text: '、' },
                { text: '会社', reading: 'かいしゃ' },
                { text: 'のお' },
                { text: '金', reading: 'かね' },
                { text: 'を' },
                { text: '使', reading: 'つか' },
                { text: 'い' },
                { text: '込', reading: 'こ' },
                { text: 'んでいたとは' },
                { text: '信', reading: 'しん' },
                { text: 'じがたい。' },
              ],
              plainJp: '社長ともあろうものが、会社のお金を使い込んでいたとは信じがたい。',
              cn: '堂堂社长竟然挪用公司公款，简直令人难以置信。',
            },
          },
        ],
      },
    },
    {
      id: 'p89-sec-4',
      num: '04',
      title: '「思う」＋「もの」三连击：辩解、正式推测与“本以为”',
      block: {
        type: 'items',
        lead: [
          '把引用「と」、',
          { term: '形式名词' },
          '「もの」和「思う」玩出花样，立刻派生出三大极高频 ',
          { term: '情态' },
          ' 表达：',
        ],
        items: [
          {
            label: '〜と思ったものだから｜心想着……（委屈辩解）',
            pattern: [
              { text: '普通形 ＋ と' },
              { text: '思', reading: 'おも', accent: 'blue' },
              { text: 'ったものだから', accent: 'blue' },
            ],
            plainPattern: '今日は雨が降らないと思ったものだから、傘を持ってこなかったよ。',
            notes: [['融合了「ものだから」的找借口/辩解色彩，用来解释自己因为当初那样想才惹出后面的小失误。']],
            example: {
              jp: [
                { text: '今日', reading: 'きょう' },
                { text: 'は' },
                { text: '雨', reading: 'あめ' },
                { text: 'が' },
                { text: '降', reading: 'ふ' },
                { text: 'らない' },
                { text: 'と', accent: 'blue' },
                { text: '思', reading: 'おも', accent: 'blue' },
                { text: 'ったものだから', accent: 'blue' },
                { text: '、' },
                { text: '傘', reading: 'かさ' },
                { text: 'を' },
                { text: '持', reading: 'も' },
                { text: 'ってこなかったよ。' },
              ],
              plainJp: '今日は雨が降らないと思ったものだから、傘を持ってこなかったよ。',
              cn: '我心想着今天不会下雨嘛，所以就没带伞来。',
            },
          },
          {
            label: '〜ものと思われる｜被推测为……（正式客观）',
            pattern: [
              { text: '普通形 ＋ ' },
              { text: 'ものと', accent: 'blue' },
              { text: '思', reading: 'おも', accent: 'blue' },
              { text: 'われる', accent: 'blue' },
            ],
            plainPattern: '今回の事故は、飲酒運転によって起こったものと思われます。',
            notes: [
              [
                '利用 ',
                { term: '自发' },
                '「思われる」＋「もの」把主观判断包装成沉稳正式的官方推测，常见于事故通报、报告书和新闻播报。',
              ],
            ],
            example: {
              jp: [
                { text: '今回', reading: 'こんかい' },
                { text: 'の' },
                { text: '事故', reading: 'じこ' },
                { text: 'は、' },
                { text: '飲酒運転', reading: 'いんしゅうんてん' },
                { text: 'によって' },
                { text: '起', reading: 'お' },
                { text: 'こった' },
                { text: 'ものと', accent: 'blue' },
                { text: '思', reading: 'おも', accent: 'blue' },
                { text: 'われます', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '今回の事故は、飲酒運転によって起こったものと思われます。',
              cn: '本次事故推测很可能是由酒驾引起的。',
            },
          },
          {
            label: '〜ものと思っていた｜原本一直以为……',
            pattern: [
              { text: '普通形 ＋ ' },
              { text: 'ものと', accent: 'blue' },
              { text: '思', reading: 'おも', accent: 'blue' },
              { text: 'っていた', accent: 'blue' },
            ],
            plainPattern: '山田君はパーティーに来ないものと思っていた。',
            notes: [['暗含“原本认定理所当然会那样，结果现实却打脸了”的意外反转感！']],
            example: {
              jp: [
                { text: '山田君', reading: 'やまだくん' },
                { text: 'はパーティーに' },
                { text: '来', reading: 'こ' },
                { text: 'ない' },
                { text: 'ものと', accent: 'blue' },
                { text: '思', reading: 'おも', accent: 'blue' },
                { text: 'っていた', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '山田君はパーティーに来ないものと思っていた。',
              cn: '我原本一直以为山田不会来参加派对的。',
            },
          },
        ],
      },
    },
    {
      id: 'p89-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、含「と」复合表达 12 强速查表',
            headers: ['句型', '核心含义', '关键细节 / 避坑', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜かというと / かといえば', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '① 要说原因　② 倒也未必' },
                  { text: '形容动词去「だ」留「か」' },
                  { text: '寿司が好きかというとそうでもない', jp: true, speakText: '日本料理が好きだが、寿司が好きかというと、そうでもない。' },
                ],
              },
              {
                cells: [
                  { text: '〜というより', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '与其说 A，不如说 B' },
                  { text: '常与「むしろ」搭配' },
                  { text: '涼しいというより、むしろ寒い', jp: true, speakText: 'クーラーが強すぎて涼しいというより、むしろ寒い。' },
                ],
              },
              {
                cells: [
                  { text: '〜といっても過言ではない', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '说……也毫不为过' },
                  { text: '高度评价、书面/演说常用' },
                  { text: '彼は天才だといっても過言ではない', jp: true, speakText: '彼は天才だといっても過言ではない。' },
                ],
              },
              {
                cells: [
                  { text: '〜と言われている / 見られている', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '普遍被说 / 普遍被认为' },
                  { text: '新闻与客观转述标配' },
                  { text: '殺人である可能性が高いと見られている', jp: true, speakText: 'あの事件は事故ではなく、殺人である可能性が高いと見られている。' },
                ],
              },
              {
                cells: [
                  { text: '〜ときているから（ときたら）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '因为自带特质而理所应当' },
                  { text: '「ときたら」＝说到……当然' },
                  { text: '操作が簡単ときているから人気がある', jp: true, speakText: 'このスマホは操作がすごく簡単ときているから、お年寄りに人気がある。' },
                ],
              },
              {
                cells: [
                  { text: '〜とあいまって', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '与……相互结合、相得益彰' },
                  { text: 'AとBがあいまって / Aとあいまって' },
                  { text: '夜景と音楽があいまってロマンチックだ', jp: true, speakText: 'あのレストランはきれいな夜景と音楽があいまって、ロマンチックだった。' },
                ],
              },
              {
                cells: [
                  { text: 'Aと言ったらA', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '说……就是……（强硬强调）' },
                  { text: '形容动词去「だ」（嫌と言ったら嫌）' },
                  { text: '行かないと言ったら行かないんだ', jp: true, speakText: '行かないと言ったら行かないんだ。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜といったら（ありはし）ない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '简直……得没法说（最高级）' },
                  { text: '带「ありはしない」限消极！口语缩略 ったらない / ありゃしない' },
                  { text: 'N1の難しさと言ったらありはしない', jp: true, speakText: 'N1の難しさと言ったらありはしない。' },
                ],
              },
              {
                cells: [
                  { text: '〜ともあろうものが', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '堂堂……竟然……' },
                  { text: '前项高地位，后项掉价行为' },
                  { text: '社長ともあろうものが信じがたい', jp: true, speakText: '社長ともあろうものが、会社のお金を使い込んでいたとは信じがたい。' },
                ],
              },
              {
                cells: [
                  { text: '〜と思ったものだから', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '心想着……（辩解理由）' },
                  { text: '带找借口/解释失误的语气' },
                  { text: '降らないと思ったものだから傘がない', jp: true, speakText: '今日は雨が降らないと思ったものだから、傘を持ってこなかったよ。' },
                ],
              },
              {
                cells: [
                  { text: '〜ものと思われる', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '被推测为……（正式客观）' },
                  { text: '新闻通报、正式报告常用' },
                  { text: '飲酒運転によって起こったものと思われる', jp: true, speakText: '今回の事故は、飲酒運転によって起こったものと思われます。' },
                ],
              },
              {
                cells: [
                  { text: '〜ものと思っていた', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '原本一直以为……' },
                  { text: '暗含现实与预想相反' },
                  { text: 'パーティーに来ないものと思っていた', jp: true, speakText: '山田君はパーティーに来ないものと思っていた。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、本节三大必杀记忆点',
        keyRules: [
          [{ strong: '「ありはしない」只走消极路线：' }, '夸奖美味只能说「美味しいと言ったらない」，加上「ありはしない」立马变病句！'],
          [{ strong: '形容动词见「か / と言ったら」去「だ」：' }, '「好きかというと」「嫌と言ったら嫌」——顺口又符合规则。'],
          [{ strong: '「思う＋もの」一字分三境：' }, '「思ったものだから」＝辩解；「ものと思われる」＝正式推测；「ものと思っていた」＝本以为却反转！'],
        ],
        takeaway: ['「に」和「と」两大复合军团已全部收编，下一课直接迎来 N2–N1 剩余 24 个高阶杂牌复合表达的大总攻！'],
      },
    },
  ],
  nextPreview: 'P90 · 其他复合表达（24 个高阶 N2/N1 复合句型一网打尽！）',
};
