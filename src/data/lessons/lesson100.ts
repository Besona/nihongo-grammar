import { LessonHandout } from '../../types';

export const LESSON_100_HANDOUT: LessonHandout = {
  part: 100,
  bvid: 'BV1hK4y1S7hz',
  title: '活用总结',
  jpTitle: '現代日本語 活用総まとめ（第100課 完結編）',
  intro: [
    '恭喜你一路过关斩将，站上第 100 课的毕业巅峰！🎉 作为整套 0–N1 语法体系的“终极武器库”，今天我们把全部 ',
    { term: '用言' },
    '（',
    { term: '五段动词' },
    '・',
    { term: '一段动词' },
    '・',
    { term: '变格动词' },
    '・形容词・形容动词）、五段「て / た」音便，以及 ',
    { blue: '14 大核心助动词' },
    ' 的完整活用表一网打尽——以后随时回来翻查，一页抵千言！',
  ],
  agenda: [
    '用言终极总表（一）：五段 9 行 + 上/下一段 + カ变・サ变 动词 6 大活用形全景',
    '五段动词「て / た」音便速查卡（含唯一特例「行く → 行って / 行った」）',
    '用言终极总表（二）：形容词 & 形容动词 6 大活用形与高频特例',
    '14 大核心助动词全活用表（断定・礼貌・否定・过去・语态・希望・推量・样态传闻推定比拟）',
    '六大活用接口总控 & 助动词“四大活用家族”速记法 —— 全套 100 课毕业典礼！',
  ],
  sections: [
    {
      id: 'p100-sec-1',
      num: '01',
      title: '用言活用总表（一）：现代日语动词 6 大活用形全景',
      block: {
        type: 'table',
        table: {
          heading: '五段（全 9 行）・一段（上/下）・变格（カ/サ）动词 6 活用形完全表',
          lead: [
            '记住底层规律：五段词尾横跨「ア・イ・ウ・エ・オ」五段；一段砍掉「る」词干不动；变格全日语只此两家「来る・する」。括号内标出五段接「て・た」时的音便连用形：',
          ],
          headers: ['分类 / 行（例词）', '未然形', '连用形', '终止形', '连体形', '假定形', '命令形'],
          rows: [
            {
              cells: [
                { text: '五段・か行（書く）', bold: true, accent: 'blue', nowrap: true },
                { text: '書か / 書こ', jp: true, nowrap: true },
                { text: '書き / 書い(音便)', jp: true, nowrap: true },
                { text: '書く', jp: true, bold: true, nowrap: true },
                { text: '書く', jp: true, nowrap: true },
                { text: '書け', jp: true, nowrap: true },
                { text: '書け', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・が行（泳ぐ）', bold: true, accent: 'blue', nowrap: true },
                { text: '泳が / 泳ご', jp: true, nowrap: true },
                { text: '泳ぎ / 泳い(音便)', jp: true, nowrap: true },
                { text: '泳ぐ', jp: true, bold: true, nowrap: true },
                { text: '泳ぐ', jp: true, nowrap: true },
                { text: '泳げ', jp: true, nowrap: true },
                { text: '泳げ', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・さ行（話す）', bold: true, accent: 'blue', nowrap: true },
                { text: '話さ / 話そ', jp: true, nowrap: true },
                { text: '話し（无音便）', jp: true, nowrap: true },
                { text: '話す', jp: true, bold: true, nowrap: true },
                { text: '話す', jp: true, nowrap: true },
                { text: '話せ', jp: true, nowrap: true },
                { text: '話せ', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・た行（待つ）', bold: true, accent: 'blue', nowrap: true },
                { text: '待た / 待と', jp: true, nowrap: true },
                { text: '待ち / 待っ(音便)', jp: true, nowrap: true },
                { text: '待つ', jp: true, bold: true, nowrap: true },
                { text: '待つ', jp: true, nowrap: true },
                { text: '待て', jp: true, nowrap: true },
                { text: '待て', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・な行（死ぬ）', bold: true, accent: 'blue', nowrap: true },
                { text: '死な / 死の', jp: true, nowrap: true },
                { text: '死に / 死ん(音便)', jp: true, nowrap: true },
                { text: '死ぬ', jp: true, bold: true, nowrap: true },
                { text: '死ぬ', jp: true, nowrap: true },
                { text: '死ね', jp: true, nowrap: true },
                { text: '死ね', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・ば行（呼ぶ）', bold: true, accent: 'blue', nowrap: true },
                { text: '呼ば / 呼ぼ', jp: true, nowrap: true },
                { text: '呼び / 呼ん(音便)', jp: true, nowrap: true },
                { text: '呼ぶ', jp: true, bold: true, nowrap: true },
                { text: '呼ぶ', jp: true, nowrap: true },
                { text: '呼べ', jp: true, nowrap: true },
                { text: '呼べ', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・ま行（読む）', bold: true, accent: 'blue', nowrap: true },
                { text: '読ま / 読も', jp: true, nowrap: true },
                { text: '読み / 読ん(音便)', jp: true, nowrap: true },
                { text: '読む', jp: true, bold: true, nowrap: true },
                { text: '読む', jp: true, nowrap: true },
                { text: '読め', jp: true, nowrap: true },
                { text: '読め', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '五段・ら行（切る）', bold: true, accent: 'blue', nowrap: true },
                { text: '切ら / 切ろ', jp: true, nowrap: true },
                { text: '切り / 切っ(音便)', jp: true, nowrap: true },
                { text: '切る', jp: true, bold: true, nowrap: true },
                { text: '切る', jp: true, nowrap: true },
                { text: '切れ', jp: true, nowrap: true },
                { text: '切れ', jp: true, nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '五段・わ行（買う）※', bold: true, accent: 'red', nowrap: true },
                { text: '買わ / 買お', jp: true, accent: 'red', nowrap: true },
                { text: '買い / 買っ(音便)', jp: true, nowrap: true },
                { text: '買う', jp: true, bold: true, nowrap: true },
                { text: '買う', jp: true, nowrap: true },
                { text: '買え', jp: true, nowrap: true },
                { text: '買え', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '上一段（見る）', bold: true, nowrap: true },
                { text: '見', jp: true, nowrap: true },
                { text: '見', jp: true, nowrap: true },
                { text: '見る', jp: true, bold: true, nowrap: true },
                { text: '見る', jp: true, nowrap: true },
                { text: '見れ', jp: true, nowrap: true },
                { text: '見ろ / 見よ', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: '下一段（食べる）', bold: true, nowrap: true },
                { text: '食べ', jp: true, nowrap: true },
                { text: '食べ', jp: true, nowrap: true },
                { text: '食べる', jp: true, bold: true, nowrap: true },
                { text: '食べる', jp: true, nowrap: true },
                { text: '食べれ', jp: true, nowrap: true },
                { text: '食べろ / 食べよ', jp: true, nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'カ变（来る）', bold: true, accent: 'red', nowrap: true },
                { text: '来(こ)', jp: true, accent: 'red', nowrap: true },
                { text: '来(き)', jp: true, nowrap: true },
                { text: '来(く)る', jp: true, bold: true, nowrap: true },
                { text: '来(く)る', jp: true, nowrap: true },
                { text: '来(く)れ', jp: true, nowrap: true },
                { text: '来(こ)い', jp: true, nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'サ变（する）', bold: true, accent: 'red', nowrap: true },
                { text: 'し / せ / さ', jp: true, accent: 'red', nowrap: true },
                { text: 'し', jp: true, nowrap: true },
                { text: 'する', jp: true, bold: true, nowrap: true },
                { text: 'する', jp: true, nowrap: true },
                { text: 'すれ', jp: true, nowrap: true },
                { text: 'しろ / せよ', jp: true, nowrap: true },
              ],
            },
          ],
          note: [
            'サ变未然形三接口速记：「',
            { blue: 'し' },
            '」接 ない・よう（しない / しよう）；「',
            { blue: 'せ' },
            '」接古语否定 ぬ・ず（せぬ / せず）；「',
            { red: 'さ' },
            '」接被动/使役 れる・せる（される / させる）！',
          ],
        },
      },
    },
    {
      id: 'p100-sec-2',
      num: '02',
      title: '五段动词「て・た」音便速查卡',
      block: {
        type: 'table',
        table: {
          heading: '接续助词「て / で」与过去助动词「た / だ」音变全规律',
          lead: ['只有五段动词接「て・た」会发生音便！一段・カ变・サ变统统无音便，直接连用形＋て / た（見て・食べて・来(き)て・して）：'],
          headers: ['音便类型', '原形词尾', '变化公式', '代表变形（て形 / た形）', '备注 / 特例'],
          rows: [
            {
              cells: [
                { text: 'イ音便', bold: true, accent: 'blue', nowrap: true },
                { text: 'く / ぐ', jp: true, bold: true, nowrap: true },
                { text: 'く→いて・いた\nぐ→いで・いだ', jp: true, accent: 'blue', nowrap: true },
                { text: '書く→書いて・書いた\n泳ぐ→泳いで・泳いだ', jp: true, speakText: '書いて、書いた。泳いで、泳いだ。' },
                { text: 'ぐ 变浊音 で / だ！' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '促音便', bold: true, accent: 'red', nowrap: true },
                { text: 'う・つ・る\n（＋行く）', jp: true, bold: true, nowrap: true },
                { text: '→ って / った', jp: true, accent: 'red', nowrap: true },
                { text: '買う→買って ／ 待つ→待って\n切る→切って ／ 行く→行って', jp: true, speakText: '買って、待って、切って、行って。' },
                { text: '⚠️ 唯一大特例：行く→行って・行った！', accent: 'red', bold: true },
              ],
            },
            {
              cells: [
                { text: '拨音便', bold: true, accent: 'blue', nowrap: true },
                { text: 'ぬ・ぶ・む', jp: true, bold: true, nowrap: true },
                { text: '→ んで / んだ', jp: true, accent: 'blue', nowrap: true },
                { text: '死ぬ→死んで ／ 呼ぶ→呼んで\n読む→読んで・読んだ', jp: true, speakText: '死んで、呼んで、読んで、読んだ。' },
                { text: '全变浊音 で / だ！' },
              ],
            },
            {
              cells: [
                { text: '无音便', bold: true, nowrap: true },
                { text: 'す（及一段・变格）', jp: true, bold: true, nowrap: true },
                { text: 'す→して / した', jp: true, nowrap: true },
                { text: '話す→話して ／ 見る→見て\n来る→来(き)て ／ する→して', jp: true, speakText: '話して、見て、来て、して。' },
                { text: '原样连用形直接粘！' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p100-sec-3',
      num: '03',
      title: '用言活用总表（二）：形容词 & 形容动词 6 大活用形',
      block: {
        type: 'table',
        table: {
          heading: '形容词（い 尾）vs 形容动词（だ 尾）完整活用表',
          lead: ['两类形容性用言均无命令形（〇），各自记牢连用形的分工就绝不翻车：'],
          headers: ['分类（例词）', '未然形', '连用形', '终止形', '连体形', '假定形', '命令形'],
          rows: [
            {
              cells: [
                { text: '形容词\n（高い）', bold: true, accent: 'blue', nowrap: true },
                { text: '高かろ(う)', jp: true, nowrap: true },
                { text: '高く / 高かっ(た)', jp: true, accent: 'blue', nowrap: true },
                { text: '高い', jp: true, bold: true, nowrap: true },
                { text: '高い', jp: true, nowrap: true },
                { text: '高けれ(ば)', jp: true, nowrap: true },
                { text: '〇', nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '形容动词\n（静かだ）', bold: true, accent: 'red', nowrap: true },
                { text: '静かだろ(う)', jp: true, nowrap: true },
                { text: '静かだっ(た)\n静かで / 静かに', jp: true, accent: 'red', nowrap: true },
                { text: '静かだ', jp: true, bold: true, nowrap: true },
                { text: '静かな', jp: true, accent: 'red', nowrap: true },
                { text: '静かなら(ば)', jp: true, nowrap: true },
                { text: '〇', nowrap: true },
              ],
            },
          ],
          note: [
            '高频亮点：① 形容词「いい」活用全借「よい」（よく / よかった / よければ），接「ございます」发生ウ音便（ありがたい→ありがとうございます）；② 形容动词连用形三兄弟分工超明确：',
            { red: 'だっ' },
            ' 接 た、',
            { red: 'で' },
            ' 表中顿与接 はない、',
            { red: 'に' },
            ' 变副词修饰动词（静かに歩く）！',
          ],
        },
      },
    },
    {
      id: 'p100-sec-4',
      num: '04',
      title: '核心助动词活用表（上）：断定・礼貌・否定・过去',
      block: {
        type: 'table',
        table: {
          heading: 'だ / です / ます / ない / ぬ(ん) / た(だ) 完整 6 活用形',
          lead: ['助动词虽然跟在别人屁股后面，却自带完整变形接口——看懂这张表，P01–P99 所有的复合尾巴瞬间透明！'],
          headers: ['助动词', '接续', '未然形', '连用形', '终止 / 连体', '假定 / 命令'],
          rows: [
            {
              cells: [
                { text: 'だ（断定）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: '体言・助词' },
                { text: 'だろ(う)', jp: true, nowrap: true },
                { text: 'だっ(た)/で/(に)', jp: true },
                { text: 'だ ／ な(の)', jp: true, bold: true, nowrap: true },
                { text: 'なら(ば) ／ 〇', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: 'です（礼貌断定）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: '体言・形容词' },
                { text: 'でしょ(う)', jp: true, nowrap: true },
                { text: 'でし(た)', jp: true, nowrap: true },
                { text: 'です ／ 〇', jp: true, bold: true, nowrap: true },
                { text: '〇 ／ 〇', nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'ます（礼貌）', jp: true, bold: true, accent: 'red', nowrap: true },
                { text: '动词连用形' },
                { text: 'ませ(ん)/ましょ(う)', jp: true },
                { text: 'まし(た)', jp: true, nowrap: true },
                { text: 'ます ／ ます', jp: true, bold: true, nowrap: true },
                { text: 'ますれ(ば) ／ ませ・まし', jp: true },
              ],
            },
            {
              cells: [
                { text: 'ない（否定）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: '动词未然形(ア段)' },
                { text: 'なかろ(う)', jp: true, nowrap: true },
                { text: 'なく/なかっ(た)', jp: true },
                { text: 'ない ／ ない', jp: true, bold: true, nowrap: true },
                { text: 'なけれ(ば) ／ 〇', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: 'ぬ・ん（古语否定）', jp: true, bold: true, nowrap: true },
                { text: '未然形(サ变→せぬ)' },
                { text: '〇', nowrap: true },
                { text: 'ず', jp: true, accent: 'red', bold: true, nowrap: true },
                { text: 'ぬ・ん ／ ぬ・ん', jp: true, bold: true, nowrap: true },
                { text: 'ね(ば) ／ 〇', jp: true, accent: 'red', nowrap: true },
              ],
            },
            {
              cells: [
                { text: 'た・だ（过去完了）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: '用言连用形(音便)' },
                { text: 'たろ(う)', jp: true, nowrap: true },
                { text: '〇', nowrap: true },
                { text: 'た ／ た', jp: true, bold: true, nowrap: true },
                { text: 'たら(ば) ／ 〇', jp: true, accent: 'blue', nowrap: true },
              ],
            },
          ],
          note: [
            '联动彩蛋：发现了吗？',
            { term: '文语' },
            ' 否定「ぬ」的连用形就是「',
            { red: 'ず' },
            '（食べずに）」、假定形就是「',
            { red: 'ねば' },
            '（行かねばならぬ）」；「ます」的命令形「',
            { red: 'ませ' },
            '」就是每天听见的「いらっしゃいませ」；连体形「ます」就是 P99 学的「務めます、田中」！',
          ],
        },
      },
    },
    {
      id: 'p100-sec-5',
      num: '05',
      title: '核心助动词活用表（下）：语态・希望・推量・传闻样态比拟',
      block: {
        type: 'table',
        table: {
          heading: 'れる・られる / せる・させる / たい / う・よう / まい / そうだ / らしい / ようだ',
          lead: ['收齐剩余 8 组核心助动词——特别对比「样态 そうだ」和「传闻 そうだ」的活用空位，彻底明白为什么传闻不能修饰名词！'],
          headers: ['助动词', '接续', '未然形', '连用形', '终止 / 连体', '假定 / 命令'],
          rows: [
            {
              cells: [
                { text: 'れる / られる\n（被动可能自发尊敬）', jp: true, bold: true, accent: 'blue' },
                { text: '五・サ(さ)→れる\n一・カ→られる' },
                { text: 'れ / られ', jp: true, nowrap: true },
                { text: 'れ / られ', jp: true, nowrap: true },
                { text: 'れる / られる', jp: true, bold: true },
                { text: 'れれ・られれ ／ れろ・られろ', jp: true },
              ],
            },
            {
              cells: [
                { text: 'せる / させる\n（使役）', jp: true, bold: true, accent: 'blue' },
                { text: '五・サ(さ)→せる\n一・カ→させる' },
                { text: 'せ / させ', jp: true, nowrap: true },
                { text: 'せ / させ', jp: true, nowrap: true },
                { text: 'せる / させる', jp: true, bold: true },
                { text: 'せれ・させれ ／ せろ・させろ', jp: true },
              ],
            },
            {
              cells: [
                { text: 'たい（希望）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: '动词连用形' },
                { text: 'たかろ(う)', jp: true, nowrap: true },
                { text: 'たく/たかっ(た)', jp: true },
                { text: 'たい ／ たい', jp: true, bold: true, nowrap: true },
                { text: 'たけれ(ば) ／ 〇', jp: true, nowrap: true },
              ],
            },
            {
              cells: [
                { text: 'う / よう（意志）', jp: true, bold: true, nowrap: true },
                { text: '五(オ)→う / 他→よう' },
                { text: '〇', nowrap: true },
                { text: '〇', nowrap: true },
                { text: 'う・よう ／ 〇', jp: true, bold: true, nowrap: true },
                { text: '〇 ／ 〇', nowrap: true },
              ],
            },
            {
              cells: [
                { text: 'まい（否定推量）', jp: true, bold: true, nowrap: true },
                { text: '五段终止 / 一变未然' },
                { text: '〇', nowrap: true },
                { text: '〇', nowrap: true },
                { text: 'まい ／ 〇', jp: true, bold: true, nowrap: true },
                { text: '〇 ／ 〇', nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'そうだ（样态）', jp: true, bold: true, accent: 'red', nowrap: true },
                { text: 'V连用 / A・Na词干' },
                { text: 'そうだろ', jp: true, nowrap: true },
                { text: 'そうだっ/そうで/そうに', jp: true },
                { text: 'そうだ ／ そうな', jp: true, bold: true, accent: 'red' },
                { text: 'そうなら ／ 〇', jp: true, nowrap: true },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'そうだ（传闻）', jp: true, bold: true, accent: 'red', nowrap: true },
                { text: '用言终止形' },
                { text: '〇', nowrap: true },
                { text: 'そうで', jp: true, nowrap: true },
                { text: 'そうだ ／ 〇(禁修饰名)', jp: true, bold: true, accent: 'red' },
                { text: '〇 ／ 〇', nowrap: true },
              ],
            },
            {
              cells: [
                { text: 'らしい（推定）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: 'V・A终止 / Na・N词干' },
                { text: '〇', nowrap: true },
                { text: 'らしく/らしかっ(た)', jp: true },
                { text: 'らしい ／ らしい', jp: true, bold: true, nowrap: true },
                { text: '〇(らしけれ) ／ 〇', jp: true },
              ],
            },
            {
              cells: [
                { text: 'ようだ（比拟）', jp: true, bold: true, accent: 'blue', nowrap: true },
                { text: '用言连体 / Nの' },
                { text: 'ようだろ(う)', jp: true, nowrap: true },
                { text: 'ようだっ/ようで/ように', jp: true },
                { text: 'ようだ ／ ような', jp: true, bold: true },
                { text: 'ようなら(ば) ／ 〇', jp: true, nowrap: true },
              ],
            },
          ],
          note: [
            '一眼破案：',
            { term: '样态' },
            '「そうだ」有连体形「そうな（面白そうな本）」，',
            { term: '传闻' },
            '「そうだ」没有连体形（〇），所以绝不能说「× 面白いそうな本」；「まい」接サ变可说「すまい / するまい / しまい」，接カ变可说「こまい / くるまい」！',
          ],
        },
      },
    },
    {
      id: 'p100-sec-6',
      num: '06',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、六大活用形「接口插座」终极功能速查',
            headers: ['活用形', '核心角色比喻', '最常连接的后续零件'],
            rows: [
              {
                cells: [
                  { rich: [{ term: '未然形' }], bold: true, accent: 'blue', nowrap: true },
                  { text: '动作尚未发生 / 变身总插座' },
                  { text: 'ない・ぬ（否定）/ れる・られる（被动可能）/ せる・させる（使役）/ う・よう（意志）', jp: true },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '连用形' }], bold: true, accent: 'blue', nowrap: true },
                  { text: '万能转接头（出场率 No.1）' },
                  { text: 'ます / て・た / たい / そうだ(样态) / 复合动词 / 书面中顿 / 名词化', jp: true },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '终止形' }], bold: true, nowrap: true },
                  { text: '句号落地姿势（词典原形）' },
                  { text: '直接结句 / そうだ(传闻) / らしい / まい / から・けれど・が・と', jp: true },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '连体形' }], bold: true, nowrap: true },
                  { text: '名词头顶的修饰贴纸' },
                  { text: '直接修饰体言・形式名词（の・こと・もの・とき・ため）/ ようだ / ので・のに', jp: true },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '假定形' }], bold: true, accent: 'red', nowrap: true },
                  { text: '条件假设专属开关' },
                  { text: 'ば（書けば・食べれば・高ければ・静かならば）', jp: true },
                ],
              },
              {
                cells: [
                  { rich: [{ term: '命令形' }], bold: true, accent: 'red', nowrap: true },
                  { text: '直接下令 / 标语 / 祝愿' },
                  { text: '独立结句（書け！食べろ！来い！しろ！／ 幸せあれ！）', jp: true },
                ],
              },
            ],
          },
          {
            heading: '二、不用死背 14 张表！助动词「四大活用家族」一键归类',
            headers: ['活用家族', '成员名单', '偷懒推导口诀'],
            rows: [
              {
                cells: [
                  { text: '下一段动词型', bold: true, accent: 'blue', nowrap: true },
                  { text: 'れる・られる ／ せる・させる', jp: true, bold: true },
                  { text: '完全照抄「食べる」变形！砍掉 る 就行！' },
                ],
              },
              {
                cells: [
                  { text: '形容词型', bold: true, accent: 'blue', nowrap: true },
                  { text: 'ない ／ たい ／ らしい（※缺未然假定）', jp: true, bold: true },
                  { text: '完全照抄「高い」变形（い→く / かった / ければ）！' },
                ],
              },
              {
                cells: [
                  { text: '形容动词型', bold: true, accent: 'red', nowrap: true },
                  { text: 'だ ／ そうだ（样态・传闻残缺）／ ようだ', jp: true, bold: true },
                  { text: '完全照抄「静かだ」变形（だろ / だっ・で・に / な / なら）！' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '特殊型 & 无变化型', bold: true, nowrap: true },
                  { text: '特殊：です・ます・た・ぬ(ん)\n无变化：う・よう・まい', jp: true, bold: true },
                  { text: '全现代日语真正需要单记的助动词就这几个！' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '🎓 100 课毕业通关锦囊',
        keyRules: [
          [
            { strong: '一棵树看懂日语骨架：' },
            '词法只有 ',
            { term: '体言' },
            '（不变）与 ',
            { term: '用言' },
            '（六大活用接口），靠助词标格、靠助动词拼尾巴——记住“四大活用家族”，14 个助动词一秒全推！',
          ],
          [
            { strong: '拆长难句的终极 X 光：' },
            '先找句尾 ',
            { term: '情态' },
            ' 外衣（评价/认识/说明/传达），再剥开 ',
            { term: '形式名词' },
            ' 与 ',
            { term: '语法化' },
            ' 复合辞，最后锁定主句「は」与谓语核心——再长的 N1 长句都无处遁形！',
          ],
          [
            { strong: '告别翻译腔的灵魂开关：' },
            '牢记 ',
            { term: '视点一贯性' },
            '（日语是虫视角固定机位）、分清 ',
            { term: '语域' },
            '（口语/书面/敬语）与格助词阶层交替，你的日语就真正从“会做题”跃升为“母语级自然”！',
          ],
          [
            { strong: '语法是地图，实践才是旅程：' },
            '这张 P01–P100 的完整语法地图已经刻进你的脑海。接下来大胆去读原版小说、追生肉番剧、听新闻、开口交流吧——每当遇到拿不准的表达，随时回来翻一页就行！',
          ],
        ],
        takeaway: [
          '🎊 祝贺你走完《日语学习 0–N1 语法全掌握》全套 100 课！从第一课「私は学生だ」到第一百课现代日语活用大一统，你已经亲手拼完了整座日语语法大厦。前路生花，日本語の旅、これからも楽しんでください！🎉',
        ],
      },
    },
  ],
  nextPreview: '全套 100 课圆满完结！🎉',
};
