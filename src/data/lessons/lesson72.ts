import { LessonHandout } from '../../types';

export const LESSON_72_HANDOUT: LessonHandout = {
  part: 72,
  bvid: 'BV1hK4y1S7hz',
  title: '复合副助词-补充',
  jpTitle: '複合副助詞―付け加え',
  intro: [
    '上节课刚把范围砍得死死的（限定），这节课的补充 ',
    { term: '复合副助词' },
    ' 正好反过来疯狂做加法（付け加え / 补充）！从温和的“不仅……而且……”，到火力全开的“岂止…… / 别说……连……”，再到优雅的“自不必说 / 暂且放一边”，帮你彻底告别干巴巴的「〜も〜も」！',
  ],
  agenda: [
    '正向叠加四连：「〜に限らず」「〜に加えて」「〜だけでなく / ばかりでなく / ばかりか」「〜にとどまらず」',
    '强烈递进双煞：「〜どころか（岂止/反而）」「〜はおろか（别说…连…）」',
    '铺垫与搁置四连：「〜はもちろん / はもとより」「〜は言うまでもなく」「〜はさておき」「〜はともかく（として）」',
  ],
  sections: [
    {
      id: 'p72-sec-1',
      num: '01',
      title: '正向做加法：“不仅……而且……”升级梯队',
      block: {
        type: 'items',
        lead: ['在原有基础上再往上叠 Buff，先记住这四组按范围和正式度分层的叠加神器：'],
        items: [
          {
            label: '〜に限らず（不仅限于……）',
            pattern: [{ text: '名词 ＋ に限らず（源自「限る」）', accent: 'blue' }],
            plainPattern: 'に限らず',
            notes: [
              ['一般接在', { strong: '名词' }, '后面，打破原本的圈子限制——不光 A，B 也同样适用！'],
            ],
            example: {
              jp: [
                { text: 'この' },
                { text: '映画', reading: 'えいが' },
                { text: 'は' },
                { text: '子供', reading: 'こども' },
                { text: 'に限らず', reading: 'にかぎらず', accent: 'blue' },
                { text: '、' },
                { text: '大人', reading: 'おとな' },
                { text: 'も' },
                { text: '楽', reading: 'たの' },
                { text: 'しめます。' },
              ],
              plainJp: 'この映画は子供に限らず、大人も楽しめます。',
              cn: '这部电影不仅限于孩子，大人也能看得很开心。',
            },
          },
          {
            label: '〜に加えて（……，再加上……）',
            pattern: [{ text: '名词 ＋ に加えて（源自「加える くわえる」）', accent: 'blue' }],
            plainPattern: 'に加えて',
            notes: [
              ['字面就是“往里再加一项”，常用来列举接踵而来的事项（好坏事都能叠，叠烦心事尤其有画面感）。'],
            ],
            example: {
              jp: [
                { text: '今月', reading: 'こんげつ' },
                { text: 'はテスト' },
                { text: 'に加えて', reading: 'にくわえて', accent: 'blue' },
                { text: 'レポートも' },
                { text: '出', reading: 'だ' },
                { text: 'さなければいけないので' },
                { text: '忙', reading: 'いそが' },
                { text: 'しい。' },
              ],
              plainJp: '今月はテストに加えてレポートも出さなければいけないので忙しい。',
              cn: '这个月除了考试，还得交报告，忙得不可开交。',
            },
          },
          {
            label: '〜だけでなく → 〜ばかりでなく → 〜ばかりか（正式度三连跳！）',
            pattern: [{ text: '口语「だけでなく」 → 稍书面「ばかりでなく」 → 非常书面「ばかりか」', accent: 'blue' }],
            plainPattern: 'だけでなく、ばかりでなく、ばかりか',
            notes: [
              ['① ', { strong: 'だけでなく（口语最常用）：' }, 'この映画はストーリー', { blue: 'だけでなく' }, '、音楽も最高だ（这部电影不仅剧情棒，音乐也超赞）。'],
              ['② ', { strong: 'ばかりでなく（稍书面）：' }, '生きていれば悪いこと', { blue: 'ばかりでなく' }, '、良いこともある（活着不光有坏事，也有好事）。'],
              ['③ ', { strong: 'ばかりか（非常书面）：' }, '注意 ', { red: '形容动词接「ばかり」必须用' }, { term: '连体形' }, { red: '「な」' }, '（上手なばかりか）！'],
            ],
            example: {
              jp: [
                { text: '王', reading: 'おう' },
                { text: 'さんはスポーツが' },
                { text: '上手', reading: 'じょうず' },
                { text: 'なばかりか', accent: 'blue' },
                { text: '、' },
                { text: '成績', reading: 'せいせき' },
                { text: 'も' },
                { text: '優秀', reading: 'ゆうしゅう' },
                { text: 'である。' },
              ],
              plainJp: '王さんはスポーツが上手なばかりか、成績も優秀である。',
              cn: '小王不仅体育擅长，成绩也十分优秀。',
            },
          },
          {
            label: '〜にとどまらず（不仅停留在……｜时空范围）',
            pattern: [{ text: '名词 ／ 动词原形 ＋ にとどまらず（源自「止まる」）', accent: 'blue' }],
            plainPattern: 'にとどまらず',
            notes: [
              ['比「に限らず」更有', { strong: '“冲破时间、空间或规模边界向外扩散”' }, '的动态大格局！'],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '国内', reading: 'こくない' },
                { text: 'にとどまらず', accent: 'blue' },
                { text: '、' },
                { text: '世界中', reading: 'せかいじゅう' },
                { text: 'で' },
                { text: '評価', reading: 'ひょうか' },
                { text: 'されている。' },
              ],
              plainJp: '彼は国内にとどまらず、世界中で評価されている。',
              cn: '他不仅在国内，在全世界都备受好评。',
            },
          },
        ],
      },
    },
    {
      id: 'p72-sec-2',
      num: '02',
      title: '火力升级：“岂止……”与“别说……连……”',
      block: {
        type: 'items',
        lead: ['普通的“不仅”不够带劲？想把反差拉满到“别提 A 了，实际比 A 离谱十倍！”，祭出这两大杀器：'],
        items: [
          {
            label: '〜どころか（岂止…… / 非但没……反而……）',
            pattern: [{ text: '名词 ／ 普通体 ＋ どころか', accent: 'red' }],
            plainPattern: 'どころか',
            notes: [
              ['① ', { strong: '与期待完全相反（打脸型）：' }, '本以为往 A 走，结果竟然往反方向 B 狂奔！'],
              ['② ', { strong: '远超预期（感叹意外型）：' }, 'この映画は子供向けですが、', { blue: '子供どころか大人でも感動して泣いてしまうほどの傑作だ' }, '（虽面向儿童，但岂止小孩，连大人都会感动落泪）。'],
            ],
            example: {
              jp: [
                { text: '医者', reading: 'いしゃ' },
                { text: 'に' },
                { text: '診', reading: 'み' },
                { text: 'てもらったものの、' },
                { text: '良', reading: 'よ' },
                { text: 'くなる' },
                { text: 'どころか', accent: 'red' },
                { text: '悪化', reading: 'あっか' },
                { text: 'している。' },
              ],
              plainJp: '医者に診てもらったものの、良くなるどころか悪化している。',
              cn: '虽然找医生看了，但非但没好转，反而恶化了。',
            },
          },
          {
            label: '〜はおろか（别说……，就连……也……）',
            pattern: [{ text: '名词 ＋ はおろか ＋ （更基本的事）さえ（も）〜ない', accent: 'red' }],
            plainPattern: 'はおろか',
            notes: [
              ['源自「疎かだ（おろそかだ）」，', { strong: '书面语，很少用于日常口语' }, '。'],
              ['核心方向：先举一个“较高/较奢侈的事”，再说“它就别指望了，', { red: '连最起码的底线都做不到' }, '”——后面表达负面意义，多用', { red: '否定形式' }, '。'],
            ],
            example: {
              jp: [
                { text: '休憩', reading: 'きゅうけい' },
                { text: 'はおろか', accent: 'red' },
                { text: '、トイレに' },
                { text: '行', reading: 'い' },
                { text: 'く' },
                { text: '時間', reading: 'じかん' },
                { text: 'さえも' },
                { text: '取', reading: 'と' },
                { text: 'れない。' },
              ],
              plainJp: '休憩はおろか、トイレに行く時間さえも取れない。',
              cn: '别说休息了，连上厕所的时间都挤不出来。',
            },
          },
        ],
      },
    },
    {
      id: 'p72-sec-3',
      num: '03',
      title: '“自不必说”与“暂且放一边”四件套',
      block: {
        type: 'items',
        lead: ['先把理所当然的前提一笔带过，或者把次要枝节暂时挪开，好把聚光灯留给真正想补充的重点：'],
        items: [
          {
            label: '〜はもちろん（のこと）／ 〜はもとより（……自不必说）',
            pattern: [{ text: '名词 ＋ はもちろん（のこと）［偏口语］ ／ はもとより［偏正式］', accent: 'blue' }],
            plainPattern: 'はもちろん、はもとより',
            notes: [
              ['① ', { strong: 'はもちろん（のこと）（偏口语）：' }, 'うちの旦那は', { blue: '掃除はもちろん' }, '、料理もしてくれる（我家老公打扫自不必说，连饭也会帮着做）。'],
              ['② ', { strong: 'はもとより（偏正式书面）：' }, '意思相同，放在新闻、论文里瞬间高级感拉满！'],
            ],
            example: {
              jp: [
                { text: 'インターネットがあれば、' },
                { text: '都会', reading: 'とかい' },
                { text: 'はもとより', accent: 'blue' },
                { text: '、' },
                { text: '田舎', reading: 'いなか' },
                { text: 'でも' },
                { text: '仕事', reading: 'しごと' },
                { text: 'ができる。' },
              ],
              plainJp: 'インターネットがあれば、都会はもとより、田舎でも仕事ができる。',
              cn: '只要有互联网，大城市自不必说，乡下也能办公。',
            },
          },
          {
            label: '〜は言うまでもなく（……更不用说）',
            pattern: [{ text: '名词 ＋ は言うまでもなく', accent: 'blue' }],
            plainPattern: 'は言うまでもなく',
            notes: [
              ['字面即“连说都用不着说”，和「はもちろん／はもとより」一脉相承，书面演讲、文章里超高频！'],
            ],
            example: {
              jp: [
                { text: '健康管理', reading: 'けんこうかんり' },
                { text: 'には' },
                { text: '運動', reading: 'うんどう' },
                { text: 'は言うまでもなく', reading: 'はいうまでもなく', accent: 'blue' },
                { text: '、' },
                { text: '食事', reading: 'しょくじ' },
                { text: 'も' },
                { text: '大切', reading: 'たいせつ' },
                { text: 'だ。' },
              ],
              plainJp: '健康管理には運動は言うまでもなく、食事も大切だ。',
              cn: '健康管理方面，运动自不必说，饮食也很重要。',
            },
          },
          {
            label: '〜はさておき（把……先放一边）',
            pattern: [{ text: '名词 ＋ はさておき ／ はさておいて（源自「さて置く」）', accent: 'blue' }],
            plainPattern: 'はさておき、はさておいて',
            notes: [
              ['像开会时主持人把茶杯往边上一推：“闲话少叙，先聊更要紧的主菜！”'],
            ],
            example: {
              jp: [
                { text: '冗談', reading: 'じょうだん' },
                { text: 'はさておき', accent: 'blue' },
                { text: '、そろそろ' },
                { text: '本題', reading: 'ほんだい' },
                { text: 'に' },
                { text: '入', reading: 'はい' },
                { text: 'ろう。' },
              ],
              plainJp: '冗談はさておき、そろそろ本題に入ろう。',
              cn: '玩笑先放一边，差不多该进正题了。',
            },
          },
          {
            label: '〜はともかく（として）（……暂不考虑 / 暂且不论）',
            pattern: [{ text: '名词 ＋ はともかく（として）', accent: 'blue' }],
            plainPattern: 'はともかく、はともかくとして',
            notes: [
              ['和「はさておき」是亲兄弟！细微区别：「はさておき」侧重', { strong: '顺手搁置次要事、切入更重要话题' }, '；「はともかく」侧重', { strong: '不管 A 怎么样（好坏暂不论），先重点评价 B' }, '。'],
            ],
            example: {
              jp: [
                { text: '値段', reading: 'ねだん' },
                { text: 'はともかくとして', accent: 'blue' },
                { text: '、デザインがとても' },
                { text: '気', reading: 'き' },
                { text: 'に' },
                { text: '入', reading: 'い' },
                { text: 'った。' },
              ],
              plainJp: '値段はともかくとして、デザインがとても気に入った。',
              cn: '价格暂且不论，款式我是真喜欢。',
            },
          },
        ],
      },
    },
    {
      id: 'p72-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、补充类复合副助词速查表',
            headers: ['表达形式', '核心语义', '语域 / 关键用法', '代表例句'],
            rows: [
              {
                cells: [
                  { text: '〜に限らず', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '不仅限于……' },
                  { text: '一般接名词，扩大适用群体' },
                  { text: '子供に限らず、大人も楽しめます。', jp: true, speakText: 'この映画は子供に限らず、大人も楽しめます。' },
                ],
              },
              {
                cells: [
                  { text: '〜に加えて', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '……再加上……' },
                  { text: '叠加同类事项' },
                  { text: 'テストに加えてレポートもある。', jp: true, speakText: '今月はテストに加えてレポートも出さなければいけないので忙しい。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'だけでなく / ばかりでなく / ばかりか', jp: true, accent: 'blue', bold: true },
                  { text: '不但……而且……' },
                  { text: '口语 → 稍书面 → 非常书面；形动接ばかり用「な」' },
                  { text: '上手なばかりか、成績も優秀である。', jp: true, speakText: '王さんはスポーツが上手なばかりか、成績も優秀である。' },
                ],
              },
              {
                cells: [
                  { text: '〜にとどまらず', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '不仅止步于……' },
                  { text: '突破时空/规模边界' },
                  { text: '国内にとどまらず、世界中で評価。', jp: true, speakText: '彼は国内にとどまらず、世界中で評価されている。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜どころか', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '岂止…… / 反而……' },
                  { text: '可表“与期待相反”，也可表“远超预期感叹”' },
                  { text: '良くなるどころか悪化している。', jp: true, speakText: '医者に診てもらったものの、良くなるどころか悪化している。' },
                ],
              },
              {
                cells: [
                  { text: '〜はおろか', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '别说……连……也' },
                  { text: '书面，后多接负面/否定' },
                  { text: '休憩はおろか、トイレの時間もない。', jp: true, speakText: '休憩はおろか、トイレに行く時間さえも取れない。' },
                ],
              },
              {
                cells: [
                  { text: '〜はもちろん / はもとより', jp: true, accent: 'blue', bold: true },
                  { text: '……自不必说' },
                  { text: 'もちろん偏口语；もとより偏正式' },
                  { text: '都会はもとより、田舎でも仕事ができる。', jp: true, speakText: 'インターネットがあれば、都会はもとより、田舎でも仕事ができる。' },
                ],
              },
              {
                cells: [
                  { text: '〜は言うまでもなく', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '……不必说' },
                  { text: '偏书面，前提理所当然' },
                  { text: '運動は言うまでもなく、食事も大切だ。', jp: true, speakText: '健康管理には運動は言うまでもなく、食事も大切だ。' },
                ],
              },
              {
                cells: [
                  { text: '〜はさておき', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '把……先放一边' },
                  { text: '搁置枝节切入正题' },
                  { text: '冗談はさておき、本題に入ろう。', jp: true, speakText: '冗談はさておき、そろそろ本題に入ろう。' },
                ],
              },
              {
                cells: [
                  { text: '〜はともかく（として）', jp: true, accent: 'blue', bold: true },
                  { text: '……暂不考虑' },
                  { text: '先不管 A，重点说 B' },
                  { text: '値段はともかく、デザインが気に入った。', jp: true, speakText: '値段はともかくとして、デザインがとても気に入った。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、三条秒选口诀',
        keyRules: [
          [{ strong: '语域三连跳（' }, { term: '语域' }, { strong: '）：' }, '聊天用「', { blue: 'だけでなく' }, '」，作文用「', { blue: 'ばかりでなく' }, '」，正式报告冲「', { blue: 'ばかりか' }, '」（记得形容动词要变连体形「な」）。'],
          [{ strong: '「どころか」vs「はおろか」：' }, '「', { red: 'どころか' }, '」正反两头都能炸（既能“反而恶化”也能“连大人都看哭”）；「', { red: 'はおろか' }, '」专攻书面惨状，后面常带「さえ〜ない」。'],
          [{ strong: '“自不必说”分场合：' }, '聊老公做饭用「', { blue: 'はもちろん' }, '」，谈城乡办公用「', { blue: 'はもとより' }, '」或「', { blue: 'は言うまでもなく' }, '」。'],
        ],
        takeaway: ['搞定“补充”，复合副助词四部曲就剩最后一站——下一节 P73《复合副助词-观点》，教你精准切换不同人的“观察机位”！'],
      },
    },
  ],
  nextPreview: 'P73 · 复合副助词-观点（から言うと・から見ると・からすると・からして・にしたら 等）',
};
