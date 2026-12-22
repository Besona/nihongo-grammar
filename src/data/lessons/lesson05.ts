import { LessonHandout } from '../../types';

export const LESSON_05_HANDOUT: LessonHandout = {
  part: 5,
  bvid: 'BV1hK4y1S7hz',
  title: '动词的构成与分类',
  jpTitle: '動詞の構造と分類',
  intro: [
    '日语动词看着又长又吓人，其实像一串“乐高积木”——把词干和后面的零件拆开，一眼就能读透意思！这节课先教你拆积木、分清 ',
    { term: '自动词' },
    ' / ',
    { term: '他动词' },
    '，再彻底搞定三大动词活用家族。',
  ],
  agenda: [
    '动词的“乐高拼装”结构：一词看懂「読まれていなかった」',
    '自动词 vs 他动词：有没有动作对象，以及 3 条实用的配对规律',
    '按活用分三类：五段动词、一段动词、变格动词（来る / する）',
    '完整现代日语动词 6 大活用形态速查表',
  ],
  sections: [
    {
      id: 'p5-sec-1',
      num: '01',
      title: '拆积木：日语动词是怎么拼出来的？',
      block: {
        type: 'formula',
        parts: [
          { text: '読ま', sub: '词干：读（未然形）' },
          { text: 'れ', sub: '语态：被动', accent: 'blue' },
          { text: 'てい', sub: '体：持续', accent: 'blue' },
          { text: 'なかっ', sub: '肯否：否定', accent: 'red' },
          { text: 'た', sub: '时态：过去', accent: 'red' },
        ],
        bullets: [
          [
            '合起来就是一句超长动词：',
            { strong: '読まれていなかった' },
            ' ＝ “（之前）一直还没有被读”。顺序像俄罗斯套娃，',
            { blue: '词干 → 语态 → 体 → 否定 → 过去' },
            ' 逐层往后挂。',
          ],
          [
            '每个零件负责变一个接口，往后接下一个零件（比如 ',
            { term: '未然形' },
            ' 接 ',
            { term: '被动' },
            '「れ」，',
            { term: '打消助动词' },
            '「ない」变连用形「なかっ」接过去「た」）。',
          ],
        ],
        example: {
          jp: [
            { text: 'その' },
            { text: '本', reading: 'ほん' },
            { text: 'はまだ' },
            { text: '読', reading: 'よ' },
            { text: 'まれて', accent: 'blue' },
            { text: 'いなかった', accent: 'red' },
            { text: '。' },
          ],
          plainJp: 'その本はまだ読まれていなかった。',
          cn: '那本书当时还没有被读过。',
          note: '以后学到任何超长动词尾巴，按这 5 格从左往右拆，瞬间秒懂！',
        },
      },
    },
    {
      id: 'p5-sec-2',
      num: '02',
      title: '自动词 vs 他动词：看镜头对着谁',
      block: {
        type: 'contrast',
        lead: [
          '日语动词按需不需要动作承受对象，分成 ',
          { term: '自动词' },
          ' 和 ',
          { term: '他动词' },
          ' 两大家族：',
        ],
        columns: [
          {
            tag: '自动词（不带 を）',
            title: '事物自己发生状态 / 变化',
            accent: 'blue',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: 'が', accent: 'blue' },
              { text: '走', reading: 'はし' },
              { text: 'る。' },
            ],
            plainJp: '私が走る。マッチが燃えている。',
            cn: '我跑。（例2：火柴正在燃烧）',
            scene: '没有宾语，只描述主语自身的状态或变化',
            note: ['主语用主 ', { term: '格助词' }, '「が」标出，后面不接「を」。'],
          },
          {
            tag: '他动词（常带 を）',
            title: '人有意识地去折腾某对象',
            accent: 'red',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: 'がご' },
              { text: '飯', reading: 'はん' },
              { text: 'を', accent: 'red' },
              { text: '食', reading: 'た' },
              { text: 'べる。' },
            ],
            plainJp: '私がご飯を食べる。マッチをつける。',
            cn: '我吃饭。（例2：我把火柴点燃了）',
            scene: '有明确承受对象，强调人的意志行为',
            note: ['动作承受对象用对象 ', { term: '格助词' }, '「を」标出。'],
          },
        ],
        rule: [
          '自他动词速记倾向（有例外，但覆盖大部分常用词）：',
          { blue: 'す(他) ↔ eる(自)' },
          ' 壊す/壊れる ｜ ',
          { blue: 'eる(他) ↔ aる(自)' },
          ' 始める/始まる ｜ ',
          { blue: 'eる(他) ↔ 五段(自)' },
          ' 付ける/付く。',
        ],
      },
    },
    {
      id: 'p5-sec-3',
      num: '03',
      title: '按变形方式分三类：五段 · 一段 · 变格',
      block: {
        type: 'items',
        lead: ['铁律先记牢：现代日语里，所有动词原形（', { term: '终止形' }, '）的最后一个假名，100% 都在 ', { blue: 'ウ段（u 音）' }, '！'],
        items: [
          {
            label: '① 五段动词',
            pattern: [
              { text: '書', reading: 'か' },
              { text: 'く', accent: 'blue' },
              { text: ' · 話す · 待つ · 読む · 買う · 切る' },
            ],
            plainPattern: '書く、話す、待つ、読む、買う、切る。',
            notes: [
              [
                { term: '五段动词' },
                ' 的词尾会横跨 ',
                { blue: 'ア・イ・ウ・エ・オ' },
                ' 全部五个元音段（分布在 か・さ・た・な・ば・ま・ら・わ 八行）。',
              ],
              ['注意「わ行」（如 買う）：未然形变「買わ」（不是 × 買あ）！'],
            ],
          },
          {
            label: '② 一段动词',
            pattern: [
              { text: '見', reading: 'み' },
              { text: 'る', accent: 'blue' },
              { text: ' · ' },
              { text: '起', reading: 'お' },
              { text: 'きる', accent: 'blue' },
              { text: '（上一段）｜ ' },
              { text: '食', reading: 'た' },
              { text: 'べる', accent: 'blue' },
              { text: '（下一段）' },
            ],
            plainPattern: '見る、起きる、食べる。',
            notes: [
              [
                { term: '一段动词' },
                ' 全部以「る」结尾，且「る」前面是 ',
                { strong: 'イ段' },
                '（上一段）或 ',
                { strong: 'エ段' },
                '（下一段）。变形最省事：直接砍掉「る」往后拼！',
              ],
            ],
            warning: ['小心假一段：切る（きる）、帰る（かえる）、走る（はしる）看着像一段，其实是特殊的五段动词！'],
          },
          {
            label: '③ 变格动词',
            pattern: [
              { text: '来', reading: 'く' },
              { text: 'る', accent: 'red' },
              { text: '（カ变）　／　' },
              { text: 'する', accent: 'red' },
              { text: '（サ变）' },
            ],
            plainPattern: '来る。する。',
            notes: [
              [
                '整个现代日语 ',
                { term: '变格动词' },
                ' 就这俩特例户，单独背熟即可。「する」还能跟名词合体（勉強する、結婚する），同样按サ变变形。',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p5-sec-4',
      num: '04',
      title: '本节整理：三大动词现代活用总表',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、五段活用表（词尾跨 ア・イ・ウ・エ・オ 五段）',
            headers: ['行', '未然形(ない)', '连用形(ます)', '终止 / 连体形', '假定 / 命令形', '未然形(う)'],
            rows: [
              {
                cells: [
                  { text: 'か行', accent: 'blue', bold: true, nowrap: true },
                  { text: '書か', jp: true, nowrap: true },
                  { text: '書き', jp: true, nowrap: true },
                  { text: '書く', jp: true, bold: true, nowrap: true },
                  { text: '書け', jp: true, nowrap: true },
                  { text: '書こ', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'さ行', accent: 'blue', bold: true, nowrap: true },
                  { text: '話さ', jp: true, nowrap: true },
                  { text: '話し', jp: true, nowrap: true },
                  { text: '話す', jp: true, bold: true, nowrap: true },
                  { text: '話せ', jp: true, nowrap: true },
                  { text: '話そ', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'た行', accent: 'blue', bold: true, nowrap: true },
                  { text: '待た', jp: true, nowrap: true },
                  { text: '待ち', jp: true, nowrap: true },
                  { text: '待つ', jp: true, bold: true, nowrap: true },
                  { text: '待て', jp: true, nowrap: true },
                  { text: '待と', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: 'な / ば / ま行', accent: 'blue', bold: true, nowrap: true },
                  { text: '死な/呼ば/読ま', jp: true },
                  { text: '死に/呼び/読み', jp: true },
                  { text: '死ぬ/呼ぶ/読む', jp: true, bold: true },
                  { text: '死ね/呼べ/読め', jp: true },
                  { text: '死の/呼ぼ/読も', jp: true },
                ],
              },
              {
                cells: [
                  { text: 'ら行', accent: 'blue', bold: true, nowrap: true },
                  { text: '切ら', jp: true, nowrap: true },
                  { text: '切り', jp: true, nowrap: true },
                  { text: '切る', jp: true, bold: true, nowrap: true },
                  { text: '切れ', jp: true, nowrap: true },
                  { text: '切ろ', jp: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'わ行 ※注意', accent: 'red', bold: true, nowrap: true },
                  { text: '買わ（不是あ）', jp: true, accent: 'red', nowrap: true },
                  { text: '買い', jp: true, nowrap: true },
                  { text: '買う', jp: true, bold: true, nowrap: true },
                  { text: '買え', jp: true, nowrap: true },
                  { text: '買お', jp: true, nowrap: true },
                ],
              },
            ],
          },
          {
            heading: '二、一段活用 & 变格活用表',
            headers: ['分类', '未然形', '连用形', '终止 / 连体形', '假定形', '命令形'],
            rows: [
              {
                cells: [
                  { text: '上一段（見る）', accent: 'blue', bold: true, nowrap: true },
                  { text: '見', jp: true, nowrap: true },
                  { text: '見', jp: true, nowrap: true },
                  { text: '見る', jp: true, bold: true, nowrap: true },
                  { text: '見れ', jp: true, nowrap: true },
                  { text: '見ろ / 見よ', jp: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '下一段（食べる）', accent: 'blue', bold: true, nowrap: true },
                  { text: '食べ', jp: true, nowrap: true },
                  { text: '食べ', jp: true, nowrap: true },
                  { text: '食べる', jp: true, bold: true, nowrap: true },
                  { text: '食べれ', jp: true, nowrap: true },
                  { text: '食べろ / 食べよ', jp: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'カ变（来る）', accent: 'red', bold: true, nowrap: true },
                  { text: '来(こ)', jp: true, nowrap: true },
                  { text: '来(き)', jp: true, nowrap: true },
                  { text: '来(く)る', jp: true, bold: true, nowrap: true },
                  { text: '来(く)れ', jp: true, nowrap: true },
                  { text: '来(こ)い', jp: true, nowrap: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'サ变（する）', accent: 'red', bold: true, nowrap: true },
                  { text: 'し / せ / さ', jp: true, nowrap: true },
                  { text: 'し', jp: true, nowrap: true },
                  { text: 'する', jp: true, bold: true, nowrap: true },
                  { text: 'すれ', jp: true, nowrap: true },
                  { text: 'しろ / せよ', jp: true, nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、必记规则与复习重点',
        keyRules: [
          [
            { strong: '先背接口名再学用法：' },
            '这 6 个接口（',
            { term: '未然形' },
            '、',
            { term: '连用形' },
            '、',
            { term: '终止形' },
            '、',
            { term: '连体形' },
            '、',
            { term: '假定形' },
            '、',
            { term: '命令形' },
            '）是整个现代日语动词的通用插座，P08–P09 会逐个插上零件实战！',
          ],
          [
            { strong: '五段 vs 一段速判：' },
            '不是「る」结尾 → 100% 五段；「る」结尾看前一个音，不是 イ/エ段 → 100% 五段；是 イ/エ段 → 大多一段（背少数特例五段如 切る/帰る/走る/入る）。',
          ],
          [
            { strong: '自他动词配助词：' },
            '自动词不带「を」（私が走る），他动词常带「を」（ご飯を食べる）。',
          ],
        ],
      },
    },
  ],
  nextPreview: 'P06 · 格助词（1）：が / を / に / へ / から / まで / より',
};
