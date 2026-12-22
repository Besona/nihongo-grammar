import { LessonHandout } from '../../types';

export const LESSON_67_HANDOUT: LessonHandout = {
  part: 67,
  bvid: 'BV1hK4y1S7hz',
  title: '语域-角色语',
  jpTitle: 'レジスター・役割語',
  intro: [
    '看动漫、读轻小说时，为什么哪怕屏幕全黑只听见一句台词，你脑子里就能瞬间浮现出白胡子老博士、金发卷毛大小姐或腰佩长刀的古代武士？这就是日语超魔性的“听声识人设”黑科技——',
    { term: '角色语' },
    '（役割語・やくわりご）！今天一边玩转名场面变装，一边摸清现实里真正存在的男女语差异！',
  ],
  agenda: [
    '核心概念：一句话「我超喜欢这个小镇」的 5 种人设魔改！',
    '次元大乱斗：同一句「我知道了」在老人 / 大小姐 / 小男孩 / 乡下人 / 关西人 / 武士口中的 6 种神演绎',
    '回归现实：日常非正式场合中「男女语」的 5 大真实差异',
    '二次元 vs 三次元避坑：看懂人设套路，别在现实里社死！',
  ],
  sections: [
    {
      id: 'p67-sec-1',
      num: '01',
      title: '什么是「角色语」？——同一句话的 5 种人设一键换肤',
      block: {
        type: 'items',
        lead: [
          '表达同一个朴素原句「',
          { strong: '私は、この町が大好きだ。（我超喜欢这个小镇。）' },
          '」，只换人称和句尾，不用任何旁白交代，角色年龄、性别、家世立刻活灵活现：',
        ],
        items: [
          {
            label: '👴 老人（博士 / 慈祥爷爷）',
            pattern: [
              { text: 'わし', accent: 'blue' },
              { text: 'は、この' },
              { text: '町', reading: 'まち' },
              { text: 'が' },
              { text: '大好', reading: 'だいす' },
              { text: 'き' },
              { text: 'なんじゃ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'わしは、この町が大好きなんじゃ。',
            notes: [['标配自称「わし」＋古风句尾「じゃ」（脑内自动配音阿笠博士、龟仙人！）。']],
          },
          {
            label: '👩 女性（温柔大姐姐）',
            pattern: [
              { text: 'あたし', accent: 'red' },
              { text: 'は、この' },
              { text: '町', reading: 'まち' },
              { text: 'が' },
              { text: '大好', reading: 'だいす' },
              { text: 'き' },
              { text: 'なのよ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'あたしは、この町が大好きなのよ。',
            notes: [['柔和自称「あたし」＋省略「だ」直接接「なのよ」。']],
          },
          {
            label: '🔥 青壮年男性（热血大哥 / 少年漫主角）',
            pattern: [
              { text: 'おれ', accent: 'blue' },
              { text: 'は、この' },
              { text: '町', reading: 'まち' },
              { text: 'が' },
              { text: '大好', reading: 'だいす' },
              { text: 'き' },
              { text: 'だぜ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'おれは、この町が大好きだぜ。',
            notes: [['豪爽自称「おれ」＋阳刚 ', { term: '终助词' }, '「ぜ」，一股热血少年风扑面而来！']],
          },
          {
            label: '🎀 大小姐（お嬢様）',
            pattern: [
              { text: 'わたくし', accent: 'red' },
              { text: 'は、この' },
              { text: '町', reading: 'まち' },
              { text: 'が' },
              { text: '大好', reading: 'だいす' },
              { text: 'き' },
              { text: 'ですわ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'わたくしは、この町が大好きですわ。',
            notes: [['高贵自称「わたくし」＋招牌优雅尾音「ですわ」（感觉下一秒就要拿着折扇「おーほっほっほ」笑起来！）。']],
          },
          {
            label: '🧢 小孩（活泼小男孩）',
            pattern: [
              { text: 'ぼく', accent: 'blue' },
              { text: 'は、この' },
              { text: '町', reading: 'まち' },
              { text: 'が' },
              { text: '大好', reading: 'だいす' },
              { text: 'き' },
              { text: 'さ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'ぼくは、この町が大好きさ。',
            notes: [['乖巧自称「ぼく」＋轻快洒脱的「さ」，童真感十足！']],
          },
        ],
        callout: {
          kind: 'info',
          text: [
            { strong: '角色语的本质：' },
            '主要用于电视、动漫、小说等虚构作品，让观众一听台词就秒懂角色的性别、年龄、阶层与社会地位。现实生活中可能根本没人这么说话，或者绝不会如此夸张！',
          ],
        },
      },
    },
    {
      id: 'p67-sec-2',
      num: '02',
      title: '名场面大赏：同一句“嗯，我知道了”的 6 种次元切换',
      block: {
        type: 'items',
        lead: ['来看看当 6 位不同人设的角色异口同声说“对呀，我知道”时，画面感有多炸裂：'],
        items: [
          {
            label: '👴 老人（定番老爷爷语）',
            pattern: [
              { text: 'おお、そうじゃ、' },
              { text: 'わし', accent: 'blue' },
              { text: 'が' },
              { text: '知', reading: 'し' },
              { text: 'っておるんじゃ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'おお、そうじゃ、わしが知っておるんじゃ。',
            notes: [['「ている → ておる」＋「じゃ」，白胡子智者稳稳立住！']],
          },
          {
            label: '🎀 大小姐（お嬢様）',
            pattern: [
              { text: 'あら、そうよ、' },
              { text: 'わたくし', accent: 'red' },
              { text: 'が' },
              { text: '知', reading: 'し' },
              { text: 'っておりますわ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'あら、そうよ、わたくしが知っておりますわ。',
            notes: [['感叹词「あら」＋ ', { term: '丁重语' }, '「ております」＋ 尾音「わ」，优雅拉满！']],
          },
          {
            label: '🧢 小男孩（男の子）',
            pattern: [
              { text: 'うん、そうだよ、' },
              { text: '僕', reading: 'ぼく', accent: 'blue' },
              { text: 'が' },
              { text: '知', reading: 'し' },
              { text: 'ってるよ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'うん、そうだよ、僕が知ってるよ。',
            notes: [['最贴近现实日常小男生的元气口吻（い抜き「知ってる」）。']],
          },
          {
            label: '🌾 乡下人（田舎の人 · 偏方言与非标准语法）',
            pattern: [
              { text: 'んだ、んだ、' },
              { text: 'おら', accent: 'blue' },
              { text: '知', reading: 'し' },
              { text: 'ってるだ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'んだ、んだ、おら知ってるだ。',
            notes: [['「そうだ→んだ」「おれ→おら」＋动词后硬接「だ」（现实标准语法禁用，但在作品里一秒塑造淳朴乡村大叔/悟空式形象！）。']],
          },
          {
            label: '🐙 关西人（関西人 · 关西方言）',
            pattern: [
              { text: 'そやそや、' },
              { text: 'わし', accent: 'red' },
              { text: 'が' },
              { text: '知', reading: 'し' },
              { text: 'ってまっせー', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'そやそや、わしが知ってまっせー。',
            notes: [['「そうや→そや」「知ってますよ→知ってまっせー」，满屏大阪商人的热情与搞笑艺人既视感！']],
          },
          {
            label: '⚔️ 武士（古代侍 · 古典日语风）',
            pattern: [
              { text: 'うむ、さよう、' },
              { text: '拙者', reading: 'せっしゃ', accent: 'blue' },
              { text: 'が' },
              { text: '存', reading: 'ぞん' },
              { text: 'じておりまする', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'うむ、さよう、拙者が存じておりまする。',
            notes: [['古风应答「うむ、さよう」＋自谦代词「拙者」＋ ', { term: '文语' }, ' 结尾「おりまする」，一秒穿越回战国时代！']],
          },
        ],
      },
    },
    {
      id: 'p67-sec-3',
      num: '03',
      title: '回归现实：日常非正式场合的「男女语」5 大特征',
      block: {
        type: 'table',
        table: {
          heading: '脱掉动漫滤镜，看看现实生活中男女说话（非正式闲聊）常见的 5 组风格倾向',
          headers: ['对比维度', '男性偏爱表达', '女性偏爱表达', '核心密码'],
          rows: [
            {
              cells: [
                { text: '① 自称代词', bold: true, nowrap: true },
                { text: 'ぼく、おれ', jp: true, accent: 'blue', speakText: 'ぼく、おれ' },
                { text: 'わたし、あたし', jp: true, accent: 'red', speakText: 'わたし、あたし' },
                { text: '正式场合男女一律回归「わたし / わたくし」' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '② 名词判断句', bold: true, nowrap: true },
                { text: '今日は雨だ ／ 雨だよ ／ 雨だね', jp: true, accent: 'blue', speakText: '今日は雨だ。今日は雨だよ。今日は雨だね。' },
                { text: '今日は雨 ／ 雨よ ／ 雨ね', jp: true, accent: 'red', speakText: '今日は雨。今日は雨よ。今日は雨ね。' },
                { text: '女性常直接省掉断定助动词「だ」！' },
              ],
            },
            {
              cells: [
                { text: '③ 句尾终助词', bold: true, nowrap: true },
                { text: '行くぜ ／ 行くぞ', jp: true, accent: 'blue', speakText: '行くぜ。行くぞ。' },
                { text: '行くわ ／ 行くわね ／ 行くわよ', jp: true, accent: 'red', speakText: '行くわ。行くわね。行くわよ。' },
                { text: '男性偏粗犷有力，女性偏柔和舒缓' },
              ],
            },
            {
              cells: [
                { text: '④ 呼唤 / 感叹词', bold: true, nowrap: true },
                { text: 'おい ／ こら', jp: true, accent: 'blue', speakText: 'おい、こら' },
                { text: 'あら ／ まあ', jp: true, accent: 'red', speakText: 'あら、まあ' },
                { text: '男“喂/臭小子” vs 女“哎呀/天哪”' },
              ],
            },
            {
              cells: [
                { text: '⑤ 命令与禁止', bold: true, nowrap: true },
                { text: '行け ／ 行くな', jp: true, accent: 'blue', speakText: '行け。行くな。' },
                { text: '行って ／ 行かないで', jp: true, accent: 'red', speakText: '行って。行かないで。' },
                { text: '男性偏直接命令/禁止形，女性偏「て / ないで」委婉表达' },
              ],
            },
          ],
          note: [
            '现代趋势小贴士：如今日本年轻一代的男女语界限正越来越淡化（比如现实里很少有年轻女生天天说「〜わよ」「〜ですわ」，反倒是男女都会说「〜じゃん」「〜てね」），所以千万别盲目套用二次元夸张腔调哦！',
          ],
        },
      },
    },
    {
      id: 'p67-sec-4',
      num: '04',
      title: '二次元 vs 现实避坑：听懂角色语，别把“演戏”带进真社交！',
      block: {
        type: 'contrast',
        lead: ['很多动漫入坑的同学容易不知不觉染上“二次元腔”，记住这道防火墙：'],
        columns: [
          {
            tag: '动漫 / 小说角色语',
            title: '夸张贴标签，服务于戏剧效果',
            accent: 'red',
            sentence: [
              { text: 'わたくし', accent: 'red' },
              { text: 'が' },
              { text: '知', reading: 'し' },
              { text: 'っておりますわ', accent: 'red' },
              { text: '！' },
            ],
            plainJp: 'わたくしが知っておりますわ！',
            cn: '本小姐当然知道哦！（贵族大小姐既视感）',
            scene: '动画片、漫画、游戏配音、Cosplay 玩梗',
            note: ['在屏幕里魅力满分，但如果在东京便利店或大学教室这么开口，路人只会以为你在演舞台剧！'],
          },
          {
            tag: '真实日常日语',
            title: '自然、中性、契合当前语域',
            accent: 'blue',
            sentence: [
              { text: '私', reading: 'わたし', accent: 'blue' },
              { text: 'も' },
              { text: '知', reading: 'し' },
              { text: 'っていますよ', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '私も知っていますよ。',
            cn: '我也知道哦。',
            scene: '真实留学、职场、交友等绝大多数日常交流',
            note: ['把 ', { term: '角色语' }, ' 当作高阶“听力解码器”，自己开口则优先用标准自然的 ', { term: '语域' }, ' 表达！'],
          },
        ],
        rule: [
          '黄金原则：看剧听懂',
          { red: '「わし・じゃ / ですわ / 拙者・ござる」' },
          '秒 get 笑点与人设；真人社交老实回归标准口语与得体敬语！',
        ],
      },
    },
    {
      id: 'p67-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、经典角色语人设速查卡片',
            headers: ['人设类型', '标志自称', '标志句尾 / 特征', '经典台词'],
            rows: [
              {
                cells: [
                  { text: '老人 / 博士', bold: true, accent: 'blue', nowrap: true },
                  { text: 'わし', jp: true },
                  { text: '〜じゃ ／ 〜ておるんじゃ', jp: true },
                  { text: 'わしは、この町が大好きなんじゃ。', jp: true, speakText: 'わしは、この町が大好きなんじゃ。' },
                ],
              },
              {
                cells: [
                  { text: '大小姐', bold: true, accent: 'red', nowrap: true },
                  { text: 'わたくし', jp: true },
                  { text: 'あら ／ 〜ですわ ／ 〜ますわ', jp: true },
                  { text: 'あら、そうよ、わたくしが知っておりますわ。', jp: true, speakText: 'あら、そうよ、わたくしが知っておりますわ。' },
                ],
              },
              {
                cells: [
                  { text: '青壮年 / 小男孩', bold: true, accent: 'blue', nowrap: true },
                  { text: 'おれ ／ ぼく', jp: true },
                  { text: '〜だぜ（男）／ 〜さ（孩）', jp: true },
                  { text: 'おれは、この町が大好きだぜ。', jp: true, speakText: 'おれは、この町が大好きだぜ。' },
                ],
              },
              {
                cells: [
                  { text: '乡下 / 关西 / 武士', bold: true, accent: 'muted', nowrap: true },
                  { text: 'おら ／ わし ／ 拙者', jp: true },
                  { text: 'んだ・知ってるだ ／ そや・まっせー ／ さよう・おりまする', jp: true },
                  { text: 'うむ、さよう、拙者が存じておりまする。', jp: true, speakText: 'うむ、さよう、拙者が存じておりまする。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条记忆要点',
        keyRules: [
          [{ strong: '角色语 ＝ 语言人设滤镜：' }, '通过自称、感叹词和句尾变化，无需旁白就能交代人物的年龄、性别、阶层与时代。'],
          [{ strong: '现实男女语核心差异：' }, '自称（ぼく・おれ vs わたし・あたし）、女性常省 ', { term: '断定助动词' }, '「だ」、终助词（ぜ・ぞ vs わ）、呼唤词（おい・こら vs あら・まあ）、命令（行け・行くな vs 行って・行かないで）。'],
          [{ strong: '输入拉满，输出克制：' }, '用角色语爽快啃生肉动漫，现实交际则按场合选恰当的中性表达！'],
        ],
        takeaway: ['至此 P61–P67 整个【语域与敬语】大专题圆满收官！下节课换换脑子，一网打尽 N5 到 N1 全部「并列助词」！'],
      },
    },
  ],
  nextPreview: 'P68 · 并列助词（と・や・とか・だの・やら・なり 等三大列举阵营全解析）',
};
