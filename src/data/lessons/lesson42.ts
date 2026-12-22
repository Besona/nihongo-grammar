import { LessonHandout } from '../../types';

export const LESSON_42_HANDOUT: LessonHandout = {
  part: 42,
  bvid: 'BV1hK4y1S7hz',
  title: '形式名词「次第、気味、ふり、よそ、余儀」',
  jpTitle: '形式名詞：次第・気味・ふり・よそ・余儀',
  intro: [
    '欢迎解锁 N2–N1 进阶工具箱！今天既有靠前面接续一眼变出三种意思的变形大师 ',
    { blue: '次第' },
    '，有日常超级好用的 ',
    { blue: '気味（隐约有点儿）' },
    ' 和 ',
    { blue: 'ふり（假装）' },
    '，还有两位一出口立刻拉满高级书面感的 N1 硬核选手：',
    { red: 'よそ（无视）' },
    ' 与 ',
    { red: '余儀（迫不得已）' },
    '！',
  ],
  agenda: [
    '「次第」一词三变：看清前面接【名词 / 连用形 / 连体形】，秒分三大意思！',
    '「気味（ぎみ）」与「ふり」：连浊变身“隐约有点……” & 演技在线“假装……”',
    'N1 硬核双侠：「〜をよそに（无视他人担心）」与「〜を余儀なくされる / させる（被迫）」',
  ],
  sections: [
    {
      id: 'p42-sec-1',
      num: '01',
      title: '「次第」一词三变：全看前面接什么！',
      block: {
        type: 'items',
        lead: [
          '「次第（しだい）」本义是“流程、程序”（',
          { blue: '式の次第' },
          ' 仪式流程）或“事情经过”（',
          { blue: '事の次第を説明してください' },
          ' 请说明事情原委）。语法化之后摇身三变，',
          { red: '看前面怎么接就能 100% 秒杀' },
          '：',
        ],
        items: [
          {
            label: '① 根据……决定｜直接贴名词',
            pattern: [{ text: '名词 ＋ 次第（で / だ）', accent: 'blue' }],
            plainPattern: '努力次第で人生は変わる。',
            notes: [['此时「次第」像接尾辞一样直接贴在名词后，表示“全看……、取决于……”。']],
            example: {
              jp: [
                { text: '努力', reading: 'どりょく' },
                { text: '次第', reading: 'しだい', accent: 'blue' },
                { text: 'で', accent: 'blue' },
                { text: '人生', reading: 'じんせい' },
                { text: 'は' },
                { text: '変', reading: 'か' },
                { text: 'わる。' },
              ],
              plainJp: '努力次第で人生は変わる。',
              cn: '人生因努力而改变（全看你的努力）。',
            },
          },
          {
            label: '② 一……就立刻……｜接动词连用形',
            pattern: [{ text: 'V 连用形（ます形词干） ＋ 次第', accent: 'red' }],
            plainPattern: '在庫なくなり次第終了となります。',
            notes: [
              ['接在动词 ', { term: '连用形' }, ' 后，表示“前项一结束，马上执行后项”！'],
              ['语感偏正式、商务或公告通知（商店促销海报、公司邮件天天见），后句表未来动作。'],
            ],
            example: {
              jp: [
                { text: '在庫', reading: 'ざいこ' },
                { text: 'なくなり' },
                { text: '次第', reading: 'しだい', accent: 'red' },
                { text: '終了', reading: 'しゅうりょう' },
                { text: 'となります。' },
              ],
              plainJp: '在庫なくなり次第終了となります。',
              cn: '库存一售罄活动立即结束。',
            },
          },
          {
            label: '③ 原因、缘由｜接连体形收尾',
            pattern: [{ text: '连体形（多为 Vた形） ＋ 次第です', accent: 'blue' }],
            plainPattern: 'お聞きしたいことがあり、コメントした次第です。',
            notes: [['郑重地向对方汇报事情的来龙去脉与原因：“情况就是如此，因此我……”。商务信函和礼貌留言必备！']],
            example: {
              jp: [
                { text: 'お' },
                { text: '聞', reading: 'き' },
                { text: 'きしたいことがあり、コメントした' },
                { text: '次第', reading: 'しだい', accent: 'blue' },
                { text: 'です', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'お聞きしたいことがあり、コメントした次第です。',
              cn: '因为有想请教的事情，所以特地留言评论了。',
            },
          },
        ],
        callout: {
          kind: 'info',
          text: [
            '「次第」三连口诀：',
            { blue: '名词＋次第' },
            '＝全看你；',
            { red: '连用形＋次第' },
            '＝一完就；',
            { blue: '连体形＋次第です' },
            '＝缘由如此！',
          ],
        },
      },
    },
    {
      id: 'p42-sec-2',
      num: '02',
      title: '「気味（ぎみ）」与「ふり」：隐约不对劲 & 演技在线',
      block: {
        type: 'items',
        items: [
          {
            label: '気味（ぎみ）｜稍微觉得有点儿……',
            pattern: [{ text: 'N / V 连用形 ＋ 気味（连浊读 ぎみ！）', accent: 'blue' }],
            plainPattern: '風邪気味。太り気味。気味が悪い。',
            notes: [
              ['独立当名词时读清音「きみ」，表感受（经典搭配：', { blue: '気味が悪い' }, ' 令人毛骨悚然、瘆得慌）。'],
              ['作接尾辞时', { red: '必须发生浊化（きみ → ぎみ）' }, '，表达一种模糊的、不太好的苗头或感觉（有点儿……的趋势）。'],
            ],
            example: {
              jp: [
                { text: '風邪', reading: 'かぜ' },
                { text: '気味', reading: 'ぎみ', accent: 'blue' },
                { text: '　／　' },
                { text: '太', reading: 'ふと' },
                { text: 'り' },
                { text: '気味', reading: 'ぎみ', accent: 'blue' },
              ],
              plainJp: '風邪気味です。最近ちょっと太り気味です。',
              cn: '稍微觉得有点感冒 ／ 稍微觉得有点发胖。',
            },
          },
          {
            label: 'ふり（振り）｜假装……的样子',
            pattern: [{ text: '连体形 / N の ＋ ふりをする', accent: 'blue' }],
            plainPattern: '知っているが、知らないふりをする。',
            notes: [
              ['本义有两个：① 摆动（', { blue: '腕の振り' }, ' 挥动手臂）；② 样子、打扮（', { blue: '振りをする' }, ' 装样子）。'],
              ['「〜ふりをする」客观描写“装作某种状态”，本身不带强烈贬义，日常超实用！'],
            ],
            example: {
              jp: [
                { text: '知', reading: 'し' },
                { text: 'っているが、' },
                { text: '知', reading: 'し' },
                { text: 'らない' },
                { text: 'ふりをする', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '知っているが、知らないふりをする。',
              cn: '明明知道，却装作不知道。',
            },
          },
        ],
      },
    },
    {
      id: 'p42-sec-3',
      num: '03',
      title: 'N1 硬核双侠：「〜をよそに」与「〜を余儀なく」',
      block: {
        type: 'items',
        items: [
          {
            label: 'よそ（余所・他所）｜无视他人的担心 / 期待 / 批评',
            pattern: [{ text: 'N（心配・期待・反対等） ＋ をよそに', accent: 'red' }],
            plainPattern: '親の心配をよそに、朝まで帰らない。他所を探す。',
            notes: [
              ['汉字写「余所 / 他所」，本义是“别的地方”（例：', { blue: '他所を探す' }, ' 去找别处）。'],
              ['画面感：把周围人的担心、期待、反对全当耳旁风扔到“别处”去，自己我行我素！'],
            ],
            example: {
              jp: [
                { text: '親', reading: 'おや' },
                { text: 'の' },
                { text: '心配', reading: 'しんぱい' },
                { text: 'をよそに', accent: 'red' },
                { text: '、' },
                { text: '朝', reading: 'あさ' },
                { text: 'まで' },
                { text: '帰', reading: 'かえ' },
                { text: 'らない。' },
              ],
              plainJp: '親の心配をよそに、朝まで帰らない。',
              cn: '无视父母的担心，直到早上都不回家。',
            },
          },
          {
            label: '余儀（よぎ）｜别无他法、被迫不得不……',
            pattern: [
              { text: 'N を' },
              { text: '余儀', reading: 'よぎ', accent: 'red' },
              { text: 'なくされる', accent: 'red' },
              { text: '（被迫）　／　N に N を' },
              { text: '余儀', reading: 'よぎ', accent: 'red' },
              { text: 'なくさせる', accent: 'red' },
              { text: '（迫使）' },
            ],
            plainPattern: '大きなミスをしたため、彼は辞職を余儀なくされた。たった一つのミスが、彼に辞職を余儀なくさせた。',
            notes: [
              ['「余儀」本义是“其他（选择）”，', { strong: '永远搭配否定使用' }, '，如 ', { blue: '余儀ない事情' }, '（迫不得已的情况）。'],
              ['注意 ', { term: '被动' }, ' vs ', { term: '使役' }, ' 主语切换：人做主语用「〜を余儀なく', { red: 'された' }, '（被迫）」；原因/事件做主语用「〜に〜を余儀なく', { red: 'させた' }, '（迫使）」！'],
            ],
            example: {
              jp: [
                { text: '大', reading: 'おお' },
                { text: 'きなミスをしたため、' },
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '辞職', reading: 'じしょく' },
                { text: 'を' },
                { text: '余儀', reading: 'よぎ', accent: 'red' },
                { text: 'なくされた', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '大きなミスをしたため、彼は辞職を余儀なくされた。たった一つのミスが、彼に辞職を余儀なくさせた。',
              cn: '因为犯了重大失误，他被迫辞职了。（使役版：仅仅一个失误，就迫使他不得不辞职。）',
            },
          },
        ],
      },
    },
    {
      id: 'p42-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、本节 5 大形式名词速查表',
            headers: ['形式名词', '接续与形态', '核心含义', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '次第（取决于）', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'N ＋ 次第（で）' },
                  { text: '根据……决定' },
                  { text: '努力次第で人生は変わる', jp: true, speakText: '努力次第で人生は変わる。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '次第（一…就…）', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'V连用形 ＋ 次第' },
                  { text: '前项结束立刻发生（正式）' },
                  { text: '在庫なくなり次第終了となります', jp: true, speakText: '在庫なくなり次第終了となります。' },
                ],
              },
              {
                cells: [
                  { text: '次第（缘由）', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '连体形 ＋ 次第です' },
                  { text: '说明原因、事情原委（正式）' },
                  { text: 'コメントした次第です', jp: true, speakText: 'お聞きしたいことがあり、コメントした次第です。' },
                ],
              },
              {
                cells: [
                  { text: '気味（ぎみ）', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'N / V连用形 ＋ 気味（连浊）' },
                  { text: '模糊的不太好的感觉/兆头' },
                  { text: '風邪気味 ／ 太り気味', jp: true, speakText: '風邪気味です。太り気味です。' },
                ],
              },
              {
                cells: [
                  { text: 'ふり', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '连体形 / Nの ＋ ふりをする' },
                  { text: '假装……的样子' },
                  { text: '知らないふりをする', jp: true, speakText: '知っているが、知らないふりをする。' },
                ],
              },
              {
                cells: [
                  { text: 'よそ（余所）', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'N ＋ をよそに' },
                  { text: '无视他人的担心、期待、批评' },
                  { text: '親の心配をよそに朝まで帰らない', jp: true, speakText: '親の心配をよそに、朝まで帰らない。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '余儀（よぎ）', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'Nを余儀なくされる / させる' },
                  { text: '没有其他办法、被迫不得不' },
                  { text: '辞職を余儀なくされた', jp: true, speakText: '大きなミスをしたため、彼は辞職を余儀なくされた。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三大必考细节',
        keyRules: [
          [{ strong: '「次第」别死背中文：' }, '先盯住前面词形——', { blue: '名词' }, '＝全看它；', { red: 'ます形词干' }, '＝一完就；', { blue: '普通形/た形＋次第です' }, '＝因此才这样。'],
          [{ strong: '「気味」一定要浊化：' }, '「気味が悪い」读 ', { blue: 'きみ' }, '，但贴在词尾变形式名词（風邪気味・太り気味）时一律读 ', { red: 'ぎみ' }, '！'],
          [{ strong: '「余儀なく」看准主语选语态：' }, '“他被迫辞职”用被动「彼は辞職を余儀なく', { red: 'された' }, '」；“失误迫使他辞职”用使役「ミスが彼に辞職を余儀なく', { red: 'させた' }, '」。'],
        ],
      },
    },
  ],
  nextPreview: 'P43 · 形式名词「向き・向け、反面、反対、はじめ」',
};
