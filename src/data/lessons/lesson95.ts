import { LessonHandout } from '../../types';

export const LESSON_95_HANDOUT: LessonHandout = {
  part: 95,
  bvid: 'BV1hK4y1S7hz',
  title: '「は」「が」的区别使用、三类特殊的句子',
  jpTitle: '「は」と「が」の使い分け・象鼻文・うなぎ文・コンニャク文',
  intro: [
    '学日语从第一天纠结到 N1 的世纪难题——',
    { term: '副助词' },
    '「は」和 ',
    { term: '格助词' },
    '「が」到底怎么选？今天用 5 把手术刀彻底切开，再顺手揭秘日本语言学界赫赫有名的三大“神句”：',
    { term: '象鼻文' },
    '、',
    { term: '鳗鱼文' },
    '、',
    { term: '魔芋文' },
    '！',
  ],
  agenda: [
    '「は」vs「が」前三大判据：旧/新信息、判断/现象描写、复句主从分工',
    '「は」vs「が」后两大判据：对比/排他、措定文（A⊂B）vs 指定文（A＝B）',
    '拆解日语三大传奇句型：象は鼻が長い / 僕はうなぎだ / コンニャクは太らない',
    '看透底层超能力：为什么一个「は」能撑起如此天马行空的省略？',
  ],
  sections: [
    {
      id: 'p95-sec-1',
      num: '01',
      title: '「は」vs「が」辨析（一）：信息新旧・判断现象・主从分工',
      block: {
        type: 'items',
        lead: ['先掌握最常用的前三把标尺，80% 的日常句瞬间不纠结：'],
        items: [
          {
            label: '① 旧信息（は）vs 新信息（が）',
            pattern: [
              { text: '鈴木', reading: 'すずき' },
              { text: 'さん' },
              { text: 'は', accent: 'blue' },
              { text: '会社員', reading: 'かいしゃいん' },
              { text: 'です　vs　' },
              { text: '鈴木', reading: 'すずき' },
              { text: 'さん' },
              { text: 'が', accent: 'red' },
              { text: '会社員', reading: 'かいしゃいん' },
              { text: 'です' },
            ],
            plainPattern: '鈴木さんは会社員です。鈴木さんが会社員です。',
            notes: [
              ['「', { blue: 'は' }, '」把已知旧信息摆上台，聚光灯照在', { strong: '后半句' }, '：铃木（咱都知道他是谁）→ 是公司职员（新信息）！'],
              ['「', { red: 'が' }, '」把聚光灯直接打在', { strong: '自己前面' }, '：（谁是公司职员？大家都知道有人是）→ 铃木（新信息）才是公司职员！'],
            ],
          },
          {
            label: '② 判断句（は）vs 现象描写句（が）',
            pattern: [
              { text: 'それ' },
              { text: 'は', accent: 'blue' },
              { text: '私', reading: 'わたし' },
              { text: 'の' },
              { text: '傘', reading: 'かさ' },
              { text: 'です　vs　' },
              { text: '趙', reading: 'ちょう' },
              { text: 'さん' },
              { text: 'が', accent: 'red' },
              { text: '話', reading: 'はな' },
              { text: 'しています' },
            ],
            plainPattern: 'それは私の傘です。趙さんが話しています。',
            notes: [
              ['对某件事下定义、下判断（判断这把伞归谁）：用「', { blue: 'は' }, '」→ それは私の傘です。（那是我的伞。）'],
              ['把眼前刚看到的客观画面原封不动拍下来（“快看！小赵正在说话呢！”）：用「', { red: 'が' }, '」→ 趙さんが話しています。'],
            ],
          },
          {
            label: '③ 主句大主题（は）vs 从句小主语（が）',
            pattern: [
              { text: '私', reading: 'わたし' },
              { text: 'は', accent: 'blue' },
              { text: '先週', reading: 'せんしゅう' },
              { text: '母', reading: 'はは' },
              { text: 'が', accent: 'red' },
              { text: '日本', reading: 'にほん' },
              { text: 'へ' },
              { text: '来', reading: 'き' },
              { text: 'たとき、…' },
            ],
            plainPattern: '私は先週母が日本へ来たとき、一緒に大阪へ行きました。',
            notes: [
              ['长 ', { term: '复文' }, ' 里的交通铁律：整句话的大主角用「', { blue: 'は' }, '」一路管到句尾；嵌在里面的从句（时间、条件、定语等）主语一般只用「', { red: 'が' }, '」！'],
            ],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は', accent: 'blue' },
                { text: '先週', reading: 'せんしゅう' },
                { text: '母', reading: 'はは' },
                { text: 'が', accent: 'red' },
                { text: '日本', reading: 'にほん' },
                { text: 'へ' },
                { text: '来', reading: 'き' },
                { text: 'たとき、' },
                { text: '一緒', reading: 'いっしょ' },
                { text: 'に' },
                { text: '大阪', reading: 'おおさか' },
                { text: 'へ' },
                { text: '行', reading: 'い' },
                { text: 'きました。' },
              ],
              plainJp: '私は先週母が日本へ来たとき、一緒に大阪へ行きました。',
              cn: '上周妈妈来日本的时候，我和她一起去了大阪。',
              note: '「私は」直接跨越从句，与句尾「一緒に大阪へ行きました」遥相呼应！',
            },
          },
        ],
      },
    },
    {
      id: 'p95-sec-2',
      num: '02',
      title: '「は」vs「が」辨析（二）：对比排他・措定文与指定文',
      block: {
        type: 'items',
        lead: ['再拿稳后两把高阶标尺，N1 语法题里的微妙选项也能一眼秒穿：'],
        items: [
          {
            label: '④ 对比（は）vs 排他（が）',
            pattern: [
              { text: '犬', reading: 'いぬ' },
              { text: 'は', accent: 'blue' },
              { text: '好', reading: 'す' },
              { text: 'きだが、' },
              { text: '猫', reading: 'ねこ' },
              { text: 'は', accent: 'blue' },
              { text: '嫌', reading: 'きら' },
              { text: 'いだ　vs　' },
              { text: '私', reading: 'わたし' },
              { text: 'が', accent: 'red' },
              { text: '責任者', reading: 'せきにんしゃ' },
              { text: 'だ' },
            ],
            plainPattern: '犬は好きだが、猫は嫌いだ。私が責任者だ。',
            notes: [
              ['拉出两个对象左右对比（狗喜欢，猫讨厌）：成对挂上「', { blue: 'は' }, '」！'],
              ['排除其他所有人，唯独锁定这一个（“不是别人，我才是负责人！”）：挂上排他「', { red: 'が' }, '」！'],
            ],
          },
          {
            label: '⑤ 措定文（只能用 は）vs 指定文（は / が 均可）',
            pattern: [
              { text: '地球', reading: 'ちきゅう' },
              { text: 'は', accent: 'blue' },
              { text: '惑星', reading: 'わくせい' },
              { text: 'だ　vs　' },
              { text: '趣味', reading: 'しゅみ' },
              { text: 'は', accent: 'blue' },
              { text: '勉強', reading: 'べんきょう' },
              { text: 'だ ／ ' },
              { text: '勉強', reading: 'べんきょう' },
              { text: 'が', accent: 'red' },
              { text: '趣味', reading: 'しゅみ' },
              { text: 'だ' },
            ],
            plainPattern: '地球は、太陽系の惑星だ。あの人の趣味は勉強だ。勉強があの人の趣味だ。',
            notes: [
              [
                { strong: '措定文（A 属于 B，但 B ≠ A）：' },
                '「地球は、太陽系の惑星だ。」（地球是太阳系行星，但不能倒过来说“太阳系行星是地球”！）这种属性归类句',
                { blue: '只能用「は」' },
                '。',
              ],
              [
                { strong: '指定文（A ＝ B，两边严格等价）：' },
                '「あの人の趣味は勉強だ。」↔「勉強があの人の趣味だ。」（那人的爱好是学习 ↔ 学习正是那人的爱好！）两边能画等号，',
                { red: 'は / が 均可灵活互换' },
                '！',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p95-sec-3',
      num: '03',
      title: '日本语言学界三大传奇句型：象鼻文・鳗鱼文・魔芋文',
      block: {
        type: 'items',
        lead: ['为什么很多初学日语的人会把这三句翻得啼笑皆非？因为中文爱找“主语”，而日语爱先甩出一个“大话题”！'],
        items: [
          {
            label: '① 象鼻文（主题＋小主语）',
            pattern: [
              { text: '象', reading: 'ぞう' },
              { text: 'は', accent: 'blue' },
              { text: '鼻', reading: 'はな' },
              { text: 'が', accent: 'red' },
              { text: '長', reading: 'なが' },
              { text: 'い。' },
            ],
            plainPattern: '象は鼻が長い。',
            notes: [
              ['汉语常说“大象的鼻子长”（合并成一个偏正主语），但日语 ', { term: '象鼻文' }, ' 是「', { blue: '大主题 は' }, ' ＋ ', { red: '局部小主语 が' }, ' ＋ 谓语」！'],
              ['脑内画面像摄影师运镜：先给大象拍全身（象は），再猛推镜头给鼻子来个大特写（鼻が長い）。千万注意中日主语结构之别！'],
            ],
          },
          {
            label: '② 鳗鱼文（餐馆点菜超级省略）',
            pattern: [
              { text: '僕', reading: 'ぼく' },
              { text: 'は', accent: 'blue' },
              { text: 'うなぎ', accent: 'red' },
              { text: 'だ。' },
            ],
            plainPattern: '僕はうなぎだ。',
            notes: [
              ['直译中文像魔幻台词“我是一条鳗鱼（？？）”——其实场景在餐馆点菜！'],
              [{ term: '鳗鱼文' }, ' 靠「は」定住说话人主题，直接砍掉大家心知肚明的点菜动词（注文する / 食べる），神浓缩成“我嘛，点鳗鱼饭！”'],
            ],
          },
          {
            label: '③ 魔芋文（多步跳跃省略）',
            pattern: [
              { text: 'コンニャク' },
              { text: 'は', accent: 'blue' },
              { text: '太', reading: 'ふと', accent: 'red' },
              { text: 'らない。', accent: 'red' },
            ],
            plainPattern: 'コンニャクは太らない。',
            notes: [
              ['直译像在夸一块魔芋“魔芋自己不会长胖（？？）”——其实中间一口气跳过了好几环：魔芋 →（人吃了它之后）→（人）不会发胖！'],
              [{ term: '魔芋文' }, ' 堪称日语极简省略的巅峰，全靠语境脑补：意即“吃魔芋不会发胖”。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p95-sec-4',
      num: '04',
      title: '一招看穿底层逻辑：「は」不是主语牌，是聚光灯！',
      block: {
        type: 'formula',
        parts: [
          { text: 'X は', sub: '甩出大话题（说到 X 呀…）', accent: 'blue' },
          { text: '（省略/留白）', sub: '听众秒懂的中间环节' },
          { text: 'Y（が＋谓 / だ）', sub: '直接抛核心结论', accent: 'red' },
        ],
        bullets: [
          [
            '一旦放下“は ＝ 主语”的执念，改把「は」理解成',
            { blue: '“说到 X 呢……”' },
            '，三大传奇神句立刻秒懂：说到大象→鼻子长；说到我→鳗鱼饭；说到魔芋→吃了不胖！',
          ],
          [
            '只要逻辑链够顺畅，日常里随时能造出同款句：比如「',
            { strong: 'この薬はよく眠れる' },
            '（这药吃了很好睡）」「',
            { strong: '私はコーヒーです' },
            '（我点咖啡）」。',
          ],
        ],
        example: {
          jp: [
            { text: 'この' },
            { text: '薬', reading: 'くすり' },
            { text: 'は', accent: 'blue' },
            { text: 'よく' },
            { text: '眠', reading: 'ねむ', accent: 'red' },
            { text: 'れる。', accent: 'red' },
          ],
          plainJp: 'この薬はよく眠れる。',
          cn: '这种药（吃了）能睡得很香。（同款魔芋文思维！）',
          note: '并不是“药自己睡得香”，而是把“人吃了这药”一刀省略，直奔结果！',
        },
      },
    },
    {
      id: 'p95-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、「は」与「が」五大终极辨析总表',
            headers: ['辨析维度', '用「は」', '用「が」', '对照例句'],
            rows: [
              {
                cells: [
                  { text: '① 信息新旧', bold: true, nowrap: true },
                  { text: '前旧后新（重点在后）', accent: 'blue' },
                  { text: '前新后旧（重点在前）', accent: 'red' },
                  { text: '鈴木さんは会社員です ／ 鈴木さんが会社員です', jp: true, speakText: '鈴木さんは会社員です。鈴木さんが会社員です。' },
                ],
              },
              {
                cells: [
                  { text: '② 判断 vs 现象', bold: true, nowrap: true },
                  { text: '属性判断句', accent: 'blue' },
                  { text: '客观现象描写句', accent: 'red' },
                  { text: 'それは私の傘です ／ 趙さんが話しています', jp: true, speakText: 'それは私の傘です。趙さんが話しています。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '③ 主句 vs 从句', bold: true, nowrap: true },
                  { text: '整句大主题', accent: 'blue' },
                  { text: '从句内部小主语', accent: 'red' },
                  { text: '私は母が来たとき、大阪へ行きました', jp: true, speakText: '私は先週母が日本へ来たとき、一緒に大阪へ行きました。' },
                ],
              },
              {
                cells: [
                  { text: '④ 对比 vs 排他', bold: true, nowrap: true },
                  { text: '两者对照对比', accent: 'blue' },
                  { text: '唯一排他锁定', accent: 'red' },
                  { text: '犬は好きだが猫は嫌いだ ／ 私が責任者だ', jp: true, speakText: '犬は好きだが、猫は嫌いだ。私が責任者だ。' },
                ],
              },
              {
                cells: [
                  { text: '⑤ 措定 vs 指定', bold: true, nowrap: true },
                  { text: '措定文（A⊂B 必用は）', accent: 'blue' },
                  { text: '指定文（A＝B は/が均可）', accent: 'red' },
                  { text: '地球は惑星だ ／ 趣味は勉強だ＝勉強が趣味だ', jp: true, speakText: '地球は、太陽系の惑星だ。あの人の趣味は勉強だ。勉強があの人の趣味だ。' },
                ],
              },
            ],
          },
          {
            heading: '二、三类特殊句型速查卡',
            headers: ['名称', '经典名句', '结构特点', '地道汉译'],
            rows: [
              {
                cells: [
                  { rich: [{ term: '象鼻文' }], bold: true, nowrap: true },
                  { text: '象は鼻が長い。', jp: true, accent: 'blue', speakText: '象は鼻が長い。', nowrap: true },
                  { text: '大主题 は ＋ 局部小主语 が' },
                  { text: '大象鼻子长。' },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '鳗鱼文' }], bold: true, nowrap: true },
                  { text: '僕はうなぎだ。', jp: true, accent: 'red', speakText: '僕はうなぎだ。', nowrap: true },
                  { text: '省掉语境不言自明的动词' },
                  { text: '（点菜）我要鳗鱼饭。' },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '魔芋文' }], bold: true, nowrap: true },
                  { text: 'コンニャクは太らない。', jp: true, accent: 'red', speakText: 'コンニャクは太らない。', nowrap: true },
                  { text: '跳过多重中间环节直奔结论' },
                  { text: '吃魔芋不会发胖。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、一句话通透秘诀',
        keyRules: [
          [{ strong: '记死聚光灯位置：' }, '「', { blue: 'は' }, '」照亮后面（说关于它的判断/新情报），「', { red: 'が' }, '」照亮前面（指出到底是谁/抓拍眼前现象）。'],
          [{ strong: '措定 vs 指定一秒测：' }, '把「A は B だ」倒过来念「B は A だ」——念得通就是指定文（は/が皆可），念不通就是措定文（只能用 は）！'],
          [{ strong: '读懂日式神省略：' }, '遇到「僕はうなぎだ / コンニャクは太らない」别按字面硬抠语法主语，把「は」翻译成“说到……嘛”，意思秒通！'],
        ],
      },
    },
  ],
  nextPreview: 'P96 · 格的阶层性、格的交替（强/中/弱三梯队 & 「が / を」互换规律）',
};
