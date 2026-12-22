import { LessonHandout } from '../../types';

export const LESSON_04_HANDOUT: LessonHandout = {
  part: 4,
  bvid: 'BV1hK4y1S7hz',
  title: '形容词、形容动词',
  jpTitle: '形容詞・形容動詞（用言入门）',
  intro: [
    '从这节课开始，我们告别“硬积木”',
    { term: '体言' },
    '，正式认识会自己变形的 ',
    { term: '用言' },
    '！日语把形容词分成了两派：以「い」结尾的',
    { blue: '形容词（一类）' },
    '，和以「だ」结尾、脾气跟名词几乎一样的',
    { red: '形容动词（二类）' },
    '。',
  ],
  agenda: [
    '分清两派长相与结句规则（终止形）：为什么「青い」不加 だ，而「静かだ」自带 だ？',
    '修饰名词（连体形）与句中并列（连用形）：い→く vs だ→な/で',
    '否定表达（ない）与过去表达（かった / だった・でした）全拆解',
    '顺带认识几个长得像形容词的“冒牌货”——连体词（大きな / 同じ 等）',
  ],
  sections: [
    {
      id: 'p4-sec-1',
      num: '01',
      title: '先分两派：结句（终止形）怎么说？',
      block: {
        type: 'contrast',
        lead: [
          '直接画句号收尾的形态叫 ',
          { term: '终止形' },
          '。两派最大的性格差别就在句尾：',
        ],
        columns: [
          {
            tag: '形容词（い 结尾）',
            title: '自己就能结句，禁加「だ」！',
            accent: 'blue',
            sentence: [
              { text: '空', reading: 'そら' },
              { text: 'は' },
              { text: '青', reading: 'あお' },
              { text: 'い', accent: 'blue' },
              { text: '（です）。' },
            ],
            plainJp: '空は青い。空は青いです。',
            cn: '天空是蓝色的。',
            scene: '例词：青い、大きい、寒い、面白い',
            note: [
              '简体直接「青い。」（绝不能说 ',
              { red: '× 青いだ' },
              '！）；想变礼貌，直接在「い」后面贴一个「です」→ 青いです。',
            ],
          },
          {
            tag: '形容动词（だ 结尾）',
            title: '变形逻辑跟名词几乎 100% 一样！',
            accent: 'red',
            sentence: [
              { text: '教室', reading: 'きょうしつ' },
              { text: 'は' },
              { text: '静', reading: 'しず' },
              { text: 'か' },
              { text: 'だ', accent: 'red' },
              { text: '（です）。' },
            ],
            plainJp: '教室は静かだ。教室は静かです。',
            cn: '教室很安静。',
            scene: '例词：静かだ、有名だ、綺麗だ（きれい）',
            note: [
              '词典原形带「だ」；变礼貌把「だ」换成「です」→ 静かです。',
              { red: '注意陷阱' },
              '：「綺麗（きれい）」「有名（ゆうめい）」虽以 い 结尾，却是形容动词！',
            ],
          },
        ],
        rule: [
          '偷懒神招：第 1 课的名词谓语句你已经会了——',
          { red: '形容动词的简体、敬体、否定、过去，跟名词几乎完全共用一套公式！' },
        ],
      },
    },
    {
      id: 'p4-sec-2',
      num: '02',
      title: '修饰名词（连体形）与句中连接（连用形）',
      block: {
        type: 'items',
        items: [
          {
            label: '连体形（修饰名词）',
            pattern: [
              { text: '青い', accent: 'blue' },
              { text: '空　／　' },
              { text: '静かな', accent: 'red' },
              { text: '教室' },
            ],
            plainPattern: '青い空。静かな教室。',
            notes: [
              [
                '做 ',
                { term: '连体形' },
                ' 往名词头上贴时：形容词直接贴（青い空）；形容动词把「だ」换成「',
                { red: 'な' },
                '」再贴（静かな教室）。',
              ],
            ],
          },
          {
            label: '形容词连用形（い → く）',
            pattern: [
              { text: '大', reading: 'おお' },
              { text: 'き' },
              { text: 'く', accent: 'blue' },
              { text: '、静かだ' },
            ],
            plainPattern: '教室は大きく、静かだ。',
            notes: [
              [
                '把「い」变成「',
                { blue: 'く' },
                '」就是形容词的 ',
                { term: '连用形' },
                '，用来句中停顿并列（“又大又安静”）或往后接否定「ない」。',
              ],
            ],
            example: {
              jp: [
                { text: '教室', reading: 'きょうしつ' },
                { text: 'は' },
                { text: '大', reading: 'おお' },
                { text: 'き' },
                { text: 'く', accent: 'blue' },
                { text: '、' },
                { text: '静', reading: 'しず' },
                { text: 'かだ。' },
              ],
              plainJp: '教室は大きく、静かだ。',
              cn: '教室又大又安静。',
            },
          },
          {
            label: '形容动词连用形（だ → で）',
            pattern: [
              { text: '静', reading: 'しず' },
              { text: 'か' },
              { text: 'で', accent: 'red' },
              { text: '、大きい' },
            ],
            plainPattern: '教室は静かで、大きい。',
            notes: [
              [
                '把「だ」变成「',
                { red: 'で' },
                '」就是形容动词的 ',
                { term: '连用形' },
                '，负责句中停顿并列（“既安静又大”）或往后接否定「はない」。',
              ],
            ],
            example: {
              jp: [
                { text: '教室', reading: 'きょうしつ' },
                { text: 'は' },
                { text: '静', reading: 'しず' },
                { text: 'か' },
                { text: 'で', accent: 'red' },
                { text: '、' },
                { text: '大', reading: 'おお' },
                { text: 'きい。' },
              ],
              plainJp: '教室は静かで、大きい。',
              cn: '教室既安静又大。',
            },
          },
        ],
      },
    },
    {
      id: 'p4-sec-3',
      num: '03',
      title: '怎么变否定？（打消助动词「ない」）',
      block: {
        type: 'items',
        lead: [
          '记住规律：',
          { blue: '先变连用形，再接否定！' },
          '「ない」本身是形容词型活用（',
          { term: '打消助动词' },
          ' / ',
          { term: '补助形容词' },
          '）。',
        ],
        items: [
          {
            label: '形容词否定',
            pattern: [
              { text: 'い → ' },
              { text: 'くない', accent: 'blue' },
              { text: '（敬体：くないです / くありません）', accent: 'muted' },
            ],
            plainPattern: 'この本は面白くない。面白くないです。面白くありません。',
            example: {
              jp: [
                { text: 'この' },
                { text: '本', reading: 'ほん' },
                { text: 'は' },
                { text: '面白', reading: 'おもしろ' },
                { text: 'くない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'この本は面白くない。',
              cn: '这本书没意思。（敬体：面白くないです / 面白くありません）',
            },
          },
          {
            label: '形容动词否定',
            pattern: [
              { text: 'だ → ' },
              { text: 'ではない', accent: 'red' },
              { text: '（敬体：ではありません）', accent: 'muted' },
            ],
            plainPattern: 'あの俳優さんは有名ではない。有名ではありません。',
            notes: [['跟第 1 课名词否定一模一样！口语照样约音成「じゃない / じゃありません」。']],
            example: {
              jp: [
                { text: 'あの' },
                { text: '俳優', reading: 'はいゆう' },
                { text: 'さんは' },
                { text: '有名', reading: 'ゆうめい' },
                { text: 'ではない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'あの俳優さんは有名ではない。',
              cn: '那个演员没有名气。（敬体：有名ではありません）',
            },
          },
        ],
      },
    },
    {
      id: 'p4-sec-4',
      num: '04',
      title: '怎么变过去？（〜かった vs 〜だった / でした）',
      block: {
        type: 'items',
        items: [
          {
            label: '形容词过去',
            pattern: [
              { text: 'い → ' },
              { text: 'かった', accent: 'blue' },
              { text: '　／　过去否定：' },
              { text: 'くなかった', accent: 'blue' },
            ],
            plainPattern: '昨日は寒かった。寒くなかった。',
            notes: [
              ['结构：形容词专门接「た」的 ', { term: '连用形' }, '「词干＋かっ」＋过去助动词「た」。'],
              ['变礼貌直接在后面加「です」→ 寒かったです / 寒くなかったです（或 寒くありませんでした）。'],
            ],
            example: {
              jp: [
                { text: '昨日', reading: 'きのう' },
                { text: 'は' },
                { text: '寒', reading: 'さむ' },
                { text: 'かった', accent: 'blue' },
                { text: 'です。' },
              ],
              plainJp: '昨日は寒かったです。',
              cn: '昨天很冷。（不冷：昨日は寒くなかったです / 寒くありませんでした）',
            },
          },
          {
            label: '形容动词 & 名词过去',
            pattern: [
              { text: 'だ → ' },
              { text: 'だった', accent: 'red' },
              { text: '（敬体：' },
              { text: 'でした', accent: 'red' },
              { text: '）' },
            ],
            plainPattern: '私はもともと学生だった。昨日は静かでした。',
            notes: [
              ['结构：だ 的连用形「だっ」＋过去「た」→ だった；敬体把 だ 换 です 变连用形「でし」＋「た」→ でした。'],
              ['过去否定：静かではなかった ／ 静かではありませんでした（名词「学生」完全通用！）。'],
            ],
            example: {
              jp: [
                { text: '昨日', reading: 'きのう' },
                { text: '教室', reading: 'きょうしつ' },
                { text: 'は' },
                { text: '静', reading: 'しず' },
                { text: 'か' },
                { text: 'だった', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '昨日教室は静かだった。',
              cn: '昨天教室很安静。（我原本是学生：私はもともと学生だった / 学生でした。）',
            },
          },
        ],
      },
    },
    {
      id: 'p4-sec-5',
      num: '05',
      title: '顺手认认“冒牌货”：连体词',
      block: {
        type: 'items',
        items: [
          {
            label: '常见连体词',
            pattern: [
              { text: '大きな', accent: 'blue' },
              { text: ' · ' },
              { text: '小さな', accent: 'blue' },
              { text: ' · ' },
              { text: '色んな', reading: 'いろんな', accent: 'blue' },
              { text: ' · ' },
              { text: '同じ', reading: 'おなじ', accent: 'blue' },
            ],
            plainPattern: '大きな木。小さな花。色んな人。同じ学校。',
            notes: [
              [
                '长得像形容动词，其实是 ',
                { term: '连体词' },
                '——只能贴在名词前面（大きな木），',
                { red: '绝不能单独作谓语' },
                '（禁说 × 木は大きだ，作谓语得老老实实用形容词 大きい）。',
              ],
              ['小特例：「同じ」比较全能，作定语直接接名词（同じ本，不用加 な），作谓语又能当形容动词用（同じだ / 同じです）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'p4-sec-6',
      num: '06',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、形容词 vs 形容动词 全形态对比',
            headers: ['形态 / 功能', '形容词（例：寒い）', '形容动词（例：静かだ）', '备注'],
            rows: [
              {
                cells: [
                  { text: '现在肯定（简体/敬体）', bold: true, nowrap: true },
                  { text: '寒い / 寒いです', jp: true, accent: 'blue', speakText: '寒い。寒いです。' },
                  { text: '静かだ / 静かです', jp: true, accent: 'red', speakText: '静かだ。静かです。' },
                  { text: '形容词禁加 だ！' },
                ],
              },
              {
                cells: [
                  { text: '修饰名词（连体形）', bold: true, nowrap: true },
                  { text: '寒い＋冬', jp: true, accent: 'blue' },
                  { text: '静かな＋教室', jp: true, accent: 'red' },
                  { text: '形容动词 だ → な' },
                ],
              },
              {
                cells: [
                  { text: '句中并列（连用形）', bold: true, nowrap: true },
                  { text: '寒く、…', jp: true, accent: 'blue' },
                  { text: '静かで、…', jp: true, accent: 'red' },
                  { text: 'い→く ／ だ→で' },
                ],
              },
              {
                cells: [
                  { text: '现在否定（简体/敬体）', bold: true, nowrap: true },
                  { text: '寒くない / 寒くありません', jp: true, accent: 'blue' },
                  { text: '静かではない / ではありません', jp: true, accent: 'red' },
                  { text: '口语：寒くないです / 静かじゃない' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '过去肯定（简体/敬体）', bold: true, nowrap: true },
                  { text: '寒かった / 寒かったです', jp: true, accent: 'blue' },
                  { text: '静かだった / 静かでした', jp: true, accent: 'red' },
                  { text: '名词过去同步掌握（学生だった/でした）' },
                ],
              },
              {
                cells: [
                  { text: '过去否定（简体/敬体）', bold: true, nowrap: true },
                  { text: '寒くなかった / ありませんでした', jp: true, accent: 'blue' },
                  { text: '静かではなかった / ありませんでした', jp: true, accent: 'red' },
                  { text: '连用形＋なかった(です)' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、必记规则与避坑',
        keyRules: [
          [
            { strong: '一眼看透「ない」也是形容词型：' },
            '学会了 寒い → 寒かった，你就自动会了 ない → なかった（所以 寒くなかった / 静かではなかった 不用死记！）。',
          ],
          [
            { strong: '小心“伪装成形容词”的形容动词：' },
            { red: '綺麗だ（きれい）、有名だ（ゆうめい）' },
            ' 都是形容动词，修饰名词要加 な（綺麗な花、有名な人）。',
          ],
          [
            { strong: '连体词只做定语：' },
            '大きな / 小さな / 色んな 只能放名词前，不能拿去结句。',
          ],
        ],
      },
    },
  ],
  nextPreview: 'P05 · 动词的构成与分类（乐高拼装结构 + 自他动词 + 五段/一段/变格活用）',
};
