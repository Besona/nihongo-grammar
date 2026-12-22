import { LessonHandout } from '../../types';

export const LESSON_27_HANDOUT: LessonHandout = {
  part: 27,
  bvid: 'BV1hK4y1S7hz',
  title: '形式名词「の、こと①」',
  jpTitle: '形式名詞「の・こと」①（のの用法・名詞化の使い分け）',
  intro: [
    '欢迎进入 ',
    { term: '形式名词' },
    ' 实战第一站！日语里最万能的“空壳打包盒”就是 ',
    { blue: '「の」' },
    ' 和 ',
    { red: '「こと」' },
    '：一个自带“现场画面感与情绪滤镜”，一个偏爱“抽象概念与固定规则”。本节先吃透「の」的全部用法，再彻底分清「の vs こと」的边界！',
  ],
  agenda: [
    '「の」的替身技能：指代前文事物，省掉啰嗦重复的名词',
    '万能说明尾巴「〜のだ（〜んだ）」：强调、确信、承上启下，以及千万别乱用的雷区',
    '原因升级：「〜から」vs「〜のだから（〜んだから）」的潜台词差异',
    '动词名词化巅峰对决：「の」vs「こと」何时能互换、何时必须站队？',
  ],
  sections: [
    {
      id: 'p27-sec-1',
      num: '01',
      title: '「の」的本体技能：替身指代 & 说明尾巴「〜のだ（んだ）」',
      block: {
        type: 'items',
        lead: [
          '「の」不仅能替前文的名词“站岗”，接在句子末尾变身「',
          { blue: '〜のだ（口语：〜んだ）' },
          '」后，更是日语 ',
          { term: '说明情态' },
          ' 的头号担当：',
        ],
        items: [
          {
            label: '① 指代前文事物（省去重复名词）',
            pattern: [
              { text: '青', reading: 'あお' },
              { text: 'いの', accent: 'blue' },
              { text: 'は' },
              { text: '私', reading: 'わたし' },
              { text: 'の', accent: 'blue' },
              { text: 'です' },
            ],
            plainPattern: '黒いカバンは佐藤さんのですが、青いのは私のです。',
            notes: [
              ['相当于中文的“蓝色的（那个）”“我的（那个）”，直接把前文出现过的「カバン」打包吞掉，干脆利落！'],
            ],
            example: {
              jp: [
                { text: '黒', reading: 'くろ' },
                { text: 'いカバンは' },
                { text: '佐藤', reading: 'さとう' },
                { text: 'さんのですが、' },
                { text: '青', reading: 'あお' },
                { text: 'いの', accent: 'blue' },
                { text: 'は' },
                { text: '私', reading: 'わたし' },
                { text: 'の', accent: 'blue' },
                { text: 'です。' },
              ],
              plainJp: '黒いカバンは佐藤さんのですが、青いのは私のです。',
              cn: '黑色的包是佐藤的，蓝色的是我的。',
            },
          },
          {
            label: '② 〜のだ（〜んだ）：加强语气 / 解释说明',
            pattern: [
              { text: '普通体（N/ナ形＋な）＋ ' },
              { text: 'のだ／んだ', accent: 'blue' },
            ],
            plainPattern: '私はバスで来たのです。どうして遅れたんですか。バスが来なかったんです。',
            notes: [
              ['把整件事打包成“原因或背景事实”甩出来：提问时表“追问缘由”，回答时表“解释说明”。'],
              ['例1：私はバスで来たのです（我是坐公交车来的）。'],
            ],
            example: {
              jp: [
                { text: 'A：どうして' },
                { text: '遅', reading: 'おく' },
                { text: 'れたんですか', accent: 'blue' },
                { text: '。　B：バスが' },
                { text: '来', reading: 'こ' },
                { text: 'なかったんです', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'どうして遅れたんですか。バスが来なかったんです。',
              cn: 'A：为什么迟到了呢？ B：因为公交车一直没来呀。',
            },
          },
          {
            label: '③ 〜のだ（〜んだ）：确信推断的语气',
            pattern: [{ text: 'きっと〜んだ（原来/一定是……！）', accent: 'blue' }],
            plainPattern: '道が込んでいる。きっと事故があったんだ。',
            notes: [['看到眼前的线索，大脑瞬间拼出真相时的笃定语气。']],
            example: {
              jp: [
                { text: '道', reading: 'みち' },
                { text: 'が' },
                { text: '込', reading: 'こ' },
                { text: 'んでいる。きっと' },
                { text: '事故', reading: 'じこ' },
                { text: 'があったんだ', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '道が込んでいる。きっと事故があったんだ。',
              cn: '路堵死了。肯定是出事故了。',
            },
          },
          {
            label: '④ 〜んですが：承上启下（委婉铺垫）',
            pattern: [{ text: '〜んですが、…（我有个事想问/说，……）', accent: 'blue' }],
            plainPattern: 'ちょっとお話があるんですが、今よろしいですか。',
            notes: [['在求助、提议或搭话前先铺一层“背景垫子”，瞬间让请求显得体面柔和。']],
            example: {
              jp: [
                { text: 'ちょっとお' },
                { text: '話', reading: 'はなし' },
                { text: 'があるんですが', accent: 'blue' },
                { text: '、' },
                { text: '今', reading: 'いま' },
                { text: 'よろしいですか。' },
              ],
              plainJp: 'ちょっとお話があるんですが、今よろしいですか。',
              cn: '我有点事想跟您说一下，您现在方便吗？',
            },
          },
        ],
        callout: {
          kind: 'warning',
          text: [
            { red: '高危语用雷区：绝不能毫无理由地乱用「〜んです」强调！' },
            ' 初次见面直接说「',
            { red: '× 私の名前は○○なんです。' },
            '」没有解释前提，听起来就像不耐烦地呛人“我叫○○行了吧！”，语感极不愉快。必须先有揭秘/解释语境才自然：「',
            { blue: '○ 実は、私の名前は○○なんです。' },
            '（其实呀，我的真名是○○）」。',
          ],
        },
      },
    },
    {
      id: 'p27-sec-2',
      num: '02',
      title: '原因升级：「〜から」vs「〜のだから（〜んだから）」',
      block: {
        type: 'contrast',
        lead: ['「から」上面多叠一层「のだ」，立刻多出一句潜台词——', { red: '“这事儿你我心里都门儿清，还用我说吗！”' }],
        columns: [
          {
            tag: '普通原因：〜から',
            title: '客观交代理由',
            accent: 'blue',
            sentence: [
              { text: 'もう' },
              { text: '子供', reading: 'こども' },
              { text: 'じゃないから', accent: 'blue' },
              { text: '、' },
              { text: '自分', reading: 'じぶん' },
              { text: 'の' },
              { text: '部屋', reading: 'へや' },
              { text: 'は' },
              { text: '自分', reading: 'じぶん' },
              { text: 'で' },
              { text: '掃除', reading: 'そうじ' },
              { text: 'しなさいよ。' },
            ],
            plainJp: 'もう子供じゃないから、自分の部屋は自分で掃除しなさいよ。',
            cn: '已经不是小孩子了，自己的房间要自己打扫哦。',
            scene: '平铺直叙陈述“因为 A，所以 B”',
            note: ['语气相对平和，只是正常摆出理由。'],
          },
          {
            tag: '共识原因：〜のだから（〜んだから）',
            title: '强调双方都知道的既定事实',
            accent: 'red',
            sentence: [
              { text: 'もう' },
              { text: '子供', reading: 'こども' },
              { text: 'じゃないんだから', accent: 'red' },
              { text: '、' },
              { text: '自分', reading: 'じぶん' },
              { text: 'の' },
              { text: '部屋', reading: 'へや' },
              { text: 'は' },
              { text: '自分', reading: 'じぶん' },
              { text: 'で' },
              { text: '掃除', reading: 'そうじ' },
              { text: 'しなさいよ。' },
            ],
            plainJp: 'もう子供じゃないんだから、自分の部屋は自分で掃除しなさいよ。',
            cn: '你都早就不是小孩子了（心里没数吗！），自己房间赶紧自己收拾！',
            scene: '把“双方共知的前提”拎出来敲黑板',
            note: ['常带有督促、理所当然、撒娇或轻微责备的语气。'],
          },
        ],
        rule: ['想表达“既然（咱俩都知道）都已经……了，那理应……”时，把「から」升级成 ', { red: '〜のだから／〜んだから' }, '！'],
      },
    },
    {
      id: 'p27-sec-3',
      num: '03',
      title: '动词名词化巅峰对决：「の」vs「こと」怎么选？',
      block: {
        type: 'items',
        lead: [
          '动词想当主语或宾语，必须先戴上「の」或「こと」完成',
          { blue: '体言化（名词化）' },
          '。对比两句经典例句：',
          { blue: '単語を覚えるのは難しい' },
          '（单纯体言化，没有附加含义）vs ',
          { red: '単語を覚えることは難しい' },
          '（更强调“背单词这件事/内容”）。具体站队看以下 4 条黄金铁律：',
        ],
        items: [
          {
            label: '① 更倾向用「の」：感想评价 / 嗜好 / 具体行为',
            pattern: [
              { text: '楽しい・好き・忘れる・知る ＋ 前多用 ' },
              { text: 'の', accent: 'blue' },
            ],
            plainPattern: '料理を作るのは楽しい。寿司を食べるのが好きです。料理を作るのを忘れた。佐藤さんが結婚したのを知っていますか。',
            notes: [
              [{ strong: '感想・评价：' }, '料理を作る', { blue: 'の' }, 'は楽しい（做菜很开心）。'],
              [{ strong: '嗜好：' }, '寿司を食べる', { blue: 'の' }, 'が好きです（喜欢吃寿司）。'],
              [{ strong: '具体行为：' }, '料理を作る', { blue: 'の' }, 'を忘れた（忘了做饭）／ 佐藤さんが結婚した', { blue: 'の' }, 'を知っていますか（你知道佐藤结婚了吗？）。'],
            ],
            example: {
              jp: [
                { text: '寿司', reading: 'すし' },
                { text: 'を' },
                { text: '食', reading: 'た' },
                { text: 'べるの', accent: 'blue' },
                { text: 'が' },
                { text: '好', reading: 'す' },
                { text: 'きです。／ ' },
                { text: '料理', reading: 'りょうり' },
                { text: 'を' },
                { text: '作', reading: 'つく' },
                { text: 'るの', accent: 'blue' },
                { text: 'を' },
                { text: '忘', reading: 'わす' },
                { text: 'れた。' },
              ],
              plainJp: '寿司を食べるのが好きです。料理を作るのを忘れた。',
              cn: '我喜欢吃寿司。／ 我忘了要做饭。',
            },
          },
          {
            label: '② 只能用「の」（绝对禁换 こと！）：感官动词',
            pattern: [
              { text: '見る・聞く・感じる 等感官 ＋ 必须用 ' },
              { text: 'の', accent: 'red' },
            ],
            plainPattern: '彼が宿題をしていたのを見た。',
            notes: [
              ['「の」像一台录像机，能直接拍下眼前活生生的动作画面；「こと」只管抽象概念，所以“看见/听见某人在干嘛”', { red: '绝对只能用「の」' }, '（× 宿題をしていたことを見た）！'],
            ],
            example: {
              jp: [
                { text: '彼', reading: 'かれ' },
                { text: 'が' },
                { text: '宿題', reading: 'しゅくだい' },
                { text: 'をしていたの', accent: 'red' },
                { text: 'を' },
                { text: '見', reading: 'み' },
                { text: 'た。' },
              ],
              plainJp: '彼が宿題をしていたのを見た。',
              cn: '我看见他刚才在写作业。',
            },
          },
          {
            label: '③ 更倾向用「こと」：提案・约定・命令・祈愿・决意',
            pattern: [
              { text: '決意する・祈る・約束する 等 ＋ 多用 ' },
              { text: 'こと', accent: 'blue' },
            ],
            plainPattern: 'この仕事を辞めることを決意した。合格できることを祈っています。',
            notes: [
              ['凡是偏脑内思考、抽象命题、言语传达、庄重决心或祈祷的内容，用「', { blue: 'こと' }, '」把整件事像公文一样封箱更地道！'],
              ['例1：この仕事を辞めることを決意した（下定决心辞掉这份工作）。'],
            ],
            example: {
              jp: [
                { text: '合格', reading: 'ごうかく' },
                { text: 'できること', accent: 'blue' },
                { text: 'を' },
                { text: '祈', reading: 'いの' },
                { text: 'っています。' },
              ],
              plainJp: '合格できることを祈っています。',
              cn: '祝愿（祈祷）你能顺利合格。',
            },
          },
          {
            label: '④ 只能用「こと」：各类固定语法句型（下节专场！）',
            pattern: [{ text: 'ことができる / ことがある / ことにする / ことだ …', accent: 'red' }],
            plainPattern: '彼は日本語を話すことができる。',
            notes: [
              ['一旦进入高度 ', { term: '语法化' }, ' 的固定句型家族（能力、经历、决定、忠告、传闻等），一律锁定「', { red: 'こと' }, '」，绝不能换成「の」——下一节 P28 带你一网打尽全部 21 个核心句型！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p27-sec-4',
      num: '04',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、「の」核心功能速查表',
            headers: ['用法', '语法形式', '典型例句'],
            rows: [
              {
                cells: [
                  { text: '替身指代', bold: true, nowrap: true },
                  { text: '修饰语 ＋ の', jp: true, accent: 'blue', nowrap: true },
                  { text: '青いのは私のです。', jp: true, speakText: '青いのは私のです。' },
                ],
              },
              {
                cells: [
                  { text: '说明 / 加强语气', bold: true, nowrap: true },
                  { text: '〜のだ / んだ', jp: true, accent: 'blue', nowrap: true },
                  { text: 'バスが来なかったんです。', jp: true, speakText: 'バスが来なかったんです。' },
                ],
              },
              {
                cells: [
                  { text: '确信推断', bold: true, nowrap: true },
                  { text: 'きっと〜んだ', jp: true, accent: 'blue', nowrap: true },
                  { text: 'きっと事故があったんだ。', jp: true, speakText: '道が込んでいる。きっと事故があったんだ。' },
                ],
              },
              {
                cells: [
                  { text: '承上启下', bold: true, nowrap: true },
                  { text: '〜んですが、…', jp: true, accent: 'blue', nowrap: true },
                  { text: 'ちょっとお話があるんですが…', jp: true, speakText: 'ちょっとお話があるんですが、今よろしいですか。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '共知原因', bold: true, nowrap: true },
                  { text: '〜のだから / んだから', jp: true, accent: 'red', nowrap: true },
                  { text: 'もう子供じゃないんだから…', jp: true, speakText: 'もう子供じゃないんだから、自分の部屋は自分で掃除しなさいよ。' },
                ],
              },
            ],
          },
          {
            heading: '二、动词名词化「の」vs「こと」分家表',
            headers: ['归属阵营', '适用语义 / 后接动词', '经典例句'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '只能用「の」', accent: 'red', bold: true, nowrap: true },
                  { text: '感官直接感知（見る・聞く・感じる）' },
                  { text: '彼が宿題をしていたのを見た。', jp: true, speakText: '彼が宿題をしていたのを見た。' },
                ],
              },
              {
                cells: [
                  { text: '更倾向「の」', accent: 'blue', bold: true, nowrap: true },
                  { text: '感想评价 / 嗜好 / 具体行为（忘れる・知る）' },
                  { text: '寿司を食べるのが好きです。', jp: true, speakText: '寿司を食べるのが好きです。' },
                ],
              },
              {
                cells: [
                  { text: '更倾向「こと」', accent: 'blue', bold: true, nowrap: true },
                  { text: '提案・约定・命令・祈愿・决意' },
                  { text: '合格できることを祈っています。', jp: true, speakText: '合格できることを祈っています。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '只能用「こと」', accent: 'red', bold: true, nowrap: true },
                  { text: '固定句型（できる・ある・にする 等）' },
                  { text: '日本語を話すことができる。', jp: true, speakText: '彼は日本語を話すことができる。' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、必记铁律',
        keyRules: [
          [{ strong: '「〜んです」不能白加：' }, '没有解释/揭秘/回应语境时，硬说「× 私の名前は○○なんです」极不礼貌；加上「実は」才自然。'],
          [{ strong: '感官锁定「の」：' }, '眼见耳闻的实时动作（〜のを見た／聞いた）绝不能换成「こと」！'],
          [{ strong: '一句分清质感：' }, '「単語を覚える', { blue: 'の' }, 'は難しい」（单纯体言化、贴近切身感受）vs「単語を覚える', { red: 'こと' }, 'は難しい」（强调“记单词这件事”）。'],
        ],
      },
    },
  ],
  nextPreview: 'P28 · 形式名词「の、こと②」：「こと」专属高频句型全图鉴（能力 / 经历 / 决定 / 传闻 / 咏叹等）',
};
