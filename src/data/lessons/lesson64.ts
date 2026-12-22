import { LessonHandout } from '../../types';

export const LESSON_64_HANDOUT: LessonHandout = {
  part: 64,
  bvid: 'BV1hK4y1S7hz',
  title: '语域-语旨（负向待遇）',
  jpTitle: 'レジスター・役割関係（マイナスの待遇）',
  intro: [
    '刚学完把人捧上天的敬语，今天解锁日漫、热血番和职场暗斗里最带感的“暗黑镜像”——',
    { term: '负向待遇' },
    '（マイナスの待遇）！敬语是给对方铺红毯，负向待遇则是翻白眼、拍桌子、甚至笑里藏刀的阴阳怪气。一次看懂三大流派：',
    { red: '卑骂（ひば）・轻卑（けいひ）・尊大（そんだい）' },
    '！',
  ],
  agenda: [
    '上帝视角：负向待遇三大流派如何与敬语体系完美“镜像反转”',
    '卑骂表现（ひば）：冲着听话人开炮，以及最高段位的敬语反讽「皮肉」',
    '轻卑表现（けいひ）：把话题人物按在地上吐槽（くそ〜 / 〜め / 〜やがる）',
    '尊大表现（そんだい）：把自己抬上王座俯视众生（俺様 / 〜てやる）',
  ],
  sections: [
    {
      id: 'p64-sec-1',
      num: '01',
      title: '一张镜像图秒懂：敬语的“暗黑反面”',
      block: {
        type: 'table',
        table: {
          heading: '正向敬语怎么抬，负向待遇就怎么踩！',
          lead: [
            '其实 ',
            { term: '负向待遇' },
            ' 并不杂乱——它和 P62–P63 的三大敬语正好是一对一的镜像关系：',
          ],
          headers: ['正向敬语（铺红毯）', '负向待遇（翻白眼）', '火力瞄准谁？', '核心操作'],
          rows: [
            {
              cells: [
                { text: '丁宁语 / 丁重语', accent: 'blue', bold: true, nowrap: true },
                { text: '卑骂表现（卑罵・ひば）', accent: 'red', bold: true, nowrap: true },
                { text: '听话人（聞き手）' },
                { text: '轻视、粗鲁对待听你说话的人（甚至故意用敬语阴阳怪气）' },
              ],
            },
            {
              cells: [
                { text: '尊敬语', accent: 'blue', bold: true, nowrap: true },
                { text: '轻卑表现（軽卑・けいひ）', accent: 'red', bold: true, nowrap: true },
                { text: '动作执行者 / 话题人物' },
                { text: '把正在吐槽的那个人踩低贬损（连用形＋やがる 等）' },
              ],
            },
            {
              cells: [
                { text: '自谦语（谦让语）', accent: 'blue', bold: true, nowrap: true },
                { text: '尊大表现（尊大・そんだい）', accent: 'red', bold: true, nowrap: true },
                { text: '自己（自分側）' },
                { text: '无限拔高自己当大爷，从而居高临下俯视别人' },
              ],
            },
          ],
          note: [
            '友情保命提示：本课内容是看懂日剧、动漫、小说情绪张力的必修课，',
            { red: '现实中切勿拿去和日本人实战演练' },
            '，除非你真想绝交！',
          ],
        },
      },
    },
    {
      id: 'p64-sec-2',
      num: '02',
      title: '卑骂表现（ひば）：直接冲着「听话人」火力全开',
      block: {
        type: 'items',
        lead: [
          '卑骂表现（卑罵表現）专门用来表达说话人对',
          { red: '听话人' },
          '的轻视、不爽与粗鲁态度（聞き手を軽く見てぞんざいに扱う），共 4 种常见招式：',
        ],
        items: [
          {
            label: '招式 ①：粗鲁人称代名词',
            pattern: [
              { text: '貴様', reading: 'きさま', accent: 'red' },
              { text: '・てめえ（你小子 / 你这家伙）' },
            ],
            plainPattern: '貴様、てめえ',
            notes: [
              ['热血反派与不良少年标配 ', { term: '代名词' }, '！有趣的是，「貴様」在江户时代曾是货真价实的超级敬称，结果用着用着一路掉价，如今彻底变成约架专用骂词。'],
            ],
          },
          {
            label: '招式 ②：失礼粗俗的说法',
            pattern: [
              { text: '死', reading: 'し' },
              { text: 'ぬ → ' },
              { text: 'くたばる', accent: 'red' },
              { text: '（翘辫子 / 咽气去吧）' },
            ],
            plainPattern: 'くたばる',
            notes: [['专门挑最难听的同义词羞辱对方（类似还有「食う（啃/吃）」「ほざく（胡说八道）」等）。']],
          },
          {
            label: '招式 ③：刻意破坏社会制约',
            pattern: [
              { text: 'この' },
              { text: '本', reading: 'ほん' },
              { text: 'を' },
              { text: '読', reading: 'よ', accent: 'red' },
              { text: 'め！', accent: 'red' },
            ],
            plainPattern: 'この本を読め！',
            notes: [
              ['比如', { red: '对着老师' }, '甩出赤裸裸的 ', { term: '命令形' }, '「给我读这本书！」——故意撕碎师生上下级礼仪，瞬间制造极强冒犯感。'],
            ],
          },
          {
            label: '招式 ④：高段位暗杀——用敬语阴阳怪气（皮肉・ひにく）',
            pattern: [
              { text: 'お' },
              { text: '早', reading: 'はや', accent: 'blue' },
              { text: 'いお' },
              { text: '着', reading: 'つ', accent: 'blue' },
              { text: 'きでいらっしゃいますね～', accent: 'red' },
            ],
            plainPattern: 'お早いお着きでいらっしゃいますね。',
            example: {
              jp: [
                { text: 'お' },
                { text: '早', reading: 'はや', accent: 'blue' },
                { text: 'いお' },
                { text: '着', reading: 'つ', accent: 'blue' },
                { text: 'きでいらっしゃいますね～', accent: 'red' },
              ],
              plainJp: 'お早いお着きでいらっしゃいますね。',
              cn: '哎哟，您可真是来得太早了呢～（实际：迟到半小时了你还有脸来！）',
              note: '日剧职场名场面！字面叠满最高级尊敬语，实则句句带刺，杀伤力比直接拍桌子高十倍！',
            },
          },
        ],
      },
    },
    {
      id: 'p64-sec-3',
      num: '03',
      title: '轻卑表现（けいひ）：把「话题人物 / 动作执行者」狠狠踩低',
      block: {
        type: 'items',
        lead: [
          '轻卑表现（軽卑表現）不一定是骂听话人，而是把',
          { red: '正在聊的那个人（話題の人）' },
          '贬低成“讨厌的家伙”，吐槽感与怒气值爆棚：',
        ],
        items: [
          {
            label: '轻蔑代名词 ＆ 骂人名词',
            pattern: [
              { text: 'あいつ', accent: 'red' },
              { text: '（那家伙）・' },
              { text: 'やつ', accent: 'red' },
              { text: '（家伙） ｜ ' },
              { text: '馬鹿', reading: 'ばか', accent: 'red' },
              { text: '（' },
              { text: '野郎', reading: 'やろう', accent: 'red' },
              { text: '）' },
            ],
            plainPattern: 'あいつ、やつ、馬鹿野郎',
            notes: [['把原本中性的「あの人」降格成「あいつ / やつ」，厌恶感立刻藏不住。']],
          },
          {
            label: '暴躁接头辞「くそ〜」',
            pattern: [
              { text: 'くそ', accent: 'red' },
              { text: '坊主', reading: 'ぼうず' },
              { text: '！ ／ ' },
              { text: 'くそ', accent: 'red' },
              { text: '野郎', reading: 'やろう' },
              { text: '！' },
            ],
            plainPattern: 'くそ坊主！くそ野郎！',
            notes: [['戴上 ', { term: '接头辞' }, '「くそ（臭/死/该死的）」，瞬间给名词刷满仇恨值（臭和尚！臭混蛋！）。']],
          },
          {
            label: '咬牙切齿接尾辞「〜め」',
            pattern: [
              { text: '畜生', reading: 'ちくしょう' },
              { text: 'め', accent: 'red' },
              { text: '！ ／ おやじ' },
              { text: 'め', accent: 'red' },
              { text: '！' },
            ],
            plainPattern: '畜生め！おやじめ！',
            notes: [['名词屁股后粘上 ', { term: '接尾辞' }, '「め」，翻译成“可恶的畜生！/ 死老头子！”最传神！']],
          },
          {
            label: '王牌暴怒后缀：动词连用形 ＋ やがる（竟敢…… / 居然……）',
            pattern: [
              { text: '動詞', reading: 'どうし' },
              { text: '連用形', reading: 'れんようけい' },
              { text: '＋' },
              { text: 'やがる', accent: 'red' },
            ],
            example: {
              jp: [
                { text: '買', reading: 'か' },
                { text: 'ったばかりのおもちゃを' },
                { text: '壊', reading: 'こわ' },
                { text: 'しやがって', accent: 'red' },
                { text: '…' },
              ],
              plainJp: '買ったばかりのおもちゃを壊しやがって。',
              cn: '居然把我刚买的玩具给弄坏了……（气炸了！）',
              note: '高频热血质问：「何をしやがるんだ！（你小子竟敢干什么啊！）」——和「尊敬语」刚好反着来，专给讨厌鬼的动作贴“可恶”标签！',
            },
            notes: [
              ['接法超简单：动词变 ', { term: '连用形' }, '（ます形去掉ます）＋「やがる」（五段动词活用，可再变 やがって / やがった / やがるんだ）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p64-sec-4',
      num: '04',
      title: '尊大表现（そんだい）：把自己捧上天，俯视全场！',
      block: {
        type: 'items',
        lead: [
          '和 ',
          { term: '自谦语' },
          ' “放低自己”彻底反其道而行之——尊大表现（尊大表現）通过',
          { red: '疯狂抬高自己（自分側を高める）' },
          '，让听众瞬间矮半截：',
        ],
        items: [
          {
            label: '自封大爷：代名词「俺様（おれさま）」',
            pattern: [
              { text: '俺様', reading: 'おれさま', accent: 'red' },
              { text: '（本大爷）' },
            ],
            plainPattern: '俺様',
            notes: [['正常「様」是给客户、神明用的尊称，硬贴在自己的「俺」后面，嚣张气焰直接冲出屏幕！']],
          },
          {
            label: '居高临下施舍：あげる → やる',
            pattern: [
              { text: '俺様', reading: 'おれさま', accent: 'red' },
              { text: 'が' },
              { text: '歌', reading: 'うた' },
              { text: 'ってやるぞ！', accent: 'red' },
            ],
            example: {
              jp: [
                { text: '俺様', reading: 'おれさま', accent: 'red' },
                { text: 'が' },
                { text: '歌', reading: 'うた' },
                { text: 'ってやるぞ！', accent: 'red' },
              ],
              plainJp: '俺様が歌ってやるぞ！',
              cn: '本大爷赏脸给你们高歌一曲！（脑补胖虎演唱会现场！）',
              note: '「やる」原本只用于给花浇水、给宠物喂食；用在人身上就是“施舍给你”，自带居高临下的霸道感！',
            },
            notes: [
              ['补充小知识：日本各地的方言中，还保留着更多丰富生动的尊大用法。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p64-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、负向待遇三大流派全景速查',
            headers: ['流派', '核心机制', '标志性招式', '经典例句'],
            rows: [
              {
                cells: [
                  { text: '卑骂表现\n（卑罵・ひば）', bold: true, accent: 'red', nowrap: true },
                  { text: '轻视、粗鲁对待听话人' },
                  { text: '貴様・てめえ／くたばる／破规命令／敬语反讽（皮肉）', jp: true },
                  { text: 'お早いお着きでいらっしゃいますね～', jp: true, speakText: 'お早いお着きでいらっしゃいますね。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '轻卑表现\n（軽卑・けいひ）', bold: true, accent: 'red', nowrap: true },
                  { text: '贬低动作执行者 / 话题人物' },
                  { text: 'あいつ・やつ／馬鹿野郎／くそ〜／〜め／連用形＋やがる', jp: true },
                  { text: '買ったばかりのおもちゃを壊しやがって…／何をしやがるんだ！', jp: true, speakText: '買ったばかりのおもちゃを壊しやがって。何をしやがるんだ！' },
                ],
              },
              {
                cells: [
                  { text: '尊大表现\n（尊大・そんだい）', bold: true, accent: 'blue', nowrap: true },
                  { text: '抬高自己、俯视对方' },
                  { text: '俺様／あげる→やる（＋各地丰富方言）', jp: true },
                  { text: '俺様が歌ってやるぞ！', jp: true, speakText: '俺様が歌ってやるぞ！' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条核心认知',
        keyRules: [
          [{ strong: '三大靶心不混淆：' }, '骂「听话人」＝', { red: '卑骂' }, '；踩「动作执行者」＝', { red: '轻卑' }, '；吹「自己」＝', { blue: '尊大' }, '。'],
          [{ strong: '敬语也能当武器：' }, '语境不对时，越豪华的敬语反而越刺耳——这就是日语最顶级的阴阳怪气「', { red: '皮肉（ひにく）' }, '」！'],
          [{ strong: '学以“听”用：' }, '遇到「〜やがる」「くそ〜」「〜め」一秒读懂角色怒火，但在真实社交场合请乖乖锁进保险箱！'],
        ],
        takeaway: ['学完「语旨（人际关系）」的正反两面，下节课我们切换频道，走进「语式（媒体）」——看看日本人平时张口就来的地道口语有多“懒”！'],
      },
    },
  ],
  nextPreview: 'P65 · 语域-语式（口语表达）（脱落、缩约、无助词与地道口语替换）',
};
