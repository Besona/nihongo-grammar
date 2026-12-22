import { LessonHandout } from '../../types';

export const LESSON_01_HANDOUT: LessonHandout = {
  part: 1,
  bvid: 'BV1hK4y1S7hz',
  title: '名词谓语句',
  jpTitle: '名詞述語文',
  intro: [
    '第 1 课专攻日语最基础的“A 是 B”句型。文中带虚线的语法术语（比如 ',
    { term: '格助词' },
    '、',
    { term: '副助词' },
    '）都可以随时悬停或点击，弹出大白话解释。',
  ],
  agenda: [
    '弄懂「A は B だ/です」的骨架，破除“は = 是”的误区',
    '掌握日常简体「だ」与万能敬体「です」的肯定、否定、疑问',
    '认识书面「である」、演讲「であります」、极敬「でございます」',
    '一招分清「は」vs「が」，以及“也”「も」的用法',
  ],
  sections: [
    {
      id: 'sec-1',
      num: '01',
      title: '基本构成：为什么「は」不是“是”？',
      block: {
        type: 'formula',
        parts: [
          { text: '名詞①', sub: '聊的主角' },
          { text: 'は', sub: '抛话题（读 wa）', accent: 'blue' },
          { text: '名詞②', sub: '贴上的标签' },
          { text: 'だ ／ です', sub: '拍板定调（≈ 是）', accent: 'red' },
        ],
        bullets: [
          [
            '名词属于 ',
            { term: '体言' },
            '，像块硬积木自己不会变形；要在句尾挂一个 ',
            { term: '断定助动词' },
            ' 才能收尾、变否定或换礼貌度。',
          ],
          [
            { blue: '「は」' },
            ' 是 ',
            { term: '副助词' },
            '（作助词读 wa），意思是“说起……嘛”，只负责抛出主角；真正说“是”的是句尾的 ',
            { red: 'だ / です' },
            '。',
          ],
        ],
        example: {
          jp: [
            { text: '私', reading: 'わたし' },
            { text: 'は', accent: 'blue' },
            { text: '学生', reading: 'がくせい' },
            { text: 'です', accent: 'red' },
            { text: '。' },
          ],
          plainJp: '私は学生です。',
          cn: '我是学生。',
          note: '直译脑回路：“说起我嘛（私は），学生（学生），礼貌地说是（です）。”',
        },
      },
    },
    {
      id: 'sec-2',
      num: '02',
      title: '简体「だ」—— 跟朋友、家人聊天',
      block: {
        type: 'items',
        items: [
          {
            label: '肯定',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'だ', accent: 'blue' },
              { text: '（＋よ / ね）', accent: 'muted' },
            ],
            plainPattern: '学生だよ。',
            notes: [
              [
                '单说「学生だ。」偏硬朗，口语常配 ',
                { term: '终助词' },
                '「よ / ね」（如 学生だよ），或干脆省略「だ」。',
              ],
            ],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は' },
                { text: '学生', reading: 'がくせい' },
                { text: 'だよ', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '私は学生だよ。',
              cn: '我是学生哦。',
            },
          },
          {
            label: '否定',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'で', accent: 'blue' },
              { text: 'は', accent: 'red' },
              { text: 'ない', accent: 'blue' },
              { text: '（口语：じゃない）', accent: 'muted' },
            ],
            plainPattern: '学生ではない。',
            notes: [
              [
                '零件拆解：',
                { strong: 'で' },
                '（だ 的 ',
                { term: '连用形' },
                '）＋ ',
                { strong: 'は' },
                '（',
                { term: '副助词' },
                '）＋ ',
                { strong: 'ない' },
                '（',
                { term: '补助形容词' },
                '）。',
              ],
              ['说快了「で＋は」糊成「じゃ」，所以口语直接说「学生じゃない」。'],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'は' },
                { text: '医者', reading: 'いしゃ' },
                { text: 'ではない', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '彼は医者ではない。',
              cn: '他不是医生。（口语：彼は医者じゃない。）',
            },
          },
          {
            label: '疑问',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: '（か）？', accent: 'red' },
            ],
            plainPattern: '学生か？',
            notes: [['熟人聊天常连「か」也省掉，直接末尾升调问「学生？↗」。']],
            warning: [
              '禁说「× 学生だか？」——「だ」拍胸脯断定，「か」拿不准发问，俩人打架不能同时出场，必须踢掉「だ」。',
            ],
          },
        ],
      },
    },
    {
      id: 'sec-3',
      num: '03',
      title: '敬体「です」—— 职场与初识，万能安全牌',
      block: {
        type: 'items',
        items: [
          {
            label: '肯定',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'です', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '学生です。',
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は' },
                { text: '中国人', reading: 'ちゅうごくじん' },
                { text: 'です', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '私は中国人です。',
              cn: '我是中国人。',
            },
          },
          {
            label: '否定',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'ではありません', accent: 'blue' },
              { text: '（口语：じゃありません / じゃないです）', accent: 'muted' },
            ],
            plainPattern: '学生ではありません。',
            notes: [
              ['客气度由高到低：ではありません ＞ じゃありません ＞ じゃないです（柔和口语）。'],
            ],
            example: {
              jp: [
                { text: '田中', reading: 'たなか' },
                { text: 'さんは' },
                { text: '会社員', reading: 'かいしゃいん' },
                { text: 'ではありません', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '田中さんは会社員ではありません。',
              cn: '田中先生不是上班族。',
            },
          },
          {
            label: '疑问',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'ですか', accent: 'blue' },
              { text: '？' },
            ],
            plainPattern: '学生ですか？',
            notes: [
              [
                '不改语序，句尾贴个 ',
                { term: '终助词' },
                '「か」即可。「です」核心表礼貌，不跟「か」冲突。',
              ],
            ],
          },
          {
            label: '二选一',
            pattern: [
              { text: '先生', reading: 'せんせい' },
              { text: 'ですか', accent: 'red' },
              { text: '、' },
              { text: '学生', reading: 'がくせい' },
              { text: 'ですか', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: '先生ですか、学生ですか。',
            notes: [
              ['不用“还是”，并列两个「〜ですか」就行；回答直接选其一（学生です），不要答「はい / いいえ」。'],
            ],
          },
        ],
      },
    },
    {
      id: 'sec-4',
      num: '04',
      title: '正式与郑重体 —— 论文、演讲与高端服务',
      block: {
        type: 'items',
        items: [
          {
            label: '书本 / 论文',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'である', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '学生である。',
            notes: [['严肃客观，常见于论文、百科、新闻评论（由 だ 的 ', { term: '连用形' }, '「で」＋「ある」拼成）。']],
            example: {
              jp: [
                { text: '東京', reading: 'とうきょう' },
                { text: 'は' },
                { text: '日本', reading: 'にほん' },
                { text: 'の' },
                { text: '首都', reading: 'しゅと' },
                { text: 'である', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '東京は日本の首都である。',
              cn: '东京是日本的首都。',
            },
          },
          {
            label: '演讲 / 宣誓',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'であります', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '学生であります。',
            notes: [['正式 + 礼貌，铿锵有力，多用于公开演讲、大会发言、宣誓。']],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は' },
                { text: '本大会', reading: 'ほんたいかい' },
                { text: 'の' },
                { text: '代表', reading: 'だいひょう' },
                { text: 'であります', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '私は本大会の代表であります。',
              cn: '我是本次大会的代表。',
            },
          },
          {
            label: 'VIP 极敬',
            pattern: [
              { text: '学生', reading: 'がくせい' },
              { text: 'でございます', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '学生でございます。',
            notes: [
              [
                '「です」的顶配礼貌版（属于 ',
                { term: '丁重语' },
                '），酒店前台、商场广播、商务接待常用。',
              ],
            ],
            example: {
              jp: [
                { text: 'こちら' },
                { text: 'は' },
                { text: '総合案内所', reading: 'そうごうあんないじょ' },
                { text: 'でございます', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'こちらは総合案内所でございます。',
              cn: '您好，这边是综合服务台。',
            },
          },
        ],
        callout: {
          kind: 'warning',
          text: [
            '省心规则：这三位都不直接变否定（绝不说 ',
            { red: '× であらない' },
            '），要说“不是”直接退回 ',
            { strong: 'ではない / ではありません' },
            '。',
          ],
        },
      },
    },
    {
      id: 'sec-5',
      num: '05',
      title: '注意 ①：「は」vs「が」—— 聚光灯打在哪？',
      block: {
        type: 'contrast',
        lead: [
          '核心差别在于一个是 ',
          { term: '副助词' },
          '，一个是 ',
          { term: '格助词' },
          '，聚光灯打在不同的位置：',
        ],
        columns: [
          {
            tag: '副助词 は（wa）',
            title: '聚光灯在后面',
            accent: 'blue',
            sentence: [
              { text: '私', reading: 'わたし' },
              { text: 'は', accent: 'blue' },
              { text: '学生', reading: 'がくせい', accent: 'blue' },
              { text: 'だ。' },
            ],
            plainJp: '私は学生だ。',
            cn: '我是【学生】。',
            scene: '回答：“你是干嘛的？”',
            note: ['「私」已是当前话题，对方想知道的是后面的身份标签。'],
          },
          {
            tag: '格助词 が（ga）',
            title: '聚光灯在前面',
            accent: 'red',
            sentence: [
              { text: '私', reading: 'わたし', accent: 'red' },
              { text: 'が', accent: 'red' },
              { text: '学生', reading: 'がくせい' },
              { text: 'だ。' },
            ],
            plainJp: '私が学生だ。',
            cn: '【我】才是学生！',
            scene: '回答：“你们谁是学生？”',
            note: ['点名指认主角，带排他味：“就是我，不是旁边那位！”'],
          },
        ],
        rule: [
          '口诀：答“A 是干嘛的？”用 ',
          { blue: 'は' },
          '；答“谁才是 B？”用 ',
          { red: 'が' },
          '。',
        ],
      },
    },
    {
      id: 'sec-6',
      num: '06',
      title: '注意 ②：副助词「も」（也）',
      block: {
        type: 'items',
        items: [
          {
            label: '顶替法则',
            pattern: [
              { text: 'N1 は N3 です。　N2 ' },
              { text: 'も', accent: 'blue' },
              { text: ' N3 です。' },
            ],
            notes: [
              [
                { term: '副助词' },
                '「も」像霸道替补队员——它一上场，原来的「は / が」必须下场让位。',
              ],
            ],
            example: {
              jp: [
                { text: '私', reading: 'わたし' },
                { text: 'は' },
                { text: '学生', reading: 'がくせい' },
                { text: 'です。' },
                { text: '彼', reading: 'かれ' },
                { text: 'も', accent: 'blue' },
                { text: '学生', reading: 'がくせい' },
                { text: 'です。' },
              ],
              plainJp: '私は学生です。彼も学生です。',
              cn: '我是学生。他也是学生。',
            },
            warning: ['一山不容二虎：禁说「× 彼はも / × 彼がも」，只能说「彼も学生です」。'],
          },
        ],
      },
    },
    {
      id: 'sec-7',
      num: '07',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、断定助动词（五档文体）',
            headers: ['语气档位', '肯定（是）', '否定（不是）', '疑问（是吗）', '适用场合'],
            rows: [
              {
                cells: [
                  { text: '简体（だ）', accent: 'blue', bold: true, nowrap: true },
                  { text: '学生だ(よ)', jp: true, speakText: '学生だよ。', nowrap: true },
                  { text: 'ではない / じゃない', jp: true },
                  { text: '学生(か)？ ※省だ', jp: true, nowrap: true },
                  { text: '朋友聊天、随笔' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '敬体（です）', accent: 'blue', bold: true, nowrap: true },
                  { text: '学生です', jp: true, speakText: '学生です。', nowrap: true },
                  { text: 'ではありません / じゃありません', jp: true },
                  { text: '学生ですか？', jp: true, nowrap: true },
                  { text: '职场、初识（万能）' },
                ],
              },
              {
                cells: [
                  { text: '正式（である）', accent: 'blue', bold: true, nowrap: true },
                  { text: '学生である', jp: true, speakText: '学生である。', nowrap: true },
                  { text: '退回 ではない', jp: true },
                  { text: '—', nowrap: true },
                  { text: '论文、新闻、百科' },
                ],
              },
              {
                cells: [
                  { text: '演讲（であります）', accent: 'blue', bold: true, nowrap: true },
                  { text: '学生であります', jp: true, speakText: '学生であります。', nowrap: true },
                  { text: '退回 ではありません', jp: true },
                  { text: '—', nowrap: true },
                  { text: '大会演讲、宣誓' },
                ],
              },
              {
                cells: [
                  { text: '极敬（でございます）', accent: 'blue', bold: true, nowrap: true },
                  { text: '学生でございます', jp: true, speakText: '学生でございます。', nowrap: true },
                  { text: '（本课不纠结）' },
                  { text: '—', nowrap: true },
                  { text: '酒店前台、广播、商务' },
                ],
              },
            ],
          },
          {
            heading: '二、本节助词分工（は / が / も / か / よ・ね）',
            headers: ['助词', '词性', '核心作用', '一句话口诀 / 避坑'],
            rows: [
              {
                cells: [
                  { text: 'は (wa)', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { rich: [{ term: '副助词' }], nowrap: true },
                  { text: '提示主题（焦点在后）', bold: true, nowrap: true },
                  { rich: ['不是“是”！用来回答“A 是干嘛的？”（如 ', { blue: '私は学生だ' }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'が (ga)', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { rich: [{ term: '格助词' }], nowrap: true },
                  { text: '提示主语（焦点在前）', bold: true, nowrap: true },
                  { rich: ['排他指认，用来回答“谁才是 B？”（如 ', { red: '私が学生だ' }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'も (mo)', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { rich: [{ term: '副助词' }], nowrap: true },
                  { text: '同类“也”', bold: true, nowrap: true },
                  { rich: ['霸道替补：直接顶替「は / が」，禁说 ', { red: '× 彼はも / × 彼がも' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: 'か (ka)', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { rich: [{ term: '终助词' }], nowrap: true },
                  { text: '句尾表疑问', bold: true, nowrap: true },
                  { rich: ['敬体「〜ですか？」；简体必须踢掉「だ」（禁说 ', { red: '× 学生だか？' }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'よ / ね', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { rich: [{ term: '终助词' }], nowrap: true },
                  { text: '缓和 / 提醒 / 认同', bold: true, nowrap: true },
                  { text: '跟在「〜だ」后让语气变自然（如「学生だよ / 学生だね」）。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、必记规则与三大避坑',
        keyRules: [
          [
            { strong: '底层骨架：' },
            '名词属 ',
            { term: '体言' },
            ' 不会变形，全靠句尾 ',
            { term: '断定助动词' },
            ' 决定肯定、否定与礼貌度。',
          ],
          [
            { strong: '否定拆解：' },
            '「ではない」= ',
            { blue: 'で' },
            '（だ 的 ',
            { term: '连用形' },
            '）＋ ',
            { red: 'は' },
            '（',
            { term: '副助词' },
            '）＋ ',
            { blue: 'ない' },
            '（',
            { term: '补助形容词' },
            '），口语连读约音成「じゃない」。',
          ],
          [
            { strong: '二选一提问：' },
            '「先生ですか、学生ですか。」不用“还是”，回答直接选一项，别答「はい / いいえ」。',
          ],
          [
            { strong: '三大禁区：' },
            { red: '× 学生だか？' },
            '（简体问句省だ）｜ ',
            { red: '× であらない' },
            '（正式/极敬不直接变否定）｜ ',
            { red: '× 彼はも' },
            '（も 直接顶替 は/が）。',
          ],
        ],
        takeaway: [
          '小剧透：过去时（だった / でした）将在 ',
          { strong: 'P04（形容动词）与 P10《时、体》' },
          ' 系统展开。',
        ],
      },
    },
  ],
  nextPreview: 'P02 · 指示代词（こそあど系列）',
};
