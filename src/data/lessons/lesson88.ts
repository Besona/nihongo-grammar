import { LessonHandout } from '../../types';

export const LESSON_88_HANDOUT: LessonHandout = {
  part: 88,
  bvid: 'BV1hK4y1S7hz',
  title: '包含助词「に」的复合表达',
  jpTitle: '助詞「に」を使った複合表現',
  intro: [
    '把 ',
    { term: '格助词' },
    '「に」和动词、形式名词揉在一起，会批量爆出 N2–N1 最爱考的 15 组高阶复合表达！今天按四大画面分组记忆：',
    { blue: '动词原地打转' },
    '、',
    { red: '冲到极限与能力评估' },
    '、样态用途、以及假装戏精与转述情报源，一遍刷透！',
  ],
  agenda: [
    '动词重叠四连击：「〜に〜」「〜に〜ない」「〜には〜が」「〜（よ）うにも〜ない」',
    '抵达极限与程度评估：「〜に至って（は/も）」「〜に至るまで」「〜に堪える」「〜には及ばない」「〜には当たらない」「〜には無理がある」',
    '样态与用途基准：「〜そうにする」「〜そうになる」「〜のに（必要・评价・用途）」',
    '假装戏精与情报转述：「〜たことにする」「〜言うことには（〜ところによると）」',
  ],
  sections: [
    {
      id: 'p88-sec-1',
      num: '01',
      title: '动词重叠四连击：持续、受阻与“做是做了”',
      block: {
        type: 'items',
        lead: [
          '把同一个动词一前一后夹住「に」，瞬间画出四种极具张力的动态：没完没了、想做不能、做归做但结果悬念/惨淡！',
        ],
        items: [
          {
            label: '〜に〜｜没完没了地…… / 苦苦期盼',
            pattern: [
              { text: 'V ' },
              { text: '連用形', reading: 'れんようけい' },
              { text: ' ＋ に ＋ 同一 V', accent: 'blue' },
            ],
            plainPattern: '泣きに泣く。待ちに待った正月。',
            notes: [
              [
                '画面感：同一个动作循环播放、持续极久！经典搭配：',
                { blue: '泣きに泣く' },
                '（哭个不停）、',
                { blue: '待ちに待った正月' },
                '（期盼已久的新年）。',
              ],
            ],
            example: {
              jp: [
                { text: '待', reading: 'ま', accent: 'blue' },
                { text: 'ちに', accent: 'blue' },
                { text: '待', reading: 'ま', accent: 'blue' },
                { text: 'った', accent: 'blue' },
                { text: '正月', reading: 'しょうがつ' },
                { text: 'がついに' },
                { text: '来', reading: 'き' },
                { text: 'た。' },
              ],
              plainJp: '待ちに待った正月がついに来た。',
              cn: '期盼已久的新年终于来了。',
            },
          },
          {
            label: '〜に〜ない｜想……却根本不能……',
            pattern: [
              { text: 'V 基本形 ＋ に ＋ 同一 V ' },
              { text: '可能態', reading: 'かのうたい' },
              { text: '否定', accent: 'red' },
            ],
            plainPattern: '蚊がいたので寝るに寝られなかった。',
            notes: [
              [
                '心有余而力不足：主观很想做，但客观条件死活不允许，后项多用 ',
                { term: '可能态' },
                ' 否定。',
              ],
            ],
            example: {
              jp: [
                { text: '蚊', reading: 'か' },
                { text: 'がいたので' },
                { text: '寝', reading: 'ね', accent: 'red' },
                { text: 'るに', accent: 'red' },
                { text: '寝', reading: 'ね', accent: 'red' },
                { text: 'られなかった', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '蚊がいたので寝るに寝られなかった。',
              cn: '因为有蚊子，想睡也没能睡着。',
            },
          },
          {
            label: '〜には〜が｜做是会做 / 做是做了，但是……',
            pattern: [
              { text: 'V 基本形 / た形 ＋ には ＋ 同一 V ＋ が', accent: 'blue' },
            ],
            plainPattern: '謝るには謝るが、許してくれないだろうな。借りた本を読むには読んだが、難しすぎてよくわからなかった。',
            notes: [
              [
                '看清「が」前面的时态玄机：用',
                { blue: '基本形（非过去）' },
                '表示“做是会去做，但结果怎样没底”；用',
                { red: 'た形（过去）' },
                '表示“做是做了，可惜结果不尽如人意”！',
              ],
              [
                '过去时例句：',
                { blue: '借りた本を読むには読んだが、難しすぎてよくわからなかった。' },
                '（借来的书读是读了，但太难没怎么看懂。）',
              ],
            ],
            example: {
              jp: [
                { text: '謝', reading: 'あやま', accent: 'blue' },
                { text: 'るには', accent: 'blue' },
                { text: '謝', reading: 'あやま', accent: 'blue' },
                { text: 'るが', accent: 'blue' },
                { text: '、' },
                { text: '許', reading: 'ゆる' },
                { text: 'してくれないだろうな。' },
              ],
              plainJp: '謝るには謝るが、許してくれないだろうな。',
              cn: '道歉是会去道歉的，但对方大概不会原谅吧。',
            },
          },
          {
            label: '〜（よ）うにも〜ない｜就算想……也没法……',
            pattern: [
              { text: 'V 意志形 ＋ にも ＋ 〜ない', accent: 'red' },
            ],
            plainPattern: '高くて、買おうにもお金がない。電車がなくて、帰ろうにも帰れない。',
            notes: [
              [
                '和「〜に〜ない」像孪生兄弟，但用上意志形语气更无奈，后项既可以重复同一动词可能态否定，也可以接「お金がない」这类直接卡脖子的条件！',
              ],
              [
                '另例：',
                { blue: '高くて、買おうにもお金がない。' },
                '（太贵了，想买也没钱。）',
              ],
            ],
            example: {
              jp: [
                { text: '電車', reading: 'でんしゃ' },
                { text: 'がなくて、' },
                { text: '帰', reading: 'かえ', accent: 'red' },
                { text: 'ろうにも', accent: 'red' },
                { text: '帰', reading: 'かえ', accent: 'red' },
                { text: 'れない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '電車がなくて、帰ろうにも帰れない。',
              cn: '没有电车，想回也回不去。',
            },
          },
        ],
      },
    },
    {
      id: 'p88-sec-2',
      num: '02',
      title: '抵达极限与程度评估：至、堪、及、当、无理',
      block: {
        type: 'items',
        lead: [
          '这一组全跟“尺子和刻度”有关——事情发展到极致、东西值不值得、到底够不够格、勉不勉强，一量便知！',
        ],
        items: [
          {
            label: '〜に至って（は / も）｜发展到……的地步',
            pattern: [
              { text: 'V 基本形 / N ＋ に' },
              { text: '至', reading: 'いた', accent: 'blue' },
              { text: 'って（は / も）', accent: 'blue' },
            ],
            plainPattern: 'ストレスで病気になるという状況に至って、会社を辞めることを決意した。最近、みんな遅刻しがちだ。山田君に至っては、毎日遅刻してくる。大学を卒業するに至っても、まだ自分のやりたいことが見つからない学生がたくさんいるようだ。',
            notes: [
              [
                '单用「に至って」＝事态发展到了某个严峻阶段；加 ',
                { term: '副助词' },
                '「は」（',
                { red: 'に至っては' },
                '）＝拎出最夸张的极端个例；加「も」（',
                { blue: 'に至っても' },
                '）＝表转折“即使到了……地步，依然……”。',
              ],
              [
                '极端例：',
                { red: '最近、みんな遅刻しがちだ。山田君に至っては、毎日遅刻してくる。' },
                '（最近大家老迟到，至于山田更是每天都迟到。）',
              ],
              [
                '转折例：',
                { blue: '大学を卒業するに至っても、まだ自分のやりたいことが見つからない学生がたくさんいるようだ。' },
                '（据说就算到了大学毕业，依然有很多学生找不到自己想做的事。）',
              ],
            ],
            example: {
              jp: [
                { text: 'ストレスで' },
                { text: '病気', reading: 'びょうき' },
                { text: 'になるという' },
                { text: '状況', reading: 'じょうきょう' },
                { text: 'に', accent: 'blue' },
                { text: '至', reading: 'いた', accent: 'blue' },
                { text: 'って', accent: 'blue' },
                { text: '、' },
                { text: '会社', reading: 'かいしゃ' },
                { text: 'を' },
                { text: '辞', reading: 'や' },
                { text: 'めることを' },
                { text: '決意', reading: 'けつい' },
                { text: 'した。' },
              ],
              plainJp: 'ストレスで病気になるという状況に至って、会社を辞めることを決意した。',
              cn: '发展到因为压力而生病的地步，终于下定决心辞职。',
            },
          },
          {
            label: '〜に至るまで｜一直到……（强调范围之广）',
            pattern: [
              { text: 'N から N に' },
              { text: '至', reading: 'いた', accent: 'blue' },
              { text: 'るまで', accent: 'blue' },
            ],
            plainPattern: 'あの映画は子供から大人に至るまで、みんなに人気だ。',
            notes: [['把范围一路拉到最远端，比「〜まで」更有书面气场和覆盖感。']],
            example: {
              jp: [
                { text: 'あの' },
                { text: '映画', reading: 'えいが' },
                { text: 'は' },
                { text: '子供', reading: 'こども' },
                { text: 'から' },
                { text: '大人', reading: 'おとな' },
                { text: 'に', accent: 'blue' },
                { text: '至', reading: 'いた', accent: 'blue' },
                { text: 'るまで', accent: 'blue' },
                { text: '、みんなに' },
                { text: '人気', reading: 'にんき' },
                { text: 'だ。' },
              ],
              plainJp: 'あの映画は子供から大人に至るまで、みんなに人気だ。',
              cn: '那部电影从小孩到大人，受到所有人的喜爱。',
            },
          },
          {
            label: '〜に堪える / 堪えない｜值得…… / 不忍…… / 非常……',
            pattern: [
              { text: 'V 基本形 / N ＋ に' },
              { text: '堪', reading: 'た', accent: 'blue' },
              { text: 'える ／ に' },
              { text: '堪', reading: 'た', accent: 'red' },
              { text: 'えない' },
            ],
            plainPattern: '鑑賞に堪える絵。鑑賞に堪えない絵。ひどい災害があったという記事は読むに堪えない。いつもお世話になり、感謝に堪えません。',
            notes: [
              [
                '三重高频义：① 经得起/有价值（',
                { blue: '鑑賞に堪える絵' },
                ' 有鉴赏价值的画；否定 ',
                { blue: '鑑賞に堪えない絵' },
                ' 不堪入目）；② 不忍心（',
                { red: '読むに堪えない' },
                ' 惨不忍读）；③ 接情感名词表“非常、不胜”（',
                { blue: 'いつもお世話になり、感謝に堪えません' },
                ' 一直承蒙关照，感激不尽）。',
              ],
            ],
            example: {
              jp: [
                { text: 'ひどい' },
                { text: '災害', reading: 'さいがい' },
                { text: 'があったという' },
                { text: '記事', reading: 'きじ' },
                { text: 'は' },
                { text: '読', reading: 'よ' },
                { text: 'むに', accent: 'red' },
                { text: '堪', reading: 'た', accent: 'red' },
                { text: 'えない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'ひどい災害があったという記事は読むに堪えない。',
              cn: '关于发生惨重灾害的报道让人不忍卒读。',
            },
            warning: [
              '必考语法坑：「堪える」本身就带有“能承受”的含义，',
              { red: '绝对不能再变可能态' },
              '！',
              { red: '× 鑑賞に堪えられない絵' },
              ' → 正确：',
              { blue: '○ 鑑賞に堪えない絵' },
              '。',
            ],
          },
          {
            label: '〜には及ばない｜① 不必……　② 比不上……',
            pattern: [
              { text: 'V 基本形 / N ＋ には' },
              { text: '及', reading: 'およ', accent: 'blue' },
              { text: 'ばない', accent: 'blue' },
            ],
            plainPattern: '歩いて行けますので、ご心配には及びません。高級レストランの味には及ばないが、彼女の料理はすごくおいしい。',
            notes: [
              [
                '① 没必要（礼貌婉拒常用）：',
                { blue: '歩いて行けますので、ご心配には及びません。' },
                '（我可以走着去，不必费心担心。）',
              ],
              [
                '② 能力/水平不及某高标准：',
                { blue: '高級レストランの味には及ばないが、彼女の料理はすごくおいしい。' },
                '（虽然不及高级餐厅的水准，但她做的菜非常好吃。）',
              ],
            ],
            example: {
              jp: [
                { text: '歩', reading: 'ある' },
                { text: 'いて' },
                { text: '行', reading: 'い' },
                { text: 'けますので、ご' },
                { text: '心配', reading: 'しんぱい' },
                { text: 'には', accent: 'blue' },
                { text: '及', reading: 'およ', accent: 'blue' },
                { text: 'びません', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '歩いて行けますので、ご心配には及びません。',
              cn: '我可以走着去，您不必担心。',
            },
          },
          {
            label: '〜には当たらない｜达不到……程度 / 不至于',
            pattern: [
              { text: 'V 基本形 / N ＋ には' },
              { text: '当', reading: 'あ', accent: 'blue' },
              { text: 'たらない', accent: 'blue' },
            ],
            plainPattern: 'ギリギリで合格したから、喜ぶには当たらないよ。骨が折れただけだから心配するには当たらないよ。',
            notes: [
              [
                '画面感：离“值得惊叹、高兴、担心、责备”那根线还差得远！',
              ],
              [
                '硬核另例：',
                { blue: '骨が折れただけだから心配するには当たらないよ。' },
                '（只是骨折而已，用不着担心啦。）',
              ],
            ],
            example: {
              jp: [
                { text: 'ギリギリで' },
                { text: '合格', reading: 'ごうかく' },
                { text: 'したから、' },
                { text: '喜', reading: 'よろこ' },
                { text: 'ぶには', accent: 'blue' },
                { text: '当', reading: 'あ', accent: 'blue' },
                { text: 'たらない', accent: 'blue' },
                { text: 'よ。' },
              ],
              plainJp: '日本語能力試験に合格してよかったね！ギリギリで合格したから、喜ぶには当たらないよ。',
              cn: 'A：通过日语能力考太好了！B：是擦边过的，还不到高兴的程度呢……',
            },
          },
          {
            label: '〜には無理がある ＆ 〜のも無理はない｜太勉强 vs 难怪',
            pattern: [
              { text: 'V 基本形 ＋ には' },
              { text: '無理', reading: 'むり', accent: 'red' },
              { text: 'がある　｜　〜のも' },
              { text: '無理', reading: 'むり', accent: 'blue' },
              { text: 'はない' },
            ],
            plainPattern: 'このケーキを一人で全部食べるには無理があるよ。遊んでばかりいたんだから、0点を取るのも無理はないよ。',
            notes: [
              [
                '肯定「には無理がある」＝不现实、根本做不到；否定「',
                { blue: 'のも無理はない' },
                '」＝“这也是理所当然、难怪如此”（用「のも」语气更委婉体谅）。',
              ],
              [
                '否定例：',
                { blue: '遊んでばかりいたんだから、0点を取るのも無理はないよ。' },
                '（光顾着玩了，考 0 分也难怪。）',
              ],
            ],
            example: {
              jp: [
                { text: 'このケーキを' },
                { text: '一人', reading: 'ひとり' },
                { text: 'で' },
                { text: '全部', reading: 'ぜんぶ' },
                { text: '食', reading: 'た' },
                { text: 'べるには', accent: 'red' },
                { text: '無理', reading: 'むり', accent: 'red' },
                { text: 'がある', accent: 'red' },
                { text: 'よ。' },
              ],
              plainJp: 'このケーキを一人で全部食べるには無理があるよ。',
              cn: '这个蛋糕一个人全吃完是不可能的啦。',
            },
          },
        ],
      },
    },
    {
      id: 'p88-sec-3',
      num: '03',
      title: '样态联动与用途基准：「〜そうにする / なる」与「〜のに」',
      block: {
        type: 'items',
        lead: [
          '把 ',
          { term: '样态' },
          ' 助动词「そうだ」换成连用形「そうに」，再加上「する / なる」，一个管“外表神态”，一个管“千钧一发”；再来拆解极容易跟逆接混掉的用途型「〜のに」！',
        ],
        items: [
          {
            label: '〜そうにする｜看上去摆出……的样子',
            pattern: [
              { text: 'V 連用形 / 形・形動語幹 ＋ ' },
              { text: 'そうにする', accent: 'blue' },
            ],
            plainPattern: 'これあげるよ。えっ、なんで？いいの？うん。すごく欲しそうにしてたから。',
            notes: [
              [
                '观察到第三人称或对方流露出某种情绪、欲望的外在神态（如：楽しそうにする、欲しそうにする）。',
              ],
            ],
            example: {
              jp: [
                { text: 'うん。すごく' },
                { text: '欲', reading: 'ほ' },
                { text: 'し', accent: 'blue' },
                { text: 'そうにしてた', accent: 'blue' },
                { text: 'から。' },
              ],
              plainJp: 'これあげるよ。えっ、なんで？いいの？うん。すごく欲しそうにしてたから。',
              cn: 'A：这个送你。B：诶？真的可以吗？A：嗯，因为你看上去一直很想要。',
            },
          },
          {
            label: '〜そうになる｜差一点就……',
            pattern: [
              { text: 'V ' },
              { text: '連用形', reading: 'れんようけい' },
              { text: ' ＋ そうになる', accent: 'red' },
            ],
            plainPattern: '学校に来るときに、事故に遭いそうになった。',
            notes: [
              [
                '专门抓拍“眼看就要发生某事、千钧一发差点中招”的瞬间（常用过去式「そうになった」回想惊险一刻）。',
              ],
            ],
            example: {
              jp: [
                { text: '学校', reading: 'がっこう' },
                { text: 'に' },
                { text: '来', reading: 'く' },
                { text: 'るときに、' },
                { text: '事故', reading: 'じこ' },
                { text: 'に' },
                { text: '遭', reading: 'あ' },
                { text: 'い', accent: 'red' },
                { text: 'そうになった', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '学校に来るときに、事故に遭いそうになった。',
              cn: '来学校的时候，差一点就遭遇事故了。',
            },
          },
          {
            label: '〜のに（非逆接！）｜做某事所需的代价 / 评价 / 用途',
            pattern: [
              { text: 'V 基本形 ＋ ' },
              { text: 'のに', accent: 'blue' },
              { text: ' ＋ かかる / 役立つ / 使う 等' },
            ],
            plainPattern: '新しいスマホを買うのに8万円以上かかりそうだ。ドラマは日本語の勉強をするのに役立ちます。辞書は日本語を勉強するのに使います。',
            notes: [
              [
                '别看见「のに」就条件反射翻成“明明却”！这里的「の」是把动词名词化的 ',
                { term: '形式名词' },
                '，「に」是表用途/基准的 ',
                { term: '格助词' },
                '，专配三类后项：',
              ],
              [
                '① 必要性（花钱/耗时）：',
                { blue: '新しいスマホを買うのに8万円以上かかりそうだ。' },
                '（买新手机好像得花 8 万多日元。）',
              ],
              [
                '② 评价（有用/方便/困难）：',
                { blue: 'ドラマは日本語の勉強をするのに役立ちます。' },
                '（日剧对学日语很有帮助。）',
              ],
              [
                '③ 用途（用来干嘛）：',
                { blue: '辞書は日本語を勉強するのに使います。' },
                '（词典是用来学日语的。）',
              ],
            ],
            example: {
              jp: [
                { text: '辞書', reading: 'じしょ' },
                { text: 'は' },
                { text: '日本語', reading: 'にほんご' },
                { text: 'を' },
                { text: '勉強', reading: 'べんきょう' },
                { text: 'する' },
                { text: 'のに', accent: 'blue' },
                { text: '使', reading: 'つか' },
                { text: 'います。' },
              ],
              plainJp: '辞書は日本語を勉強するのに使います。',
              cn: '词典是用来学习日语的。',
            },
          },
        ],
      },
    },
    {
      id: 'p88-sec-4',
      num: '04',
      title: '假装戏精与转述情报：「〜たことにする」与「〜言うことには」',
      block: {
        type: 'items',
        lead: ['最后两位日常和阅读高频选手：一个负责“戏精附体假装某事”，一个负责“优雅甩锅引述消息来源”！'],
        items: [
          {
            label: '〜たことにする｜假装…… / 就当作已经……',
            pattern: [
              { text: 'V た形 ＋ ' },
              { text: 'ことにする', accent: 'blue' },
            ],
            plainPattern: '買ったケーキを、自分で作ったことにして彼氏にあげた。風邪をひいたことにして、バイトを休んだ。',
            notes: [
              [
                '注意对比！接基本形「〜ことにする」是“决定去做”；接',
                { red: '「た形＋ことにする」' },
                '就变成“明明没发生，主观设定/假装成已经发生”！',
              ],
              [
                '摸鱼例句：',
                { blue: '風邪をひいたことにして、バイトを休んだ。' },
                '（假装感冒，打工请假了。）',
              ],
            ],
            example: {
              jp: [
                { text: '買', reading: 'か' },
                { text: 'ったケーキを、' },
                { text: '自分', reading: 'じぶん' },
                { text: 'で' },
                { text: '作', reading: 'つく' },
                { text: 'った', accent: 'blue' },
                { text: 'ことにして', accent: 'blue' },
                { text: '彼氏', reading: 'かれし' },
                { text: 'にあげた。' },
              ],
              plainJp: '買ったケーキを、自分で作ったことにして彼氏にあげた。',
              cn: '把买来的蛋糕假装是自己做的，送给了男朋友。',
            },
          },
          {
            label: '〜の言うことには ＆ 〜ところによると｜据……所说 / 根据所见',
            pattern: [
              { text: '人 の' },
              { text: '言', reading: 'い' },
              { text: 'うことには', accent: 'blue' },
              { text: ' ／ 〜' },
              { text: 'ところによると', accent: 'blue' },
            ],
            plainPattern: '先生の言うことには、山田君は風邪で休みとのことだ。先生が言うところによると、彼女は満点でN1に合格したそうだ。ネットで見たところによると、あの歌手は結婚するとのことだ。',
            notes: [
              [
                '尊长升级：把「言う」换成 ',
                { term: '尊敬语' },
                ' → ',
                { blue: '先生のおっしゃることには、……' },
                '，句尾常搭「〜とのことだ / 〜そうだ」。',
              ],
              [
                '近亲升级「〜ところによると」：同样表信息来源，不仅能接「言う」，还能接「見る・聞く」等其他渠道动词！',
              ],
              [
                '例 1：',
                { blue: '先生が言うところによると、彼女は満点でN1に合格したそうだ。' },
                '（据老师说，她满分通过了 N1。）',
              ],
              [
                '例 2：',
                { blue: 'ネットで見たところによると、あの歌手は結婚するとのことだ。' },
                '（据网上看到的消息，那位歌手要结婚了。）',
              ],
            ],
            example: {
              jp: [
                { text: '先生', reading: 'せんせい' },
                { text: 'の' },
                { text: '言', reading: 'い', accent: 'blue' },
                { text: 'うことには', accent: 'blue' },
                { text: '、' },
                { text: '山田君', reading: 'やまだくん' },
                { text: 'は' },
                { text: '風邪', reading: 'かぜ' },
                { text: 'で' },
                { text: '休', reading: 'やす' },
                { text: 'みとのことだ。' },
              ],
              plainJp: '先生の言うことには、山田君は風邪で休みとのことだ。',
              cn: '据老师说，山田因为感冒请假了。',
            },
          },
        ],
      },
    },
    {
      id: 'p88-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、动词重叠 & 程度极限组（10 项速查）',
            headers: ['句型', '核心含义', '关键细节 / 避坑', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'V連用＋に＋V', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '持续极久、没完没了' },
                  { text: '同一动词重叠强化' },
                  { text: '泣きに泣く／待ちに待った正月', jp: true, speakText: '泣きに泣く。待ちに待った正月。' },
                ],
              },
              {
                cells: [
                  { text: 'Vる＋に＋V可能否定', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '想……却无法……' },
                  { text: '后接可能态否定' },
                  { text: '蚊がいたので寝るに寝られなかった', jp: true, speakText: '蚊がいたので寝るに寝られなかった。' },
                ],
              },
              {
                cells: [
                  { text: 'V＋には＋V＋が', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '做是会做/做了，但……' },
                  { text: 'る表结果未知；た表结果不好' },
                  { text: '読むには読んだがわからなかった', jp: true, speakText: '借りた本を読むには読んだが、難しすぎてよくわからなかった。' },
                ],
              },
              {
                cells: [
                  { text: 'V（よ）うにも〜ない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '想……却没法……' },
                  { text: '后项可换「お金がない」等' },
                  { text: '帰ろうにも帰れない', jp: true, speakText: '電車がなくて、帰ろうにも帰れない。' },
                ],
              },
              {
                cells: [
                  { text: '〜に至って（は/も）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '发展到……地步' },
                  { text: 'は表极端个例；も表转折' },
                  { text: '山田君に至っては毎日遅刻してくる', jp: true, speakText: '山田君に至っては、毎日遅刻してくる。' },
                ],
              },
              {
                cells: [
                  { text: '〜に至るまで', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '从……一直到……' },
                  { text: '强调范围广泛' },
                  { text: '子供から大人に至るまで人気だ', jp: true, speakText: 'あの映画は子供から大人に至るまで、みんなに人気だ。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜に堪える / 堪えない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '有价值 / 不忍 / 非常' },
                  { text: '禁用可能态（×堪えられない）' },
                  { text: '鑑賞に堪える絵／感謝に堪えません', jp: true, speakText: '鑑賞に堪える絵。いつもお世話になり、感謝に堪えません。' },
                ],
              },
              {
                cells: [
                  { text: '〜には及ばない', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '① 不必　② 比不上' },
                  { text: 'ご心配には及びません' },
                  { text: '高級レストランの味には及ばない', jp: true, speakText: '高級レストランの味には及ばないが、彼女の料理はすごくおいしい。' },
                ],
              },
              {
                cells: [
                  { text: '〜には当たらない', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '达不到……程度、不至于' },
                  { text: '常接 喜ぶ/驚く/心配する' },
                  { text: '喜ぶには当たらないよ', jp: true, speakText: 'ギリギリで合格したから、喜ぶには当たらないよ。' },
                ],
              },
              {
                cells: [
                  { text: '〜には無理がある', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '很难/不可能（否定＝难怪）' },
                  { text: '否定常用「〜のも無理はない」' },
                  { text: '0点を取るのも無理はないよ', jp: true, speakText: '遊んでばかりいたんだから、0点を取るのも無理はないよ。' },
                ],
              },
            ],
          },
          {
            heading: '二、样态、用途、假装与转述组（5 项速查）',
            headers: ['句型', '核心含义', '关键细节', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜そうにする', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '看上去……（流露神态）' },
                  { text: '样态 そうだ 的连用展开' },
                  { text: 'すごく欲しそうにしてたから', jp: true, speakText: 'すごく欲しそうにしてたから。' },
                ],
              },
              {
                cells: [
                  { text: '〜そうになる', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '差一点就……' },
                  { text: '多用过去式回忆惊险瞬间' },
                  { text: '事故に遭いそうになった', jp: true, speakText: '学校に来るときに、事故に遭いそうになった。' },
                ],
              },
              {
                cells: [
                  { text: 'Vる＋のに', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '必要 / 评价 / 用途' },
                  { text: '非逆接！形式名词の＋格助词に' },
                  { text: '日本語を勉強するのに使います', jp: true, speakText: '辞書は日本語を勉強するのに使います。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'Vた＋ことにする', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '假装…… / 当作……' },
                  { text: '区别于「Vる＋ことにする（决定）」' },
                  { text: '風邪をひいたことにして休んだ', jp: true, speakText: '風邪をひいたことにして、バイトを休んだ。' },
                ],
              },
              {
                cells: [
                  { text: '〜の言うことには', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '据……所说（转述）' },
                  { text: '「ところによると」可接 見る/聞く 等' },
                  { text: '先生の言うことには休みとのことだ', jp: true, speakText: '先生の言うことには、山田君は風邪で休みとのことだ。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、本节四大必守红线',
        keyRules: [
          [{ strong: '「に堪える」严禁可能态：' }, '永远只说「鑑賞に堪えない」，绝不叠床架屋说「× 堪えられない」！'],
          [{ strong: '「〜には〜が」看时态：' }, '「謝るには謝るが」＝会做但结果难料；「読むには読んだが」＝做了但效果不理想。'],
          [{ strong: '「〜のに」分清身世：' }, '后接「かかる / 役立つ / 使う / 便利だ」时是用途基准，千万别错翻译成“虽然……却……”！'],
          [{ strong: '「Vた＋ことにする」才是假装：' }, '一字之差，「休むことにする」是决定请假，「風邪をひいたことにする」是装病！'],
        ],
        takeaway: ['搞定「に」家族的 15 员大将，下一节立刻把「と」家族的 12 个高频复合表达一并拿下！'],
      },
    },
  ],
  nextPreview: 'P89 · 包含助词「と」的复合表达（かというと・というより・といったらない…）',
};
