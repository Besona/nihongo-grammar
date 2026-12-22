import { LessonHandout } from '../../types';

export const LESSON_17_HANDOUT: LessonHandout = {
  part: 17,
  bvid: 'BV1hK4y1S7hz',
  title: '连体修饰与连用修饰',
  jpTitle: '連体修飾と連用修飾',
  intro: [
    '句子主干有了，怎么把句子写得丰富生动？全靠两条修饰专线：修饰名词（体言）叫 ',
    { term: '连体修饰' },
    '（相当于定语），修饰动词/形容词（用言）叫 ',
    { term: '连用修饰' },
    '（相当于状语）！这节课把所有修饰接口一次配齐。',
  ],
  agenda: [
    '连体修饰（修饰名词）的 5 种接法：名词の / 形容词 / 形容动词な / 连体词 / 动词小句',
    '连用修饰（修饰用言）的 4 种接法：形容词く / 形容动词に / 拟声拟态 / 格成分',
    '重点分清形容动词两个易混形态：「きれいで（中顿）」vs「きれいに（修饰动作）」',
    '长句综合拆解实战',
  ],
  sections: [
    {
      id: 'p17-sec-1',
      num: '01',
      title: '连体修饰：给名词（体言）戴帽子的 5 种方式',
      block: {
        type: 'items',
        lead: ['铁律：日语所有定语一律', { blue: '前置（放在名词前面）' }, '，且修饰小句直接用动词/助动词的简体连体形，绝不加多余的「の」！'],
        items: [
          {
            label: '名词 / 形容词 / 形容动词 / 连体词',
            pattern: [
              { text: '私の', accent: 'blue' },
              { text: 'ペン · ' },
              { text: '白い', accent: 'blue' },
              { text: '花 · ' },
              { text: 'きれいな', accent: 'blue' },
              { text: '花 · ' },
              { text: 'このような', accent: 'blue' },
              { text: '花' },
            ],
            plainPattern: '私のペン。東京の大学。白い花。きれいな花。このような花。',
            notes: [['名词加「の」，形容词直接接，形容动词「だ→な」，连体词直接接——前几课学过的接口全汇合了！']],
          },
          {
            label: '动词 / 助动词小句（长定语核心！）',
            pattern: [
              { text: '空を飛んでいる', accent: 'blue' },
              { text: '鳥　／　' },
              { text: '母さんがくれた', accent: 'blue' },
              { text: 'プレゼント　／　' },
              { text: '咲かない', accent: 'blue' },
              { text: '花' },
            ],
            plainPattern: '空を飛んでいる鳥。母さんがくれたプレゼント。咲かない花。',
            notes: [
              ['动词不管带了「ている（进行）」「た（过去）」还是「ない（否定）」，都直接把简体放在名词前面就完成定语修饰！'],
            ],
            warning: ['初学者高频错：动词修饰名词绝不能加「の」（× 飛んでいるの鳥 → ○ 飛んでいる鳥）！'],
          },
        ],
      },
    },
    {
      id: 'p17-sec-2',
      num: '02',
      title: '连用修饰：给动作（用言）加细节的 4 种方式',
      block: {
        type: 'items',
        items: [
          {
            label: '形容词（い → く）',
            pattern: [
              { text: '美', reading: 'うつく' },
              { text: 'し' },
              { text: 'く', accent: 'blue' },
              { text: '踊', reading: 'おど' },
              { text: 'る（优美地跳舞）' },
            ],
            plainPattern: '美しく踊る。',
            notes: [['形容词变连用形「く」，直接修饰后面的动词，相当于中文的“……地”。']],
          },
          {
            label: '形容动词（注意区分 で vs に！）',
            pattern: [
              { text: 'きれいで', accent: 'red' },
              { text: '…（中顿并列）　vs　' },
              { text: 'きれいに', accent: 'blue' },
              { text: '書く（副词修饰动作）' },
            ],
            plainPattern: 'きれいで、大きい。きれいに書く。',
            notes: [
              ['超级高频易混点：形容动词「だ→', { red: 'で' }, '」负责句中停顿并列（既漂亮又……）；「だ→', { blue: 'に' }, '」才用来修饰动词（工整地写、打扫干净）！'],
            ],
          },
          {
            label: '拟声拟态词 & 格成分',
            pattern: [
              { text: 'いろいろ（と）勉強になった · しとしと（と）降る · ペンで字を書く · 友達と遊ぶ', accent: 'blue' },
            ],
            plainPattern: 'いろいろと勉強になった。しとしとと降る。ペンで字を書く。友達と遊ぶ。',
            notes: [
              ['拟声拟态词常带「（と）」修饰动作（しとしと降る 淅淅沥沥地下雨）；带格助词的短语（ペンで、友達と）本质上也全是在做连用修饰！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p17-sec-3',
      num: '03',
      title: '长句综合实战拆解',
      block: {
        type: 'formula',
        parts: [
          { text: '私は', sub: '大主题' },
          { text: '母からもらったお金で', sub: '连体修饰 ＋ 格成分(连用)', accent: 'blue' },
          { text: '一番好きな歌手のアルバムを', sub: '连体修饰 ＋ 宾语(连用)', accent: 'red' },
          { text: '買った。', sub: '大谓语' },
        ],
        bullets: [
          ['「母からもらった」连体修饰「お金」，合起来带「で」变成连用修饰（手段：用妈妈给的钱）。'],
          ['「一番好きな」连体修饰「歌手」，再加「の」连体修饰「アルバム」，挂「を」作宾语。'],
        ],
        example: {
          jp: [
            { text: '私', reading: 'わたし' },
            { text: 'は' },
            { text: '母', reading: 'はは' },
            { text: 'からもらったお' },
            { text: '金', reading: 'かね' },
            { text: 'で', accent: 'blue' },
            { text: '一番', reading: 'いちばん' },
            { text: '好', reading: 'す' },
            { text: 'きな' },
            { text: '歌手', reading: 'かしゅ' },
            { text: 'のアルバムを', accent: 'red' },
            { text: '買', reading: 'か' },
            { text: 'った。' },
          ],
          plainJp: '私は母からもらったお金で一番好きな歌手のアルバムを買った。',
          cn: '我用从妈妈那儿拿到的钱，买了最喜欢的歌手的专辑。',
          note: '看懂连体和连用，这一长串 25 个字的日语瞬间就像积木一样清晰！',
        },
      },
    },
    {
      id: 'p17-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、连体修饰 vs 连用修饰 全接口速查',
            headers: ['修饰词类', '连体修饰（修饰名词）', '连用修饰（修饰动词/用言）'],
            rows: [
              {
                cells: [
                  { text: '名词', bold: true, nowrap: true },
                  { text: 'N ＋ の ＋ 名词（私のペン）', jp: true, accent: 'blue' },
                  { text: 'N ＋ 格助词（ペンで書く / 友達と遊ぶ）', jp: true },
                ],
              },
              {
                cells: [
                  { text: '形容词', bold: true, nowrap: true },
                  { text: '原形直接接（白い花）', jp: true, accent: 'blue' },
                  { text: 'い → く（美しく踊る）', jp: true, accent: 'red' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '形容动词', bold: true, nowrap: true },
                  { text: 'だ → な（きれいな花）', jp: true, accent: 'blue' },
                  { text: 'だ → に（きれいに書く）※中顿用 で', jp: true, accent: 'red' },
                ],
              },
              {
                cells: [
                  { text: '动词 / 助动词', bold: true, nowrap: true },
                  { text: '简体直接接（咲かない花）※禁加の', jp: true, accent: 'blue' },
                  { text: '连用形中顿 / て形（読み、…）', jp: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、两个高频避坑',
        keyRules: [
          [{ strong: '形容动词「で」和「に」别混：' }, '句中并列喘气用「', { red: 'きれいで、…' }, '」，修饰动词说“……地”用「', { blue: 'きれいに＋动词' }, '」。'],
          [{ strong: '动词修饰名词绝不加「の」：' }, '记住「咲かない花」「飛んでいる鳥」，直接用动词简体贴名词！'],
        ],
      },
    },
  ],
  nextPreview: 'P18 · 推测（だろう / でしょう / う・よう / まい）',
};
