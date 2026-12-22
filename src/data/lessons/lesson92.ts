import { LessonHandout } from '../../types';

export const LESSON_92_HANDOUT: LessonHandout = {
  part: 92,
  bvid: 'BV1hK4y1S7hz',
  title: '句法相关复合动词补充、惯用固定搭配',
  jpTitle: '統語的複合動詞・慣用的表現',
  intro: [
    '想让日语告别“塑料翻译腔”？秘诀全在今天的两大宝库里：前半场用 11 个万能 ',
    { term: '复合动词' },
    ' 后缀给动词装上“狂飙、失手、重来、熟练、绝无可能”特效插件；后半场一口气收齐 8 组日本人脱口而出的高级惯用搭配（还会惊喜重逢上节课的古语化石哦！）',
  ],
  agenda: [
    '句法复合动词（上）：猛冲、失手与陷入僵局（「まくる」「そこなう/そこねる/そんじる」「そびれる」「遅れる・忘れる・誤る」「あぐねる」）',
    '句法复合动词（下）：重做、互动、圆满与绝不可能（「直す」「合う」「上げる」「こなす」「込む」「っこない」）',
    '惯用固定搭配（上）：状态、触动与极致表达（「ながら」「につけ」「の至り」「の極み」「ぶり／っぷり」）',
    '惯用固定搭配（下）：对仗四字格与古语呼应（「〜つ〜つ」「〜からず〜からず」「〜かれ〜かれ」）',
  ],
  sections: [
    {
      id: 'p92-sec-1',
      num: '01',
      title: '句法复合动词（上）：猛冲、失手与卡壳（V连用形＋后缀）',
      block: {
        type: 'items',
        lead: [
          '所谓「統語的複合動詞」，就是前一个动词变 ',
          { term: '连用形' },
          '，后面自由插上功能清晰的动词插件！先看“拼命冲刺”和“翻车失误”战队：',
        ],
        items: [
          {
            label: '〜まくる｜一个劲儿地、疯狂地……',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: 'まくる', accent: 'red' },
            ],
            plainPattern: '風が吹きまくる。昨日はカラオケで歌って歌って歌いまくった。',
            notes: [
              [
                '画面感：油门踩到底、毫不节制地狂做！自然现象和人的动作都能用（例：',
                { blue: '風が吹きまくる' },
                ' 狂风呼啸；',
                { blue: '買いまくる' },
                ' 疯狂买买买）。',
              ],
            ],
            example: {
              jp: [
                { text: '昨日', reading: 'きのう' },
                { text: 'はカラオケで' },
                { text: '歌', reading: 'うた' },
                { text: 'って' },
                { text: '歌', reading: 'うた' },
                { text: 'って' },
                { text: '歌', reading: 'うた' },
                { text: 'い', accent: 'red' },
                { text: 'まくった', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '昨日はカラオケで歌って歌って歌いまくった。',
              cn: '昨天在 KTV 唱啊唱，唱了个痛快！',
            },
          },
          {
            label: '〜そこなう / そこねる / そんじる｜没做成、差点搞砸',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: '損', reading: 'そこ', accent: 'blue' },
              { text: 'なう / ' },
              { text: '損', reading: 'そこ', accent: 'blue' },
              { text: 'ねる / ' },
              { text: '損', reading: 'そん', accent: 'blue' },
              { text: 'じる' },
            ],
            plainPattern: '終電車に乗りそこなってタクシーで帰った。タイミングを逸して株を売り損ねた。ボールを受け損じた。',
            notes: [
              [
                '三兄弟核心义相同，都是“本来想做却没做到、失手了”：',
              ],
              [
                '① 「そこなう」：',
                { blue: '終電車に乗りそこなってタクシーで帰った。' },
                '（没赶上末班车，只好打车回家。）',
              ],
              [
                '② 「そこねる」：',
                { blue: 'タイミングを逸して株を売り損ねた。' },
                '（错失时机，股票没能卖掉。）',
              ],
              [
                '③ 「そんじる」：',
                { blue: 'ボールを受け損じた。' },
                '（没接住球。）',
              ],
            ],
            example: {
              jp: [
                { text: '終電車', reading: 'しゅうでんしゃ' },
                { text: 'に' },
                { text: '乗', reading: 'の' },
                { text: 'り' },
                { text: 'そこなって', accent: 'blue' },
                { text: 'タクシーで' },
                { text: '帰', reading: 'かえ' },
                { text: 'った。' },
              ],
              plainJp: '終電車に乗りそこなってタクシーで帰った。',
              cn: '没赶上末班电车，打车回去了。',
            },
          },
          {
            label: '〜そびれる｜错过好时机而没能……',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: 'そびれる', accent: 'blue' },
            ],
            plainPattern: '残業だったので、見たかったドラマを見そびれてしまった。',
            notes: [['专门强调“因为错过合适时机/忙别的事，导致一直想做的事没做成”的遗憾感（如 言いそびれる 没找到机会说出口）。']],
            example: {
              jp: [
                { text: '残業', reading: 'ざんぎょう' },
                { text: 'だったので、' },
                { text: '見', reading: 'み' },
                { text: 'たかったドラマを' },
                { text: '見', reading: 'み' },
                { text: 'そびれてしまった', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '残業だったので、見たかったドラマを見そびれてしまった。',
              cn: '因为加班，错过了很想看的那部电视剧。',
            },
          },
          {
            label: '失误三连短插件｜〜遅れる / 〜忘れる / 〜誤る',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: '遅', reading: 'おく', accent: 'blue' },
              { text: 'れる ／ ' },
              { text: '忘', reading: 'わす', accent: 'blue' },
              { text: 'れる ／ ' },
              { text: '誤', reading: 'あやま', accent: 'red' },
              { text: 'る' },
            ],
            plainPattern: '返事し遅れる。書き忘れる。判断し誤る。',
            notes: [
              [
                '字面秒懂、超实用三连：',
                { blue: '返事し遅れる' },
                '（回复晚了）、',
                { blue: '書き忘れる' },
                '（忘写了）、',
                { red: '判断し誤る' },
                '（判断失误）。',
              ],
            ],
          },
          {
            label: '〜あぐねる｜折腾半天也没做成、陷入僵局',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: 'あぐねる', accent: 'red' },
            ],
            plainPattern: '考えあぐねる。',
            notes: [['脑补画面：对着一道难题抓耳挠腮想了半天还是毫无进展——最经典搭配：', { red: '考えあぐねる' }, '（冥思苦想也没想明白）。']],
          },
        ],
      },
    },
    {
      id: 'p92-sec-2',
      num: '02',
      title: '句法复合动词（下）：重做、圆满、深入与绝对不行',
      block: {
        type: 'items',
        lead: ['下半场 6 个高频后缀全是正面推进、极致熟练，以及超地道口语压轴「〜っこない」！'],
        items: [
          {
            label: '〜直す ＆ 〜合う｜重新做 ／ 互相做',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: '直', reading: 'なお', accent: 'blue' },
              { text: 'す　｜　V 連用形 ＋ ' },
              { text: '合', reading: 'あ', accent: 'blue' },
              { text: 'う' },
            ],
            plainPattern: '作り直す。冗談を言い合っていたら、喧嘩になった。',
            notes: [
              [
                '「〜直す」＝推倒重来（',
                { blue: '作り直す' },
                ' 重做）；「〜合う」＝双方互相来往（話し合う 商量、助け合う 互助）。',
              ],
            ],
            example: {
              jp: [
                { text: '冗談', reading: 'じょうだん' },
                { text: 'を' },
                { text: '言', reading: 'い' },
                { text: 'い' },
                { text: '合', reading: 'あ', accent: 'blue' },
                { text: 'っていたら、' },
                { text: '喧嘩', reading: 'けんか' },
                { text: 'になった…' },
              ],
              plainJp: '冗談を言い合っていたら、喧嘩になった。',
              cn: '本来在互相开玩笑，没想到竟吵起来了……',
            },
          },
          {
            label: '〜上げる｜彻底完成 / 培养成才',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: '上', reading: 'あ', accent: 'blue' },
              { text: 'げる' },
            ],
            plainPattern: '書き上げる。三人の息子を立派に育て上げた。',
            notes: [
              [
                '强调把事情从头做到尾、圆满收官（',
                { blue: '書き上げる' },
                ' 写完稿件；',
                { blue: '育て上げる' },
                ' 辛苦抚养成才）。',
              ],
            ],
            example: {
              jp: [
                { text: '三人', reading: 'さんにん' },
                { text: 'の' },
                { text: '息子', reading: 'むすこ' },
                { text: 'を' },
                { text: '立派', reading: 'りっぱ' },
                { text: 'に' },
                { text: '育', reading: 'そだ' },
                { text: 'て', accent: 'blue' },
                { text: '上', reading: 'あ', accent: 'blue' },
                { text: 'げた', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '三人の息子を立派に育て上げた。',
              cn: '把三个儿子出色地培养成才了。',
            },
          },
          {
            label: '〜こなす｜驾轻就熟地运用/搞定',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: 'こなす', accent: 'blue' },
            ],
            plainPattern: '彼女は日本語と英語を使いこなせる。',
            notes: [['画面感：把高难度工具、语言、穿搭或工作游刃有余地拿捏（如 使いこなす 运用自如、着こなす 穿出范儿）。']],
            example: {
              jp: [
                { text: '彼女', reading: 'かのじょ' },
                { text: 'は' },
                { text: '日本語', reading: 'にほんご' },
                { text: 'と' },
                { text: '英語', reading: 'えいご' },
                { text: 'を' },
                { text: '使', reading: 'つか' },
                { text: 'い' },
                { text: 'こなせる', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '彼女は日本語と英語を使いこなせる。',
              cn: '她能游刃有余地运用日语和英语。',
            },
          },
          {
            label: '〜込む｜① 塞入内部　② 长时间深入沉浸',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: '込', reading: 'こ', accent: 'blue' },
              { text: 'む' },
            ],
            plainPattern: 'そんなにたくさん物を詰め込んだら、バッグが壊れるのも無理はないよ。彼女に将来の夢を聞いたら、考え込んでしまった。',
            notes: [
              [
                '① 空间进入：',
                { blue: 'そんなにたくさん物を詰め込んだら、バッグが壊れるのも無理はないよ。' },
                '（往里塞这么多东西，包坏了也难怪啊！）',
              ],
              [
                '② 抽象引申——长时间沉浸于某种状态（',
                { blue: '考え込む' },
                ' 陷入沉思、',
                { blue: '黙り込む' },
                ' 陷入沉默、',
                { blue: '話し込む' },
                ' 深聊）。',
              ],
            ],
            example: {
              jp: [
                { text: '彼女', reading: 'かのじょ' },
                { text: 'に' },
                { text: '将来', reading: 'しょうらい' },
                { text: 'の' },
                { text: '夢', reading: 'ゆめ' },
                { text: 'を' },
                { text: '聞', reading: 'き' },
                { text: 'いたら、' },
                { text: '考', reading: 'かんが' },
                { text: 'え' },
                { text: '込', reading: 'こ', accent: 'blue' },
                { text: 'んでしまった', accent: 'blue' },
                { text: '…' },
              ],
              plainJp: '彼女に将来の夢を聞いたら、考え込んでしまった。',
              cn: '一问她将来的梦想，她就陷入了长久的沉思……',
            },
          },
          {
            label: '〜っこない｜绝对不可能……（超口语铁口直断）',
            pattern: [
              { text: 'V 連用形 ＋ ' },
              { text: 'っこない', accent: 'red' },
              { text: '（单音节连用形去促音：見こない）' },
            ],
            plainPattern: 'こんなにたくさん食べられっこないよ。見こない。',
            notes: [
              [
                '非常口语的强烈否定推测，相当于“打死也不可能/绝做不到”！',
              ],
            ],
            example: {
              jp: [
                { text: 'こんなにたくさん' },
                { text: '食', reading: 'た' },
                { text: 'べられ' },
                { text: 'っこない', accent: 'red' },
                { text: 'よ。' },
              ],
              plainJp: 'こんなにたくさん食べられっこないよ。',
              cn: '这么多根本不可能吃得完啦！',
            },
            warning: [
              '发音细节：前面动词连用形只有一个假名音拍时，去掉促音——如 ',
              { blue: '見る → 見こない' },
              '。',
            ],
          },
        ],
      },
    },
    {
      id: 'p92-sec-3',
      num: '03',
      title: '惯用固定搭配（上）：状态、触动与极致盛赞/痛斥',
      block: {
        type: 'items',
        lead: ['从这里进入“惯用固定搭配”专场！这些词块不能拆开硬翻，整体记住就能让表达原地起飞：'],
        items: [
          {
            label: '〜ながら｜保持……的状态不变（8 大高频固定词）',
            pattern: [
              { text: '副詞・N・V 連用形 ＋ ' },
              { text: 'ながら', accent: 'blue' },
            ],
            plainPattern: 'いつもながら。涙ながら。昔ながら。生きながら。生まれながら。いながら。毎回ながら。ため息ながら。',
            notes: [
              [
                '一次集齐 8 颗钻石搭配：',
                { blue: 'いつもながら' },
                '（一如既往）、',
                { blue: '涙ながら' },
                '（含着泪）、',
                { blue: '昔ながら' },
                '（保持古早老风味）、',
                { blue: '生きながら' },
                '（活着的时候）、',
                { blue: '生まれながら' },
                '（天生/生来就）、',
                { blue: 'いながら' },
                '（待在原地/足不出户）、',
                { blue: '毎回ながら' },
                '（每次都如此）、',
                { blue: 'ため息ながら' },
                '（叹着气）。',
              ],
            ],
          },
          {
            label: '〜につけ｜① 每当……就自然　② 无论 A 还是 B 都……',
            pattern: [
              { text: '見・聞・考・思 ＋ ' },
              { text: 'につけ', accent: 'blue' },
              { text: '　｜　A につけ B につけ', accent: 'red' },
            ],
            plainPattern: '見るにつけ。聞くにつけ。考えるにつけ。思うにつけ。良いにつけ悪いにつけ、上司に相談をしなければいけません。',
            notes: [
              [
                '① 单用几乎固定跟感官/思考动词绑定：',
                { blue: '見るにつけ / 聞くにつけ / 考えるにつけ / 思うにつけ' },
                '（每当看到/听到/想到，就油然而生某种感慨）。',
              ],
              [
                '② 成对连用一对反义词「',
                { red: 'A につけ B につけ' },
                '」＝“无论 A 还是 B 都……”，如 好坏、喜忧！',
              ],
            ],
            example: {
              jp: [
                { text: '良', reading: 'よ' },
                { text: 'い' },
                { text: 'につけ', accent: 'red' },
                { text: '悪', reading: 'わる' },
                { text: 'い' },
                { text: 'につけ', accent: 'red' },
                { text: '、' },
                { text: '上司', reading: 'じょうし' },
                { text: 'に' },
                { text: '相談', reading: 'そうだん' },
                { text: 'をしなければいけません。' },
              ],
              plainJp: '良いにつけ悪いにつけ、上司に相談をしなければいけません。',
              cn: '无论好消息还是坏消息，都必须找上司商量。',
            },
          },
          {
            label: '〜の至り（いたり）｜……之至（极度谦恭/感激/羞愧）',
            pattern: [
              { text: '感情・状態 N ＋ の' },
              { text: '至', reading: 'いた', accent: 'blue' },
              { text: 'り', accent: 'blue' },
            ],
            plainPattern: '感激の至り。光栄の至り。赤面の至り。恐縮の至り。汗顔の至り。チームのリーダーにならせていただき、光栄の至りです。',
            notes: [
              [
                '五大职场/颁奖致辞顶配词：',
                { blue: '感激の至り' },
                '（感激不尽）、',
                { blue: '光栄の至り' },
                '（无上光荣）、',
                { blue: '赤面（せきめん）の至り' },
                '（羞愧至极）、',
                { blue: '恐縮（きょうしゅく）の至り' },
                '（惶恐之至）、',
                { blue: '汗顔（かんがん）の至り' },
                '（汗颜至极）。',
              ],
            ],
            example: {
              jp: [
                { text: 'チームのリーダーにならせていただき、' },
                { text: '光栄', reading: 'こうえい' },
                { text: 'の', accent: 'blue' },
                { text: '至', reading: 'いた', accent: 'blue' },
                { text: 'り', accent: 'blue' },
                { text: 'です。' },
              ],
              plainJp: 'チームのリーダーにならせていただき、光栄の至りです。',
              cn: '承蒙委以队长重任，深感无上光荣。',
            },
          },
          {
            label: '〜の極み（きわみ）｜……的极致、无以复加',
            pattern: [
              { text: 'N ＋ の' },
              { text: '極', reading: 'きわ', accent: 'red' },
              { text: 'み', accent: 'red' },
            ],
            plainPattern: '贅沢の極み。贅の極み。痛恨の極み。感激の極み。疲労の極み。多忙の極み。悲嘆の極み。無礼の極み。',
            notes: [
              [
                '比「の至り」更能表达强烈的褒贬状态极限！八大高频词全收录：',
                { blue: '贅沢（ぜいたく）の極み / 贅の極み' },
                '（极致奢华）、',
                { red: '痛恨（つうこん）の極み' },
                '（痛恨至极）、',
                { blue: '感激の極み' },
                '（感激涕零）、',
                { red: '疲労の極み' },
                '（筋疲力尽）、',
                { red: '多忙の極み' },
                '（忙到极致）、',
                { red: '悲嘆の極み' },
                '（悲痛欲绝）、',
                { red: '無礼（ぶれい）の極み' },
                '（无礼至极）。',
              ],
            ],
          },
          {
            label: '〜ぶり／〜っぷり｜……的样子、风采、做派',
            pattern: [
              { text: 'V 連用形 / 動作性 N ＋ ' },
              { text: 'ぶり ／ っぷり', accent: 'blue' },
            ],
            plainPattern: '食べっぷり。飲みっぷり。言いぶり。走りぶり。話しぶり。活躍ぶり。勉強ぶり。彼の仕事ぶりはカッコいい。',
            notes: [
              [
                '「っぷり」口语感更生动爽快，但要注意特殊限制：',
                { red: '食べっぷり（吃相）' },
                '、',
                { red: '飲みっぷり（酒量/喝法）' },
                ' 固定只用「っぷり」，',
                { red: '不能说 × 食べぶり / × 飲みぶり' },
                '！',
              ],
              [
                '双形态通用组：',
                { blue: '言いぶり/っぷり、走りぶり/っぷり、話しぶり/っぷり、活躍ぶり/っぷり、勉強ぶり/っぷり、仕事ぶり/っぷり' },
                '。',
              ],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'の' },
                { text: '仕事', reading: 'しごと' },
                { text: 'ぶり', accent: 'blue' },
                { text: 'はカッコいい。' },
              ],
              plainJp: '彼の仕事ぶりはカッコいい。',
              cn: '他工作时的那副样子真帅。',
            },
          },
        ],
      },
    },
    {
      id: 'p92-sec-4',
      num: '04',
      title: '惯用固定搭配（下）：对仗四字格与古语呼应',
      block: {
        type: 'items',
        lead: ['压轴三组自带节奏感和工整对仗美，其中后两组正是刚在 P91 学过的古语形容词「未然形」和「命令形」的华丽现身！'],
        items: [
          {
            label: '〜つ〜つ｜此起彼伏、交替反复（正式版「〜たり〜たり」）',
            pattern: [
              { text: 'V₁ 連用形 ＋ ' },
              { text: 'つ', accent: 'blue' },
              { text: ' ＋ V₂ 連用形 ＋ ' },
              { text: 'つ', accent: 'blue' },
            ],
            plainPattern: '昨日の野球の試合は、抜きつ抜かれつで面白かった。行きつ戻りつ。見えつ隠れつ。浮きつ沈みつ。押しつ押されつ。追いつ追われつ。持ちつ持たれつ。差しつ差されつ。',
            notes: [
              [
                '① 前后反义动词组合：',
                { blue: '行きつ戻りつ' },
                '（徘徊来去）、',
                { blue: '見えつ隠れつ' },
                '（若隐若现）、',
                { blue: '浮きつ沈みつ' },
                '（沉沉浮浮）。',
              ],
              [
                '② 同一动词「主动＋被动」组合：',
                { blue: '抜きつ抜かれつ' },
                '（你追我赶）、',
                { blue: '押しつ押されつ' },
                '（互相推挤）、',
                { blue: '追いつ追われつ' },
                '（你追我逃）、',
                { blue: '持ちつ持たれつ' },
                '（互相扶持：お互いに助け合うこと）、',
                { blue: '差しつ差されつ' },
                '（互相斟酒畅饮：お互いにお酒を注いだり注がれたりして仲良く飲むこと）。',
              ],
            ],
            example: {
              jp: [
                { text: '昨日', reading: 'きのう' },
                { text: 'の' },
                { text: '野球', reading: 'やきゅう' },
                { text: 'の' },
                { text: '試合', reading: 'しあい' },
                { text: 'は、' },
                { text: '抜', reading: 'ぬ', accent: 'blue' },
                { text: 'きつ', accent: 'blue' },
                { text: '抜', reading: 'ぬ', accent: 'blue' },
                { text: 'かれつ', accent: 'blue' },
                { text: 'で' },
                { text: '面白', reading: 'おもしろ' },
                { text: 'かった。' },
              ],
              plainJp: '昨日の野球の試合は、抜きつ抜かれつで面白かった。',
              cn: '昨天的棒球比赛你追我赶、不相上下，精彩极了！',
            },
          },
          {
            label: '〜からず〜からず｜不……也不……（古语形容词未然形＋ず）',
            pattern: [
              { text: 'い形語幹＋' },
              { text: 'からず', accent: 'blue' },
              { text: ' ＋ 反義い形語幹＋' },
              { text: 'からず', accent: 'blue' },
            ],
            plainPattern: '暑からず寒からず。高からず安からず。',
            notes: [
              [
                '联动 P91 ',
                { term: '文语' },
                '！把一对反义形容词变成古语未然形「〜から」再接古语否定「ず」：',
                { blue: '暑からず寒からず' },
                '（不冷不热、恰到好处）、',
                { blue: '高からず安からず' },
                '（不贵也不便宜、价位适中）。',
              ],
            ],
          },
          {
            label: '〜かれ〜かれ｜无论……还是……（古语形容词命令形）',
            pattern: [
              { text: 'い形語幹＋' },
              { text: 'かれ', accent: 'red' },
              { text: ' ＋ 反義い形語幹＋' },
              { text: 'かれ', accent: 'red' },
            ],
            plainPattern: '多かれ少なかれ。遅かれ早かれ。良かれ悪しかれ。',
            notes: [
              [
                '联动 P91 古语形容词命令形「〜かれ」，三大必背名语：',
                { blue: '多かれ少なかれ' },
                '（或多或少）、',
                { blue: '遅かれ早かれ' },
                '（迟早）、',
                { red: '良かれ悪しかれ' },
                '（无论好坏/好歹；注意「悪し」读 ',
                { red: 'あし' },
                '，不是 わる！）。',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p92-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、句法型复合动词 11 大插件速查',
            headers: ['后缀插件', '核心含义', '代表词 / 例句'],
            rows: [
              {
                cells: [
                  { text: '〜まくる', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '一个劲儿、疯狂地……' },
                  { text: '風が吹きまくる／歌いまくった', jp: true, speakText: '風が吹きまくる。昨日はカラオケで歌って歌って歌いまくった。' },
                ],
              },
              {
                cells: [
                  { text: '〜そこなう / そこねる / そんじる', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '没做成、失手' },
                  { text: '乗りそこなう／売り損ねる／受け損じる', jp: true, speakText: '終電車に乗りそこなってタクシーで帰った。ボールを受け損じた。' },
                ],
              },
              {
                cells: [
                  { text: '〜そびれる', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '错失时机没能……' },
                  { text: '見たかったドラマを見そびれてしまった', jp: true, speakText: '残業だったので、見たかったドラマを見そびれてしまった。' },
                ],
              },
              {
                cells: [
                  { text: '〜遅れる / 忘れる / 誤る', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '做晚了 / 忘了 / 做错了' },
                  { text: '返事し遅れる／書き忘れる／判断し誤る', jp: true, speakText: '返事し遅れる。書き忘れる。判断し誤る。' },
                ],
              },
              {
                cells: [
                  { text: '〜あぐねる', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '折腾很久也没做成' },
                  { text: '考えあぐねる', jp: true, speakText: '考えあぐねる。' },
                ],
              },
              {
                cells: [
                  { text: '〜直す / 〜合う / 〜上げる', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '重做 / 互相 / 彻底完成' },
                  { text: '作り直す／言い合う／立派に育て上げた', jp: true, speakText: '作り直す。冗談を言い合っていたら、喧嘩になった。三人の息子を立派に育て上げた。' },
                ],
              },
              {
                cells: [
                  { text: '〜こなす / 〜込む', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '熟练驾驭 / 塞入・深陷' },
                  { text: '使いこなせる／詰め込む／考え込む', jp: true, speakText: '彼女は日本語と英語を使いこなせる。考え込んでしまった。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜っこない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '绝对做不到（口语）' },
                  { text: '食べられっこない（单音拍无促音：見こない）', jp: true, speakText: 'こんなにたくさん食べられっこないよ。' },
                ],
              },
            ],
          },
          {
            heading: '二、惯用固定搭配 8 大锦囊速查',
            headers: ['固定搭配', '核心含义', '必背经典组词'],
            rows: [
              {
                cells: [
                  { text: '〜ながら', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '保持……状态不变' },
                  { text: 'いつもながら / 涙ながら / 昔ながら / 生まれながら / いながら', jp: true, speakText: 'いつもながら。涙ながら。昔ながら。生きながら。生まれながら。' },
                ],
              },
              {
                cells: [
                  { text: '〜につけ', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '每当…… / 无论 A 还是 B' },
                  { text: '見る・聞く・思うにつけ／良いにつけ悪いにつけ', jp: true, speakText: '良いにつけ悪いにつけ、上司に相談をしなければいけません。' },
                ],
              },
              {
                cells: [
                  { text: '〜の至り / 〜の極み', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '……之至 / ……的极致' },
                  { text: '光栄・恐縮・汗顔の至り／贅沢・痛恨・無礼の極み', jp: true, speakText: '光栄の至りです。贅沢の極み。痛恨の極み。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜ぶり / 〜っぷり', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '……的样子、做派' },
                  { text: '食べっぷり・飲みっぷり禁「ぶり」；彼の仕事ぶり', jp: true, speakText: '食べっぷり。飲みっぷり。彼の仕事ぶりはカッコいい。' },
                ],
              },
              {
                cells: [
                  { text: '〜つ〜つ', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '交替反复（正式たりたり）' },
                  { text: '行きつ戻りつ／抜きつ抜かれつ／持ちつ持たれつ／差しつ差されつ', jp: true, speakText: '抜きつ抜かれつ。持ちつ持たれつ。差しつ差されつ。' },
                ],
              },
              {
                cells: [
                  { text: '〜からず〜からず / 〜かれ〜かれ', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '不A不B / 无论A还是B' },
                  { text: '暑からず寒からず／多かれ少なかれ／遅かれ早かれ／良かれ悪しかれ', jp: true, speakText: '暑からず寒からず。多かれ少なかれ。遅かれ早かれ。良かれ悪しかれ。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、本节三大必考点',
        keyRules: [
          [{ strong: '「食べっぷり / 飲みっぷり」不换「ぶり」：' }, '吃相、喝法固定用「っぷり」，仕事ぶり / 話しぶり 等则两种均可！'],
          [{ strong: '「〜っこない」单音拍去促音：' }, '食べられっこない带促音，单音拍连用形「見」接成「見こない」。'],
          [{ strong: '「良かれ悪しかれ」读音陷阱：' }, '「悪し」按古语读作 ', { red: 'あし（よかれあしかれ）' }, '，千万别读成 わる！'],
        ],
        takeaway: ['搞定复合动词和惯用四字格，下一课我们换上宏观句法眼镜，彻底理清「副词、接续词、独立词」三大粘合件！'],
      },
    },
  ],
  nextPreview: 'P93 · 副词、接续词、独立词（副词呼应・数量词游离・16 类接续词全景）',
};
