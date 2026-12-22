import { LessonHandout } from '../../types';

export const LESSON_50_HANDOUT: LessonHandout = {
  part: 50,
  bvid: 'BV1hK4y1S7hz',
  title: '情态-传达',
  jpTitle: 'モダリティ：伝達',
  intro: [
    '终于来到情态洋葱的最外层、也是直接面对听话人的“社交界面”——',
    { term: '传达情态' },
    '！为什么不能说「',
    { red: '× 面白いでした' },
    '」？为什么自言自语不能客气？为什么捡车票不加「',
    { blue: 'よ' },
    '」就显得怪怪的？这节课一网打尽礼貌度（丁寧さ）和传达态度（伝達態度）的全部实战秘诀！',
  ],
  agenda: [
    '礼貌度基础：普通体 → 丁宁体（だ→です / ます）与两种动词否定礼貌体',
    '过去时双杀雷区：名词「学生でした」vs 形容词「面白かったです」',
    '礼貌两大禁区：自言自语不能礼貌！复句只在主句谓语用礼貌！',
    '传达态度：绝对不能省略终助词「よ」的场景 ＆ 焦躁催促「…って（ば）」',
  ],
  sections: [
    {
      id: 'p50-sec-1',
      num: '01',
      title: '礼貌度（丁寧さ）：普通体 → 丁宁体与否定双形',
      block: {
        type: 'items',
        lead: [
          '面向长辈、陌生人或职场同事，把最外层的 ',
          { term: '普通体' },
          ' 换成 ',
          { term: '丁宁体' },
          '（だ → です；动词连用形＋ます）：',
        ],
        items: [
          {
            label: '肯定切换（だ→です ／ 动词＋ます）',
            pattern: [
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: '学生', reading: 'がくせい' },
              { text: 'です', accent: 'blue' },
              { text: '。 ／ みんな' },
              { text: '集', reading: 'あつ' },
              { text: 'まりました', accent: 'blue' },
              { text: '。' },
              { text: '出発', reading: 'しゅっぱつ' },
              { text: 'しましょう', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '私は学生です。みんな集まりました。出発しましょう。',
            notes: [['译：我是学生。／ 大家都到齐了，出发吧！']],
          },
          {
            label: '动词否定的两种丁宁体（都能用！）',
            pattern: [
              { text: '新聞', reading: 'しんぶん' },
              { text: 'は' },
              { text: '読', reading: 'よ' },
              { text: 'みません', accent: 'blue' },
              { text: '（标准） ／ ' },
              { text: '読', reading: 'よ' },
              { text: 'まないです', accent: 'blue' },
              { text: '（也可）' },
            ],
            plainPattern: '私は新聞は読みません。私は新聞は読まないです。',
            notes: [
              ['「〜ません」是教科书标准礼貌否定；「〜ないです」口语里也非常自然柔和，完全正确！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p50-sec-2',
      num: '02',
      title: '丁宁体过去时大坑：名词 vs 形容词',
      block: {
        type: 'contrast',
        lead: ['初级到中级最容易一顺嘴说秃噜皮的变形雷区——把', { blue: '名词过去' }, '和', { red: '形容词过去' }, '彻底分开！'],
        columns: [
          {
            tag: '名词过去丁宁体',
            title: '把 です 变成 でした！',
            accent: 'blue',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: '学生', reading: 'がくせい' },
              { text: 'でした', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '私は学生でした。',
            cn: '我曾经是学生。',
            scene: '名词（体言）自己不变形，由句尾「です → でした」扛起过去时',
            note: ['绝对禁说：', { red: '× 私は学生だったです。' }, '（不能在简体过去「だった」后面硬贴「です」！）'],
          },
          {
            tag: '形容词过去丁宁体',
            title: '形容词先变 かった，再挂 です！',
            accent: 'red',
            sentence: [
              { text: '昨日', reading: 'きのう' },
              { text: 'の' },
              { text: '映画', reading: 'えいが' },
              { text: 'は' },
              { text: '面白', reading: 'おもしろ' },
              { text: 'かった', accent: 'red' },
              { text: 'です', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '昨日の映画は面白かったです。',
            cn: '昨天的电影真好看。',
            scene: '形容词（用言）自己负责过去变形，「です」只当礼貌外套',
            note: ['绝对禁说：', { red: '× 昨日の映画は面白いでした。' }, '（形容词后绝不接「でした」！）'],
          },
        ],
        rule: [
          '黄金口诀：名词 ',
          { blue: 'でした' },
          '（× だったです），形容词 ',
          { red: 'かったです' },
          '（× いでした）！',
        ],
      },
    },
    {
      id: 'p50-sec-3',
      num: '03',
      title: '丁宁体两大禁区：什么时候绝不能礼貌？',
      block: {
        type: 'contrast',
        lead: ['丁宁体是“穿给听话人看的正装”，所以以下两种场合，一穿正装就违和！'],
        columns: [
          {
            tag: '禁区 ①：自言自语（独白）',
            title: '没有听话人，给谁客气呀？',
            accent: 'blue',
            sentence: [
              { text: '今', reading: 'いま' },
              { text: 'から' },
              { text: 'やろう', accent: 'blue' },
              { text: '。' },
            ],
            plainJp: '今からやろう。',
            cn: '（自己给自己打气）现在开始干吧！',
            scene: '独自一人在房间里嘀咕、立 Flag、写个人日记',
            note: ['自言自语不能礼貌！禁说：', { red: '× 今からやりましょう。' }, '（对着空气说“让我们干吧”太诡异啦！）'],
          },
          {
            tag: '禁区 ②：复句里的从句内部',
            title: '礼貌只穿在最外层「主句谓语」！',
            accent: 'red',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: 'は' },
              { text: '田中', reading: 'たなか' },
              { text: 'さんが' },
              { text: '来', reading: 'こ' },
              { text: 'ない', accent: 'blue' },
              { text: 'と' },
              { text: '思', reading: 'おも' },
              { text: 'います', accent: 'red' },
              { text: '。' },
            ],
            plainJp: '私は田中さんが来ないと思います。',
            cn: '我觉得田中不会来。',
            scene: '套娃结构复习：丁宁体属于最外层情态，绝不往从句里塞！',
            note: ['禁说：', { red: '× 私は田中さんが来ませんと思います。' }, '（', { term: '复文' }, ' 从句里一律退回普通体！）'],
          },
        ],
        rule: ['呼应 P45 套娃结构：礼貌度是最外层包装，只在', { red: '面对听话人 + 主句最末尾' }, '出场一次！'],
      },
    },
    {
      id: 'p50-sec-4',
      num: '04',
      title: '传达态度：不可省略的终助词 ＆ 焦躁「…って（ば）」',
      block: {
        type: 'items',
        lead: ['除了客气不客气，你还得给听话人发出“听好哦 / 快反应过来呀”的互动信号：'],
        items: [
          {
            label: '终助词「よ」的生死场景（有些情况绝不能省！）',
            pattern: [
              { text: 'あ、' },
              { text: '切符', reading: 'きっぷ' },
              { text: 'が' },
              { text: '落', reading: 'お' },
              { text: 'ちました' },
              { text: 'よ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'あ、切符が落ちましたよ。',
            notes: [
              ['看到路人车票掉地上，赶紧喊住提醒：“哎呀，你的车票掉了哦！”（终助词基础回顾 P15 ', { term: '终助词' }, '）'],
            ],
            warning: [
              '如果省掉「よ」只说「あ、切符が落ちました。」，句子瞬间沦为冷冰冰的客观事实播报，少了“我在专程提醒你注意”的传达信号，听话人反而一头雾水！',
            ],
          },
          {
            label: '…って（ば）（焦躁、不耐烦、带点生气地强调）',
            pattern: [
              { text: 'そんなこと' },
              { text: '言', reading: 'い' },
              { text: 'われなくても、わかってる' },
              { text: 'ってば', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'そんなこと言われなくても、わかってるってば。時間はいつだったっけ？6時半だってば。',
            notes: [
              ['译：那种事就算你不跟我讲，我也知道呀！（嫌对方啰嗦，焦躁强调）'],
              [
                '高频对话实战：A「',
                { blue: '時間はいつだったっけ？' },
                '（时间是几点来着？）」 → B「',
                { red: '6時半だってば。' },
                '（都说了是 6 点半嘛！）」',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p50-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、丁宁体核心变化与四大必考避坑',
            headers: ['项目', '正确示范', '常见雷区（严禁）', '一句话口诀'],
            rows: [
              {
                cells: [
                  { text: '动词否定', bold: true, accent: 'blue', nowrap: true },
                  { text: '読みません ／ 読まないです', jp: true, speakText: '私は新聞は読みません。私は新聞は読まないです。' },
                  { text: '（两者皆可）' },
                  { text: 'ません 标准，ないです 口语柔和' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '名词过去', bold: true, accent: 'blue', nowrap: true },
                  { text: '私は学生でした。', jp: true, speakText: '私は学生でした。' },
                  { text: '× 学生だったです', jp: true, accent: 'red' },
                  { text: '名词靠 でした 变过去' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '形容词过去', bold: true, accent: 'red', nowrap: true },
                  { text: '昨日の映画は面白かったです。', jp: true, speakText: '昨日の映画は面白かったです。' },
                  { text: '× 面白いでした', jp: true, accent: 'red' },
                  { text: '形容词先变 かった 再挂 です' },
                ],
              },
              {
                cells: [
                  { text: '自言自语', bold: true, accent: 'blue', nowrap: true },
                  { text: '今からやろう。', jp: true, speakText: '今からやろう。' },
                  { text: '× 今からやりましょう', jp: true, accent: 'red' },
                  { text: '没听众就不穿礼貌正装' },
                ],
              },
              {
                cells: [
                  { text: '复句位置', bold: true, accent: 'red', nowrap: true },
                  { text: '田中さんが来ないと思います。', jp: true, speakText: '私は田中さんが来ないと思います。' },
                  { text: '× 来ませんと思います', jp: true, accent: 'red' },
                  { text: '从句普通体，主句尾才礼貌' },
                ],
              },
            ],
          },
          {
            heading: '二、传达态度核心表达',
            headers: ['表达', '核心作用', '经典例句'],
            rows: [
              {
                cells: [
                  { text: '终助词「よ」', bold: true, accent: 'blue', nowrap: true },
                  { text: '提醒对方不知情的新信息（关键场景不可省）' },
                  { text: 'あ、切符が落ちましたよ。', jp: true, speakText: 'あ、切符が落ちましたよ。' },
                ],
              },
              {
                cells: [
                  { text: '…って（ば）', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '焦躁、不耐烦、带点生气的重复提醒' },
                  { text: 'わかってるってば。／6時半だってば。', jp: true, speakText: 'そんなこと言われなくても、わかってるってば。6時半だってば。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、P45–P50 情态大章终极收官心法',
        keyRules: [
          [{ strong: '正装守则：' }, { term: '丁宁体' }, '只穿给听话人看，且只套在主句最外层；自言自语和从句一律穿 ', { term: '普通体' }, '。'],
          [{ strong: '过去时口诀：' }, '名词「〜でした」，形容词「〜かったです」，绝不混搭！'],
          [{ strong: '终助词不是装饰品：' }, '提醒别人掉东西必须加「よ」，少了它就成了无厘头播报；着急催促甩出「〜ってば」瞬间地道！'],
        ],
        takeaway: [
          '恭喜通关 P45–P50 整个【命题与情态】核心大模块！你已经打通了日语从内到外的完整套娃构造：',
          { strong: '客观命题 → 表现类型 → 评价/认识 → 说明 → 传达' },
          '——前半程 50 课完美收官，接下来继续攻克否定表达与使役被动！',
        ],
      },
    },
  ],
  nextPreview: 'P51 · 否定表达（续）（高阶否定句型与语感深化）',
};
