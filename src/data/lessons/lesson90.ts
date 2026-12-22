import { LessonHandout } from '../../types';

export const LESSON_90_HANDOUT: LessonHandout = {
  part: 90,
  bvid: 'BV1hK4y1S7hz',
  title: '其他复合表达',
  jpTitle: '他の複合表現',
  intro: [
    '欢迎来到第六阶段「高阶复合表达」的终极收官清仓战！前面按「という・て・に・と」归不了类的 24 个 N2–N1 硬核宝藏句型今天一次性打包端出——我们分成',
    { blue: '四大主题小队' },
    '（から/こと军团、让步与条件反转、极致感叹与犹疑、强硬否定与顾不上），每个 6 招，清爽秒懂！',
  ],
  agenda: [
    '小队一｜「から」与「こと」家族：「からする/ある/の」「からなる」「からといって」「からいいようなものの」「ことはならない」「こともあって」',
    '小队二｜无奈、无意与条件反转：「よりほかない」「ともなく」「ならまだしも」「たら〜たで」「たらそれまでだ」「が〜なら〜も〜だ」',
    '小队三｜反问感叹与摇摆期盼：「でなくてなんだろう」「のなんのって」「も同然」「かどうか」「のやら〜のやら」「ないものだろうか」',
    '小队四｜铁壁否定与“哪顾得上”：「ないものは〜ない」「何も〜ない」「もなんともない」「として〜ない」「どころではない」「もしない / も・やしない」',
  ],
  sections: [
    {
      id: 'p90-sec-1',
      num: '01',
      title: '小队一：「から」与「こと」复合家族（6 招）',
      block: {
        type: 'items',
        lead: [
          '盯紧前两个「から」是 ',
          { term: '格助词' },
          '，后两个「から」其实是 ',
          { term: '接续助词' },
          '——分清词性，接续一眼不出错！',
        ],
        items: [
          {
            label: '〜からする / 〜からある / 〜からの｜高达……、足足有……',
            pattern: [
              { text: '数量詞 ＋ ' },
              { text: 'からする / からある / からの', accent: 'blue' },
            ],
            plainPattern: '彼氏が百万円からする指輪をくれた。',
            notes: [
              [
                '强调数量惊人之多，三个尾巴按量词精准分工：',
                { red: 'からする' },
                '＝价格（値段）；',
                { blue: 'からある' },
                '＝距离、重量、高度、面积、大小；',
                { blue: 'からの＋N' },
                '＝人数（如 100人からの客）。',
              ],
            ],
            example: {
              jp: [
                { text: '彼氏', reading: 'かれし' },
                { text: 'が' },
                { text: '百万円', reading: 'ひゃくまんえん' },
                { text: 'からする', accent: 'blue' },
                { text: '指輪', reading: 'ゆびわ' },
                { text: 'をくれた。' },
              ],
              plainJp: '彼氏が百万円からする指輪をくれた。',
              cn: '男朋友送了我一枚高达一百万日元的戒指。',
            },
          },
          {
            label: '〜からなる｜由……组成',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'からなる', accent: 'blue' },
              { text: '（からなっている）' },
            ],
            plainPattern: 'サッカーのチームは11人のメンバーからなっている。',
            notes: [['书面说明文高频，介绍组织、书籍、委员会的构成成员。']],
            example: {
              jp: [
                { text: 'サッカーのチームは' },
                { text: '11人', reading: 'じゅういちにん' },
                { text: 'のメンバー' },
                { text: 'からなっている', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'サッカーのチームは11人のメンバーからなっている。',
              cn: '足球队由 11 名队员组成。',
            },
          },
          {
            label: '〜からといって｜虽说…… / 就算因为……（也未必）',
            pattern: [
              { text: '普通形 ＋ ' },
              { text: 'からといって', accent: 'red' },
              { text: ' 〜とは限らない / 〜わけではない' },
            ],
            plainPattern: '日本人だからといって、ちゃんと敬語が使えるとは限らない。',
            notes: [
              [
                '这里的「から」是 ',
                { term: '接续助词' },
                '（不是格助词），表原因逆接，后项几乎必配部分否定！口语高频缩略：',
                { blue: 'からと言って → からって' },
                '。',
              ],
            ],
            example: {
              jp: [
                { text: '日本人', reading: 'にほんじん' },
                { text: 'だ' },
                { text: 'からといって', accent: 'red' },
                { text: '、ちゃんと' },
                { text: '敬語', reading: 'けいご' },
                { text: 'が' },
                { text: '使', reading: 'つか' },
                { text: 'えるとは' },
                { text: '限', reading: 'かぎ' },
                { text: 'らない。' },
              ],
              plainJp: '日本人だからといって、ちゃんと敬語が使えるとは限らない。',
              cn: '虽说是日本人，也不一定就能用好敬语。',
            },
          },
          {
            label: '〜からいいようなものの｜幸亏这次……（不然可糟了）',
            pattern: [
              { text: '普通形 ＋ ' },
              { text: 'からいいようなものの', accent: 'red' },
            ],
            plainPattern: '事故にならなかったからいいようなものの、もっと注意して運転しなさい！',
            notes: [
              [
                '这里的「から」同样是 ',
                { term: '接续助词' },
                '。画面感：这次算侥幸没出大事，但行为本身非常危险，后半句常带着后怕和严厉责备！',
              ],
            ],
            example: {
              jp: [
                { text: '事故', reading: 'じこ' },
                { text: 'にならなかった' },
                { text: 'からいいようなものの', accent: 'red' },
                { text: '、もっと' },
                { text: '注意', reading: 'ちゅうい' },
                { text: 'して' },
                { text: '運転', reading: 'うんてん' },
                { text: 'しなさい！' },
              ],
              plainJp: '事故にならなかったからいいようなものの、もっと注意して運転しなさい！',
              cn: '这次没出事故算万幸了，以后开车给我多注意点！',
            },
          },
          {
            label: '〜ことはならない｜不允许……（严厉禁止）',
            pattern: [
              { text: 'V 基本形 ＋ ' },
              { text: 'ことはならない', accent: 'red' },
            ],
            plainPattern: '電車内で飲食することはならない。',
            notes: [['带有古老、严肃、条文般的强硬禁止色彩，常见于规章制度或告示。']],
            example: {
              jp: [
                { text: '電車内', reading: 'でんしゃない' },
                { text: 'で' },
                { text: '飲食', reading: 'いんしょく' },
                { text: 'する' },
                { text: 'ことはならない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '電車内で飲食することはならない。',
              cn: '电车内严禁饮食。',
            },
          },
          {
            label: '〜こともあって｜也有……的因素在内',
            pattern: [
              { text: '普通形（形動・名＋な/である）＋ ' },
              { text: 'こともあって', accent: 'blue' },
            ],
            plainPattern: '田中さんは英語と中国語ができることもあって、大きな会社に就職した。',
            notes: [['在诸多促成结果的理由中，谦虚客观地举出其中重要的一条。']],
            example: {
              jp: [
                { text: '田中', reading: 'たなか' },
                { text: 'さんは' },
                { text: '英語', reading: 'えいご' },
                { text: 'と' },
                { text: '中国語', reading: 'ちゅうごくご' },
                { text: 'ができる' },
                { text: 'こともあって', accent: 'blue' },
                { text: '、' },
                { text: '大', reading: 'おお' },
                { text: 'きな' },
                { text: '会社', reading: 'かいしゃ' },
                { text: 'に' },
                { text: '就職', reading: 'しゅうしょく' },
                { text: 'した。' },
              ],
              plainJp: '田中さんは英語と中国語ができることもあって、大きな会社に就職した。',
              cn: '也有会英语和中文的原因，田中进了家大公司工作。',
            },
          },
        ],
      },
    },
    {
      id: 'p90-sec-2',
      num: '02',
      title: '小队二：无奈、无意与条件反转（6 招）',
      block: {
        type: 'items',
        lead: ['人生不如意事十之八九：别无他法、漫不经心、姑且容忍、考上也有新烦恼、一旦败露全完蛋……全在这组！'],
        items: [
          {
            label: '〜よりほかない｜除了……别无他法',
            pattern: [
              { text: 'V 基本形 ＋ ' },
              { text: 'よりほか（は）ない', accent: 'blue' },
            ],
            plainPattern: '誰もリーダーをやりたがらないので、私がやるよりほかなかった。',
            notes: [['带着“没办法，只能认命照办”的放弃与无奈语气。']],
            example: {
              jp: [
                { text: '誰', reading: 'だれ' },
                { text: 'もリーダーをやりたがらないので、' },
                { text: '私', reading: 'わたし' },
                { text: 'がやる' },
                { text: 'よりほかなかった', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '誰もリーダーをやりたがらないので、私がやるよりほかなかった。',
              cn: '谁都不想当组长，我只好自己硬着头皮上了。',
            },
          },
          {
            label: '〜ともなく／〜ともなしに｜① 不知……　② 漫不经心地……',
            pattern: [
              { text: '疑問詞＋格助詞＋' },
              { text: 'ともなく（ともなしに）', accent: 'blue' },
              { text: '　｜　V＋' },
              { text: 'ともなく', accent: 'blue' },
              { text: '＋同一V' },
            ],
            plainPattern: 'どこからともなく、パンのいい匂いがしてきた。どこからともなしに、パンのいい匂いがしてきた。ラジオを聞くともなく聞いているうちに、寝てしまった。',
            notes: [
              [
                '① 不知从哪/不知何时（疑问代词＋格助词＋ともなく/ともなしに）：',
                { blue: 'どこからともなく（ともなしに）、パンのいい匂いがしてきた。' },
                '（不知从哪飘来了面包的香气。）',
              ],
              [
                '② 无心去做却自然在做（',
                { red: '前后重复同一动词' },
                '）：听收音机听得心不在焉，不知不觉睡着了！',
              ],
            ],
            example: {
              jp: [
                { text: 'ラジオを' },
                { text: '聞', reading: 'き', accent: 'blue' },
                { text: 'くともなく', accent: 'blue' },
                { text: '聞', reading: 'き', accent: 'blue' },
                { text: 'いているうちに、' },
                { text: '寝', reading: 'ね' },
                { text: 'てしまった。' },
              ],
              plainJp: 'ラジオを聞くともなく聞いているうちに、寝てしまった。',
              cn: '漫不经心地听着收音机，不知不觉睡着了。',
            },
          },
          {
            label: '〜ならまだしも｜……倒还情有可原，但……',
            pattern: [
              { text: 'N / 普通形 ＋ ' },
              { text: 'ならまだしも', accent: 'red' },
            ],
            plainPattern: '子供ならまだしも大人なんだから、それくらい自分でやりなさい。電車の中ではキャンディーくらいならまだしも、ハンバーガーを食べるのは止めてほしいよね。',
            notes: [
              [
                '先退一步说“换成前者勉强能忍”，紧接着猛烈吐槽后者太过分！',
              ],
              [
                '电车吐槽例：',
                { blue: '電車の中ではキャンディーくらいならまだしも、ハンバーガーを食べるのは止めてほしいよね。' },
                '（在电车里吃颗糖倒还说得过去，吃汉堡就真希望别这样了吧。）',
              ],
            ],
            example: {
              jp: [
                { text: '子供', reading: 'こども' },
                { text: 'ならまだしも', accent: 'red' },
                { text: '大人', reading: 'おとな' },
                { text: 'なんだから、それくらい' },
                { text: '自分', reading: 'じぶん' },
                { text: 'でやりなさい。' },
              ],
              plainJp: '子供ならまだしも大人なんだから、それくらい自分でやりなさい。',
              cn: '小孩子倒还罢了，你都是大人了，这点事自己做吧！',
            },
          },
          {
            label: '〜たら〜たで｜……倒是……了（但另有烦恼 / 也无所谓）',
            pattern: [
              { text: 'V たら ＋ 同一 V た ＋ で', accent: 'blue' },
            ],
            plainPattern: '大学に合格したら合格したで、何かとお金が必要になる。N1に合格できなかったらできなかったで、また次頑張ればいいよ。',
            notes: [
              [
                '一招两面看心态：① 好事成了却冒出新麻烦（',
                { blue: '大学に合格したら合格したで、何かとお金が必要になる' },
                ' 大学考上是考上了，到处都得花钱）；② 坏事发生也没啥大不了（',
                { blue: 'N1に合格できなかったらできなかったで、また次頑張ればいいよ' },
                ' 没考过就没考过，下次再努力就行啦）。',
              ],
            ],
            example: {
              jp: [
                { text: '大学', reading: 'だいがく' },
                { text: 'に' },
                { text: '合格', reading: 'ごうかく' },
                { text: 'したら', accent: 'blue' },
                { text: '合格', reading: 'ごうかく', accent: 'blue' },
                { text: 'したで', accent: 'blue' },
                { text: '、' },
                { text: '何', reading: 'なに' },
                { text: 'かとお' },
                { text: '金', reading: 'かね' },
                { text: 'が' },
                { text: '必要', reading: 'ひつよう' },
                { text: 'になる。' },
              ],
              plainJp: '大学に合格したら合格したで、何かとお金が必要になる。',
              cn: '大学考上是考上了，但方方面面都需要用钱。',
            },
          },
          {
            label: '〜たらそれまでだ｜一旦……就彻底完蛋了',
            pattern: [
              { text: 'V たら / V ば ＋ ' },
              { text: 'それまでだ', accent: 'red' },
            ],
            plainPattern: 'カンニングなんてするものではない。先生に見つかったらそれまでだ。',
            notes: [['表假定条件，用「たら」或「ば」都可以，警告前面努力一朝归零！']],
            example: {
              jp: [
                { text: 'カンニングなんてするものではない。' },
                { text: '先生', reading: 'せんせい' },
                { text: 'に' },
                { text: '見', reading: 'み' },
                { text: 'つかったら', accent: 'red' },
                { text: 'それまでだ', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'カンニングなんてするものではない。先生に見つかったらそれまでだ。',
              cn: '千万别作弊，一旦被老师发现就全完了。',
            },
          },
          {
            label: '〜が〜なら〜も〜だ｜A 不像样，B 也同样糟透了',
            pattern: [
              { text: 'A が（も）A なら、B も B だ', accent: 'red' },
            ],
            plainPattern: 'このレストランは味が味ならサービスもサービスだ。味も味ならサービスもサービスだ。',
            notes: [
              [
                '差评双暴击！把名词各重复一遍，表达对两方面都不堪入目的强烈不满与责备；前面的「が」可换成「も」：',
                { red: '味も味ならサービスもサービスだ' },
                '（味道不像样，服务也没服务）。',
              ],
            ],
            example: {
              jp: [
                { text: 'このレストランは' },
                { text: '味', reading: 'あじ', accent: 'red' },
                { text: 'が', accent: 'red' },
                { text: '味', reading: 'あじ', accent: 'red' },
                { text: 'なら', accent: 'red' },
                { text: 'サービスもサービスだ', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'このレストランは味が味ならサービスもサービスだ。',
              cn: '这家餐馆味道糟糕透顶，服务也一样稀烂。',
            },
          },
        ],
      },
    },
    {
      id: 'p90-sec-3',
      num: '03',
      title: '小队三：反问感叹与摇摆期盼（6 招）',
      block: {
        type: 'items',
        lead: ['这一组专管人类的高光情绪戏：激动反问、夸张感叹、约等于、拿捏不定以及卑微祈愿！'],
        items: [
          {
            label: '〜でなくてなんだろう｜这不是……又是什么呢！',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'でなくて', accent: 'blue' },
              { text: '何', reading: 'なん', accent: 'blue' },
              { text: 'だろう', accent: 'blue' },
            ],
            plainPattern: '友達は飛行機で隣に座った人と結婚したそうだ。これが運命でなくて何だろう。',
            notes: [['用反问实现 200% 的强烈肯定，自带演讲与偶像剧高光感！']],
            example: {
              jp: [
                { text: '友達', reading: 'ともだち' },
                { text: 'は' },
                { text: '飛行機', reading: 'ひこうき' },
                { text: 'で' },
                { text: '隣', reading: 'となり' },
                { text: 'に' },
                { text: '座', reading: 'すわ' },
                { text: 'った' },
                { text: '人', reading: 'ひと' },
                { text: 'と' },
                { text: '結婚', reading: 'けっこん' },
                { text: 'したそうだ。これが' },
                { text: '運命', reading: 'うんめい' },
                { text: 'でなくて', accent: 'blue' },
                { text: '何', reading: 'なん', accent: 'blue' },
                { text: 'だろう', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '友達は飛行機で隣に座った人と結婚したそうだ。これが運命でなくて何だろう。',
              cn: '听说朋友和飞机上坐旁边的人结婚了。这不是命运又是什么呢？',
            },
          },
          {
            label: '〜のなんのって｜简直……得不得了！',
            pattern: [
              { text: 'V・い形 ＋ ' },
              { text: 'のなんのって', accent: 'red' },
              { text: '（完整：肯定＋の＋否定＋のって）' },
            ],
            plainPattern: '息子の成長した姿を見て、感動するのしないのって、嬉しくて涙が出ました。隣の部屋の人がうるさいのなんのって、朝まで寝られなかった。',
            notes: [
              [
                '身世揭秘：完整原形是「',
                { blue: '感動するのしないのって' },
                '（感动不感动的，别提多感动了！）」，口语把后半截否定顺手替成「なん」，就成了超爽快的「',
                { red: '〜のなんのって' },
                '」！',
              ],
              [
                '完整版例句：',
                { blue: '息子の成長した姿を見て、感動するのしないのって、嬉しくて涙が出ました。' },
                '（看到儿子成长的模样，别提多感动了，高兴得眼泪都流出来了。）',
              ],
            ],
            example: {
              jp: [
                { text: '隣', reading: 'となり' },
                { text: 'の' },
                { text: '部屋', reading: 'へや' },
                { text: 'の' },
                { text: '人', reading: 'ひと' },
                { text: 'がうるさい' },
                { text: 'のなんのって', accent: 'red' },
                { text: '、' },
                { text: '朝', reading: 'あさ' },
                { text: 'まで' },
                { text: '寝', reading: 'ね' },
                { text: 'られなかった。' },
              ],
              plainJp: '隣の部屋の人がうるさいのなんのって、朝まで寝られなかった。',
              cn: '隔壁房间的人吵得要命，我直到天亮都没睡着！',
            },
          },
          {
            label: '〜も同然（どうぜん）｜几乎等于 / 跟……没两样',
            pattern: [
              { text: '普通形＋も' },
              { text: '同然', reading: 'どうぜん', accent: 'blue' },
              { text: '　｜　N（も）' },
              { text: '同然', reading: 'どうぜん', accent: 'blue' },
            ],
            plainPattern: 'まったく使わないので新品同然だ。ただ同然。',
            notes: [
              [
                '接续巧记：前面接动词、形容词等时',
                { red: '必须加「も」' },
                '；接',
                { blue: '名词时「も」可省' },
                '！',
              ],
              [
                '高频固定词：',
                { blue: 'ただ（も）同然' },
                '（便宜得跟白送一样）。',
              ],
            ],
            example: {
              jp: [
                { text: 'まったく' },
                { text: '使', reading: 'つか' },
                { text: 'わないので' },
                { text: '新品', reading: 'しんぴん' },
                { text: '（も）' },
                { text: '同然', reading: 'どうぜん', accent: 'blue' },
                { text: 'だ。' },
              ],
              plainJp: 'まったく使わないので新品も同然だ。',
              cn: '因为完全没用过，跟新品一模一样。',
            },
          },
          {
            label: '〜かどうか｜是否……',
            pattern: [
              { text: '普通形（形動・名去だ）＋ ' },
              { text: 'かどうか', accent: 'blue' },
            ],
            plainPattern: '新しいカバンを買うか買わないか、実際に見てから決めます。新しいカバンを買うかどうか、実際に見てから決めます。',
            notes: [
              [
                '等价替换：',
                { blue: '買うか買わないか' },
                ' ＝ ',
                { blue: '買うかどうか' },
                '（把正反两遍打包成清爽的「どうか」）。',
              ],
            ],
            example: {
              jp: [
                { text: '新', reading: 'あたら' },
                { text: 'しいカバンを' },
                { text: '買', reading: 'か' },
                { text: 'う' },
                { text: 'かどうか', accent: 'blue' },
                { text: '、' },
                { text: '実際', reading: 'じっさい' },
                { text: 'に' },
                { text: '見', reading: 'み' },
                { text: 'てから' },
                { text: '決', reading: 'き' },
                { text: 'めます。' },
              ],
              plainJp: '新しいカバンを買うかどうか、実際に見てから決めます。',
              cn: '要不要买新包，实际看过再决定。',
            },
          },
          {
            label: '〜のやら〜のやら｜到底是……还是……（一头雾水）',
            pattern: [
              { text: 'A ＋ ' },
              { text: 'のやら', accent: 'blue' },
              { text: ' ＋ B ＋ ' },
              { text: 'のやら', accent: 'blue' },
              { text: '（わからない）' },
            ],
            plainPattern: 'このカレーは辛すぎて、美味しいのやら美味しくないのやらわからない。彼女は電車に間に合ったのやら間に合わなかったのやら。',
            notes: [
              [
                '比「かどうか」多了浓浓的“心里没底、摸不着头脑”的感慨感；句尾常直接省略「わからない」留白叹气：',
                { blue: '彼女は電車に間に合ったのやら間に合わなかったのやら…' },
                '（也不知道她到底赶上电车没……）。',
              ],
            ],
            example: {
              jp: [
                { text: 'このカレーは' },
                { text: '辛', reading: 'から' },
                { text: 'すぎて、' },
                { text: '美味', reading: 'おい' },
                { text: 'しい' },
                { text: 'のやら', accent: 'blue' },
                { text: '美味', reading: 'おい' },
                { text: 'しくない' },
                { text: 'のやら', accent: 'blue' },
                { text: 'わからない。' },
              ],
              plainJp: 'このカレーは辛すぎて、美味しいのやら美味しくないのやらわからない。',
              cn: '这咖喱太辣了，都吃不出到底是好吃还是不好吃了。',
            },
          },
          {
            label: '〜ないものだろうか｜难道就不能……吗？（强烈愿望）',
            pattern: [
              { text: 'V ない形 ＋ ' },
              { text: 'ものだろうか', accent: 'blue' },
            ],
            plainPattern: 'もう少し安くならないものだろうか。',
            notes: [['明知道很难实现，却依然满怀期待地自言自语祈愿：“要是能……该多好啊”。']],
            example: {
              jp: [
                { text: 'もう' },
                { text: '少', reading: 'すこ' },
                { text: 'し' },
                { text: '安', reading: 'やす' },
                { text: 'くならない' },
                { text: 'ものだろうか', accent: 'blue' },
                { text: '…' },
              ],
              plainJp: 'もう少し安くならないものだろうか。',
              cn: '就不能再稍微便宜点吗……',
            },
          },
        ],
      },
    },
    {
      id: 'p90-sec-4',
      num: '04',
      title: '小队四：铁壁否定与“哪顾得上”（6 招）',
      block: {
        type: 'items',
        lead: ['最后 6 招全是带「ない」的狠角色——从嘴硬拒买、全盘否定、一点不怕，到忙得顾不上和愤愤抱怨，气场拉满！'],
        items: [
          {
            label: '〜ないものは〜ない｜不……就是不……（死活不行）',
            pattern: [
              { text: 'V ない形 ＋ ' },
              { text: 'ものは', accent: 'red' },
              { text: ' ＋ 同一 V ない形', accent: 'red' },
            ],
            plainPattern: '食べたいって言われても、買えないものは買えないよ。',
            notes: [['不容商量的强硬拒绝：“再怎么求我也没用，不行就是不行！”']],
            example: {
              jp: [
                { text: '食', reading: 'た' },
                { text: 'べたいって' },
                { text: '言', reading: 'い' },
                { text: 'われても、' },
                { text: '買', reading: 'か', accent: 'red' },
                { text: 'えないものは', accent: 'red' },
                { text: '買', reading: 'か', accent: 'red' },
                { text: 'えない', accent: 'red' },
                { text: 'よ。' },
              ],
              plainJp: '食べたいって言われても、買えないものは買えないよ。',
              cn: '就算你说想吃，买不起就是买不起啊！',
            },
          },
          {
            label: '何も〜ない｜① 什么都不　② 用不着那么……',
            pattern: [
              { text: '何', reading: 'なに', accent: 'blue' },
              { text: 'も', accent: 'blue' },
              { text: ' ＋ 〜ない' },
            ],
            plainPattern: '暗くて何も見えない。もう大人だし、何もそこまで心配する必要はないと思うよ。何もそう怒ることはないだろう。',
            notes: [
              [
                '① 基础完全否定：',
                { blue: '暗くて何も見えない…' },
                '（太暗了什么都看不见……）。',
              ],
              [
                '② 高频进阶语气＝“压根没必要那么……”（常搭 必要はない / ことはない）：',
                { red: '何もそう怒ることはないだろう。' },
                '（用不着发那么大火吧。）',
              ],
            ],
            example: {
              jp: [
                { text: 'もう' },
                { text: '大人', reading: 'おとな' },
                { text: 'だし、' },
                { text: '何', reading: 'なに', accent: 'blue' },
                { text: 'も', accent: 'blue' },
                { text: 'そこまで' },
                { text: '心配', reading: 'しんぱい' },
                { text: 'する' },
                { text: '必要', reading: 'ひつよう' },
                { text: 'はないと' },
                { text: '思', reading: 'おも' },
                { text: 'うよ。' },
              ],
              plainJp: 'もう大人だし、何もそこまで心配する必要はないと思うよ。',
              cn: '都已经是大人的年纪了，我觉得根本用不着那么担心啦。',
            },
          },
          {
            label: '〜もなんともない｜一点儿也不……（形容词限定！）',
            pattern: [
              { text: 'い形容詞（く）＋ ' },
              { text: 'もなんともない', accent: 'red' },
            ],
            plainPattern: '怖くもなんともない。痛くもなんともない。スマホなんて買いたくもなんともないよ。',
            notes: [
              [
                '嘴硬/底气十足三连：',
                { blue: '怖くもなんともない' },
                '（一点也不怕）、',
                { blue: '痛くもなんともない' },
                '（一点也不痛）、',
                { blue: '買いたくもなんともない' },
                '（一点也不想买，「〜たい」也是形容词型活用！）。',
              ],
            ],
            example: {
              jp: [
                { text: 'スマホなんて' },
                { text: '買', reading: 'か' },
                { text: 'いたく' },
                { text: 'もなんともない', accent: 'red' },
                { text: 'よ。' },
              ],
              plainJp: 'スマホなんて買いたくもなんともないよ。',
              cn: '智能手机什么的我一点儿也不想买！',
            },
            warning: ['严格限定词性：只用于「い形容词」（及 たい 等形容词型助动词）的 く形！'],
          },
          {
            label: '〜として〜ない｜连一个/两个也……没有',
            pattern: [
              { text: '数量詞（一つ・二つ等）＋ ' },
              { text: 'として', accent: 'red' },
              { text: ' 〜ない' },
            ],
            plainPattern: 'お金がなくて、おにぎり一つとして買えない。こんな素晴らしい作品はこの世に二つとしてない。',
            notes: [
              [
                '把最小单位钉死在全面否定里！名言金句：',
                { blue: 'こんな素晴らしい作品はこの世に二つとしてない。' },
                '（如此杰出的作品，这世上绝无第二个。）',
              ],
            ],
            example: {
              jp: [
                { text: 'お' },
                { text: '金', reading: 'かね' },
                { text: 'がなくて、おにぎり' },
                { text: '一', reading: 'ひと' },
                { text: 'つ' },
                { text: 'として', accent: 'red' },
                { text: '買', reading: 'か' },
                { text: 'えない。' },
              ],
              plainJp: 'お金がなくて、おにぎり一つとして買えない。',
              cn: '没钱，连一个饭团都买不起。',
            },
          },
          {
            label: '〜どころではない｜现在哪是……的时候！',
            pattern: [
              { text: 'N / V ている ＋ ' },
              { text: 'どころではない', accent: 'red' },
            ],
            plainPattern: '残業しなきゃだから、パーティーどころではないよ。残業しなきゃだから、パーティーに行っているどころではないよ。残業しなきゃだから、それどころではないよ。',
            notes: [
              [
                '三大接法全解锁：① 最常用直接接名词（',
                { blue: 'パーティーどころではない' },
                '）；② 接动词必须变',
                { red: '持续体「ている」' },
                '（',
                { red: 'パーティーに行っているどころではない' },
                '）；③ 可用指示代词一笔带过（',
                { blue: 'それどころではない' },
                ' 哪顾得上那个！）。',
              ],
            ],
            example: {
              jp: [
                { text: '残業', reading: 'ざんぎょう' },
                { text: 'しなきゃだから、パーティーに' },
                { text: '行', reading: 'い' },
                { text: 'っている', accent: 'red' },
                { text: 'どころではない', accent: 'red' },
                { text: 'よ。' },
              ],
              plainJp: '残業しなきゃだから、パーティーに行っているどころではないよ。',
              cn: '我得加班呢，哪有工夫去参加派对呀！',
            },
          },
          {
            label: '〜もしない ＆ 〜も／やしない｜连……都没 / 绝对不会 / 死活不',
            pattern: [
              { text: 'V ' },
              { text: '連用形', reading: 'れんようけい' },
              { text: ' ＋ ' },
              { text: 'もしない ／ やしない', accent: 'red' },
            ],
            plainPattern: '食べもしないで文句を言わないで！彼女はうそをつきやしないよ。何度注意しても、彼は挨拶をしやしない。',
            notes: [
              [
                '① ',
                { blue: '〜もしない' },
                '（连……都没做）：',
                { blue: 'A：これ、すごくまずそうだよ。B：食べもしないで文句を言わないで！' },
                '（连吃都没吃就别发牢骚！）',
              ],
              [
                '② ',
                { red: '〜も／やしない' },
                ' 两副面孔：表强烈断言“绝对不会”（',
                { blue: '彼女はうそをつきやしないよ' },
                ' 她绝对不会撒谎的）；或表对他人行为的强烈不满（',
                { red: '何度注意しても、彼は挨拶をしやしない' },
                ' 提醒了多少遍，他还是死活不打招呼）。',
              ],
            ],
            example: {
              jp: [
                { text: '何度', reading: 'なんど' },
                { text: '注意', reading: 'ちゅうい' },
                { text: 'しても、' },
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '挨拶', reading: 'あいさつ' },
                { text: 'を' },
                { text: 'しやしない', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '何度注意しても、彼は挨拶をしやしない。',
              cn: '提醒了无数遍，他还是死活不打招呼。',
            },
          },
        ],
      },
    },
    {
      id: 'p90-sec-5',
      num: '05',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、小队一 & 二：から・こと・条件反转（12 招速查）',
            headers: ['句型', '核心含义', '关键细节', '代表例句'],
            rows: [
              {
                cells: [
                  { text: 'からする / ある / の', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '高达……（数量多）' },
                  { text: 'する价 / ある量距 / の人' },
                  { text: '百万円からする指輪', jp: true, speakText: '彼氏が百万円からする指輪をくれた。' },
                ],
              },
              {
                cells: [
                  { text: '〜からなる', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '由……组成' },
                  { text: '说明构成成分' },
                  { text: '11人のメンバーからなっている', jp: true, speakText: 'サッカーのチームは11人のメンバーからなっている。' },
                ],
              },
              {
                cells: [
                  { text: '〜からといって', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '虽说/就算……（也未必）' },
                  { text: '接续助词から；口语 からって' },
                  { text: '日本人だからといって使えるとは限らない', jp: true, speakText: '日本人だからといって、ちゃんと敬語が使えるとは限らない。' },
                ],
              },
              {
                cells: [
                  { text: '〜からいいようなものの', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '幸亏没……（责备）' },
                  { text: '后怕提醒、接续助词から' },
                  { text: '事故にならなかったからいいようなものの', jp: true, speakText: '事故にならなかったからいいようなものの、もっと注意して運転しなさい！' },
                ],
              },
              {
                cells: [
                  { text: '〜ことはならない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '不允许……（正式禁止）' },
                  { text: '古老严肃规章口吻' },
                  { text: '電車内で飲食することはならない', jp: true, speakText: '電車内で飲食することはならない。' },
                ],
              },
              {
                cells: [
                  { text: '〜こともあって', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '也有……的原因' },
                  { text: '多理由中举其一' },
                  { text: '英語と中国語ができることもあって', jp: true, speakText: '田中さんは英語と中国語ができることもあって、大きな会社に就職した。' },
                ],
              },
              {
                cells: [
                  { text: '〜よりほかない', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '除了……别无他法' },
                  { text: '无奈放弃语气' },
                  { text: '私がやるよりほかなかった', jp: true, speakText: '誰もリーダーをやりたがらないので、私がやるよりほかなかった。' },
                ],
              },
              {
                cells: [
                  { text: '〜ともなく（なしに）', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '不知…… / 漫不经心' },
                  { text: '疑问词＋格助词；或前后同 V' },
                  { text: '聞くともなく聞いているうちに寝た', jp: true, speakText: 'ラジオを聞くともなく聞いているうちに、寝てしまった。' },
                ],
              },
              {
                cells: [
                  { text: '〜ならまだしも', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '……倒还可以，但……' },
                  { text: '退一步对比吐槽后者' },
                  { text: '子供ならまだしも大人なんだから', jp: true, speakText: '子供ならまだしも大人なんだから、それくらい自分でやりなさい。' },
                ],
              },
              {
                cells: [
                  { text: '〜たら〜たで', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '……倒是……了' },
                  { text: '仍有新麻烦 / 也没关系' },
                  { text: '合格したら合格したでお金が必要だ', jp: true, speakText: '大学に合格したら合格したで、何かとお金が必要になる。' },
                ],
              },
              {
                cells: [
                  { text: '〜たらそれまでだ', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '一旦……就全完了' },
                  { text: '用 たら 或 ば 均可' },
                  { text: '先生に見つかったらそれまでだ', jp: true, speakText: '先生に見つかったらそれまでだ。' },
                ],
              },
              {
                cells: [
                  { text: 'AがAならBもBだ', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: 'A糟B也糟（双差评）' },
                  { text: 'が 可换成 も' },
                  { text: '味が味ならサービスもサービスだ', jp: true, speakText: 'このレストランは味が味ならサービスもサービスだ。' },
                ],
              },
            ],
          },
          {
            heading: '二、小队三 & 四：感叹摇摆与铁壁否定（12 招速查）',
            headers: ['句型', '核心含义', '关键细节 / 避坑', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜でなくてなんだろう', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '不是……又是什么呢' },
                  { text: '反问表强烈肯定' },
                  { text: 'これが運命でなくて何だろう', jp: true, speakText: 'これが運命でなくて何だろう。' },
                ],
              },
              {
                cells: [
                  { text: '〜のなんのって', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '简直……得不得了' },
                  { text: '完整为 肯定の否定のって' },
                  { text: 'うるさいのなんのって寝られなかった', jp: true, speakText: '隣の部屋の人がうるさいのなんのって、朝まで寝られなかった。' },
                ],
              },
              {
                cells: [
                  { text: '〜も同然', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '跟……一模一样' },
                  { text: '名词可省 も；ただ（も）同然' },
                  { text: '新品同然だ', jp: true, speakText: 'まったく使わないので新品も同然だ。' },
                ],
              },
              {
                cells: [
                  { text: '〜かどうか', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '是否……' },
                  { text: '等价于「VかVないか」' },
                  { text: '新しいカバンを買うかどうか決めます', jp: true, speakText: '新しいカバンを買うかどうか、実際に見てから決めます。' },
                ],
              },
              {
                cells: [
                  { text: '〜のやら〜のやら', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '到底是……还是……' },
                  { text: '常省略句尾 わからない' },
                  { text: '美味しいのやら美味しくないのやら', jp: true, speakText: 'このカレーは辛すぎて、美味しいのやら美味しくないのやらわからない。' },
                ],
              },
              {
                cells: [
                  { text: '〜ないものだろうか', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '难道就不能……吗' },
                  { text: '明知难却强烈期盼' },
                  { text: 'もう少し安くならないものだろうか', jp: true, speakText: 'もう少し安くならないものだろうか。' },
                ],
              },
              {
                cells: [
                  { text: '〜ないものは〜ない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '不……就是不……' },
                  { text: '强硬绝不妥协' },
                  { text: '買えないものは買えないよ', jp: true, speakText: '食べたいって言われても、買えないものは買えないよ。' },
                ],
              },
              {
                cells: [
                  { text: '何も〜ない', jp: true, bold: true, accent: 'blue', nowrap: true },
                  { text: '① 什么都不 ② 没必要' },
                  { text: '常配 必要はない / ことはない' },
                  { text: '何もそう怒ることはないだろう', jp: true, speakText: '何もそう怒ることはないだろう。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜もなんともない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '一点儿也不……' },
                  { text: '严格限定い形容词く形！' },
                  { text: '怖くもなんともない／買いたくも…', jp: true, speakText: '怖くもなんともない。スマホなんて買いたくもなんともないよ。' },
                ],
              },
              {
                cells: [
                  { text: '〜として〜ない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '连一个/两个也……不' },
                  { text: '数量词＋として＋否定' },
                  { text: 'この世に二つとしてない', jp: true, speakText: 'こんな素晴らしい作品はこの世に二つとしてない。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜どころではない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '哪有工夫/不是……时候' },
                  { text: '接动词必用 ている；可接 それ' },
                  { text: 'パーティーに行っているどころではない', jp: true, speakText: '残業しなきゃだから、パーティーに行っているどころではないよ。' },
                ],
              },
              {
                cells: [
                  { text: '〜もしない / やしない', jp: true, bold: true, accent: 'red', nowrap: true },
                  { text: '连…都没 / 绝不 / 死活不' },
                  { text: 'V连用形＋も/や＋しない' },
                  { text: '食べもしないで文句を言わないで', jp: true, speakText: '食べもしないで文句を言わないで！何度注意しても、彼は挨拶をしやしない。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、收官必记四大技巧',
        keyRules: [
          [{ strong: '「からする・ある・の」三选一：' }, '价钱用 ', { blue: 'する' }, '、度量衡用 ', { blue: 'ある' }, '、人数用 ', { blue: 'の' }, '，一秒锁定不纠结！'],
          [{ strong: '「もなんともない」只认形容词：' }, '痛く・怖く・買いたく统统行，名词/普通动词靠边站。'],
          [{ strong: '「どころではない」接动词要拉长：' }, '名词直接贴（パーティーどころではない），动词一定要用持续体「〜ているどころではない」！'],
          [{ strong: '第六阶段完美收官：' }, '从 P70 复合副助词一路打到 P90，N2–N1 复合表达已被你彻底清空！'],
        ],
        takeaway: ['🎉 恭喜通关第六阶段！下一课正式踏入最终篇章第七阶段——先去见识超酷的「现代日语里的古语活化石」！'],
      },
    },
  ],
  nextPreview: 'P91 · 现代日语中还在使用的古语表达（进入古语活化石殿堂！）',
};
