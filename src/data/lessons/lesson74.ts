import { LessonHandout } from '../../types';

export const LESSON_74_HANDOUT: LessonHandout = {
  part: 74,
  bvid: 'BV1hK4y1S7hz',
  title: '可能与难易表达',
  jpTitle: '可能と難易の表現',
  intro: [
    '为什么不能对客户问「名前を書けますか？」？为什么「日本語を話し得る」是病句？「なりかねない」明明带「ない」，为啥反而翻译成“很可能会……”？今天先夯实 ',
    { term: '意志动词' },
    ' vs ',
    { term: '无意志动词' },
    ' 的底层地基，再一口气横扫 ',
    { term: '可能态' },
    ' 三大红线、难易表达五件套与「得る／かねる」全部陷阱！',
  ],
  agenda: [
    '底层地基：无意志动词 7 大门派 + 意志/无意志的“变脸术”',
    '可能态三大铁律：无意志无可能态 / 禁提许可请求 / 禁表能力变化',
    '难易表达全图谱：「やすい」「にくい」「づらい」「がたい」「に難くない」',
    '高阶可能性与婉拒：「〜得る（える・うる）」「〜かねる」「〜かねない」',
  ],
  sections: [
    {
      id: 'p74-sec-1',
      num: '01',
      title: '底层地基：无意志动词 7 大类',
      block: {
        type: 'table',
        table: {
          heading: '哪些动词归“老天爷和身体说了算”？（无意志动词 7 大家族）',
          lead: [
            '学可能与难易之前，先认清这 7 类 ',
            { term: '无意志动词' },
            '——因为它们本身不受主观控制，直接决定了后面能不能变可能态、能不能接「づらい／がたい」：',
          ],
          headers: ['类别', '典型例句', '中文意思'],
          rows: [
            {
              cells: [
                { text: '① 存在', bold: true, accent: 'blue', nowrap: true },
                { text: '机の上に財布がある。', jp: true, speakText: '机の上に財布がある。' },
                { text: '桌子上有钱包。' },
              ],
            },
            {
              cells: [
                { text: '② 自然现象', bold: true, accent: 'blue', nowrap: true },
                { text: 'もう春なのに、昨日から雪が降っている。', jp: true, speakText: 'もう春なのに、昨日から雪が降っている。' },
                { text: '明明已经春天了，从昨天起却一直在下雪。' },
              ],
            },
            {
              cells: [
                { text: '③ 生理现象', bold: true, accent: 'blue', nowrap: true },
                { text: '寒いのか、子猫はずっと震えていた。', jp: true, speakText: '寒いのか、子猫はずっと震えていた。' },
                { text: '大概是冷吧，小猫一直在发抖。' },
              ],
            },
            {
              cells: [
                { text: '④ 生理/情绪反应', bold: true, accent: 'blue', nowrap: true },
                { text: 'あいつの態度、ムカつく。', jp: true, speakText: 'あいつの態度、ムカつく。' },
                { text: '那家伙的态度真让人火大。' },
              ],
            },
            {
              cells: [
                { text: '⑤ 自然发生的动作', bold: true, accent: 'blue', nowrap: true },
                { text: '理想の女性にようやく巡り合えた。', jp: true, speakText: '理想の女性にようやく巡り合えた。' },
                { text: '终于邂逅了理想中的女性。' },
              ],
            },
            {
              cells: [
                { text: '⑥ 含被动意味的自动词', bold: true, accent: 'blue', nowrap: true },
                { text: '入学試験に受かりました。', jp: true, speakText: '入学試験に受かりました。' },
                { text: '考上入学考试了！（被录取）' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '⑦ 可能态（表状态）', bold: true, accent: 'red', nowrap: true },
                { text: '日本語が話せます。', jp: true, speakText: '日本語が話せます。' },
                { text: '会说日语。（能力是一种静态状态！）' },
              ],
            },
          ],
          note: [
            '💡 特别留意：',
            { term: '可能态' },
            ' 自己本身也属于',
            { red: '无意志动词（表示一种能力状态）' },
            '，所以不可能给可能态再套一层命令或可能！',
          ],
        },
      },
    },
    {
      id: 'p74-sec-2',
      num: '02',
      title: '身份切换 & 可能态三大红线',
      block: {
        type: 'items',
        lead: ['分清意志与无意志的边界后，牢牢盯紧可能态最容易丢分的三条高压红线：'],
        items: [
          {
            label: '意志 / 无意志的“变脸术”',
            pattern: [{ text: '① 意志动词当无意志用（无意识）　② 双面动词（例：忘れる）', accent: 'blue' }],
            plainPattern: '気づいたら、1キロも泳いでいた。',
            notes: [
              ['① ', { strong: '没察觉地做了某事：' }, '「泳ぐ」本是意志动词，但在「気づいたら、', { blue: '1キロも泳いでいた' }, '（回过神来竟然游了一公里）」里转成了无意志用法！'],
              ['② ', { strong: '同一个词两副面孔（以「忘れる」为例）：' }, '意志「こんなことは、早く', { blue: '忘れよう' }, '（这种事赶紧忘掉吧！）」 vs 无意志「その人の名前は', { red: '忘れちゃった' }, '（不小心把那人名字忘了）」。'],
            ],
            example: {
              jp: [
                { text: '気', reading: 'き' },
                { text: 'づいたら、' },
                { text: '1キロ', reading: 'いちキロ' },
                { text: 'も' },
                { text: '泳', reading: 'およ', accent: 'blue' },
                { text: 'いでいた。' },
              ],
              plainJp: '気づいたら、1キロも泳いでいた。',
              cn: '回过神来，竟然不知不觉游了一公里。',
              note: '双面词例：こんなことは、早く忘れよう。（意志）／ その人の名前は忘れちゃった。（无意志）',
            },
          },
          {
            label: '红线一：无意志动词一般没有可能态',
            pattern: [{ text: '无意志动词 × 可能态', accent: 'red' }],
            notes: [
              ['既然动作本身就由不得你控制（如下雨、发抖、考上、存在），自然谈不上“我能/不能做”，所以 ', { term: '无意志动词' }, ' 一般没有 ', { term: '可能态' }, '。'],
            ],
          },
          {
            label: '红线二：不能用可能态表“许可请求”',
            pattern: [{ text: '× 名前を書けますか？　→　○ 名前を書いてもいいですか？', accent: 'red' }],
            plainPattern: 'こちらに名前を書いてもいいですか？',
            notes: [
              ['问「書けますか？」字面是在质疑“你具备写字的能力吗（你是文盲吗）？”——请求许可必须用「', { blue: '〜てもいいですか' }, '」！'],
            ],
            example: {
              jp: [
                { text: 'こちらに' },
                { text: '名前', reading: 'なまえ' },
                { text: 'を' },
                { text: '書', reading: 'か' },
                { text: 'いてもいいですか', accent: 'blue' },
                { text: '？' },
              ],
              plainJp: 'こちらに名前を書いてもいいですか？',
              cn: '我可以把名字写在这儿吗？（× こちらに名前を書けますか？）',
            },
          },
          {
            label: '红线三：可能态只表“状态”，不能直接表“变化”',
            pattern: [{ text: '× 練習して歩けました　→　○ 練習して歩けるようになりました', accent: 'red' }],
            plainPattern: '歩けるようになりました。',
            notes: [
              ['想表达“从不会/不能 → 终于会/能了”的动态跨越，必须给可能态接上表变化的「', { blue: '〜ようになる' }, '」！'],
            ],
            example: {
              jp: [
                { text: '事故', reading: 'じこ' },
                { text: 'に' },
                { text: '遭', reading: 'あ' },
                { text: 'って' },
                { text: '歩', reading: 'ある' },
                { text: 'けなかった' },
                { text: '田中', reading: 'たなか' },
                { text: 'さんが、' },
                { text: '練習', reading: 'れんしゅう' },
                { text: 'して' },
                { text: '歩', reading: 'ある' },
                { text: 'けるようになりました', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '事故に遭って歩けなかった田中さんが、練習して歩けるようになりました。',
              cn: '遭遇事故一度无法行走的田中，经过康复练习终于重新能走路了。',
            },
          },
        ],
      },
    },
    {
      id: 'p74-sec-3',
      num: '03',
      title: '难易表达五件套：「やすい / にくい / づらい / がたい / に難くない」',
      block: {
        type: 'items',
        lead: ['都翻译成“容易 / 难”，但背后的“客观难、心里难、几乎不可能”全分得明明白白：'],
        items: [
          {
            label: '〜やすい（容易做……）',
            pattern: [{ text: '动词连用形（ます形词干） ＋ やすい', accent: 'blue' }],
            plainPattern: '分かりやすい',
            notes: [['表达动作轻松好做，或事物具备“容易产生某种变化”的倾向。']],
            example: {
              jp: [
                { text: '先生', reading: 'せんせい' },
                { text: 'の' },
                { text: '説明', reading: 'せつめい' },
                { text: 'はいつも' },
                { text: '分', reading: 'わ' },
                { text: 'かりやすい', accent: 'blue' },
                { text: 'です。' },
              ],
              plainJp: '先生の説明はいつも分かりやすいです。',
              cn: '老师的讲解总是通俗易懂。',
            },
          },
          {
            label: '〜にくい（客观上难以做……）',
            pattern: [{ text: '动词连用形 ＋ にくい', accent: 'blue' }],
            plainPattern: '分かりにくい',
            notes: [['最通用的“难”，多指物理条件或事物本身属性导致的客观不便（可用在意志和无意志动词上）。']],
            example: {
              jp: [
                { text: '先生', reading: 'せんせい' },
                { text: 'の' },
                { text: '説明', reading: 'せつめい' },
                { text: 'はいつも' },
                { text: '分', reading: 'わ' },
                { text: 'かりにくい', accent: 'blue' },
                { text: 'です。' },
              ],
              plainJp: '先生の説明はいつも分かりにくいです。',
              cn: '老师的讲解总是晦涩难懂。',
            },
          },
          {
            label: '〜づらい（因心理顾虑/痛苦而难以……）',
            pattern: [{ text: '意志动词连用形 ＋ づらい', accent: 'red' }],
            plainPattern: '言いづらいこと',
            notes: [
              ['重点在于', { red: '心理纠结、不好意思、精神或身体吃力' }, '（偏正式书面感一点），', { red: '不能用于无意志动词' }, '！'],
            ],
            example: {
              jp: [
                { text: '言', reading: 'い' },
                { text: 'いづらい', accent: 'red' },
                { text: 'こと。' },
              ],
              plainJp: '言いづらいこと。',
              cn: '难以启齿的事。',
            },
          },
          {
            label: '〜がたい（几乎不可能……）',
            pattern: [{ text: '意志动词连用形 ＋ がたい', accent: 'red' }],
            plainPattern: '信じがたい',
            notes: [
              ['程度比「にくい／づらい」硬核得多——', { red: '几乎完全不可能实现' }, '！属于偏生硬的书面语，同样', { red: '不能用于无意志动词' }, '（高频搭档：信じがたい、許しがたい、理解しがたい）。'],
            ],
            example: {
              jp: [
                { text: 'まじめな' },
                { text: '彼', reading: 'かれ' },
                { text: 'が' },
                { text: '嘘', reading: 'うそ' },
                { text: 'をついているとは' },
                { text: '信', reading: 'しん' },
                { text: 'じがたい', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'まじめな彼が嘘をついているとは信じがたい。',
              cn: '老实巴交的他竟然在撒谎，实在令人难以置信。',
            },
          },
          {
            label: '〜に難くない（不难……｜读作 かたくない！）',
            pattern: [{ text: '想像 / 想像する / 察する 等少数词 ＋ に難くない（かたくない）', accent: 'blue' }],
            plainPattern: '想像に難くない',
            notes: [
              ['双重否定表肯定：“并不困难 → 很容易就能想到”。'],
              ['⚠️ ', { strong: '两处必考点：' }, '①「難い」在这里读清音 ', { red: 'かたい' }, '（不是 むずかしい）；② 前面能接的词屈指可数，几乎只搭「', { blue: '想像 / 想像する / 察する' }, '」等极少数词！'],
            ],
            example: {
              jp: [
                { text: '手間', reading: 'てま' },
                { text: 'がかかるのは' },
                { text: '想像', reading: 'そうぞう' },
                { text: 'に' },
                { text: '難', reading: 'かた', accent: 'blue' },
                { text: 'くない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '手間がかかるのは想像に難くない。',
              cn: '这事儿非常费工夫，是不难想象的。',
            },
          },
        ],
      },
    },
    {
      id: 'p74-sec-4',
      num: '04',
      title: '高阶可能性与婉拒：「得る」「かねる」「かねない」',
      block: {
        type: 'items',
        lead: ['最后攻克 N2–N1 阅读里的“可能性三兄弟”——读音、能力边界、正反极性处处是坑：'],
        items: [
          {
            label: '〜得る（える・うる）（有可能……｜仅限事物的客观可能性）',
            pattern: [{ text: '动词连用形 ＋ 得る（える・うる） ／ 否定：得ない（只能读 えない！）', accent: 'blue' }],
            plainPattern: '考え得る、あり得ません',
            notes: [
              ['① ', { strong: '读音必考：' }, '肯定形可读「える」或「うる」，但', { red: '否定形「得ない」只能读「えない」' }, '（绝没有 うない）！'],
              ['② ', { strong: '语域区分：' }, '只有「', { blue: 'あり得る／あり得ない' }, '」日常口语常说（如：そのニュースが本当だなんて、あり得ません），其余基本是生硬书面语（例：誰も予想し得なかった／自動車事故は誰にでも起こり得るものである）。'],
              ['③ ', { red: '不能表达人的能力！' }, '个人技能必须用 ', { term: '可能态' }, '：× 日本語を', { red: '話し得る' }, ' → ○ 日本語が／を', { blue: '話せる' }, '（能力对象通常用 ', { term: '格助词' }, '「が」，也可用「を」，两者细微差别将在 P96 ', { term: '格的交替' }, ' 详解）。'],
            ],
            example: {
              jp: [
                { text: 'これは' },
                { text: '考', reading: 'かんが' },
                { text: 'え' },
                { text: '得', reading: 'う', accent: 'blue' },
                { text: 'る', accent: 'blue' },
                { text: '最悪', reading: 'さいあく' },
                { text: 'の' },
                { text: '事態', reading: 'じたい' },
                { text: 'です。' },
              ],
              plainJp: 'これは考え得る最悪の事態です。',
              cn: '这是所能想到的最坏事态。',
              note: '高频另例：誰も予想し得なかった。／ 自動車事故は誰にでも起こり得るものである。／ そのニュースが本当だなんて、あり得ません。',
            },
          },
          {
            label: '〜かねる（想做但实在做不到 / 委婉拒绝）',
            pattern: [{ text: '动词连用形 ＋ かねる', accent: 'blue' }],
            plainPattern: 'しかねます',
            notes: [
              ['职场和客服最爱的“温柔挡箭牌”——不是我不想帮，而是身份、条件或良心所限实在办不到，用来', { strong: '礼貌婉拒' }, '超好用！'],
            ],
            example: {
              jp: [
                { text: '専門家', reading: 'せんもんか' },
                { text: 'ではないので' },
                { text: '適切', reading: 'てきせつ' },
                { text: 'なアドバイスはし' },
                { text: 'かねます', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '専門家ではないので適切なアドバイスはしかねます。',
              cn: '因为我不是专家，实在难以给出恰当的建议。',
            },
          },
          {
            label: '〜かねない（极有可能发生［坏事］！）',
            pattern: [{ text: '动词连用形 ＋ かねない（否定形反而表“很有可能”！）', accent: 'red' }],
            plainPattern: 'なりかねない',
            notes: [
              ['千万别被尾巴的「ない」骗了！「做不到 → 并非做不到 → ', { red: '指不定真会出这档子坏事！' }, '」——专门用来警告', { red: '令人担心的不良后果' }, '！'],
            ],
            example: {
              jp: [
                { text: 'こんなにも' },
                { text: '暑', reading: 'あつ' },
                { text: 'いと' },
                { text: '熱中症', reading: 'ねっちゅうしょう' },
                { text: 'になり' },
                { text: 'かねない', accent: 'red' },
                { text: 'から、ちゃんと' },
                { text: '水分補給', reading: 'すいぶんほきゅう' },
                { text: 'しよう。' },
              ],
              plainJp: 'こんなにも暑いと熱中症になりかねないから、ちゃんと水分補給しよう。',
              cn: '天这么热的话很可能会中暑，一定要好好补充水分！',
            },
          },
        ],
      },
    },
    {
      id: 'p74-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、可能与难易表达全景速查表',
            headers: ['表达形式', '核心语义', '限制与避坑', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '可能态', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '个人能力 / 静态状态' },
                  { text: '无意志无可能态；禁求许可；表变化接「ようになる」' },
                  { text: '練習して歩けるようになりました。', jp: true, speakText: '練習して歩けるようになりました。' },
                ],
              },
              {
                cells: [
                  { text: '〜やすい', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '容易做……' },
                  { text: '动词连用形＋やすい' },
                  { text: '先生の説明は分かりやすい。', jp: true, speakText: '先生の説明はいつも分かりやすいです。' },
                ],
              },
              {
                cells: [
                  { text: '〜にくい', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '客观上难以……' },
                  { text: '物理/性质导致的难，最通用' },
                  { text: '先生の説明は分かりにくい。', jp: true, speakText: '先生の説明はいつも分かりにくいです。' },
                ],
              },
              {
                cells: [
                  { text: '〜づらい', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '心理/痛楚上难以……' },
                  { text: '心理顾虑、偏书面；禁接无意志动词' },
                  { text: '言いづらいこと。', jp: true, speakText: '言いづらいこと。' },
                ],
              },
              {
                cells: [
                  { text: '〜がたい', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '几乎不可能……' },
                  { text: '生硬书面语；禁接无意志动词' },
                  { text: '嘘をついているとは信じがたい。', jp: true, speakText: 'まじめな彼が嘘をついているとは信じがたい。' },
                ],
              },
              {
                cells: [
                  { text: '〜に難くない', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '不难……' },
                  { text: '读「かたくない」；仅接想像・察する等少数词' },
                  { text: '手間がかかるのは想像に難くない。', jp: true, speakText: '手間がかかるのは想像に難くない。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜得る（える・うる）', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '事物的客观可能性' },
                  { text: '否定必读「えない」；禁表能力；仅あり得る可口语' },
                  { text: 'これは考え得る最悪の事態です。', jp: true, speakText: 'これは考え得る最悪の事態です。' },
                ],
              },
              {
                cells: [
                  { text: '〜かねる', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '想做但做不到 / 婉拒' },
                  { text: '商务礼貌拒绝神器' },
                  { text: '適切なアドバイスはしかねます。', jp: true, speakText: '専門家ではないので適切なアドバイスはしかねます。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜かねない', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '极可能发生（坏事）' },
                  { text: '形似否定、实表坏结果的可能性！' },
                  { text: '熱中症になりかねない。', jp: true, speakText: 'こんなにも暑いと熱中症になりかねないから、ちゃんと水分補給しよう。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、四句考试救命口诀',
        keyRules: [
          [{ strong: '可能态不管“求许可”和“变会了”：' }, '求许可换「〜てもいいですか」，表从不会到会换「〜ようになる」。'],
          [{ strong: '“三难”阶梯：' }, '客观不便 ', { blue: 'にくい' }, ' ＜ 心里纠结 ', { red: 'づらい' }, ' ＜ 几乎不可能 ', { red: 'がたい' }, '（后俩绝不沾无意志动词）。'],
          [{ strong: '「得る」管事不管人：' }, '车祸可能发生（起こり得る），但“会说日语”绝不能用「話し得る」，老实用「話せる」！否定永远读「', { red: 'えない' }, '」。'],
          [{ strong: '「かねる」婉拒，「かねない」预警：' }, '一个是客气说“实在办不到”，一个是拉响警报“弄不好要出事”！'],
        ],
        takeaway: ['搞定可能与难易表达，下一节 P75 正式开启高阶「复合接续助词」大篇章——先从“条件”打响第一枪！'],
      },
    },
  ],
  nextPreview: 'P75 · 复合接续助词-条件（ては・とすれば・とあれば・とあっては・てみると 等）',
};
