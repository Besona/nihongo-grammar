import { LessonHandout } from '../../types';

export const LESSON_16_HANDOUT: LessonHandout = {
  part: 16,
  bvid: 'BV1hK4y1S7hz',
  title: '句子的构成',
  jpTitle: '文の構造（単文・重文・複文・重複文）',
  intro: [
    '读长难句老是晕？其实拆日语长句只有一招——',
    { blue: '数清楚这句话里有几个谓语，以及它们谁听谁的！' },
    '这节课教你用 X 光把所有日语句子切分成 4 种骨架：',
    { term: '单文' },
    '、',
    { term: '重文' },
    '、',
    { term: '复文' },
    ' 和重复文。',
  ],
  agenda: [
    '单文：字数再长，只要只有 1 个谓语就是单句',
    '重文：两个地位平起平坐的并列谓语',
    '复文：小句给大句打工（原因条件 / 连体修饰 / 名词句化 / 引用）',
    '重复文：并列 + 嵌套的终极套娃实战拆解',
  ],
  sections: [
    {
      id: 'p16-sec-1',
      num: '01',
      title: '单文 vs 重文：1 个发动机 vs 2 个并排发动机',
      block: {
        type: 'contrast',
        lead: ['判断单句还是复句，绝不看字数长短，只看', { strong: '谓语的数量与地位' }, '：'],
        columns: [
          {
            tag: '单文（只有 1 个谓语）',
            title: '哪怕写很长也是单句',
            accent: 'blue',
            sentence: [
              { text: '明日', reading: 'あした' },
              { text: 'の' },
              { text: '朝', reading: 'あさ' },
              { text: '6時ごろ、' },
              { text: '日本', reading: 'にほん' },
              { text: 'の最南端に' },
              { text: '上陸', reading: 'じょうりく' },
              { text: 'する', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '明日の朝の六時ごろ、ついに日本の最南端に上陸する。',
            cn: '明天早上 6 点左右，终于要在日本最南端登陆了。',
            scene: '例：私は学生だ。／ 私は趙さんに本をあげた。',
            note: ['前面挂了再多时间、地点状语，发动机只有句尾「上陸する」这 1 个，所以仍是 ', { term: '单文' }, '。'],
          },
          {
            tag: '重文（2 个对等谓语）',
            title: '两件事平起平坐、互不从属',
            accent: 'red',
            sentence: [
              { text: '雨', reading: 'あめ' },
              { text: 'が' },
              { text: '降', reading: 'ふ' },
              { text: 'り', accent: 'red' },
              { text: '、' },
              { text: '風', reading: 'かぜ' },
              { text: 'が' },
              { text: '吹', reading: 'ふ' },
              { text: 'く', accent: 'red' },
              { text: '。' },
            ],
            plainJp: '雨が降り、風が吹く。',
            cn: '天下着雨，风在吹。',
            scene: '用连用形中顿或并列助词连接两个平等分句',
            note: ['「雨下」和「风吹」地位完全对等，谁也不修饰谁，这叫 ', { term: '重文' }, '。'],
          },
        ],
        rule: ['看长句先找句尾大谓语，再往回扫句中还有没有其他动词/形容词！'],
      },
    },
    {
      id: 'p16-sec-2',
      num: '02',
      title: '复文（主从套娃）与重复文（超级套娃）',
      block: {
        type: 'items',
        lead: [{ term: '复文' }, ' 是日语长难句真正的主角——两个谓语地位不对等，一个小句被打包塞进大句里打工，常见 4 种打工方式：'],
        items: [
          {
            label: '① 原因 / 理由 / 条件从句',
            pattern: [{ text: '【台風が来たので】、学校は休みです。', accent: 'blue' }],
            plainPattern: '台風が来たので、学校は休みです。',
            notes: [['前半句打包说明原因，给后半主句“学校放假”服务。']],
          },
          {
            label: '② 连体修饰（小句给名词当定语）',
            pattern: [{ text: '【彼女が作った】ケーキは、美味しかった。', accent: 'blue' }],
            plainPattern: '彼女が作ったケーキは、美味しかった。',
            notes: [['「彼女が作った（她做的）」整个打包修饰后面的名词「ケーキ」，下节 P17 详讲！']],
          },
          {
            label: '③ 名词句化（把一整句话变名词）',
            pattern: [{ text: '【テーブルの上のケーキを食べたの】は、私です。', accent: 'blue' }],
            plainPattern: 'テーブルの上のケーキを食べたのは、私です。',
            notes: [['句尾加个形式名词「の」，就能把“吃掉了桌上蛋糕（的那个人）”整个打包当大主语！']],
          },
          {
            label: '④ 引用小句（……と言いました）',
            pattern: [{ text: '朝起きた時、【「おはようございます」】と言いました。', accent: 'blue' }],
            plainPattern: '朝起きた時、「おはようございます」と言いました。',
          },
          {
            label: '终极 BOSS：重复文（并列＋嵌套混搭）',
            pattern: [
              { text: '私は' },
              { text: '【毎晩仕事終わりにのんびりしながら飲む】', accent: 'red' },
              { text: 'お酒が大好きだ。' },
            ],
            plainPattern: '私は毎晩仕事終わりにのんびりしながら飲むお酒が大好きだ。',
            notes: [
              ['先找大主干：「私は お酒が 大好きだ（我超爱酒）」；中间那长串带「しながら（一边…一边…）」的小复句，整个打包给「お酒」当定语——长句瞬间瓦解！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p16-sec-3',
      num: '03',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、日语 4 大句子结构速查表',
            headers: ['句型结构', '谓语数量与关系', '经典例句'],
            rows: [
              {
                cells: [
                  { text: '单文', accent: 'blue', bold: true, nowrap: true },
                  { text: '1 个谓语（长短不限）', nowrap: true },
                  { text: '私は趙さんに本をあげた。', jp: true, speakText: '私は趙さんに本をあげた。' },
                ],
              },
              {
                cells: [
                  { text: '重文', accent: 'blue', bold: true, nowrap: true },
                  { text: '2+ 个地位对等谓语', nowrap: true },
                  { text: '雨が降り、風が吹く。', jp: true, speakText: '雨が降り、風が吹く。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '复文', accent: 'red', bold: true, nowrap: true },
                  { text: '2+ 个主从不对等谓语', nowrap: true },
                  { text: '彼女が作ったケーキは美味しかった。', jp: true, speakText: '彼女が作ったケーキは、美味しかった。' },
                ],
              },
              {
                cells: [
                  { text: '重复文', accent: 'red', bold: true, nowrap: true },
                  { text: '重文与复文嵌套组合', nowrap: true },
                  { text: 'のんびりしながら飲むお酒が大好きだ。', jp: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、长难句“剥洋葱”黄金两步法',
        keyRules: [
          [{ strong: '第一步砍主干：' }, '先瞄准句首大主题「〜は」和句尾最终谓语，先把核心大意思抓出来。'],
          [{ strong: '第二步括小句：' }, '把修饰名词的小句、带「ので / ながら / と」的从句用方括号【】括起来，再长的日语阅读也能秒懂！'],
        ],
      },
    },
  ],
  nextPreview: 'P17 · 连体修饰与连用修饰（给名词戴帽子 vs 给动作加细节）',
};
