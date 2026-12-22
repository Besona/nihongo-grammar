import { LessonHandout } from '../../types';

export const LESSON_59_HANDOUT: LessonHandout = {
  part: 59,
  bvid: 'BV1hK4y1S7hz',
  title: '复合格助词-状况（3）',
  jpTitle: '複合格助詞「状況③」',
  intro: [
    '状况类 ',
    { term: '复合格助词' },
    ' 收官战来啦！今天先收服一句气场两米八的否定神句型「',
    { red: '〜なくして' },
    '（没有……就没有……）」，再一口气打包日语新闻和口语里天天刷屏的',
    { blue: ' 8 个「〜を○に」黄金固定搭配' },
    '——尤其是末尾那三个“轻视 / 马虎”高级难读词，一次彻底拿下！',
  ],
  agenda: [
    '状况的否定：「〜なくして」——名言金句最爱的“无 A 则无 B”',
    '「〜を○に」上篇：聚焦与时空节点（を中心に / を目前に / を境に）',
    '「〜を○に」下篇：借助、借口与轻视马虎（を頼りに / を口実に / を蔑ろに / を疎かに / を等閑に）',
    '本节整理：9 大高频表达读音 + 含义一表速查',
  ],
  sections: [
    {
      id: 'p59-sec-1',
      num: '01',
      title: '状况的否定：「〜なくして（没有……就没有……）」',
      block: {
        type: 'formula',
        parts: [
          { text: '名词', sub: '直接裸接，不加「が/は」' },
          { text: 'なくして', sub: 'ない＋する＋て', accent: 'red' },
          { text: '否定结句', sub: '后面常呼应「〜ない」', accent: 'blue' },
        ],
        bullets: [
          [
            '构成：',
            { strong: 'ない（连用形 なく）＋する＋て' },
            '。把一个必备前提直接抽空，强调“如果缺了这个条件，后面的结果绝不可能成立”！',
          ],
          [
            '最大亮点：',
            { red: '名词直接光着脚接「なくして」' },
            '（如「努力なくして」「愛なくして」），简洁铿锵，特别像格言警句或演讲金句！',
          ],
        ],
        example: {
          jp: [
            { text: '努力', reading: 'どりょく' },
            { text: 'なくして', accent: 'red' },
            { text: '、' },
            { text: '成功', reading: 'せいこう' },
            { text: 'もありません。' },
          ],
          plainJp: '努力なくして、成功もありません。',
          cn: '没有努力，也就没有成功。',
          note: '名词「努力」直接接「なくして」，节奏干脆有力，书面对仗感拉满。',
        },
      },
    },
    {
      id: 'p59-sec-2',
      num: '02',
      title: '「〜を○に」固定搭配（上）：中心、紧迫与转折分界',
      block: {
        type: 'items',
        lead: [
          '日语里有一大票词已经彻底凝固成「',
          { blue: '〜を ○ に（して / すれば）' },
          '」的高频骨架。先看这 3 个划定“重心”与“时间节点”的明星选手：',
        ],
        items: [
          {
            label: '① 〜を中心に（以……为中心）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を中心', reading: 'ちゅうしん', accent: 'blue' },
              { text: 'に（して）', accent: 'blue' },
            ],
            notes: [['把某件事或某个人物放在圆心位置，围绕它展开讨论或活动。']],
            example: {
              jp: [
                { text: '自分', reading: 'じぶん' },
                { text: 'にできること' },
                { text: 'を' },
                { text: '中心', reading: 'ちゅうしん', accent: 'blue' },
                { text: 'にして', accent: 'blue' },
                { text: '考', reading: 'かんが' },
                { text: 'えましょう。' },
              ],
              plainJp: '自分にできることを中心にして考えましょう。',
              cn: '让我们以自己力所能及的事为中心来思考吧。',
            },
          },
          {
            label: '② 〜を目前に（近在眼前 / 马上就要……）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '目前', reading: 'もくぜん', accent: 'red' },
              { text: 'に（して）', accent: 'red' },
            ],
            notes: [
              [
                '字面是“把某件大事摆在眼皮底下”，自带',
                { red: '迫在眉睫的紧张感或期待感' },
                '（如考试、比赛、发表、毕业在即）。',
              ],
            ],
            example: {
              jp: [
                { text: '会議', reading: 'かいぎ' },
                { text: 'での' },
                { text: '発表', reading: 'はっぴょう' },
                { text: 'を' },
                { text: '目前', reading: 'もくぜん', accent: 'red' },
                { text: 'にして', accent: 'red' },
                { text: '、' },
                { text: '手足', reading: 'てあし' },
                { text: 'が' },
                { text: '震', reading: 'ふる' },
                { text: 'えてきた。' },
              ],
              plainJp: '会議での発表を目前にして、手足が震えてきた。',
              cn: '眼看就要在会议上发表演讲了，手脚都不禁抖了起来。',
            },
          },
          {
            label: '③ 〜を境（さかい）に（以……为分界线）',
            pattern: [
              { text: '时间/事件 ＋ ' },
              { text: 'を' },
              { text: '境', reading: 'さかい', accent: 'blue' },
              { text: 'に（して）', accent: 'blue' },
            ],
            notes: [
              [
                '读音注意：',
                { strong: '境（さかい）' },
                '。像在时间轴上切下一道分水岭，表示“过了那个节点之后，前后判若两样”！',
              ],
            ],
            example: {
              jp: [
                { text: 'メニューを' },
                { text: '変', reading: 'か' },
                { text: 'えたあの' },
                { text: '日', reading: 'ひ' },
                { text: 'を' },
                { text: '境', reading: 'さかい', accent: 'blue' },
                { text: 'に', accent: 'blue' },
                { text: '、' },
                { text: '客層', reading: 'きゃくそう' },
                { text: 'ががらりと' },
                { text: '変', reading: 'か' },
                { text: 'わった。' },
              ],
              plainJp: 'メニューを変えたあの日を境に、客層ががらりと変わった。',
              cn: '以更换菜单的那天为分界，顾客群体彻底变了样。',
            },
          },
        ],
      },
    },
    {
      id: 'p59-sec-3',
      num: '03',
      title: '「〜を○に」固定搭配（下）：借助、借口与“轻视马虎三兄弟”',
      block: {
        type: 'items',
        lead: [
          '后 5 个全都是 N1 阅读和日剧台词里的常客，重点盯紧后三个汉字读音——考试看到别发懵！',
        ],
        items: [
          {
            label: '④ 〜を頼り（たより）に（借助…… / 依靠……）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '頼', reading: 'たよ', accent: 'blue' },
              { text: 'りに（して／すれば）', accent: 'blue' },
            ],
            notes: [['把某条微弱线索、地图或字幕当成“救命抓手/拐杖”来依靠。']],
            example: {
              jp: [
                { text: '日本', reading: 'にほん' },
                { text: 'のアニメは' },
                { text: '字幕', reading: 'じまく' },
                { text: 'を' },
                { text: '頼', reading: 'たよ', accent: 'blue' },
                { text: 'りにすれば', accent: 'blue' },
                { text: '、' },
                { text: '理解', reading: 'りかい' },
                { text: 'できます。' },
              ],
              plainJp: '日本のアニメは字幕を頼りにすれば、理解できます。',
              cn: '日本动漫只要借助字幕的话，就能看得懂。',
            },
          },
          {
            label: '⑤ 〜を口実（こうじつ）に（以……为借口）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '口実', reading: 'こうじつ', accent: 'red' },
              { text: 'に（して）', accent: 'red' },
            ],
            notes: [['拿一个冠冕堂皇的理由当幌子去摸鱼、逃避或干别的事。']],
            example: {
              jp: [
                { text: '風邪', reading: 'かぜ' },
                { text: 'を' },
                { text: '口実', reading: 'こうじつ', accent: 'red' },
                { text: 'に', accent: 'red' },
                { text: '会議', reading: 'かいぎ' },
                { text: 'をサボる。' },
              ],
              plainJp: '風邪を口実に会議をサボる。',
              cn: '拿感冒当借口翘掉会议。',
            },
          },
          {
            label: '⑥ 〜を蔑ろ（ないがしろ）にする（轻视 / 漠视）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '蔑', reading: 'ないがし', accent: 'red' },
              { text: 'ろにする', accent: 'red' },
            ],
            notes: [
              [
                '超难读音预警：',
                { red: '蔑ろ（ないがしろ）' },
                '！字面来自「無いが代（当作不存在一样）」，表示把别人的意见、人权、规定彻底当空气、不放在眼里。',
              ],
            ],
            example: {
              jp: [
                { text: '人', reading: 'ひと' },
                { text: 'の' },
                { text: '意見', reading: 'いけん' },
                { text: 'を' },
                { text: '蔑', reading: 'ないがし', accent: 'red' },
                { text: 'ろにする', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '人の意見を蔑ろにする。',
              cn: '轻视别人的意见。',
            },
          },
          {
            label: '⑦ 〜を疎か（おろそか）にする（敷衍 / 不认真对待）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '疎', reading: 'おろそ', accent: 'blue' },
              { text: 'かにする', accent: 'blue' },
            ],
            notes: [
              [
                '读音：',
                { blue: '疎か（おろそか）' },
                '。本来该用心做好的正事（学业、健康、基础训练）却马虎糊弄、草率应付。例句用 ',
                { term: '副助词' },
                '「は」把「学業」拎成主题。',
              ],
            ],
            example: {
              jp: [
                { text: '学業', reading: 'がくぎょう' },
                { text: 'は' },
                { text: '疎', reading: 'おろそ', accent: 'blue' },
                { text: 'かにしてはいけない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '学業は疎かにしてはいけない。',
              cn: '绝对不可以荒废（敷衍对待）学业。',
            },
          },
          {
            label: '⑧ 〜を等閑（なおざり）にする（敷衍塞责 / 抛诸脑后）',
            pattern: [
              { text: 'N ＋ ' },
              { text: 'を' },
              { text: '等閑', reading: 'なおざり', accent: 'blue' },
              { text: 'にする', accent: 'blue' },
            ],
            notes: [
              [
                '读音：',
                { blue: '等閑（なおざり）' },
                '（常直接写平假名「なおざり」）。意思和「疎かにする」高度相近，同样指对分内之事敷衍马虎、置之不理！',
              ],
            ],
            example: {
              jp: [
                { text: '学業', reading: 'がくぎょう' },
                { text: 'は' },
                { text: 'なおざりにしてはいけない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '学業はなおざりにしてはいけない。',
              cn: '学业可不能敷衍马虎。',
            },
          },
        ],
        callout: {
          kind: 'info',
          text: [
            '一眼分清三兄弟：',
            { red: '蔑ろ（ないがしろ）' },
            ' 偏向“不把人/意见当回事、轻蔑无视”；',
            { blue: '疎か（おろそか）' },
            ' 和 ',
            { blue: '等閑（なおざり）' },
            ' 都偏向“对正事不认真、敷衍马虎”！',
          ],
        },
      },
    },
    {
      id: 'p59-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、「なくして」与 8 大「〜を○に」固定搭配全表',
            headers: ['表达', '读音', '核心含义', '代表例句'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '〜なくして', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'なくして', jp: true, nowrap: true },
                  { text: '没有……就没有……（名词直连）' },
                  {
                    text: '努力なくして、成功もありません。',
                    jp: true,
                    speakText: '努力なくして、成功もありません。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を中心に', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'ちゅうしん', jp: true, nowrap: true },
                  { text: '以……为中心' },
                  {
                    text: '自分にできることを中心にして考えましょう。',
                    jp: true,
                    speakText: '自分にできることを中心にして考えましょう。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を目前に', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'もくぜん', jp: true, nowrap: true },
                  { text: '近在眼前、马上就要……' },
                  {
                    text: '発表を目前にして、手足が震えてきた。',
                    jp: true,
                    speakText: '会議での発表を目前にして、手足が震えてきた。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を境に', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'さかい', jp: true, nowrap: true },
                  { text: '以……为分界线' },
                  {
                    text: 'あの日を境に、客層ががらりと変わった。',
                    jp: true,
                    speakText: 'メニューを変えたあの日を境に、客層ががらりと変わった。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を頼りに', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'たより', jp: true, nowrap: true },
                  { text: '借助……、依靠……' },
                  {
                    text: '字幕を頼りにすれば、理解できます。',
                    jp: true,
                    speakText: '日本のアニメは字幕を頼りにすれば、理解できます。',
                  },
                ],
              },
              {
                cells: [
                  { text: '〜を口実に', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'こうじつ', jp: true, nowrap: true },
                  { text: '以……为借口' },
                  {
                    text: '風邪を口実に会議をサボる。',
                    jp: true,
                    speakText: '風邪を口実に会議をサボる。',
                  },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜を蔑ろにする', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: 'ないがしろ', jp: true, nowrap: true },
                  { text: '轻视、漠视' },
                  {
                    text: '人の意見を蔑ろにする。',
                    jp: true,
                    speakText: '人の意見を蔑ろにする。',
                  },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜を疎かにする', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'おろそか', jp: true, nowrap: true },
                  { text: '对……敷衍、不认真' },
                  {
                    text: '学業は疎かにしてはいけない。',
                    jp: true,
                    speakText: '学業は疎かにしてはいけない。',
                  },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '〜を等閑にする', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: 'なおざり', jp: true, nowrap: true },
                  { text: '对……马虎、置之不理' },
                  {
                    text: '学業はなおざりにしてはいけない。',
                    jp: true,
                    speakText: '学業はなおざりにしてはいけない。',
                  },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、本节记忆挂钩',
        keyRules: [
          [
            { strong: '「なくして」记结构：' },
            '来自「ない＋する＋て」，前面直接贴名词，后面几乎必配否定表达，专造“无 A 则无 B”金句。',
          ],
          [
            { strong: '三大 N1 读音雷区反复念三遍：' },
            { red: '蔑ろ（ないがしろ）' },
            ' · ',
            { blue: '疎か（おろそか）' },
            ' · ',
            { blue: '等閑（なおざり）' },
            '，听写与词汇题经常直接考假名！',
          ],
        ],
        takeaway: ['状况类全部收官！下一课 P60，我们扫尾“尚未完全语法化”的高频半固定搭配，给复合格助词大专题画上圆满句号！'],
      },
    },
  ],
  nextPreview: 'P60 · 复合格助词-其他（未完全语法化的 11 个高频项 + につき / にして）',
};
