import { LessonHandout } from '../../types';

export const LESSON_03_HANDOUT: LessonHandout = {
  part: 3,
  bvid: 'BV1hK4y1S7hz',
  title: '人称代词',
  jpTitle: '人称代名詞（にんしょうだいめいし）',
  intro: [
    '中文说“我、你、他”各一个词就够，但日语的人称代词像一套“身份皮肤”——性别、辈分、关系亲疏一换，称呼就全变了。这节课帮你彻底摸清日语怎么称呼自己和别人，绝不踩雷失礼！',
  ],
  agenda: [
    '第一人称（我）：わたし / わたくし / 僕 / 俺 / あたし / うち 的气质差别',
    '第二人称（你）：为什么千万别随便叫老板「あなた」？',
    '第三人称（他/她/它）与四种复数后缀（たち / がた / ら / ども）',
    '实战最高频：日语敬称体系（様 / さん / 君 / ちゃん / 殿 / 氏 / 直呼其名）',
  ],
  sections: [
    {
      id: 'p3-sec-1',
      num: '01',
      title: '第一人称（我）：不同人设换不同皮肤',
      block: {
        type: 'items',
        items: [
          {
            label: '通用 / 正式',
            pattern: [
              { text: '私', reading: 'わたし', accent: 'blue' },
              { text: '　／　' },
              { text: '私', reading: 'わたくし', accent: 'blue' },
            ],
            plainPattern: 'わたし。わたくし。',
            notes: [
              ['「わたし」男女通用，最安全；「わたくし」是正式/极敬版，面试、演讲、商务汇报用它立刻显专业。'],
            ],
          },
          {
            label: '男性常用',
            pattern: [
              { text: '僕', reading: 'ぼく', accent: 'blue' },
              { text: '　／　' },
              { text: '俺', reading: 'おれ', accent: 'blue' },
              { text: '　／　' },
              { text: '俺様', reading: 'おれさま', accent: 'muted' },
            ],
            plainPattern: 'ぼく。おれ。',
            notes: [
              ['「僕」偏斯文、少年感，对长辈轻度礼貌也能用；「俺」粗犷随性，多用于平辈兄弟或上对下。'],
              ['「俺様（本大爷）」属于夸张中二/动漫角色语，现实别乱用。'],
            ],
          },
          {
            label: '女性常用',
            pattern: [
              { text: 'あたし', accent: 'blue' },
              { text: '　／　' },
              { text: 'うち', accent: 'blue' },
            ],
            plainPattern: 'あたし。うち。',
            notes: [
              ['「あたし」是「わたし」的柔和口语版，偏女性日常；「うち」原本是关西方言，现在很多年轻女生在共通语里也常用。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p3-sec-2',
      num: '02',
      title: '第二人称（你）：最容易踩雷的雷区！',
      block: {
        type: 'items',
        lead: ['在日语里，直接喊对方“你”往往显得生分或居高临下——知道对方名字时，尽量用「姓氏＋さん」代替“你”！'],
        items: [
          {
            label: '表面礼貌',
            pattern: [{ text: 'あなた', accent: 'red' }],
            plainPattern: 'あなた。',
            notes: [
              ['千万别对上司、老师、长辈用「あなた」！（听起来像在教训人）；另外，妻子叫丈夫时常用「あなた（亲爱的）」。'],
            ],
            warning: ['避坑：对上司/长辈知道姓氏就叫「田中さん / 先生」，实在不知道才委婉避开人称。'],
          },
          {
            label: '平辈 / 上对下',
            pattern: [
              { text: '君', reading: 'きみ', accent: 'blue' },
              { text: '　／　' },
              { text: 'お前', reading: 'おまえ', accent: 'blue' },
              { text: '　／　' },
              { text: 'あんた', accent: 'blue' },
            ],
            plainPattern: 'きみ。おまえ。あんた。',
            notes: [
              ['「君」多为男性对同辈、下属或恋人用；「お前」更粗犷（铁哥们或上对下，对不熟的人用很挑衅）。'],
              ['「あんた」是「あなた」的随便约音，礼貌度更低。'],
            ],
          },
          {
            label: '神奇特例',
            pattern: [
              { text: '僕', reading: 'ぼく', accent: 'blue' },
              { text: '（用来叫不认识的小男孩！）', accent: 'muted' },
            ],
            plainPattern: 'ぼく、何歳？',
            notes: [['大人跟陌生小男孩搭话时，会用「僕（小朋友）」称呼对方，相当于中文的“小家伙 / 小弟弟”。']],
          },
        ],
      },
    },
    {
      id: 'p3-sec-3',
      num: '03',
      title: '第三人称与复数后缀（〜们）',
      block: {
        type: 'items',
        items: [
          {
            label: '第三人称（人 / 物）',
            pattern: [
              { text: '彼', reading: 'かれ', accent: 'blue' },
              { text: '（他）· ' },
              { text: '彼女', reading: 'かのじょ', accent: 'blue' },
              { text: '（她）· ' },
              { text: 'こ/そ/あいつ', accent: 'red' },
            ],
            plainPattern: 'かれ。かのじょ。あいつ。',
            notes: [
              ['「彼 / 彼女」也常指“男朋友 / 女朋友”；「こいつ / そいつ / あいつ（这家伙/那家伙）」很不礼貌，只用于损友或吐槽。'],
              ['指代物品或动物没有单独的“它”，直接借用第 2 课的「これ / それ / あれ」。'],
            ],
          },
          {
            label: '复数后缀（〜们）',
            pattern: [
              { text: 'たち', accent: 'blue' },
              { text: ' · ' },
              { text: 'がた', accent: 'blue' },
              { text: ' · ' },
              { text: 'ら', accent: 'blue' },
              { text: ' · ' },
              { text: 'ども', accent: 'blue' },
            ],
            plainPattern: '私たち。あなたがた。彼ら。私ども。',
            notes: [
              [{ strong: '〜たち' }, '（中性万能）：私たち、君たち、子供たち。'],
              [{ strong: '〜がた' }, '（礼貌度高）：あなたがた、先生方（各位老师）。'],
              [{ strong: '〜ら' }, '（礼貌度低/书面客观）：彼ら（他们）——注意：日语', { red: '没有「× 彼女ら」' }, '，一群女生请说「彼女たち」！'],
              [{ strong: '〜ども' }, '（自谦语）：私ども（我们这边/敝司，商务场合放低自己抬高对方）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p3-sec-4',
      num: '04',
      title: '实战最高频：称呼别人的敬称体系',
      block: {
        type: 'table',
        table: {
          lead: ['既然日语少说“你”，日常打交道全靠「姓氏/名字 ＋ 敬称」。挑对后缀，社交瞬间加分：'],
          headers: ['敬称', '例词', '礼貌度 & 适用对象'],
          rows: [
            {
              cells: [
                { text: '様（さま）', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '佐藤様', jp: true, speakText: 'さとうさま', nowrap: true },
                { text: '最高级敬称：客户、贵宾、正式书信与快递收件人。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'さん', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '佐藤さん', jp: true, speakText: 'さとうさん', nowrap: true },
                { text: '万能安全牌！男女老少通吃，不知道叫啥一律加「さん」。' },
              ],
            },
            {
              cells: [
                { text: '君（くん）', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '佐藤君', jp: true, speakText: 'さとうくん', nowrap: true },
                { text: '多用于男生、平辈或上级叫下属（职场里领导有时也叫女下属 君）。' },
              ],
            },
            {
              cells: [
                { text: 'ちゃん', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '佐藤ちゃん', jp: true, speakText: 'さとうちゃん', nowrap: true },
                { text: '亲昵可爱：叫小朋友、关系很铁的女生或宠物。' },
              ],
            },
            {
              cells: [
                { text: '殿（どの）', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '営業部長殿', jp: true, speakText: 'えいぎょうぶちょうどの', nowrap: true },
                { text: '公文/奖状/正式抬头，常接在头衔后（古装剧里也常见）。' },
              ],
            },
            {
              cells: [
                { text: '氏（し）', jp: true, accent: 'blue', bold: true, nowrap: true },
                { text: '佐藤氏', jp: true, speakText: 'さとうし', nowrap: true },
                { text: '书面客观：新闻报道、论文或文章中提及某位人物（某氏）。' },
              ],
            },
            {
              cells: [
                { text: '呼び捨て（直呼其名）', jp: true, accent: 'red', bold: true, nowrap: true },
                { text: '佐藤', jp: true, nowrap: true },
                { text: '不加任何敬称：仅限极亲密好友、上对下，或对外公司提自己同事（内外有别）。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p3-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、一/二/三人称速查',
            headers: ['人称', '安全礼貌', '日常平辈', '注意 / 避坑'],
            rows: [
              {
                cells: [
                  { text: '第一人称（我）', bold: true, nowrap: true },
                  { text: '私(わたし / わたくし)', jp: true, accent: 'blue' },
                  { text: '僕・俺(男) / あたし・うち(女)', jp: true },
                  { text: '初识/职场一律用 わたし 或 わたくし。' },
                ],
              },
              {
                cells: [
                  { text: '第二人称（你）', bold: true, nowrap: true },
                  { text: '用「姓氏＋さん」代替', accent: 'blue' },
                  { text: '君 / お前 / あんた', jp: true },
                  { rich: ['避免对上司/长辈说 ', { red: 'あなた' }, '；对陌生男孩可用 僕。'] },
                ],
              },
              {
                cells: [
                  { text: '第三人称（他/她/它）', bold: true, nowrap: true },
                  { text: 'あの方 / こちらの方', jp: true },
                  { text: '彼 / 彼女 / これ・それ・あれ', jp: true },
                  { rich: [{ red: 'こ/そ/あいつ' }, ' 很不礼貌；没有「× 彼女ら」。'] },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则与社交避坑',
        keyRules: [
          [
            { strong: '少说“你”，多喊“姓＋さん”：' },
            '对不熟的人或长辈，用「田中さん」比「あなた」自然礼貌一百倍。',
          ],
          [
            { strong: '复数后缀看礼貌度：' },
            '先生方（高）＞ 私たち（中）＞ 彼ら（低）；商务自谦用「私ども」。',
          ],
          [
            { strong: '内外有别：' },
            '在公司里叫老板「佐藤部長」，但跟外部客户提到自己老板时要去掉敬称直呼「佐藤」（这叫 ',
            { strong: '呼び捨て' },
            '，在敬语体系里非常重要）。',
          ],
        ],
        takeaway: ['下节开始进入会“变形”的词类：用言（形容词、形容动词与动词）！'],
      },
    },
  ],
  nextPreview: 'P04 · 形容词、形容动词（四大核心活用与过去/否定）',
};
