import { LessonHandout } from '../../types';

export const LESSON_61_HANDOUT: LessonHandout = {
  part: 61,
  bvid: 'BV1hK4y1S7hz',
  title: '语域基础概念',
  jpTitle: 'レジスターの基礎概念',
  intro: [
    '穿衣服要看场合，说日语更要看场合！为什么同样一个“明天”，有时说「あした」、有时说「あす」、见大老板还得升级成「みょうにち」？今天用现代语言学的 ',
    { term: '语域' },
    '（Register）三大维度，带你一眼看穿日语随场合“自动换装”的底层密码！',
  ],
  agenda: [
    '什么是「情景语境（状況のコンテクスト）」与语域三大坐标轴',
    '维度一「役割関係（语旨 / Tenor）」：看人下菜碟的三级换装秀',
    '维度二「伝達様式（语式 / Mode）」：随意口语 vs 正式书面',
    '维度三「活動領域（语场 / Field）」：日常生活词 vs 专业行业词',
    '本节整理：三维度全景表 + P62–P67 语域专题学习地图',
  ],
  sections: [
    {
      id: 'p61-sec-1',
      num: '01',
      title: '情景语境的三大开关：决定你该“穿什么语言外衣”',
      block: {
        type: 'formula',
        parts: [
          { text: '役割関係', sub: '人际关系 / 语旨 (Tenor)', accent: 'red' },
          { text: '伝達様式', sub: '传达方式 / 语式 (Mode)', accent: 'blue' },
          { text: '活動領域', sub: '活动领域 / 语场 (Field)', accent: 'blue' },
        ],
        bullets: [
          [
            '语言不是真空里的积木，它永远受制于「',
            { strong: '状況のコンテクスト（情景语境）' },
            '」。只要上面三个旋钮任意拧动一格，你选的词汇、读音和句尾语法就会跟着整套切换——这就是 ',
            { term: '语域' },
            '！',
          ],
          [
            '用穿搭秒懂：',
            { red: '役割関係' },
            '＝你面对谁（闺蜜还是甲方爸爸）；',
            { blue: '伝達様式' },
            '＝通过什么渠道说（发微信语音还是写官方报告）；',
            { blue: '活動領域' },
            '＝在聊什么圈子的事（日常八卦还是医院问诊）！',
          ],
        ],
        example: {
          jp: [
            { text: '状況', reading: 'じょうきょう' },
            { text: 'に' },
            { text: '合', reading: 'あ' },
            { text: 'わせて、' },
            { text: '言葉遣', reading: 'ことばづか' },
            { text: 'い', accent: 'blue' },
            { text: 'を' },
            { text: '切', reading: 'き' },
            { text: 'り' },
            { text: '替', reading: 'か' },
            { text: 'える。' },
          ],
          plainJp: '状況に合わせて、言葉遣いを切り替える。',
          cn: '根据情景语境，切换恰当的措辞与语域。',
          note: '语法没错不代表说得体——挑错语域（比如对社长用大白话、对死党用极敬语），就会瞬间社死！',
        },
      },
    },
    {
      id: 'p61-sec-2',
      num: '02',
      title: '维度一：役割関係（人际关系 / Tenor）',
      block: {
        type: 'items',
        lead: [
          '核心问题：',
          { red: '“我和听话人之间是什么上下级、亲疏远近关系？”' },
          ' 哪怕只表达同一句话——“明天发邮件”，换三个听众，整句话从头到脚连读音都变了：',
        ],
        items: [
          {
            label: '亲近关系（朋友 / 家人）',
            pattern: [
              { text: 'あした', accent: 'blue' },
              { text: '、メールを' },
              { text: '送', reading: 'おく' },
              { text: 'るね～', accent: 'blue' },
            ],
            plainPattern: 'あした、メールを送るね。',
            notes: [
              [
                '用亲切的「あした」＋ ',
                { term: '普通体' },
                '「送る」＋ 柔和的 ',
                { term: '终助词' },
                '「ね～」，像穿居家睡衣一样轻松自然。',
              ],
            ],
          },
          {
            label: '一般陌生人 / 普通同事',
            pattern: [
              { text: 'あす', accent: 'blue' },
              { text: 'メールを' },
              { text: '送', reading: 'おく' },
              { text: 'ります', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'あすメールを送ります。',
            notes: [
              [
                '换上干练的「あす」＋ ',
                { term: '丁宁体' },
                '「送ります」，礼貌得体、保持舒适社交距离。',
              ],
            ],
          },
          {
            label: '尊敬对象（客户 / 上司 / 重要人物）',
            pattern: [
              { text: 'みょうにち', accent: 'red' },
              { text: 'メールを' },
              { text: 'お' },
              { text: '送', reading: 'おく', accent: 'red' },
              { text: 'りいたします', accent: 'red' },
              { text: '。' },
            ],
            plainPattern: 'みょうにちメールをお送りいたします。',
            notes: [
              [
                '「明日」升级成庄重汉语读音「',
                { red: 'みょうにち' },
                '」，动词升级成 ',
                { term: '自谦语' },
                '＋',
                { term: '丁重语' },
                '「お送りいたします」——瞬间西装革履、诚意拉满！',
              ],
            ],
          },
        ],
        callout: {
          kind: 'info',
          text: [
            '「役割関係（语旨）」既包括把对方捧高的',
            { strong: '敬语（P62–P63）' },
            '，也包括反其道而行之的',
            { term: '负向待遇' },
            '（P64）！',
          ],
        },
      },
    },
    {
      id: 'p61-sec-3',
      num: '03',
      title: '维度二「伝達様式（Mode）」& 维度三「活動領域（Field）」',
      block: {
        type: 'contrast',
        lead: [
          '先看 ',
          { blue: '伝達様式（传达方式 / 语式 / Mode）' },
          '：同样是表达“很多人觉得现行办法不行”，私下吐槽和写进社论完全是两套语法词汇！',
        ],
        columns: [
          {
            tag: '随意口语（話し言葉）',
            title: '日常闲聊的生动大白话',
            accent: 'blue',
            sentence: [
              { text: '今', reading: 'いま' },
              { text: 'のやり' },
              { text: '方', reading: 'かた' },
              { text: 'じゃダメだって', accent: 'blue' },
              { text: '言', reading: 'い' },
              { text: 'ってる' },
              { text: '人', reading: 'ひと' },
              { text: 'が' },
              { text: '多', reading: 'おお' },
              { text: 'いよ。' },
            ],
            plainJp: '今のやり方じゃダメだって言ってる人が多いよ。',
            cn: '好多人都在说现在的做法不行哦。',
            scene: '缩略音（じゃ / だって / 言ってる）＋ 口语词（やり方 / ダメ）＋ 终助词「よ」',
            note: ['对应 P65《语域-语式（口语表达）》，听懂动漫日剧全靠它！'],
          },
          {
            tag: '正式书面（書き言葉）',
            title: '新闻社论与论文的硬核文风',
            accent: 'red',
            sentence: [
              { text: '現行', reading: 'げんこう', accent: 'red' },
              { text: 'の' },
              { text: '制度', reading: 'せいど', accent: 'red' },
              { text: 'には' },
              { text: '改革', reading: 'かいかく', accent: 'red' },
              { text: 'が' },
              { text: '必要', reading: 'ひつよう' },
              { text: 'だという' },
              { text: '意見', reading: 'いけん' },
              { text: 'が' },
              { text: '強', reading: 'つよ' },
              { text: 'い。' },
            ],
            plainJp: '現行の制度には改革が必要だという意見が強い。',
            cn: '认为现行制度亟需改革的呼声十分强烈。',
            scene: '密集使用汉语抽象名词（現行・制度・改革・意見）＋ 严谨定语句式',
            note: ['对应 P66《语域-语式（书面表达）》，考 N1 阅读和写小论文必备！'],
          },
        ],
        rule: [
          '再看维度三 ',
          { strong: '活動領域（活动领域 / 语场 / Field）' },
          '——不同行业有各自的专业黑话！例如“打嗝”在普通生活里叫「',
          { blue: 'げっぷ' },
          '」，到了医疗病历上摇身一变成专业术语「',
          { red: '曖気（あいき）' },
          '」！',
        ],
      },
    },
    {
      id: 'p61-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、情景语境（状況のコンテクスト）三要素与专题路线图',
            headers: ['日语术语', '中文 / 英文', '核心关注点', '经典范例', '对应课程'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '役割関係', jp: true, accent: 'red', bold: true, nowrap: true },
                  { text: '人际关系（语旨）\ntenor', nowrap: true },
                  { text: '说话人与听话人/对象的亲疏上下' },
                  {
                    text: 'あした送るね → あす送ります → みょうにちお送りいたします',
                    jp: true,
                    speakText: 'あした、メールを送るね。あすメールを送ります。みょうにちメールをお送りいたします。',
                  },
                  { text: 'P62–P64', bold: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '伝達様式', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '传达方式（语式）\nmode', nowrap: true },
                  { text: '随意口语 vs 正式书面渠道' },
                  {
                    text: '今のやり方じゃダメ… vs 現行の制度には改革が必要…',
                    jp: true,
                    speakText: '今のやり方じゃダメだって言ってる人が多いよ。現行の制度には改革が必要だという意見が強い。',
                  },
                  { text: 'P65–P66', bold: true, nowrap: true },
                ],
              },
              {
                cells: [
                  { text: '活動領域', jp: true, accent: 'blue', bold: true, nowrap: true },
                  { text: '活动领域（语场）\nfield', nowrap: true },
                  { text: '普通日常 vs 专业学科/行业' },
                  {
                    text: 'げっぷ（生活）vs 曖気（あいき・医疗）',
                    jp: true,
                    speakText: 'げっぷ。あいき。',
                  },
                  { text: '词汇拓展', nowrap: true },
                ],
              },
            ],
          },
        ],
        rulesHeading: '二、打开高阶地道日语的两把钥匙',
        keyRules: [
          [
            { strong: '告别“只有对错，不分场合”：' },
            '初级学的是“把句子说对”，高阶学的是“在什么 ',
            { term: '语域' },
            ' 下说什么话”——同一意思往往有亲近、礼貌、极敬、口语、书面、专业好几套平行版本！',
          ],
          [
            { strong: '后续 6 课全景剧透：' },
            'P62–P63 攻克「敬语」，P64 围观「',
            { term: '负向待遇' },
            '」，P65–P66 拆解「口语 vs 书面」，P67 还有超好玩的动漫「',
            { term: '角色语' },
            '」！',
          ],
        ],
        takeaway: ['语域地图已经点亮！下一课 P62，正式迎战日语最硬核、也最实用的大 Boss——敬语体系与尊敬语！'],
      },
    },
  ],
  nextPreview: 'P62 · 语域-语旨（敬语：敬语分类体系 + 尊敬语全解 + 特殊ラ行五段动词）',
};
