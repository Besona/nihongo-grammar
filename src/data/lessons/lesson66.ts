import { LessonHandout } from '../../types';

export const LESSON_66_HANDOUT: LessonHandout = {
  part: 66,
  bvid: 'BV1hK4y1S7hz',
  title: '语域-语式（书面表达）',
  jpTitle: 'レジスター・媒体（書き言葉）',
  intro: [
    '写日语论文、读社论新闻、刷 N1 阅读时，为什么觉得句式既冷峻又简练？因为书面语（書き言葉）彻底脱掉了口语的随意感！记住四大换装密码：',
    { blue: 'である体・连用中顿・ず否定・书面副词全替换' },
    '，瞬间从聊天小白晋级学术大佬！',
  ],
  agenda: [
    '名词・形容动词「である」全家桶（记住哪两个否定不能变！）',
    '形容词・动词・补助动词的书面化：去です、去て、换「ず」「おり」「ほしい」',
    '15 组必考口语 vs 书面语高频副词对照表',
    '指示词、形式名词「ため」、格助词「において」与书面语“去情绪化”铁律',
  ],
  sections: [
    {
      id: 'p66-sec-1',
      num: '01',
      title: '名词・形容动词「である」＆ 形容词“去です・去て”',
      block: {
        type: 'items',
        lead: [
          '书面语追求客观精炼：名词与形容动词把 ',
          { term: '断定助动词' },
          ' 升级为 ',
          { blue: 'である' },
          '，形容词则干脆砍掉「です」和「て」：',
        ],
        items: [
          {
            label: '名词・形容动词：だ／です → である',
            pattern: [
              { text: '問題', reading: 'もんだい' },
              { text: 'だ → ' },
              { text: '問題', reading: 'もんだい' },
              { text: 'である', accent: 'blue' },
              { text: ' ／ ' },
              { text: '問題', reading: 'もんだい' },
              { text: 'であった', accent: 'blue' },
              { text: ' ／ ' },
              { text: '問題', reading: 'もんだい' },
              { text: 'であり、…', accent: 'blue' },
              { text: ' ／ ' },
              { text: '問題', reading: 'もんだい' },
              { text: 'であろう', accent: 'blue' },
            ],
            plainPattern: '問題である。問題であった。問題であり。問題であろう。',
            notes: [
              ['肯定现在：問題だ → ', { blue: '問題である' }, '；过去：問題だった → ', { blue: '問題であった' }, '。'],
              ['中顿：問題で、… → ', { blue: '問題であり、…' }, '；推测：問題だろう → ', { blue: '問題であろう' }, '。'],
            ],
            warning: [
              '否定形态',
              { red: '没有「である」说法' },
              '！直接保持「問題ではない」「問題ではなく、…」即可，千万别自己生造「× 問題ではないである」！',
            ],
          },
          {
            label: '形容词 ①：倾向不加「です」',
            pattern: [
              { text: '新', reading: 'あたら' },
              { text: 'しいです → ' },
              { text: '新', reading: 'あたら' },
              { text: 'しい', accent: 'blue' },
              { text: '　｜　' },
              { text: '新', reading: 'あたら' },
              { text: 'しくないです → ' },
              { text: '新', reading: 'あたら' },
              { text: 'しくない', accent: 'blue' },
            ],
            plainPattern: '新しい。新しくない。',
            notes: [['学术和新闻文章一律用 ', { term: '普通体' }, ' 结尾，干脆利落。']],
          },
          {
            label: '形容词 ②：中顿不加「て」，直接「く」断开',
            pattern: [
              { text: '新', reading: 'あたら' },
              { text: 'しくて、… → ' },
              { text: '新', reading: 'あたら' },
              { text: 'しく、…', accent: 'blue' },
              { text: '　｜　' },
              { text: '新', reading: 'あたら' },
              { text: 'しくなくて、… → ' },
              { text: '新', reading: 'あたら' },
              { text: 'しくなく、…', accent: 'blue' },
            ],
            plainPattern: '新しく、美しく。新しくなく、古い。',
            notes: [['省掉口语 ', { term: '接续助词' }, '「て」，改用 ', { term: '连用形' }, ' 做 ', { term: '中顿' }, '，书面感立刻拉满！']],
          },
        ],
      },
    },
    {
      id: 'p66-sec-2',
      num: '02',
      title: '动词与补助动词书面大变身：连用中顿・「ず」・「おり」・「ほしい」',
      block: {
        type: 'items',
        lead: ['论文里通篇都是「書いて、考えていて、説明してください」会显得非常幼稚——按下面 5 步一键升格：'],
        items: [
          {
            label: '① 动词收尾用简体，不用「ます」',
            pattern: [
              { text: '書', reading: 'か' },
              { text: 'きます → ' },
              { text: '書', reading: 'か' },
              { text: 'く', accent: 'blue' },
              { text: '　｜　' },
              { text: '書', reading: 'か' },
              { text: 'きません → ' },
              { text: '書', reading: 'か' },
              { text: 'かない', accent: 'blue' },
            ],
            plainPattern: '書く。書かない。',
          },
          {
            label: '② 动词中顿不用「て」，改用连用形',
            pattern: [
              { text: '書', reading: 'か' },
              { text: 'いて、… → ' },
              { text: '書', reading: 'か' },
              { text: 'き、…', accent: 'blue' },
            ],
            plainPattern: '書き、読む。',
            notes: [['即 P09 学过的 ', { term: '中顿' }, '（連用中止法），长句节奏一下利索起来！']],
          },
          {
            label: '③ 否定中顿借用古语「ぬ → ず（に）」',
            pattern: [
              { text: '書', reading: 'か' },
              { text: 'かなくて／' },
              { text: '書', reading: 'か' },
              { text: 'かないで → ' },
              { text: '書', reading: 'か' },
              { text: 'かず／' },
              { text: '書', reading: 'か' },
              { text: 'かずに', accent: 'red' },
            ],
            plainPattern: '書かず、書かずに',
            notes: [['来自古典否定助动词「ぬ」（', { term: '文语' }, ' 活化石），阅读理解几乎每篇必遇！']],
          },
          {
            label: '④ 补助动词「いる」：简体「ている」＋ 中顿换「おり / おらず」',
            pattern: [
              { text: '考', reading: 'かんが' },
              { text: 'えていて → ' },
              { text: '考', reading: 'かんが' },
              { text: 'えており、…', accent: 'red' },
              { text: ' ｜ ' },
              { text: '考', reading: 'かんが' },
              { text: 'えていなくて → ' },
              { text: '考', reading: 'かんが' },
              { text: 'えておらず、…', accent: 'red' },
            ],
            plainPattern: '考えている。考えており。考えておらず。',
            notes: [
              ['结句：考えています → ', { blue: '考えている' }, '；一旦要中顿，就把 ', { term: '补助动词' }, '「いる」换成「おる」，变成「〜ており」「〜ておらず」！'],
            ],
          },
          {
            label: '⑤ 意志用简体「〜よう」｜ 请求「くださる」改用「ほしい」',
            pattern: [
              { text: '考', reading: 'かんが' },
              { text: 'えましょう → ' },
              { text: '考', reading: 'かんが' },
              { text: 'えよう', accent: 'blue' },
              { text: ' ｜ ' },
              { text: '説明', reading: 'せつめい' },
              { text: 'してください → ' },
              { text: '説明', reading: 'せつめい' },
              { text: 'してほしい', accent: 'red' },
            ],
            plainPattern: '考えよう。説明してほしい。',
            notes: [['在普通体文章里不便突然冒出敬语「〜てください」，于是改用客观简洁的「〜てほしい」。']],
          },
        ],
      },
    },
    {
      id: 'p66-sec-3',
      num: '03',
      title: '15 组高频副词：口语 ⇔ 书面语一键换装表',
      block: {
        type: 'table',
        table: {
          heading: '副词是口语和书面语差异最大的重灾区！写作文前扫一遍，分分钟提分',
          headers: ['中文意思', '口语派（聊天顺口）', '书面派（论文/新闻高配）'],
          rows: [
            {
              cells: [
                { text: '完全（不）', nowrap: true },
                { text: '全然（ぜんぜん）', jp: true },
                { text: 'まったく', jp: true, bold: true, accent: 'blue', speakText: 'まったく' },
              ],
            },
            {
              cells: [
                { text: '全部', nowrap: true },
                { text: '全部（ぜんぶ）', jp: true },
                { text: '全て（すべて）', jp: true, bold: true, accent: 'blue', speakText: '全て' },
              ],
            },
            {
              cells: [
                { text: '最', nowrap: true },
                { text: '一番（いちばん）', jp: true },
                { text: '最も（もっとも）', jp: true, bold: true, accent: 'blue', speakText: '最も' },
              ],
            },
            {
              cells: [
                { text: '一定/绝对', nowrap: true },
                { text: '絶対に（ぜったいに）', jp: true },
                { text: '必ず（かならず）', jp: true, bold: true, accent: 'blue', speakText: '必ず' },
              ],
            },
            {
              cells: [
                { text: '大概/恐怕', nowrap: true },
                { text: '多分（たぶん）', jp: true },
                { text: '恐らく（おそらく）', jp: true, bold: true, accent: 'blue', speakText: '恐らく' },
              ],
            },
            {
              cells: [
                { text: '非常', nowrap: true },
                { text: 'とても', jp: true },
                { text: '非常に（ひじょうに）', jp: true, bold: true, accent: 'blue', speakText: '非常に' },
              ],
            },
            {
              cells: [
                { text: '稍微/一点', nowrap: true },
                { text: 'ちょっと', jp: true },
                { text: '少し（すこし）', jp: true, bold: true, accent: 'blue', speakText: '少し' },
              ],
            },
            {
              cells: [
                { text: '很多', nowrap: true },
                { text: 'たくさん', jp: true },
                { text: '多くの…（おおくの）', jp: true, bold: true, accent: 'blue', speakText: '多くの' },
              ],
            },
            {
              cells: [
                { text: '更加', nowrap: true },
                { text: 'もっと', jp: true },
                { text: '更に（さらに）', jp: true, bold: true, accent: 'blue', speakText: '更に' },
              ],
            },
            {
              cells: [
                { text: '渐渐地', nowrap: true },
                { text: 'だんだん', jp: true },
                { text: '次第に（しだいに）／徐々に（じょじょに）', jp: true, bold: true, accent: 'blue', speakText: '次第に、徐々に' },
              ],
            },
            {
              cells: [
                { text: '飞快地/接连', nowrap: true },
                { text: 'どんどん', jp: true },
                { text: '急速に（きゅうそくに）', jp: true, bold: true, accent: 'blue', speakText: '急速に' },
              ],
            },
            {
              cells: [
                { text: '好不容易/终于', nowrap: true },
                { text: 'やっと', jp: true },
                { text: 'ようやく', jp: true, bold: true, accent: 'blue', speakText: 'ようやく' },
              ],
            },
            {
              cells: [
                { text: '总是', nowrap: true },
                { text: 'いつも', jp: true },
                { text: '常に（つねに）', jp: true, bold: true, accent: 'blue', speakText: '常に' },
              ],
            },
            {
              cells: [
                { text: '好好地/正确地', nowrap: true },
                { text: 'ちゃんと', jp: true },
                { text: 'きちんと／正しく（ただしく）', jp: true, bold: true, accent: 'blue', speakText: 'きちんと、正しく' },
              ],
            },
            {
              cells: [
                { text: '大约', nowrap: true },
                { text: '大体（だいたい）', jp: true },
                { text: '約（やく）／およそ', jp: true, bold: true, accent: 'blue', speakText: '約、およそ' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p66-sec-4',
      num: '04',
      title: '指示词、助词升级与书面语“去情绪化”原则',
      block: {
        type: 'items',
        lead: ['除谓语和副词外，把下面这些细节一起升级，你的日语文章才算真正“去口语味”：'],
        items: [
          {
            label: '① 指示词升级',
            pattern: [
              { text: 'こっち ⇔ ' },
              { text: 'こちら', accent: 'blue' },
              { text: ' ｜ こんな ⇔ ' },
              { text: 'このような', accent: 'blue' },
              { text: ' ｜ こんなに ⇔ ' },
              { text: 'これほど', accent: 'blue' },
            ],
            plainPattern: 'こちら、このような、これほど',
            notes: [['把带促音的随意指示词换成长身优雅的书面形态！']],
          },
          {
            label: '② 形式名词「ため」＆ 格助词「で」的升级',
            pattern: [
              { text: '…ために ⇔ ' },
              { text: '…ため', accent: 'blue' },
              { text: '　｜　…で ⇔ ' },
              { text: '…において', accent: 'blue' },
            ],
            plainPattern: 'そのため、日本において',
            notes: [
              ['表原因或目的时，书面语常把 ', { term: '形式名词' }, '「ために」后面的「に」省去，只用「…ため」；表场所/范围的 ', { term: '格助词' }, '「で」常升级成复合格助词「において」。'],
            ],
          },
          {
            label: '③ 书面语的三大冷峻铁律',
            pattern: [
              { text: '少透露情感', accent: 'red' },
              { text: ' ｜ ' },
              { text: '基本不用终助词', accent: 'red' },
              { text: ' ｜ ' },
              { text: '偏爱汉语词', accent: 'blue' },
            ],
            notes: [
              ['少透露个人情感：比如尽量用客观中立的「ため（因为）」，代替满腔怨气的「くせ（に）（明明……却……）」。'],
              ['基本不用 ', { term: '终助词' }, '：把聊天用的「よ / ね / わ / ぞ」统统收进抽屉。'],
              ['词汇倾向：一般用汉语词比和语词更正式庄重（如 食べる → 食事する、調べる → 調査する），但也并非绝对，存在例外。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p66-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、书面语核心变形全景速查',
            headers: ['板块', '口语习惯', '书面语正装', '特别留意'],
            rows: [
              {
                cells: [
                  { text: '名词・形动', bold: true, accent: 'blue', nowrap: true },
                  { text: '問題だ／だった／で／だろう', jp: true },
                  { text: '問題である／であった／であり／であろう', jp: true, speakText: '問題である。問題であった。問題であり。問題であろう。' },
                  { text: '否定仍用 ではない / ではなく', accent: 'red' },
                ],
              },
              {
                cells: [
                  { text: '形容词', bold: true, accent: 'blue', nowrap: true },
                  { text: '新しいです／新しくて', jp: true },
                  { text: '新しい／新しく、…（しくなく、…）', jp: true, speakText: '新しく、美しく。' },
                  { text: '去 です、去 て' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '动词・补助动词', bold: true, accent: 'red', nowrap: true },
                  { text: '書いて／書かないで／考えていて／説明してください', jp: true },
                  { text: '書き、／書かず（に）／考えており（おらず）／説明してほしい', jp: true, speakText: '書かずに。考えており。説明してほしい。' },
                  { text: '中顿用连用形、ず、おり' },
                ],
              },
              {
                cells: [
                  { text: '指示・语法词', bold: true, accent: 'blue', nowrap: true },
                  { text: 'こっち／こんな／ために／で', jp: true },
                  { text: 'こちら／このような／ため／において', jp: true, speakText: 'こちら、このような、これほど、において' },
                  { text: '去终助词、去情绪词（如くせ）' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条写作防翻车铁律',
        keyRules: [
          [{ strong: '通篇文体统一：' }, '定了「だ・である」书面体，就别半路蹦出「〜ます」「〜です」「〜てください」（请求请换「〜てほしい」）。'],
          [{ strong: '「ている」中顿必换「おり」：' }, '写成「考えていて、…」立刻出戏，换成「', { blue: '考えており、…' }, '」「', { blue: '考えておらず、…' }, '」才够地道！'],
          [{ strong: '副词一换气质翻倍：' }, '写文章自觉把「とても / 一番 / 多分 / ちょっと / いつも」换成「', { blue: '非常に / 最も / 恐らく / 少し / 常に' }, '」！'],
        ],
        takeaway: ['告别严谨的论文世界，下节课进入全课程最欢乐的一期——「角色语」！看看动漫里的老爷爷、大小姐和武士怎么抢戏！'],
      },
    },
  ],
  nextPreview: 'P67 · 语域-角色语（一开口就听出人设：老人、大小姐、武士与男女语差异）',
};
