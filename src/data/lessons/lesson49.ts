import { LessonHandout } from '../../types';

export const LESSON_49_HANDOUT: LessonHandout = {
  part: 49,
  bvid: 'BV1hK4y1S7hz',
  title: '情态-说明',
  jpTitle: 'モダリティ：説明',
  intro: [
    '为什么日本人聊天动不动就在句尾挂一个「',
    { blue: 'んです / んだ' },
    '」或者「',
    { blue: 'わけだ' },
    '」？因为 ',
    { term: '说明情态' },
    ' 就像给对话补上一句“画外音”，专门把眼前这句话和上下文/现场情景扣上齿轮！这节课用一张 2×2 象限图，让你彻底悟透「のだ / わけだ / ものだ / ことだ」！',
  ],
  agenda: [
    '王牌「…のだ」2×2 象限拆解：提示 vs 把握 × 上下文有关 vs 无关',
    '「…のだ」铁律禁区：为什么只能用于“既定事实”？',
    '逻辑收束「…わけだ」三连击：解释说明 / 口语强调 / 恍然领会',
    '「〜たいものだ（强烈憧憬）」与「…ことだ（惊讶无语）」',
  ],
  sections: [
    {
      id: 'p49-sec-1',
      num: '01',
      title: '「…のだ（んだ）」终极 2×2 象限图',
      block: {
        type: 'table',
        table: {
          heading: '切开「のだ」只需要两刀：说给别人（提示）vs 自己悟出（把握）；挂钩上文 vs 独立登场',
          headers: ['象限分类', '核心场景', '经典例句（点击朗读）', '中文语感'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '① 提示・上下文有关', bold: true, accent: 'blue', nowrap: true },
                { text: '向对方解释前文的原因/背景' },
                { text: '私、明日は来ません。用事があるんだ。', jp: true, speakText: '私、明日は来ません。用事があるんだ。' },
                { text: '我明天不来，（解释一下）是有事啦。' },
              ],
            },
            {
              cells: [
                { text: '② 把握・上下文有关', bold: true, accent: 'blue', nowrap: true },
                { text: '看眼前线索，自己悟出背后原因' },
                { text: 'あいつ、来ないなあ。きっと用事があるんだ。', jp: true, speakText: 'あいつ、来ないなあ。きっと用事があるんだ。' },
                { text: '那家伙怎么不来呀…肯定是有事吧。' },
              ],
            },
            {
              cells: [
                { text: '③ 提示・上下文无关', bold: true, accent: 'red', nowrap: true },
                { text: '直接向对方强调、叮嘱或发号施令' },
                { text: 'このボタンを押すんだ！', jp: true, speakText: 'このボタンを押すんだ！' },
                { text: '（听好了）按这个按钮！' },
              ],
            },
            {
              cells: [
                { text: '④ 把握・上下文无关', bold: true, accent: 'blue', nowrap: true },
                { text: '自己刚搞明白某件事的真相/用法' },
                { text: 'そうか、このボタンを押すんだ。', jp: true, speakText: 'そうか、このボタンを押すんだ。' },
                { text: '哦原来如此，是按这个按钮啊！' },
              ],
            },
          ],
          note: [
            '口语里把「のだ / のです」约音成 ',
            { blue: '「んだ / んです」' },
            '，是日常日语最接地气的润滑剂！',
          ],
        },
      },
    },
    {
      id: 'p49-sec-2',
      num: '02',
      title: '「…のだ」绝对红线：只认“既定事实”！',
      block: {
        type: 'contrast',
        lead: [
          '很多同学学完「んです」后逢句必加，结果闹出经典中式日语笑话——记住铁律：',
          { red: '「のだ」只能用来解释或把握“已经成立的既定事实”' },
          '！',
        ],
        columns: [
          {
            tag: '雷区 ①：当下刚做的决定',
            title: '还没成既定事实，别加 んです！',
            accent: 'red',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: '、これにする' },
              { text: 'んです', accent: 'red' },
              { text: '。（×）' },
            ],
            plainJp: '私、これにします。',
            cn: '（现场点菜刚挑好）× 我要选这个んです。',
            scene: '说话这一秒才临时拍板，之前根本没定下来',
            note: ['正确说法直接干脆讲「私、これにします。」（如果早就定好、现在向朋友解释“我本来就定这个啦”才可用 んです）。'],
          },
          {
            tag: '雷区 ②：当下瞬间的直觉感受',
            title: '刚咬一口脱口而出，别加 んだ！',
            accent: 'red',
            sentence: [
              { text: 'わあ、おいしい' },
              { text: 'んだ', accent: 'red' },
              { text: '。（×）' },
            ],
            plainJp: 'わあ、おいしい！',
            cn: '（刚吃第一口）× 哇，好好吃んだ！',
            scene: '舌尖刚感受到的即时惊叹，不是在向谁“科普/总结”',
            note: ['脱口惊叹直接喊「わあ、おいしい！」（只有跟没吃过的人解释“这家店可好吃啦”才能用「おいしいんだよ」）。'],
          },
        ],
        rule: [
          '灵魂自测：说这句话之前，这件事是不是',
          { blue: '“早就摆在那儿的既定事实”' },
          '？是 → 放心用「のだ」；此刻刚冒出来的念头/感觉 → 立刻拿掉！',
        ],
      },
    },
    {
      id: 'p49-sec-3',
      num: '03',
      title: '「…わけだ」三连击 ＆ 「ものだ / ことだ」情态进阶',
      block: {
        type: 'items',
        lead: ['除了「のだ」，这三位由 ', { term: '形式名词' }, ' 演化来的说明情态成员也个个身怀绝技：'],
        items: [
          {
            label: 'わけだ ①：解释说明（逻辑推理得出结论）',
            pattern: [
              { text: '今', reading: 'いま' },
              { text: 'なら' },
              { text: '入会', reading: 'にゅうかい' },
              { text: 'は' },
              { text: '無料', reading: 'むりょう' },
              { text: '…つまり、お' },
              { text: '得', reading: 'とく' },
              { text: 'になる' },
              { text: 'わけです', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '今なら入会は無料、来月からは2000円かかります。つまり、今、入会すると、お得になるわけです。',
            notes: [
              ['译：现在入会免费，下个月起要收 2000 日元。也就是说，现在入会就划算了。——把前提一汇总，顺理成章推出结论！'],
            ],
          },
          {
            label: 'わけだ ②：口语强调（陈述经过，“就是这么回事嘛”）',
            pattern: [
              { text: 'その' },
              { text: '問題', reading: 'もんだい' },
              { text: '、' },
              { text: '全然', reading: 'ぜんぜん' },
              { text: 'わからなかった' },
              { text: 'わけ', accent: 'blue' },
              { text: '。それで、ほかの' },
              { text: '人', reading: 'ひと' },
              { text: 'に' },
              { text: '聞', reading: 'き' },
              { text: 'いた' },
              { text: 'わけ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'その問題、私、全然わからなかったわけ。それで、ほかの人に聞いたわけ。',
            notes: [
              ['译：那道题呢，我完全没弄懂嘛，所以就去问别人了呗。——口语里常直接以「わけ」收尾，像在娓娓道来、强调自己的道理。'],
            ],
          },
          {
            label: 'わけだ ③：理解、领会（难怪……啊！）',
            pattern: [
              { text: '事故', reading: 'じこ' },
              { text: 'があったのか。' },
              { text: '渋滞', reading: 'じゅうたい' },
              { text: 'している' },
              { text: 'わけだ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '事故があったのか。渋滞しているわけだ。',
            notes: [['译：原来出事故了啊，难怪这么堵车呢！——知道原因后拍大腿恍然大悟！']],
          },
          {
            label: '〜たい＋ものだ（加强愿望：真想……啊！）',
            pattern: [
              { text: '一度', reading: 'いちど' },
              { text: 'でいいから、あんな' },
              { text: '大舞台', reading: 'おおぶたい' },
              { text: 'に' },
              { text: '立', reading: 'た' },
              { text: 'ってみたい' },
              { text: 'ものだ', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '一度でいいから、あんな大舞台に立ってみたいものだ。',
            notes: [
              ['「ものだ」基础用法回顾 P29–P30；接在愿望「〜たい」后面，能把憧憬和感慨拉满：“哪怕一次也好，真想站上那样的大舞台啊！”'],
            ],
          },
          {
            label: '…ことだ（惊讶、无语、消极感叹）',
            pattern: [
              { text: 'まったく' },
              { text: '世話', reading: 'せわ' },
              { text: 'の' },
              { text: '焼', reading: 'や' },
              { text: 'ける' },
              { text: 'ことだ', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'まったく世話の焼けることだ。',
            notes: [
              ['「ことだ」基础用法回顾 P27–P28；此处用于带消极情绪的吐槽/无奈感叹：“真是太让人操心/添乱了！”'],
            ],
          },
        ],
      },
    },
    {
      id: 'p49-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、说明情态四大天王速查表',
            headers: ['表达', '核心功能 / 场景', '经典例句'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '…のだ（んだ）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '提示/把握 × 上下文有关/无关（4 象限）' },
                  { text: '用事があるんだ。／このボタンを押すんだ！／そうか、押すんだ。', jp: true, speakText: '私、明日は来ません。用事があるんだ。そうか、このボタンを押すんだ。' },
                ],
              },
              {
                cells: [
                  { text: '…わけだ', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '① 逻辑解释 ② 口语强调 ③ 恍然领会（难怪）' },
                  { text: 'お得になるわけです。／わからなかったわけ。／渋滞しているわけだ。', jp: true, speakText: '事故があったのか。渋滞しているわけだ。' },
                ],
              },
              {
                cells: [
                  { text: '〜たい＋ものだ', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '强化衷心愿望与深切憧憬' },
                  { text: '一度でいいから、あんな大舞台に立ってみたいものだ。', jp: true, speakText: '一度でいいから、あんな大舞台に立ってみたいものだ。' },
                ],
              },
              {
                cells: [
                  { text: '…ことだ', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '表达惊讶、无语（多带消极无奈）' },
                  { text: 'まったく世話の焼けることだ。', jp: true, speakText: 'まったく世話の焼けることだ。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条必背金律',
        keyRules: [
          [{ strong: '「のだ」只吃既定事实：' }, '当下现挑现做决定（', { red: '× 私、これにするんです' }, '）与刚咬一口的直觉感叹（', { red: '× わあ、おいしいんだ' }, '）一律禁加「のだ」！'],
          [{ strong: '「わけだ」重在因果链条：' }, '前面摆好条件再推结论（つまり〜わけだ），或者听到原因后恍然大悟（难怪〜わけだ），逻辑味比「のだ」更足。'],
          [{ strong: '「ものだ」vs「ことだ」抒情彩蛋：' }, '表达“真想……啊”的深切向往用「〜たいものだ」；吐槽“真是够让人无语/添乱的”用「〜ことだ」。'],
        ],
      },
    },
  ],
  nextPreview: 'P50 · 情态-传达（丁宁体避坑・自言自语铁律・终助词・ってば）',
};
