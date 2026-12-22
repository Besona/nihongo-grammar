import { LessonHandout } from '../../types';

export const LESSON_22_HANDOUT: LessonHandout = {
  part: 22,
  bvid: 'BV1hK4y1S7hz',
  title: '接续助词（顺接）',
  jpTitle: '接続助詞（順接）',
  intro: [
    '从这节课开始，我们正式解锁把短句焊成长句的“逻辑胶水”——',
    { term: '接续助词' },
    '！先鸟瞰接续的 6 大版图，补齐所有词类的 ',
    { term: '假定形' },
    '，再一口气拿下最顺理成章的 ',
    { term: '顺接' },
    ' 五大金刚（ば・と・て・から・ので）！',
  ],
  agenda: [
    '接续助词全景地图：顺接 / 逆接 / 并列 / 一般条件 / 单纯接续 / 其他',
    '补齐「假定形」拼图：形容词「〜けれ」、形容动词 & 助动词だ「〜なら」',
    '顺接前锋：「ば」「と」「て（で）」的假定顺接与柔和因果',
    '核心对决：「から」（主观理由）vs「ので」（客观因果）的语气与接续区别',
  ],
  sections: [
    {
      id: 'p22-sec-1',
      num: '01',
      title: '先看全景：接续助词的 6 大阵营 & 全词类「假定形」',
      block: {
        type: 'table',
        table: {
          heading: '接续的 6 种逻辑关系（P22–P25 路线图）',
          lead: ['把前后两句粘在一起，逻辑无非就这 6 种路数：'],
          headers: ['类型', '细分 / 核心逻辑', '中文直觉例句', '对应课程'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '顺接', bold: true, accent: 'blue', nowrap: true },
                { text: '假定（如果…就…） / 确定（因为…所以…）' },
                { text: '如果下雨，我不出去。／ 因为下雨了，我不出去。' },
                { text: 'P22（本节）', bold: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '逆接', bold: true, accent: 'red', nowrap: true },
                { text: '假定（就算…也…） / 确定（虽然…但是…）' },
                { text: '就算外面下雨，也要出门。／ 虽然在下雨，也出门了。' },
                { text: 'P23', nowrap: true },
              ],
            },
            {
              cells: [
                { text: '并列', bold: true, nowrap: true },
                { text: '平起平坐罗列事实/动作' },
                { text: '又去了北海道，又去了青森。' },
                { text: 'P24', nowrap: true },
              ],
            },
            {
              cells: [
                { text: '一般条件', bold: true, nowrap: true },
                { text: '恒常不变的客观规律' },
                { text: '把水冷却会变成冰。' },
                { text: 'P24', nowrap: true },
              ],
            },
            {
              cells: [
                { text: '单纯接续', bold: true, nowrap: true },
                { text: '自然承接、开场铺垫' },
                { text: '早起，学习。（及「すみませんが…」）' },
                { text: 'P24', nowrap: true },
              ],
            },
            {
              cells: [
                { text: '其他', bold: true, nowrap: true },
                { text: '同时进行、条件辨析等' },
                { text: '一边听歌一边写作业；と/たら/なら/ば 区分' },
                { text: 'P25', nowrap: true },
              ],
            },
          ],
          note: [
            { strong: '全词类「假定形」补完：' },
            '动词（P05 已学：五段エ段、一段去る＋れ）；',
            { blue: '形容词' },
            '去「い」＋「けれ」（多い → ',
            { blue: '多けれ' },
            '）；',
            { red: '形容动词 & 断定助动词「だ」' },
            '把「だ」换成「なら」（静かだ → ',
            { red: '静かなら' },
            '、学生だ → ',
            { red: '学生なら' },
            '）！',
          ],
        },
      },
    },
    {
      id: 'p22-sec-2',
      num: '02',
      title: '顺接前锋：「ば」「と」「て（で）」',
      block: {
        type: 'items',
        lead: ['顺接就是顺着逻辑往下推：条件到位→结果发生，或者前因成立→后果顺理成章。'],
        items: [
          {
            label: '① …ば（假定形 ＋ ば）—— 假定顺接 & 确定顺接',
            pattern: [
              { text: '練習', reading: 'れんしゅう' },
              { text: 'すれば', accent: 'blue' },
              { text: '、うまくなります。 ／ ' },
              { text: '春', reading: 'はる' },
              { text: 'に' },
              { text: 'なれば', accent: 'blue' },
              { text: '、' },
              { text: '桜', reading: 'さくら' },
              { text: 'が' },
              { text: '咲', reading: 'さ' },
              { text: 'きます。' },
            ],
            plainPattern: '練習すれば、うまくなります。春になれば、桜が咲きます。',
            notes: [
              [{ strong: '假定顺接：' }, '只要练习，就会变厉害。（如果满足前项条件，就会导出后项结果）'],
              [{ strong: '确定顺接：' }, '一到春天，樱花就会盛开。（面对必然会到来的自然时节也能用「ば」）'],
            ],
          },
          {
            label: '② …と（终止形 ＋ と）—— 假定顺接',
            pattern: [
              { text: '急', reading: 'いそ' },
              { text: 'がない' },
              { text: 'と', accent: 'blue' },
              { text: '、' },
              { text: '遅刻', reading: 'ちこく' },
              { text: 'するよ。' },
            ],
            plainPattern: '急がないと、遅刻するよ。',
            notes: [['接 ', { term: '终止形' }, '，常用来提醒“如果不……的话，紧接着就会……”（不快点的话，会迟到哦！）。']],
          },
          {
            label: '③ …て（で）（连用形＋て；名・形动词干＋で）—— 柔和因果',
            pattern: [
              { text: '寒', reading: 'さむ' },
              { text: 'くて', accent: 'blue' },
              { text: '風邪', reading: 'かぜ' },
              { text: 'をひきます。' },
            ],
            plainPattern: '寒くて風邪をひきます。',
            notes: [
              ['属于', { strong: '确定顺接' }, '：“天冷（所以）感冒”。像轻轻搭起一座小桥，有因果关系，但', { red: '因果语气不像「から / ので」那么强烈' }, '。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p22-sec-3',
      num: '03',
      title: '因果双雄：「から」（主观）vs「ので」（客观）',
      block: {
        type: 'contrast',
        lead: ['两者都翻译成“因为……所以……”，真正的差别藏在“说话人的态度”和“名词后面的一个小假名”里：'],
        columns: [
          {
            tag: '…から（主观判断）',
            title: '终止形 ＋ から',
            accent: 'blue',
            sentence: [
              { text: '親切', reading: 'しんせつ' },
              { text: 'な' },
              { text: '人', reading: 'ひと' },
              { text: 'だから', accent: 'blue' },
              { text: '、みんなに' },
              { text: '好', reading: 'す' },
              { text: 'かれます。' },
            ],
            plainJp: '親切な人だから、みんなに好かれます。',
            cn: '因为（我觉得）他是个热心肠的人，所以大家都喜欢他。',
            scene: '带有说话人的主观推论、强调理由的口气',
            note: ['接 ', { term: '终止形' }, '：名词和形容动词直接保留「', { blue: 'だ' }, '」（親切な人', { blue: 'だ' }, 'から）。'],
          },
          {
            tag: '…ので（客观判断）',
            title: '连体形 ＋ ので（名词＋な＋ので）',
            accent: 'red',
            sentence: [
              { text: '親切', reading: 'しんせつ' },
              { text: 'な' },
              { text: '人', reading: 'ひと' },
              { text: 'なので', accent: 'red' },
              { text: '、みんなに' },
              { text: '好', reading: 'す' },
              { text: 'かれます。' },
            ],
            plainJp: '親切な人なので、みんなに好かれます。',
            cn: '因为是个热心肠的人，自然受到大家喜爱。',
            scene: '客观平实地陈述自然因果，语气更柔和客气，适合礼貌请假、道歉解释',
            note: ['接 ', { term: '连体形' }, '：名词和形容动词必须把「だ」换成「', { red: 'な' }, '」（親切な人', { red: 'な' }, 'ので）！'],
          },
        ],
        rule: ['记忆口诀：', { blue: 'から 爱带主观感，名词留「だ」' }, '；', { red: 'ので 偏爱客观脸，名词换「な」' }, '！'],
      },
    },
    {
      id: 'p22-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、顺接五大接续助词速查表',
            headers: ['助词', '接续方式', '类型', '语气特征 & 经典例句'],
            rows: [
              {
                cells: [
                  { text: '…ば', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '假定形 ＋ ば' },
                  { text: '假定 / 确定', nowrap: true },
                  { text: '練習すれば、うまくなります。／ 春になれば、桜が咲きます。', jp: true, speakText: '練習すれば、うまくなります。春になれば、桜が咲きます。' },
                ],
              },
              {
                cells: [
                  { text: '…と', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '终止形 ＋ と' },
                  { text: '假定', nowrap: true },
                  { text: '急がないと、遅刻するよ。', jp: true, speakText: '急がないと、遅刻するよ。' },
                ],
              },
              {
                cells: [
                  { text: '…て（で）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '连用形＋て；名/形动词干＋で' },
                  { text: '确定（弱因果）', nowrap: true },
                  { text: '寒くて風邪をひきます。（因果关系不强烈）', jp: true, speakText: '寒くて風邪をひきます。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '…から', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '终止形 ＋ から（Nだ＋から）' },
                  { text: '确定（主观）', nowrap: true },
                  { text: '親切な人だから、みんなに好かれます。', jp: true, speakText: '親切な人だから、みんなに好かれます。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '…ので', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '连体形 ＋ ので（Nな＋ので）' },
                  { text: '确定（客观）', nowrap: true },
                  { text: '親切な人なので、みんなに好かれます。', jp: true, speakText: '親切な人なので、みんなに好かれます。' },
                ],
              },
            ],
          },
          {
            heading: '二、非动词「假定形」补全表',
            headers: ['词类', '原形', '假定形', '接续示范'],
            rows: [
              {
                cells: [
                  { text: '形容词', bold: true, nowrap: true },
                  { text: '多い', jp: true, nowrap: true },
                  { text: '多けれ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '多ければ（如果多的话）', jp: true, speakText: '多ければ' },
                ],
              },
              {
                cells: [
                  { text: '形容动词', bold: true, nowrap: true },
                  { text: '静かだ', jp: true, nowrap: true },
                  { text: '静かなら', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '静かなら(ば)（如果安静的话）', jp: true, speakText: '静かなら' },
                ],
              },
              {
                cells: [
                  { text: '助动词「だ」', bold: true, nowrap: true },
                  { text: '学生だ', jp: true, nowrap: true },
                  { text: '学生なら', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '学生なら(ば)（如果是学生的话）', jp: true, speakText: '学生なら' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、必记规则与避坑',
        keyRules: [
          [{ strong: '「から」vs「ので」接续绝别写混：' }, '名词/形容动词后是「', { blue: '〜だから' }, '」vs「', { red: '〜なので' }, '」（× 親切な人だので 是经典大坑！）。'],
          [{ strong: '形容词假定形别忘了「けれ」：' }, '「多い → 多けれ＋ば → 多ければ」，千万别写成「× 多えば」。'],
          [{ strong: '「て（で）」只表温和因果：' }, '想强调鲜明理由时用「から / ので」，轻轻顺带交代原因用「て（で）」。'],
        ],
      },
    },
  ],
  nextPreview: 'P23 · 接续助词（逆接）（と / が / て / ても / けれど / のに / ながら / つつ）',
};
