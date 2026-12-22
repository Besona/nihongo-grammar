import { LessonHandout } from '../../types';

export const LESSON_63_HANDOUT: LessonHandout = {
  part: 63,
  bvid: 'BV1hK4y1S7hz',
  title: '语域-语旨（敬语2）',
  jpTitle: 'レジスター・役割関係（敬語Ⅱ）',
  intro: [
    '上节课学会了用 ',
    { term: '尊敬语' },
    ' 给大佬铺红毯，这节课换自己登场！通过放低姿态的 ',
    { term: '自谦语' },
    '（谦让语Ⅰ）、对听众拉满诚意的 ',
    { term: '丁重语' },
    '（谦让语Ⅱ）、优雅体面的',
    { strong: '美化语' },
    '，再加上敬语授受公式、避坑铁律与 5 大特殊敬语动词，让你在日企职场和 N1 考场游刃有余！',
  ],
  agenda: [
    '丁宁语 ＆ 丁重语（谦让语Ⅱ）：不针对第三方，只对「听话人」客气到极致',
    '谦让语Ⅰ（自谦语）：12 组必背特定词 ＋ 4 大万能公式',
    '敬语 × 授受表达：请对方帮忙、求许可、致谢的黄金礼貌梯队',
    '美化语与「お／ご」接续规律：让遣词造句自带优雅滤镜',
    '敬语实战 3 大坑（内外有别 / 谦让Ⅰ vs 丁重 / 二重敬语）＋ 5 大特殊ラ行五段动词',
  ],
  sections: [
    {
      id: 'p63-sec-1',
      num: '01',
      title: '面对听话人的两把刷子：丁宁语 ＆ 丁重语（谦让语Ⅱ）',
      block: {
        type: 'items',
        lead: [
          '和抬高“动作人物”的尊敬语不同，',
          { blue: '丁宁语' },
          '和',
          { term: '丁重语' },
          '的敬意只瞄准坐在你对面的',
          { strong: '听话人（聞き手）' },
          '：',
        ],
        items: [
          {
            label: '丁宁语（丁寧語）：最基础的礼貌外衣',
            pattern: [
              { text: '名詞・形容動詞：だ → です', accent: 'blue' },
              { text: ' ｜ 形容詞：＋です ｜ 動詞：' },
              { text: '連用形', reading: 'れんようけい' },
              { text: '＋ます', accent: 'blue' },
            ],
            notes: [
              ['对听话人礼貌陈述（聞き手に対して丁寧に述べる）。注意：形容词后面的「です」本身', { red: '不可活用' }, '（过去时要变形容词本身，如「面白かったです」）。'],
            ],
          },
          {
            label: '丁重语名词：自谦接头辞',
            pattern: [
              { text: '拙宅', reading: 'せったく', accent: 'blue' },
              { text: '・' },
              { text: '小生', reading: 'しょうせい', accent: 'blue' },
              { text: '・' },
              { text: '弊社', reading: 'へいしゃ', accent: 'blue' },
              { text: '・' },
              { text: '愚弟', reading: 'ぐてい', accent: 'blue' },
              { text: '・' },
              { text: '粗茶', reading: 'そちゃ', accent: 'blue' },
              { text: '・' },
              { text: '寸志', reading: 'すんし', accent: 'blue' },
              { text: '・' },
              { text: '卑見', reading: 'ひけん', accent: 'blue' },
            ],
            plainPattern: '拙宅、小生、弊社、愚弟、粗茶、寸志、卑見',
            notes: [
              ['用 ', { term: '接头辞' }, '「拙・小・弊・愚・粗・寸・卑」修饰己方事物，向听话人表达“您地位比我高、我方很浅陋”的郑重感。'],
            ],
          },
          {
            label: '丁重语 6 大特定动词（必背！）',
            pattern: [
              { text: 'する→いたす ｜ 行・来→' },
              { text: '参', reading: 'まい', accent: 'red' },
              { text: 'る ｜ 言→' },
              { text: '申', reading: 'もう', accent: 'red' },
              { text: 'す ｜ 知・思→' },
              { text: '存', reading: 'ぞん', accent: 'red' },
              { text: 'じる ｜ いる→おる ｜ ある→ござる' },
            ],
            plainPattern: 'いたす、参る、申す、存じる、おる、ござる',
            notes: [
              ['这 6 个词全是“对听众郑重汇报”的王牌，哪怕句子里完全没出现尊敬的大佬也能照用！'],
            ],
          },
          {
            label: '丁重语公式：汉语名词 ＋ いたす',
            pattern: [
              { text: '漢語名詞', reading: 'かんごめいし' },
              { text: '＋' },
              { text: 'いたす', accent: 'blue' },
            ],
            example: {
              jp: [
                { text: '山田', reading: 'やまだ' },
                { text: 'さんに' },
                { text: '代', reading: 'か' },
                { text: 'わりまして', accent: 'blue' },
                { text: '、わたくしが' },
                { text: '説明', reading: 'せつめい' },
                { text: 'いたします', accent: 'red' },
                { text: '。' },
              ],
              plainJp: '山田さんに代わりまして、わたくしが説明いたします。',
              cn: '谨由我代替山田为大家进行说明。',
              note: '「に代わって→に代わりまして」「わたし→わたくし」同样在拉高郑重度！',
            },
            notes: [
              ['主语甚至可以是无生命的电车！例如车内广播：「', { blue: 'この電車は、間もなく東京駅に到着いたします。' }, '（本列车即将抵达东京站。）」——向全体乘客致敬！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p63-sec-2',
      num: '02',
      title: '谦让语Ⅰ（自谦语）：放低自己，抬高“动作涉及的对象”',
      block: {
        type: 'items',
        lead: [
          { term: '自谦语' },
          '（谦让语Ⅰ）的核心是',
          { red: '“动作一定牵涉到某位值得尊敬的对方”' },
          '——压低自己的动作，顺势把对方的地位顶上去！先收下 4 大句型公式：',
        ],
        items: [
          {
            label: '公式 ①：お／ご＋连用形・汉语名词＋する',
            pattern: [
              { text: 'お／ご＋' },
              { text: '連用形', reading: 'れんようけい' },
              { text: '・' },
              { text: '漢語名詞', reading: 'かんごめいし' },
              { text: '＋する', accent: 'blue' },
            ],
            example: {
              jp: [
                { text: 'お客様', reading: 'おきゃくさま' },
                { text: '、すぐにタクシーを' },
                { text: 'お', accent: 'blue' },
                { text: '呼', reading: 'よ', accent: 'blue' },
                { text: 'びします', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: 'お客様、すぐにタクシーをお呼びします。',
              cn: '客人，我马上为您叫出租车。',
              note: '同类常用：わたくしがご案内します（由我来为您带路）。',
            },
          },
          {
            label: '公式 ②：お／ご＋连用形・汉语名词＋いたす（双倍郑重！）',
            pattern: [
              { text: 'お／ご＋' },
              { text: '連用形', reading: 'れんようけい' },
              { text: '・' },
              { text: '漢語名詞', reading: 'かんごめいし' },
              { text: '＋いたす', accent: 'red' },
            ],
            example: {
              jp: [
                { text: 'わたくしがご' },
                { text: '案内', reading: 'あんない', accent: 'red' },
                { text: 'いたします', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'わたくしがご案内いたします。',
              cn: '谨由我为您带路。',
              note: '把「する」升级成丁重语「いたす」，例如「お客様、すぐにタクシーをお呼びいたします」，既敬对方又敬听众！',
            },
          },
          {
            label: '公式 ③：ている → ておる',
            pattern: [
              { text: '〜ている → ' },
              { text: '〜ておる（〜ております）', accent: 'blue' },
            ],
            example: {
              jp: [
                { text: '東京', reading: 'とうきょう' },
                { text: 'に' },
                { text: '住', reading: 'す' },
                { text: 'んでおります', accent: 'blue' },
                { text: '。' },
              ],
              plainJp: '東京に住んでおります。',
              cn: '（谦逊汇报）我目前居住在东京。',
            },
          },
          {
            label: '公式 ④：お／ご＋连用形・汉语名词＋申し上げる',
            pattern: [
              { text: 'お／ご＋' },
              { text: '連用形', reading: 'れんようけい' },
              { text: '・' },
              { text: '漢語名詞', reading: 'かんごめいし' },
              { text: '＋' },
              { text: '申', reading: 'もう', accent: 'red' },
              { text: 'し' },
              { text: '上', reading: 'あ', accent: 'red' },
              { text: 'げる', accent: 'red' },
            ],
            example: {
              jp: [
                { text: 'ご' },
                { text: '結婚', reading: 'けっこん' },
                { text: 'おめでとうございます。' },
                { text: '心', reading: 'こころ' },
                { text: 'よりお' },
                { text: '祝', reading: 'いわ', accent: 'red' },
                { text: 'い' },
                { text: '申', reading: 'もう', accent: 'red' },
                { text: 'し' },
                { text: '上', reading: 'あ', accent: 'red' },
                { text: 'げます', accent: 'red' },
                { text: '。' },
              ],
              plainJp: 'ご結婚おめでとうございます。心よりお祝い申し上げます。',
              cn: '祝您新婚快乐！谨致以由衷的祝贺。',
              note: '专用于祝福、祈祷、感谢、寒暄等庄重场合（如 お礼申し上げます、お詫び申し上げます）。',
            },
          },
        ],
        callout: {
          kind: 'info',
          text: [
            '名词自谦同样常见「お／ご＋名词」（如给对方的「お手紙」「ご連絡」），因为动作指向需要尊敬的对方，所以戴上「お／ご」表敬意！',
          ],
        },
      },
    },
    {
      id: 'p63-sec-3',
      num: '03',
      title: '谦让语Ⅰ 12 大高频特定动词速查表',
      block: {
        type: 'table',
        table: {
          heading: '遇到这些词，直接换专属自谦皮肤，不要硬套「お〜する」',
          headers: ['基本动词', '谦让语Ⅰ 特定形', '读音 / 记忆彩蛋'],
          rows: [
            {
              cells: [
                { text: '訪ねる・聞く', jp: true, nowrap: true },
                { text: '伺う', jp: true, bold: true, accent: 'blue', speakText: '伺う' },
                { text: 'うかがう（拜访 / 请教，一词两用超常考！）' },
              ],
            },
            {
              cells: [
                { text: '食べる・飲む', jp: true, nowrap: true },
                { text: 'いただく', jp: true, bold: true, accent: 'blue', speakText: 'いただく' },
                { text: '餐前「いただきます」的本尊：恭敬领受吃喝' },
              ],
            },
            {
              cells: [
                { text: '言う', jp: true, nowrap: true },
                { text: '申し上げる', jp: true, bold: true, accent: 'blue', speakText: '申し上げる' },
                { text: 'もうしあげる（对尊长禀报；对比丁重语「申す」）' },
              ],
            },
            {
              cells: [
                { text: '会う', jp: true, nowrap: true },
                { text: 'お目にかかる', jp: true, bold: true, accent: 'blue', speakText: 'お目にかかる' },
                { text: 'おめにかかる（荣幸落入您眼中 → 拜见）' },
              ],
            },
            {
              cells: [
                { text: '知る', jp: true, nowrap: true },
                { text: '存じ上げる', jp: true, bold: true, accent: 'blue', speakText: '存じ上げる' },
                { text: 'ぞんじあげる（认识某位尊长，对象必须是“人”！）' },
              ],
            },
            {
              cells: [
                { text: '見せる', jp: true, nowrap: true },
                { text: 'お目にかける ／ ご覧に入れる', jp: true, bold: true, accent: 'blue', speakText: 'お目にかける、ご覧に入れる' },
                { text: '呈给您过目（おめにかける / ごらんにいれる）' },
              ],
            },
            {
              cells: [
                { text: '聞かせる', jp: true, nowrap: true },
                { text: 'お耳に入れる', jp: true, bold: true, accent: 'blue', speakText: 'お耳に入れる' },
                { text: 'おみみにいれる（向您汇报、说与您听）' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '見る・読む・聞く・借りる・察する', jp: true },
                { text: '拝見する・拝読する・拝聴する・拝借する・拝察する', jp: true, bold: true, accent: 'red', speakText: '拝見する、拝読する、拝聴する、拝借する、拝察する' },
                { text: '「拝（はい）」字五连击！恭敬看/读/听/借/揣测（はいけん / はいどく / はいちょう / はいしゃく / はいさつ）' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'p63-sec-4',
      num: '04',
      title: '敬语 × 授受表达：请人帮忙、求许可与致谢的顶级话术',
      block: {
        type: 'items',
        lead: [
          '把 P14 的授受三剑客升档：',
          { blue: 'あげる → 差し上げる（谦让）' },
          '、',
          { red: 'くれる → くださる（尊敬）' },
          '、',
          { blue: 'もらう → いただく（谦让）' },
          '，职场求人和道谢瞬间丝滑！',
        ],
        items: [
          {
            label: '请对方做某事：お／ご＋连用形・汉语名词＋くださる',
            pattern: [
              { text: '待ってください → ' },
              { text: 'お', accent: 'blue' },
              { text: '待', reading: 'ま', accent: 'blue' },
              { text: 'ちください', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: 'お待ちください。不審なメールにご注意ください。',
            notes: [
              ['汉语词版：不審なメールに注意してください → ', { blue: '不審なメールにご注意ください。' }, '（请留意可疑邮件。）'],
            ],
          },
          {
            label: '礼貌请求帮忙：お／ご＋…＋いただく＋？ （礼貌度 4 级跳！）',
            pattern: [
              { text: 'その' },
              { text: '先生', reading: 'せんせい' },
              { text: 'をご' },
              { text: '紹介', reading: 'しょうかい', accent: 'blue' },
              { text: 'いただけないでしょうか', accent: 'red' },
              { text: '？' },
            ],
            plainPattern: 'その先生をご紹介いただけないでしょうか？',
            notes: [
              ['Lv.1：その先生を紹介していただけますか？（能劳烦您介绍一下那位老师吗？）'],
              ['Lv.2：その先生をご紹介いただけますか？（加「ご」更利落礼貌）'],
              ['Lv.3：その先生をご紹介いただけないでしょうか？（否定疑问＋でしょうか，超级委婉！）'],
              ['Lv.4：その先生をご紹介いただけませんでしょうか？（用「ません」亦可，商务顶级客气！）'],
            ],
          },
          {
            label: '请求允许我做某事：「使役（せる・させる）」＋くださる / いただく',
            pattern: [
              { text: '料理', reading: 'りょうり' },
              { text: 'を' },
              { text: '作', reading: 'つく' },
              { text: 'らせてください（ませんか）', accent: 'blue' },
              { text: '？' },
            ],
            plainPattern: '料理を作らせてくださいませんか？工場内を見学させていただけませんか？',
            notes: [
              ['借 ', { term: '使役' }, ' 表达“请允许我做……”：'],
              ['求许可：「工場内を見学させてもらえませんか？」→ 敬语升级：「', { blue: '工場内を見学させていただけませんか？' }, '（能允许我参观工厂内部吗？）」'],
              ['表对许可的感谢：「工場内を見学させてもらいました」→ 敬语升级：开始前说「', { blue: '見学させていただきます' }, '（承蒙允许，现在开始参观）」，结束后说「', { blue: '見学させていただきました' }, '（承蒙关照参观完毕）」！'],
            ],
            warning: [
              '彩蛋用法：带“不好意思打扰了”的歉意时，没等对方开口许可也能先用肯定式！例：「',
              { red: '申し訳ありませんが、満席のため同席させていただきます。' },
              '（实在抱歉，因客满容我拼个桌。）」',
            ],
          },
          {
            label: '向对方致谢：お／ご＋连用形・汉语名词＋いただく',
            pattern: [
              { text: 'ご' },
              { text: '購入', reading: 'こうにゅう', accent: 'blue' },
              { text: 'いただきまして', accent: 'blue' },
              { text: '、' },
              { text: '誠', reading: 'まこと' },
              { text: 'にありがとうございます。' },
            ],
            plainPattern: 'ご購入いただきまして、誠にありがとうございます。',
            notes: [['译：承蒙惠顾购买，万分感谢！（日本电商邮件和收银台出镜率 100%！）']],
          },
        ],
      },
    },
    {
      id: 'p63-sec-5',
      num: '05',
      title: '美化语 ＆ 「お／ご」前缀的使用规律',
      block: {
        type: 'items',
        lead: [
          '美化语严格说不算上下级敬语，只是为了把话说得',
          { blue: '斯文体面（上品で美しい言葉遣い）' },
          '；顺手把最让人头秃的「お／ご」规律一并收服：',
        ],
        items: [
          {
            label: '美化语「お／ご＋名词」',
            pattern: [
              { text: 'お' },
              { text: '肉', reading: 'にく', accent: 'blue' },
              { text: '・お' },
              { text: '酒', reading: 'さけ', accent: 'blue' },
              { text: '・お' },
              { text: '菓子', reading: 'かし', accent: 'blue' },
              { text: ' ｜ ご' },
              { text: '祝儀', reading: 'しゅうぎ', accent: 'blue' },
              { text: '・ご' },
              { text: '挨拶', reading: 'あいさつ', accent: 'blue' },
              { text: '・ご' },
              { text: '褒美', reading: 'ほうび', accent: 'blue' },
              { text: ' ｜ おトイレ' },
            ],
            plainPattern: 'お肉、お酒、お菓子、ご祝儀、ご挨拶、ご褒美、おトイレ、おにぎり、おしゃれ',
            notes: [
              ['和语、汉语、甚至个别外来词（おトイレ）都能美化；还有些词已经焊死了「お」，绝对不能拆掉：', { red: 'おにぎり（饭团）、おしゃれ（时尚）' }, '！'],
            ],
          },
          {
            label: '美化语固定换词（把粗俗词换成文雅词）',
            pattern: [
              { text: '腹', reading: 'はら' },
              { text: '→お' },
              { text: '腹', reading: 'なか', accent: 'blue' },
              { text: ' ｜ ' },
              { text: '飯', reading: 'めし' },
              { text: '→ご' },
              { text: '飯', reading: 'はん', accent: 'blue' },
              { text: ' ｜ ' },
              { text: '便所', reading: 'べんじょ' },
              { text: '→お' },
              { text: '手洗', reading: 'てあら', accent: 'blue' },
              { text: 'い' },
            ],
            plainPattern: 'お腹、ご飯、お手洗い、食べる、お腹が空く、美味しい',
            notes: [
              ['动词与形容词同样有文雅替换：', { blue: '食う（くう）→ 食べる' }, '、', { blue: '腹が減る → お腹が空く' }, '、', { blue: '美味い（うまい）→ 美味しい（おいしい）' }, '。'],
            ],
          },
          {
            label: '「お／ご」接续大规律与高频例外',
            pattern: [
              { text: '和語', reading: 'わご', accent: 'blue' },
              { text: '倾向 お　｜　' },
              { text: '漢語', reading: 'かんご', accent: 'red' },
              { text: '倾向 ご' },
            ],
            plainPattern: 'お名前、お仕事、お手紙、ご家族、ご意見、ご出身、お電話、お洗濯、ごもっともだ、お返事、ご返事',
            notes: [
              ['常规：和语用「お」（お名前、お仕事、お手紙、お忙しい、お好きだ）；汉语用「ご」（ご家族、ご意見、ご出身、ご立派だ、ご健康だ）。'],
              ['高频例外（和词源/生活化有关）：汉语却用「お」→ ', { red: 'お電話、お洗濯' }, '；和语却用「ご」→ ', { red: 'ごもっともだ' }, '；两者都能用 → ', { blue: 'お返事 ／ ご返事' }, '！'],
            ],
          },
        ],
      },
    },
    {
      id: 'p63-sec-6',
      num: '06',
      title: '敬语实战 3 大避坑铁律 ＆ 5 大特殊ラ行五段动词',
      block: {
        type: 'items',
        lead: [
          '日本人自己也天天踩雷的敬语深水区，记住下面 4 条直接封神：',
        ],
        items: [
          {
            label: '避坑 ①：内外有别（ウチとソト）——自家老板在外人面前必须压低！',
            pattern: [
              { text: '外人称我司：' },
              { text: '渡辺社長', reading: 'わたなべしゃちょう' },
              { text: 'は' },
              { text: 'いらっしゃいます', accent: 'blue' },
              { text: '。' },
            ],
            plainPattern: '渡辺社長はいらっしゃいます。渡辺はただいま外出しております。',
            notes: [
              ['接外公司电话时，哪怕渡边是你的顶头大老板，也属于“己方（ウチ）”，绝不能用尊敬语，直接去头衔＋丁重语：'],
              [{ red: '部下对外说：「渡辺はただいま外出しております。」' }, '（渡边目前刚好外出了。）'],
            ],
          },
          {
            label: '避坑 ②：火眼金睛分清「谦让语Ⅰ」vs「丁重语（谦让语Ⅱ）」',
            pattern: [
              { text: '山田さんを' },
              { text: 'ご案内いたします', accent: 'blue' },
              { text: '（敬山田） vs ' },
              { text: '案内いたします', accent: 'red' },
              { text: '（只敬听众）' },
            ],
            plainPattern: 'わたくしが校内をご案内します。ヒロシと申します。わたくしが山田さんをご案内いたします。わたくしが山田さんを案内いたします。',
            notes: [
              ['例 1 对比：「わたくしが校内を', { blue: 'ご案内します' }, '（谦让语Ⅰ，尊敬被带路的对象）」 vs 「ヒロシと', { red: '申します' }, '（丁重语，我叫浩志，没尊敬第三方，只对听众客气）」。'],
              ['例 2 对比：多了「ご」的「山田さんを', { blue: 'ご案内いたします' }, '」是谦让语Ⅰ，表达对山田的尊敬；去掉「ご」的「山田さんを', { red: '案内いたします' }, '」是丁重语，不对山田表尊敬（比如山田是自家新人），只表达向听话人汇报时的郑重！'],
            ],
          },
          {
            label: '避坑 ③：二重敬语（×）vs 敬语连结（△）',
            pattern: [
              { text: '× お' },
              { text: '召', reading: 'め', accent: 'red' },
              { text: 'し' },
              { text: '上', reading: 'あ', accent: 'red' },
              { text: 'がりになる', accent: 'red' },
              { text: '　vs　△ ご' },
              { text: '覧', reading: 'らん', accent: 'blue' },
              { text: 'になってくださいました', accent: 'blue' },
            ],
            plainPattern: '田中先生がご覧になってくださいました。',
            notes: [
              [{ red: '二重敬语（错误）：' }, '把同类敬语叠在同一个词上！「召し上がる（已是尊敬语）」再硬套「お〜になる（尊敬语）」＝ 叠床架屋！'],
              [{ blue: '敬语连结（最好不用，但未必算错）：' }, '两个敬语词用「て」连在一起，如「田中先生がご覧になってくださいました（ご覧になる＋くださる）」。一般尽量精简，但口语里常被容忍。'],
            ],
          },
          {
            label: '压轴必考：5 大特殊ラ行五段活用敬语动词',
            pattern: [
              { text: 'いらっしゃる・おっしゃる・くださる・なさる・ござる', accent: 'red' },
            ],
            plainPattern: 'いらっしゃいます、おっしゃいます、くださいます、なさいます、ございます。いらっしゃいませ、おっしゃいませ、くださいませ、なさいませ。',
            notes: [
              [
                '① ',
                { strong: '连用形接「ます」时 り → い：' },
                'いらっしゃいます／おっしゃいます／くださいます／なさいます／ございます。',
              ],
              [
                '② ',
                { red: '陷阱！不接「ます」时（中顿、接ながら、接たがる等）老老实实变回 り：' },
                '「先生はこのように',
                { blue: 'おっしゃり' },
                '、すぐお帰りになりました」（',
                { term: '中顿' },
                '）／「先生は',
                { blue: 'おっしゃりながら' },
                '、コートをお召しになりました」（接 ',
                { term: '接续助词' },
                ' ながら）／「先生はそのように',
                { blue: 'おっしゃりたがった' },
                'ようですが、結局口に出されなかったです」（接 たがる）。',
              ],
              [
                '③ ',
                { strong: '命令形（除ござる外 4 个）れ → い，还能接「ませ」：' },
                'いらっしゃい（ませ）／おっしゃい（ませ）／ください（ませ）／なさい（ませ）——虽然是 ',
                { term: '命令形' },
                '，但因为本身是敬语动词，表达的仍是满格客气！',
              ],
            ],
          },
        ],
      },
    },
    {
      id: 'p63-sec-7',
      num: '07',
      title: '本节整理',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、敬语后半程全景速查（谦让Ⅰ / 丁重 / 美化 / 授受）',
            headers: ['类型', '敬意指向', '核心公式 / 特定词', '经典示范'],
            rows: [
              {
                cells: [
                  { text: '丁宁语', bold: true, accent: 'blue', nowrap: true },
                  { text: '听话人（基础礼貌）' },
                  { text: 'だ→です ／ 連用形＋ます', jp: true },
                  { text: '学生です ／ 食べます', jp: true, speakText: '学生です。食べます。' },
                ],
              },
              {
                cells: [
                  { text: '丁重语\n（谦让语Ⅱ）', bold: true, accent: 'blue', nowrap: true },
                  { text: '听话人（高阶郑重）' },
                  { text: 'いたす・参る・申す・存じる・おる・ござる／漢語＋いたす', jp: true },
                  { text: '間もなく東京駅に到着いたします。', jp: true, speakText: 'この電車は、間もなく東京駅に到着いたします。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '谦让语Ⅰ\n（自谦语）', bold: true, accent: 'red', nowrap: true },
                  { text: '动作涉及的对方' },
                  { text: 'お／ご＋…＋する・いたす・申し上げる／伺う・拝見する等', jp: true },
                  { text: 'わたくしがご案内いたします。', jp: true, speakText: 'わたくしがご案内いたします。' },
                ],
              },
              {
                cells: [
                  { text: '敬语 × 授受', bold: true, accent: 'blue', nowrap: true },
                  { text: '请求帮忙 / 求许可 / 致谢' },
                  { text: 'お〜ください／ご〜いただけますか／させていただけますか', jp: true },
                  { text: '工場内を見学させていただけませんか？', jp: true, speakText: '工場内を見学させていただけませんか？' },
                ],
              },
              {
                cells: [
                  { text: '美化语', bold: true, accent: 'muted', nowrap: true },
                  { text: '无上下级，纯美化优雅' },
                  { text: 'お肉・ご挨拶・おにぎり／飯→ご飯・食う→食べる', jp: true },
                  { text: 'お腹が空いた。美味しいご飯。', jp: true, speakText: 'お腹が空いた。美味しいご飯。' },
                ],
              },
            ],
          },
          {
            heading: '二、5 大特殊ラ行五段敬语动词变形铁律',
            headers: ['原形', '接 ます（り→い）', '中顿・ながら・たがる（保留り）', '命令形（れ→い）＋ませ'],
            rows: [
              {
                cells: [
                  { text: 'いらっしゃる', jp: true, bold: true, nowrap: true },
                  { text: 'いらっしゃいます', jp: true, accent: 'blue' },
                  { text: 'いらっしゃり（ながら等）', jp: true },
                  { text: 'いらっしゃい（ませ）', jp: true, speakText: 'いらっしゃいませ' },
                ],
              },
              {
                cells: [
                  { text: 'おっしゃる', jp: true, bold: true, nowrap: true },
                  { text: 'おっしゃいます', jp: true, accent: 'blue' },
                  { text: 'おっしゃり、／おっしゃりながら', jp: true, accent: 'red' },
                  { text: 'おっしゃい（ませ）', jp: true, speakText: 'おっしゃいませ' },
                ],
              },
              {
                cells: [
                  { text: 'くださる', jp: true, bold: true, nowrap: true },
                  { text: 'くださいます', jp: true, accent: 'blue' },
                  { text: 'くださり', jp: true },
                  { text: 'ください（ませ）', jp: true, speakText: 'くださいませ' },
                ],
              },
              {
                cells: [
                  { text: 'なさる', jp: true, bold: true, nowrap: true },
                  { text: 'なさいます', jp: true, accent: 'blue' },
                  { text: 'なさり', jp: true },
                  { text: 'なさい（ませ）', jp: true, speakText: 'なさいませ' },
                ],
              },
              {
                cells: [
                  { text: 'ござる', jp: true, bold: true, nowrap: true },
                  { text: 'ございます', jp: true, accent: 'blue' },
                  { text: 'ござり', jp: true },
                  { text: '（无此命令形）', accent: 'muted' },
                ],
              },
            ],
          },
        ],
        rulesHeading: '三、四条必背避坑铁律',
        keyRules: [
          [{ strong: '内外有别：' }, '面对外人提到自家社长/上司，去掉敬称且不用尊敬语（渡辺は外出しております）。'],
          [{ strong: '一眼分清谦让Ⅰ与丁重：' }, '有「お／ご」指向对方是谦让语Ⅰ（ご案内いたします）；无「お／ご」只表郑重是丁重语（案内いたします）。'],
          [{ strong: '拒绝二重敬语：' }, '同一词绝不叠两层同类敬语（× お召し上がりになる）；「て」连两个词的敬语连结尽量少用。'],
          [{ strong: '「り→い」只认 ます：' }, '5 大特殊敬语动词只在接「ます」时变「い」，中顿、接「ながら」「たがる」全要老老实实变回「り」！'],
        ],
        takeaway: ['至此你已完整拿下日语整个正向敬语体系！下节课画风突变——来看看敬语的暗黑镜像「负向待遇」！'],
      },
    },
  ],
  nextPreview: 'P64 · 语域-语旨（负向待遇）（卑骂・轻卑・尊大，日漫吵架全解析）',
};
