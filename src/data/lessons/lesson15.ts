import { LessonHandout } from '../../types';

export const LESSON_15_HANDOUT: LessonHandout = {
  part: 15,
  bvid: 'BV1hK4y1S7hz',
  title: '终助词',
  jpTitle: '終助詞（句尾的语气灵魂）',
  intro: [
    '光背语法框架，说出来的日语还是像机器人——真正让一句话带上撒娇、警告、确认、回想、中二等丰富情绪的，就是贴在 ',
    { term: '终止形' },
    ' 最末尾的 ',
    { term: '终助词' },
    '！这节课一次盘清全部高频终助词和 4 条实战潜规则。',
  ],
  agenda: [
    '疑问与自问阵营：か / の / かな・かしら / っけ（“来着？”）',
    '提醒、感叹与禁止阵营：ね / よ・わ / な（なあ）',
    '自信与硬派男声阵营：とも / さ / ぞ',
    '4 大关键注意：并用顺序（よね）、反讽派生义、句中插话，以及和「だ」的接续禁区',
  ],
  sections: [
    {
      id: 'p15-sec-1',
      num: '01',
      title: '疑问、回想与自言自语：「か / の / かな・かしら / っけ」',
      block: {
        type: 'items',
        items: [
          {
            label: 'か（疑问 / 反问 / 劝诱 / 感动）',
            pattern: [{ text: '不只是“吗”！语气一变，四种情绪全搞定', accent: 'blue' }],
            notes: [
              [{ strong: '疑问：' }, '趙さんは学生ですか（小赵是学生吗？）'],
              [{ strong: '反问：' }, 'そんなこともできないか（连这点事都不会吗！）'],
              [{ strong: '劝诱/自言自语：' }, '食事にしようか（去吃饭吧？/ 吃点啥好呢）'],
              [{ strong: '感动：' }, 'やっとできたか（终于做成了啊！）'],
            ],
          },
          {
            label: 'の（柔和疑问 / 女性断定）',
            pattern: [{ text: 'ご飯は食べたの？（升调问）｜ ご飯は食べたの。（降调断言）', accent: 'blue' }],
            plainPattern: 'ご飯は食べたの？',
            notes: [['日常口语里比「か」亲切温柔得多；降调断定（表示轻柔说明）偏女性或小孩使用。']],
          },
          {
            label: 'かな / かしら（大概吧…自问）',
            pattern: [{ text: '明日は日曜日かな（中性/男）｜ 〜かしら（女性）', accent: 'blue' }],
            plainPattern: '明日は日曜日かな。',
            notes: [['一边挠头一边自言自语“明天是周日来着吧…”。']],
          },
          {
            label: 'っけ（“……来着？”）',
            pattern: [{ text: '会議は何時からだったっけ。', accent: 'blue' }],
            plainPattern: '会議は何時からだったっけ。',
            notes: [['专管“努力回忆一件以前知道、现在一时忘掉的事”，中文对应得严丝合缝就是“……来着？”！']],
          },
        ],
      },
    },
    {
      id: 'p15-sec-2',
      num: '02',
      title: '提醒、感叹、禁止与硬派语气：「ね / よ・わ / な / ぞ・さ・とも」',
      block: {
        type: 'items',
        items: [
          {
            label: 'ね / ねえ（感叹 / 提醒 / 确认）',
            pattern: [{ text: '拉近距离、求共鸣的万能软化剂', accent: 'blue' }],
            notes: [
              [{ strong: '感叹：' }, '素晴らしい景色だね（え）（真棒的风景呀！）'],
              [{ strong: '提醒：' }, 'ぜひ来てくださいね（一定来哦！）'],
              [{ strong: '向对方确认：' }, '明日は日曜日ですね（明天是周日对吧？）｜ ', { strong: '向自己确认：' }, '私も賛成ですね（我也赞成呢）。'],
            ],
          },
          {
            label: 'よ / わ（告知 / 强调 / 劝诱 / 警告）',
            pattern: [{ text: '早く行こうよ ｜ 明日は日曜日ですよ ｜ 死んでしまうよ', accent: 'blue' }],
            plainPattern: '早く行こうよ。明日は日曜日ですよ。楽しみだわ。',
            notes: [
              ['「明日は日曜日ですよ」：', { blue: '升调' }, '是温柔通知提醒，', { red: '降调' }, '则是带着不耐烦或强调说“都告诉你了明天是周日！”。'],
              ['「わ」（楽しみだわ 真期待呀）为女性柔和强调语气（关西方言男女都用）。'],
            ],
          },
          {
            label: 'な / なあ（严厉禁止 vs 拖长音感叹）',
            pattern: [
              { text: '誰にも話すな', accent: 'red' },
              { text: '（禁止！）　vs　' },
              { text: '綺麗な月だな（あ）', accent: 'blue' },
              { text: '（感叹）' },
            ],
            plainPattern: '誰にも話すな。綺麗な月だなあ。',
            notes: [['动词原形直接接短促的「な」＝ ', { red: '极严厉的禁止' }, '（绝不许告诉任何人！）；拖长音「なあ」接在「だ / い」后面则是沉醉感叹“月亮真美啊”。']],
          },
          {
            label: 'とも / さ / ぞ（自信与硬派男声）',
            pattern: [{ text: 'できるとも（当然能）· きっとできるさ（肯定行）· 始めるぞ！（要开始了！）', accent: 'blue' }],
            plainPattern: 'それはできるとも。きっとできるさ。始めるぞ！',
            notes: [['「とも」表十足自信；「さ」表洒脱笃定判断；「ぞ」气势强硬（动漫男主开打前高频台词），日常礼貌场合少用。']],
          },
        ],
      },
    },
    {
      id: 'p15-sec-3',
      num: '03',
      title: '实战必须知道的 4 大“注意”',
      block: {
        type: 'items',
        items: [
          {
            label: '① 并用顺序不可颠倒',
            pattern: [{ text: '○ よね ／ かよ　　× ねよ ／ よか', accent: 'red' }],
            notes: [['两个终助词叠用时顺序是锁死的：只能「よね（对吧）」「かよ（嘛呀/吐槽）」，倒过来就不成话。']],
          },
          {
            label: '② 终助词的“阴阳怪气 / 委婉警告”派生义',
            pattern: [{ text: 'トイレはゴミ箱ではないですよね？', accent: 'blue' }],
            plainPattern: 'トイレはゴミ箱ではないですよね？',
            notes: [['字面问“厕所不是垃圾桶对吧？”，实际言外之意是“别往厕所里乱扔垃圾！”——这就是日语著名的委婉提示。']],
          },
          {
            label: '③ 「ね」还能插在句子中间喘气',
            pattern: [{ text: '私はね、昨日ね、新宿へね、行ったよ。', accent: 'blue' }],
            plainPattern: '私はね、昨日ね、新宿へね、行ったよ。',
            notes: [['口语聊天时「ね」常插在文节之间吸引听众注意，就像中文的“我跟你说啊，昨天吧，去新宿来着…”。']],
          },
          {
            label: '④ 和断定助动词「だ」的生死搭配（必考！）',
            pattern: [
              { text: '禁带 だ：か・かな・かしら・さ', accent: 'red' },
              { text: '　｜　' },
              { text: '体言后必带 だ：な(あ)・ぞ・わ・とも', accent: 'blue' },
            ],
            notes: [
              ['还记得第 1 课「× 学生だか？」吗？扩大成完整法则：', { red: 'か / かな / かしら / さ' }, ' 前面一律踢掉「だ」；而 ', { blue: 'な(あ) / ぞ / わ / とも' }, ' 接名词后必须带上「だ」（学生だぞ！／ 楽しみだわ）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p15-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、高频终助词情绪速查',
            headers: ['终助词', '核心语气', '与「だ」接续', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'か / かな / かしら', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '疑问 / 反问 / 自问' },
                  { text: '不可带 だ', accent: 'red', nowrap: true },
                  { text: '明日は日曜日かな', jp: true, speakText: '明日は日曜日かな。' },
                ],
              },
              {
                cells: [
                  { text: 'の / っけ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '柔和问・断言 / “来着？”' },
                  { text: 'の接体言用な(学生なの)', nowrap: true },
                  { text: '何時からだったっけ', jp: true, speakText: '会議は何時からだったっけ。' },
                ],
              },
              {
                cells: [
                  { text: 'ね / よ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '确认感叹 / 提醒强调警告' },
                  { text: '可接 だ（学生だよ/ね）', nowrap: true },
                  { text: '明日は日曜日ですよ', jp: true, speakText: '明日は日曜日ですよ。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'な(あ) / ぞ / わ / とも', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '禁止・感叹 / 强硬 / 女性 / 自信' },
                  { text: '接体言必须带 だ', accent: 'blue', nowrap: true },
                  { text: '誰にも話すな / 始めるぞ！', jp: true, speakText: '誰にも話すな。始めるぞ！' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、两句铁律',
        keyRules: [
          [{ strong: '顺序锁死：' }, '只能「', { blue: 'よね' }, '」「', { blue: 'かよ' }, '」，不可倒写。'],
          [{ strong: '记死「だ」的去留：' }, '接名词时，', { red: 'か・かな・かしら・さ' }, ' 前面不加「だ」；', { blue: 'な(あ)・ぞ・わ・とも' }, ' 前面必须带「だ」！'],
        ],
      },
    },
  ],
  nextPreview: 'P16 · 句子的构成（单文 / 重文 / 复文 / 重复文）',
};
