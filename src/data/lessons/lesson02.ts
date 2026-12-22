import { LessonHandout } from '../../types';

export const LESSON_02_HANDOUT: LessonHandout = {
  part: 2,
  bvid: 'BV1hK4y1S7hz',
  title: '指示代词',
  jpTitle: '指示詞（こそあど系）',
  intro: [
    '中文说“这、那、哪”，日语多切了一刀，按距离分成 ',
    { blue: 'こ・そ・あ・ど' },
    ' 四大家族。记住这四个开头，一套搞定事物、地点、方向和修饰语！文中虚线术语（如 ',
    { term: '连体词' },
    '、',
    { term: '代名词' },
    '）可随时点击查看。',
  ],
  agenda: [
    '搞懂「こ・そ・あ・ど」的距离定位规则（面对面 vs 站在一起）',
    '掌握指物「これ」、修饰名词「この」和「こんな / このような」',
    '掌握指地点「ここ」与礼貌指人/指方向「こちら / こっち」',
    '顺手复习「教室はどこ」vs「どこが教室」的「は / が」焦点规则',
  ],
  sections: [
    {
      id: 'p2-sec-1',
      num: '01',
      title: '底层逻辑：「こ・そ・あ・ど」距离坐标系',
      block: {
        type: 'contrast',
        lead: [
          '日语的指示词统一按 ',
          { blue: 'こ（近）/ そ（中）/ あ（远）/ ど（疑问）' },
          ' 排兵布阵，看清你和听话人的站位就不会选错：',
        ],
        columns: [
          {
            tag: '场景 A · 面对面（不在一起）',
            title: '各管各的身边',
            accent: 'blue',
            sentence: [
              { text: 'こ', accent: 'blue' },
              { text: '（我这）· ' },
              { text: 'そ', accent: 'blue' },
              { text: '（你那）· ' },
              { text: 'あ', accent: 'red' },
              { text: '（咱俩都远）' },
            ],
            plainJp: 'これ、それ、あれ、どれ。',
            cn: '离我近用 こ，离你近用 そ，离咱俩都远用 あ。',
            scene: '比如隔着柜台买东西、面对面聊天',
            note: ['拿不准问“哪一个”一律用 ', { red: 'ど' }, '（不定称）。'],
          },
          {
            tag: '场景 B · 肩并肩（站在一起）',
            title: '按远近三档排',
            accent: 'red',
            sentence: [
              { text: 'こ', accent: 'blue' },
              { text: '（手边）· ' },
              { text: 'そ', accent: 'blue' },
              { text: '（稍远）· ' },
              { text: 'あ', accent: 'red' },
              { text: '（很远）' },
            ],
            plainJp: 'ここ、そこ、あそこ、どこ。',
            cn: '并排往远处看：手边 こ → 几步外 そ → 远处 あ。',
            scene: '比如两人并肩逛公园、一起看风景指路',
            note: ['两个人共用同一套“近 → 稍远 → 很远”标尺，疑问照样用 ', { red: 'ど' }, '。'],
          },
        ],
        rule: [
          '一句话记忆：',
          { blue: 'こ' },
          ' = 我手边，',
          { blue: 'そ' },
          ' = 你那边 / 稍远，',
          { red: 'あ' },
          ' = 大家都够不着的远处，',
          { strong: 'ど' },
          ' = 疑问“哪”。',
        ],
      },
    },
    {
      id: 'p2-sec-2',
      num: '02',
      title: '指东西与修饰名词：「〜れ」「〜の」「〜んな」',
      block: {
        type: 'items',
        items: [
          {
            label: '代名词 ～れ',
            pattern: [
              { text: 'これ / それ / あれ / どれ', accent: 'blue' },
            ],
            plainPattern: 'これ、それ、あれ、どれ。',
            notes: [
              [
                '直接指代物品（这个、那个、哪个），本身就是 ',
                { term: '代名词' },
                '（属 ',
                { term: '体言' },
                '），后面直接跟助词。',
              ],
            ],
            example: {
              jp: [
                { text: 'これ', accent: 'blue' },
                { text: 'は' },
                { text: '本', reading: 'ほん' },
                { text: 'だ。' },
              ],
              plainJp: 'これは本だ。',
              cn: '这是书。',
            },
          },
          {
            label: '连体词 ～の',
            pattern: [
              { text: 'この / その / あの / どの', accent: 'blue' },
              { text: ' ＋ 名词', accent: 'muted' },
            ],
            plainPattern: 'この本は私のです。',
            notes: [
              [
                '属于 ',
                { term: '连体词' },
                '，像强力胶水必须粘在名词前面（这本书、那个人），绝不能单飞！',
              ],
            ],
            example: {
              jp: [
                { text: 'この', accent: 'blue' },
                { text: '本', reading: 'ほん' },
                { text: 'は' },
                { text: '私', reading: 'わたし' },
                { text: 'の（' },
                { text: '本', reading: 'ほん' },
                { text: '）だ。' },
              ],
              plainJp: 'この本は私のだ。',
              cn: '这本书是我的（书）。（重复的名词可省掉）',
            },
            warning: ['禁说「× このは本だ」——单用要说「これ」，后面带名词才说「この＋名词」。'],
          },
          {
            label: '连体词 ～ような / ～んな',
            pattern: [
              { text: 'このような / こんな', accent: 'blue' },
              { text: ' ＋ 名词', accent: 'muted' },
            ],
            plainPattern: 'このような本。こんな本。',
            notes: [
              [
                '同样是 ',
                { term: '连体词' },
                '，意为“这样的 / 那样的 / 什么样的”。「このような」偏书面正式，「こんな」更口语顺嘴。',
              ],
            ],
            example: {
              jp: [
                { text: 'こんな', accent: 'blue' },
                { text: '本', reading: 'ほん' },
                { text: '（＝' },
                { text: 'このような', accent: 'blue' },
                { text: '本', reading: 'ほん' },
                { text: '）' },
              ],
              plainJp: 'こんな本。このような本。',
              cn: '这样的书。（对应：そんな / あんな / どんな）',
            },
          },
        ],
      },
    },
    {
      id: 'p2-sec-3',
      num: '03',
      title: '指地点：「ここ / そこ / あそこ / どこ」',
      block: {
        type: 'items',
        items: [
          {
            label: '地点代名词',
            pattern: [
              { text: 'ここ / そこ / ' },
              { text: 'あそこ', accent: 'red' },
              { text: ' / どこ' },
            ],
            plainPattern: 'ここ、そこ、あそこ、どこ。',
            notes: [
              ['注意远称有个小特例：不是「× あこ」，多了一个「そ」，读作 ', { red: 'あそこ' }, '！'],
            ],
            example: {
              jp: [
                { text: 'ここ', accent: 'blue' },
                { text: 'は' },
                { text: '学校', reading: 'がっこう' },
                { text: 'だ。' },
              ],
              plainJp: 'ここは学校だ。',
              cn: '这里是学校。',
            },
          },
          {
            label: 'は vs が 实战联动',
            pattern: [
              { text: '教室は', accent: 'blue' },
              { text: 'どこですか　vs　' },
              { text: 'どこが', accent: 'red' },
              { text: '教室ですか' },
            ],
            plainPattern: '教室はどこですか。どこが教室ですか。',
            notes: [
              [
                '和第 1 课秒联动！疑问词「どこ」放句尾问位置用「',
                { blue: '教室はどこ' },
                '」（焦点在后面）；疑问词「どこ」放前面作主语时，必须用 ',
                { term: '格助词' },
                '「',
                { red: 'が' },
                '」（',
                { red: '× どこは教室ですか' },
                ' 绝不能用 は！）。',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p2-sec-4',
      num: '04',
      title: '指方向、地点与礼貌指人：「〜ちら / 〜っち」',
      block: {
        type: 'items',
        lead: ['「こちら / そちら / あちら / どちら」本义指方向（这边/那边/哪边），但在日语里还是超级好用的“礼貌升级版”！'],
        items: [
          {
            label: '礼貌指地点 / 接电话',
            pattern: [
              { text: 'こちら', accent: 'blue' },
              { text: '（口语随便：こっち）' },
            ],
            plainPattern: 'こちらは毛利探偵事務所でございます。',
            notes: [
              ['比「ここ」礼貌一大截！接公司电话、指路、前台接待一律用「こちら」；跟熟人随便指方向才说「こっち / そっち / あっち / どっち」。'],
            ],
            example: {
              jp: [
                { text: 'こちら', accent: 'blue' },
                { text: 'は' },
                { text: '毛利探偵事務所', reading: 'もうりたんていじむしょ' },
                { text: 'でございます。' },
              ],
              plainJp: 'こちらは毛利探偵事務所でございます。',
              cn: '您好，这里是毛利侦探事务所。（柯南经典接电话台词！）',
            },
          },
          {
            label: '礼貌介绍人',
            pattern: [
              { text: 'こちら', accent: 'blue' },
              { text: 'は 〜 です（这位是……）' },
            ],
            plainPattern: 'こちらは私の先生です。',
            notes: [
              ['介绍别人绝不能用指物的「これ」（太失礼！），用「こちら（这位）」既温柔又礼貌。'],
            ],
            example: {
              jp: [
                { text: 'こちら', accent: 'blue' },
                { text: 'は' },
                { text: '私', reading: 'わたし' },
                { text: 'の' },
                { text: '先生', reading: 'せんせい' },
                { text: 'です。' },
              ],
              plainJp: 'こちらは私の先生です。',
              cn: '这位是我的老师。',
            },
          },
        ],
      },
    },
    {
      id: 'p2-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、「こそあど」全家族速查表',
            headers: ['功能 / 词性', 'こ（近）', 'そ（中）', 'あ（远）', 'ど（疑问）'],
            rows: [
              {
                cells: [
                  { rich: ['指事物（', { term: '代名词' }, '）'], bold: true, nowrap: true },
                  { text: 'これ', jp: true, accent: 'blue', speakText: 'これ', nowrap: true },
                  { text: 'それ', jp: true, nowrap: true },
                  { text: 'あれ', jp: true, nowrap: true },
                  { text: 'どれ', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { rich: ['修饰名词（', { term: '连体词' }, '）'], bold: true, nowrap: true },
                  { text: 'この＋N', jp: true, accent: 'blue', nowrap: true },
                  { text: 'その＋N', jp: true, nowrap: true },
                  { text: 'あの＋N', jp: true, nowrap: true },
                  { text: 'どの＋N', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { rich: ['指性状（', { term: '连体词' }, '）'], bold: true, nowrap: true },
                  { text: 'こんな / このような', jp: true },
                  { text: 'そんな / そのような', jp: true },
                  { text: 'あんな / あのような', jp: true },
                  { text: 'どんな / どのような', jp: true },
                ],
              },
              {
                cells: [
                  { text: '指地点（代名词）', bold: true, nowrap: true },
                  { text: 'ここ', jp: true, accent: 'blue', nowrap: true },
                  { text: 'そこ', jp: true, nowrap: true },
                  { text: 'あそこ ※特例', jp: true, accent: 'red', nowrap: true },
                  { text: 'どこ', jp: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '方向 / 礼貌指人地', bold: true, nowrap: true },
                  { text: 'こちら (こっち)', jp: true, accent: 'blue', speakText: 'こちら', nowrap: true },
                  { text: 'そちら (そっち)', jp: true, nowrap: true },
                  { text: 'あちら (あっち)', jp: true, nowrap: true },
                  { text: 'どちら (どっち)', jp: true, nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则与避坑',
        keyRules: [
          [
            { strong: '区分代名词 vs 连体词：' },
            '「これ」直接当主语；「この / こんな / このような」是 ',
            { term: '连体词' },
            '，后面必须紧跟名词（禁说 ',
            { red: '× このは本だ' },
            '）。',
          ],
          [
            { strong: '别拼错远称地点：' },
            '这里/那里/哪里是 ここ・そこ・',
            { red: 'あそこ' },
            '・どこ，远称多一个「そ」。',
          ],
          [
            { strong: '疑问词作主语必用 が：' },
            '「教室はどこですか」和「',
            { blue: 'どこが教室ですか' },
            '」都对，但绝不能说 ',
            { red: '× どこは教室ですか' },
            '。',
          ],
          [
            { strong: '礼貌介绍人用 こちら：' },
            '介绍老师、同事说「こちらは〜」，绝不用指物的「これ」。',
          ],
        ],
        takeaway: ['小剧透：指示词在文章中回指上下文的进阶用法（现场指示 vs 文脉指示），将在 P94《指示代词（2）》深入讲解。'],
      },
    },
  ],
  nextPreview: 'P03 · 人称代词（我/你/他、复数与敬称）',
};
