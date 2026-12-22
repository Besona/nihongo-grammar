import { LessonHandout } from '../../types';

export const LESSON_71_HANDOUT: LessonHandout = {
  part: 71,
  bvid: 'BV1hK4y1S7hz',
  title: '复合副助词-限定',
  jpTitle: '複合副助詞―限定',
  intro: [
    '初级说“只”只会一个「だけ」？今天这节限定 ',
    { term: '复合副助词' },
    ' 专题直接给你解锁 14 件 N2–N1 精准切割工具！从“偏偏那一天”的墨菲定律，到“不过如此 / 仅此而已”，再到疯狂夸人“独一无二 / 首屈一指”的王者五件套，全都是阅读和考试里的常客！',
  ],
  agenda: [
    '排他、最优与充分条件：「〜に限って」「〜に限る」「〜さえ…ば」「〜たりとも」',
    '轻描淡写 & 斩钉截铁：「〜にすぎない」「〜にほかならない」「〜だけの」「〜までだ」「〜だけだ」',
    '夸爆“独一无二”五件套：「〜ならでは」「〜にかけては」「〜あっての」「〜きっての」「〜をおいて」',
  ],
  sections: [
    {
      id: 'p71-sec-1',
      num: '01',
      title: '排他、最优与底线限定：「に限って / に限る / さえ…ば / たりとも」',
      block: {
        type: 'items',
        lead: ['先把范围死死锁死——唯独他、唯独最好、只要有这一个就够、哪怕最小一丁点都不放过：'],
        items: [
          {
            label: '〜に限って（① 唯独……绝不会　② 偏偏赶上……）',
            pattern: [{ text: '名词 ＋ に限って（源自「限る」）', accent: 'red' }],
            plainPattern: 'に限って',
            notes: [
              ['① ', { strong: '排他信任：' }, '「うちの子', { blue: 'に限って' }, '、そんなことをするはずはない」（唯独我家孩子，绝不可能干这种事）。'],
              ['② ', { strong: '墨菲定律（偏偏）：' }, '后面一般接', { red: '倒霉、消极的内容' }, '——平时好好的，偏偏关键时刻掉链子！'],
            ],
            example: {
              jp: [
                { text: '試験', reading: 'しけん' },
                { text: 'の' },
                { text: '日', reading: 'ひ' },
                { text: 'に限って', reading: 'にかぎって', accent: 'red' },
                { text: '、' },
                { text: '何故', reading: 'なぜ' },
                { text: 'かお' },
                { text: '腹', reading: 'なか' },
                { text: 'を' },
                { text: '壊', reading: 'こわ' },
                { text: 'すんだよね。' },
              ],
              plainJp: '試験の日に限って、何故かお腹を壊すんだよね。',
              cn: '偏偏一到考试那天，不知怎么就拉肚子。',
              note: '排他信任例：うちの子に限って、そんなことをするはずはない。',
            },
          },
          {
            label: '〜に限る（还是……最棒！）',
            pattern: [{ text: '名词 ／ 动词原形・ない形 ＋ に限る（源自「限る」）', accent: 'blue' }],
            plainPattern: 'に限る',
            notes: [
              ['拍胸脯安利自己', { strong: '主观认为最赞、最管用' }, '的选择！'],
              ['动词例：', { blue: '風邪のときは寝るに限る' }, '（感冒的时候还是睡觉最管用）。'],
            ],
            example: {
              jp: [
                { text: '音楽', reading: 'おんがく' },
                { text: 'はライブ' },
                { text: 'に限る', reading: 'にかぎる', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '音楽はライブに限る。',
              cn: '听音乐还是得看现场最棒！',
            },
          },
          {
            label: '〜さえ…ば（只要……就……｜充分条件）',
            pattern: [{ text: 'N / 形动「で」 / 动连用形 / 动「て」 ＋ さえ ＋ 假定形「ば」', accent: 'blue' }],
            plainPattern: 'さえ…ば',
            notes: [
              ['列出', { strong: '唯一必要的充分条件' }, '：别的都不管，只要满足这一条就万事大吉！注意四种词性的精准接续：'],
              ['① ', { strong: '名词：' }, '田中さんは', { blue: '暇さえあれば' }, '、本を読んでいます（田中只要一有空就在看书）。'],
              ['② ', { strong: '形容动词（' }, { term: '连用形' }, { strong: '用 で）：' }, 'この子が', { blue: '健康でさえいてくれれば' }, '、私は幸せです（只要这孩子健健康康的，我就幸福）。'],
              ['③ ', { strong: '动词（' }, { term: '连用形' }, { strong: '＋さえ＋すれば）：' }, '薬を', { blue: '飲みさえすれば' }, '、病気が治るというものではありません（并不是只要吃了药病就一定好）。'],
              ['④ ', { strong: '动词持续态否定（て形＋さえ＋' }, { term: '假定形' }, { strong: 'なければ）：' }, '道が', { blue: '込んでさえなければ' }, '、今頃、着いていたはずなのに（要不是路上堵着车，这会儿早该到了）。'],
            ],
            example: {
              jp: [
                { text: '田中', reading: 'たなか' },
                { text: 'さんは' },
                { text: '暇', reading: 'ひま' },
                { text: 'さえ', accent: 'blue' },
                { text: 'あれば', accent: 'blue' },
                { text: '、' },
                { text: '本', reading: 'ほん' },
                { text: 'を' },
                { text: '読', reading: 'よ' },
                { text: 'んでいます。' },
              ],
              plainJp: '田中さんは暇さえあれば、本を読んでいます。',
              cn: '田中只要一有空，就在看书。',
            },
          },
          {
            label: '〜たりとも（哪怕一丁点也……）',
            pattern: [{ text: '最小数量单位（1日・1円・1秒 等） ＋ たりとも ＋ 否定', accent: 'red' }],
            plainPattern: 'たりとも',
            notes: [
              ['前面必须是', { red: '“1”级别的最小计量单位' }, '，后面一定呼应', { red: '全面否定' }, '，语气铿锵有力、偏正式书面！'],
              ['另例：これはみんなが寄付してくれたお金だから、', { red: '1円たりとも無駄にはできない' }, '（这是大家捐的钱，哪怕 1 日元都不能浪费）。'],
            ],
            example: {
              jp: [
                { text: '試験', reading: 'しけん' },
                { text: 'まであと' },
                { text: '1週間', reading: 'いっしゅうかん' },
                { text: '。' },
                { text: '今', reading: 'いま' },
                { text: 'は' },
                { text: '一日', reading: 'いちにち' },
                { text: 'たりとも', accent: 'red' },
                { text: '無駄', reading: 'むだ' },
                { text: 'にできない。' },
              ],
              plainJp: '試験まであと1週間。今は一日たりとも無駄にできない。',
              cn: '离考试只剩一周了。现在哪怕一天都不能浪费。',
            },
          },
        ],
      },
    },
    {
      id: 'p71-sec-2',
      num: '02',
      title: '“只不过 / 无非是 / 罢了”五连辨析',
      block: {
        type: 'items',
        lead: ['这五个长得像多胞胎，但态度大相径庭——有的泼冷水“不过如此”，有的斩钉截铁“无非就是”，有的摊手“那就只能这样了”：'],
        items: [
          {
            label: '〜にすぎない（只不过……罢了）',
            pattern: [{ text: '名词 ／ 动词普通体 ＋ にすぎない（源自「過ぎる」）', accent: 'blue' }],
            plainPattern: 'にすぎない',
            notes: [
              ['字面是“没超过这个范围”，用来把一件事', { strong: '往低估、往轻说' }, '：“不过如此罢了”。'],
              ['动词例：彼のスピーチは他の人を', { blue: '真似したにすぎない' }, '（他的演讲只不过是模仿别人罢了）。'],
            ],
            example: {
              jp: [
                { text: '仕事', reading: 'しごと' },
                { text: 'は' },
                { text: '生活', reading: 'せいかつ' },
                { text: 'するための' },
                { text: '手段', reading: 'しゅだん' },
                { text: 'にすぎません', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '仕事は生活するための手段にすぎません。',
              cn: '工作只不过是为了生活的手段罢了。',
            },
          },
          {
            label: '〜にほかならない（无非就是…… / 正是因为……）',
            pattern: [{ text: '名词 ／ 理由「〜から」 ＋ にほかならない（源自「なる」｜书面语）', accent: 'red' }],
            plainPattern: 'にほかならない',
            notes: [
              ['字面是“除了它没别的”，用来', { red: '一锤定音点破本质或唯一原因' }, '（常和「単に」「〜から」搭档）。'],
              ['原因例：親が子供に厳しくするのは、子供の将来のことを', { red: '心配するからにほかならない' }, '（父母严厉无非是担心孩子未来）。'],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'が' },
                { text: '試験', reading: 'しけん' },
                { text: 'に' },
                { text: '落', reading: 'お' },
                { text: 'ちたのは、' },
                { text: '単', reading: 'たん' },
                { text: 'に' },
                { text: '勉強不足', reading: 'べんきょうぶそく' },
                { text: 'にほかならない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '彼が試験に落ちたのは、単に勉強不足にほかならない。',
              cn: '他考试落榜，无非就是学习不够罢了。',
            },
          },
          {
            label: '〜だけの（仅仅够……的）',
            pattern: [{ text: '动词原形 ＋ だけの ＋ 名词', accent: 'blue' }],
            plainPattern: 'だけの',
            notes: [
              ['作为定语修饰后面名词，限定数量或程度“仅仅刚好够做某事，一点富余都没有”。'],
            ],
            example: {
              jp: [
                { text: '今', reading: 'いま' },
                { text: 'の' },
                { text: '会社', reading: 'かいしゃ' },
                { text: 'ではギリギリ' },
                { text: '生活', reading: 'せいかつ' },
                { text: 'ができる' },
                { text: 'だけの', accent: 'blue' },
                { text: '給料', reading: 'きゅうりょう' },
                { text: 'しかもらえない。' },
              ],
              plainJp: '今の会社ではギリギリ生活ができるだけの給料しかもらえない。',
              cn: '在现在的公司，只能拿到勉强维持生活的那么点工资。',
            },
          },
          {
            label: '〜まで（のこと）だ（那就只能……罢了）',
            pattern: [{ text: '假定前提 ＋ 动词原形 ＋ まで（のこと）だ', accent: 'red' }],
            plainPattern: 'までのことだ、までだ',
            notes: [
              ['前面一般带', { strong: '假定条件（なら / たら）' }, '：既然别的路都堵死了，干脆一拍桌子“那就只能自己来 / 报警解决罢了”！自带果断摊牌感。'],
              ['另例：お金を返してくれないなら、', { red: '警察に連絡するまでだ' }, '（要是不还钱，我报警就是了）。'],
            ],
            example: {
              jp: [
                { text: '誰', reading: 'だれ' },
                { text: 'も' },
                { text: '手伝', reading: 'てつだ' },
                { text: 'ってくれないのなら、' },
                { text: '自分', reading: 'じぶん' },
                { text: '一人', reading: 'ひとり' },
                { text: 'でやる' },
                { text: 'までのことです', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '誰も手伝ってくれないのなら、自分一人でやるまでのことです。',
              cn: '既然没人愿意帮忙，那我一个人干就是了。',
            },
          },
          {
            label: '〜だけ（のこと）だ（只要……就行了 / 无非就这么回事）',
            pattern: [{ text: '普通体 ＋ だけ（のこと）だ', accent: 'blue' }],
            plainPattern: 'だけのことだ、だけだ',
            notes: [
              ['① ', { strong: '轻松解题（情感偏乐观）：' }, '解决问题方法简单唯一，和「しか〜ない」的悲观叹气正好相反！'],
              ['② ', { strong: '点破简单道理（无非是）：' }, '食べ過ぎるから太る。', { blue: 'ただそれだけのことだ' }, '（吃多了就会胖，无非就这么回事）。'],
            ],
            example: {
              jp: [
                { text: '壊', reading: 'こわ' },
                { text: 'れたら' },
                { text: '直', reading: 'なお' },
                { text: 'せばいい' },
                { text: 'だけのことだ', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '壊れたら直せばいいだけのことだ。',
              cn: '坏了修好不就行了嘛！（心态乐观豁达）',
            },
          },
        ],
      },
    },
    {
      id: 'p71-sec-3',
      num: '03',
      title: '王者专属五件套：「ならでは / にかけては / あっての / きっての / をおいて」',
      block: {
        type: 'items',
        lead: ['想用高级日语夸某人某物“独一无二、业内顶流、无可替代”，这五个就是你的彩虹屁神装：'],
        items: [
          {
            label: '〜ならでは（の）（只有……才独有的）',
            pattern: [{ text: '名词 ＋ ならでは（の ＋ 名词）', accent: 'blue' }],
            plainPattern: 'ならではの',
            notes: [
              ['强调某地、某人', { strong: '独一份儿的特色与魅力' }, '（几乎全用于积极夸赞）。'],
              ['另例：田中さんの作文は', { blue: '彼ならではの面白さ' }, 'がある（田中的作文有他独有的趣味）。'],
            ],
            example: {
              jp: [
                { text: '日本', reading: 'にほん' },
                { text: 'ならではの', accent: 'blue' },
                { text: '雰囲気', reading: 'ふんいき' },
                { text: 'を' },
                { text: '味', reading: 'あじ' },
                { text: 'わいたいなら、' },
                { text: '京都', reading: 'きょうと' },
                { text: 'に' },
                { text: '行', reading: 'い' },
                { text: 'くといいでしょう。' },
              ],
              plainJp: '日本ならではの雰囲気を味わいたいなら、京都に行くといいでしょう。',
              cn: '想体验日本独有的氛围，去京都准没错。',
            },
          },
          {
            label: '〜にかけては（论……这一块，无人能及）',
            pattern: [{ text: '专长领域（名词 / 动词＋こと） ＋ にかけては（源自「かける」）', accent: 'blue' }],
            plainPattern: 'にかけては',
            notes: [
              ['专门用来夸某人在', { strong: '特定技能或领域里鹤立鸡群' }, '——哪怕别的都拉胯，唯独这一项封神！'],
              ['另例：鈴木さんって勉強は全然できないけど、', { blue: '絵を描くことにかけては' }, '本当にすごいよね（铃木学习完全不行，但论画画那是真厉害）。'],
            ],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'はギター' },
                { text: 'にかけては', accent: 'blue' },
                { text: '誰', reading: 'だれ' },
                { text: 'よりも' },
                { text: '詳', reading: 'くわ' },
                { text: 'しい。' },
              ],
              plainJp: '私はギターにかけては誰よりも詳しい。',
              cn: '论吉他这一块，我比谁都在行。',
            },
          },
          {
            label: '〜あっての（有了……才有的｜必要条件）',
            pattern: [{ text: '名词 A ＋ あっての ＋ 名词 B（源自「ある」）', accent: 'blue' }],
            plainPattern: 'あっての',
            notes: [
              ['点明', { strong: 'A 是 B 得以成立的必要地基' }, '：没了 A，B 就是空中楼阁！'],
            ],
            example: {
              jp: [
                { text: '健康', reading: 'けんこう' },
                { text: 'あっての', accent: 'blue' },
                { text: '幸', reading: 'しあわ' },
                { text: 'せ。' },
              ],
              plainJp: '健康あっての幸せ。',
              cn: '有了健康，才有幸福。',
            },
          },
          {
            label: '〜きっての（全……首屈一指的）',
            pattern: [{ text: '团体 / 行业 / 地区 ＋ きっての ＋ 名词（源自「切る」）', accent: 'blue' }],
            plainPattern: 'きっての',
            notes: [
              ['把整个圈子横着劈到底也找不出第二个——意为', { strong: '“该领域/地区头号、顶尖的”' }, '！'],
            ],
            example: {
              jp: [
                { text: '野球界', reading: 'やきゅうかい' },
                { text: 'きっての', accent: 'blue' },
                { text: '理論家', reading: 'りろんか' },
                { text: '。' },
              ],
              plainJp: '野球界きっての理論家。',
              cn: '棒球界首屈一指的理论家。',
            },
          },
          {
            label: '〜をおいて（除了……再没别人能胜任）',
            pattern: [{ text: '名词 ＋ をおいて（他に〜ない）（源自「おく」）', accent: 'blue' }],
            plainPattern: 'をおいて',
            notes: [
              ['把这位请出局就没人能顶上——', { strong: '高度褒义' }, '，常搭配「他に（は）いない／ない」，表示“非他莫属”！'],
            ],
            example: {
              jp: [
                { text: 'チームのリーダーに' },
                { text: '相応', reading: 'ふさわ' },
                { text: 'しいのは、' },
                { text: '彼', reading: 'かれ' },
                { text: 'をおいて', accent: 'blue' },
                { text: '他', reading: 'ほか' },
                { text: 'にはいない。' },
              ],
              plainJp: 'チームのリーダーに相応しいのは、彼をおいて他にはいない。',
              cn: '适合当团队队长的，除了他再没别人了。',
            },
          },
        ],
      },
    },
    {
      id: 'p71-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、限定类 14 大复合副助词全景速查',
            headers: ['表达形式', '核心语义', '关键特征 / 接续', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜に限って', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '唯独 / 偏偏' },
                  { text: '表“偏偏”时后接消极倒霉事' },
                  { text: '試験の日に限ってお腹を壊す。', jp: true, speakText: '試験の日に限って、何故かお腹を壊すんだよね。' },
                ],
              },
              {
                cells: [
                  { text: '〜に限る', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '还是……最好' },
                  { text: '主观力荐最优选择' },
                  { text: '音楽はライブに限る。', jp: true, speakText: '音楽はライブに限る。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜さえ…ば', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '只要……就（充分条件）' },
                  { text: '形动で / 动连用+さえ+すれば / て+さえ+なければ' },
                  { text: '暇さえあれば本を読んでいます。', jp: true, speakText: '田中さんは暇さえあれば、本を読んでいます。' },
                ],
              },
              {
                cells: [
                  { text: '〜たりとも', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '哪怕一……也（不）' },
                  { text: '前接最小数量单位＋后接否定' },
                  { text: '一日たりとも無駄にできない。', jp: true, speakText: '今は一日たりとも無駄にできない。' },
                ],
              },
              {
                cells: [
                  { text: '〜にすぎない', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '只不过……罢了' },
                  { text: '往轻估、低估' },
                  { text: '手段にすぎません。', jp: true, speakText: '仕事は生活するための手段にすぎません。' },
                ],
              },
              {
                cells: [
                  { text: '〜にほかならない', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '无非就是……' },
                  { text: '书面语，一锤定音点破唯一本质/原因' },
                  { text: '単に勉強不足にほかならない。', jp: true, speakText: '彼が試験に落ちたのは、単に勉強不足にほかならない。' },
                ],
              },
              {
                cells: [
                  { text: '〜だけの', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '仅仅够……的' },
                  { text: '定语，刚好够用无富余' },
                  { text: '生活ができるだけの給料。', jp: true, speakText: '今の会社ではギリギリ生活ができるだけの給料しかもらえない。' },
                ],
              },
              {
                cells: [
                  { text: '〜まで（のこと）だ', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '只能……罢了' },
                  { text: '前多为假定，无他法时的果断摊牌' },
                  { text: '自分一人でやるまでのことです。', jp: true, speakText: '誰も手伝ってくれないのなら、自分一人でやるまでのことです。' },
                ],
              },
              {
                cells: [
                  { text: '〜だけ（のこと）だ', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '只要…就行 / 无非是' },
                  { text: '办法简单心态偏乐观（反：しか〜ない）' },
                  { text: '壊れたら直せばいいだけのことだ。', jp: true, speakText: '壊れたら直せばいいだけのことだ。' },
                ],
              },
              {
                cells: [
                  { text: '〜ならでは（の）', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '只有……才独有的' },
                  { text: '夸独一份特色魅力' },
                  { text: '日本ならではの雰囲気。', jp: true, speakText: '日本ならではの雰囲気を味わいたいなら、京都に行くといいでしょう。' },
                ],
              },
              {
                cells: [
                  { text: '〜にかけては', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '论……方面最厉害' },
                  { text: '夸专长领域鹤立鸡群' },
                  { text: 'ギターにかけては誰よりも詳しい。', jp: true, speakText: '私はギターにかけては誰よりも詳しい。' },
                ],
              },
              {
                cells: [
                  { text: '〜あっての', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '有了……才（必要条件）' },
                  { text: 'A 是 B 的必要基石' },
                  { text: '健康あっての幸せ。', jp: true, speakText: '健康あっての幸せ。' },
                ],
              },
              {
                cells: [
                  { text: '〜きっての', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '全……最优秀的' },
                  { text: '圈子/地区里首屈一指' },
                  { text: '野球界きっての理論家。', jp: true, speakText: '野球界きっての理論家。' },
                ],
              },
              {
                cells: [
                  { text: '〜をおいて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '除了……再无他人' },
                  { text: '褒义，常配「他にいない」' },
                  { text: '彼をおいて他にはいない。', jp: true, speakText: 'チームのリーダーに相応しいのは、彼をおいて他にはいない。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三组最易混拆招口诀',
        keyRules: [
          [{ strong: '「にすぎない」vs「にほかならない」：' }, '前者向下砍（只不过），后者向核心钉死（无非就是/正是因为）。'],
          [{ strong: '「までだ」vs「だけだ」：' }, '走投无路摊牌用「', { red: 'までだ' }, '」（不还钱就报警罢了）；举重若轻宽慰用「', { blue: 'だけだ' }, '」（坏了修修不就行了）。'],
          [{ strong: '充分 vs 必要：' }, '「', { blue: 'さえ…ば' }, '」是充分条件（只要有空就看书）；「', { blue: 'あっての' }, '」是必要条件（没有健康就没幸福）。'],
        ],
        takeaway: ['限定家族已全员收编！下一节 P72 切换到正好相反的“补充追加”频道（不仅……而且……、岂止……、别说……）。'],
      },
    },
  ],
  nextPreview: 'P72 · 复合副助词-补充（に限らず・に加えて・ばかりか・どころか・はおろか 等）',
};
