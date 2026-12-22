export interface TaxonomySubGroup {
  title: string;
  parts: number[];
}

export interface TaxonomyPillar {
  id: string;
  num: string;
  title: string;
  jpTitle: string;
  groups: TaxonomySubGroup[];
}

// Thematic knowledge-web taxonomy reorganizing all 100 episodes (P01–P100) by linguistic topic
export const GRAMMAR_TAXONOMY: TaxonomyPillar[] = [
  {
    id: 'tax-hinshi',
    num: '一',
    title: '词类基石（品词）',
    jpTitle: '品詞・活用',
    groups: [
      { title: '体言（名词与代词）', parts: [1, 2, 94, 3] },
      { title: '用言（形容词与动词活用）', parts: [4, 5, 8, 9, 21, 100] },
      { title: '副词、接续词与接辞', parts: [93, 86, 87] },
    ],
  },
  {
    id: 'tax-joshi',
    num: '二',
    title: '助词全家族',
    jpTitle: '助詞体系',
    groups: [
      { title: '格助词与复合格助词', parts: [6, 7, 54, 55, 56, 57, 58, 59, 60] },
      { title: '副助词与复合副助词', parts: [11, 12, 81, 70, 71, 72, 73] },
      { title: '接续助词与复合接续助词', parts: [22, 23, 24, 25, 75, 76, 77, 78, 79, 80] },
      { title: '并列助词与终助词', parts: [68, 15] },
    ],
  },
  {
    id: 'tax-verb-ext',
    num: '三',
    title: '时体、语态与动词扩展',
    jpTitle: 'テンス・アスペクト・ヴォイス',
    groups: [
      { title: '时与体（贯穿 0-N1）', parts: [10, 53, 69] },
      { title: '补助动词与授受关系', parts: [13, 14] },
      { title: '否定、使役被动、可能与比较', parts: [51, 52, 74, 82] },
    ],
  },
  {
    id: 'tax-formal-noun',
    num: '四',
    title: '语法化与形式名词',
    jpTitle: '文法化・形式名詞',
    groups: [
      { title: '语法化总论', parts: [26] },
      { title: '高频核心形式名词', parts: [27, 28, 29, 30, 31, 32, 33, 34, 35] },
      { title: '中高级形式名词（N2–N1）', parts: [36, 37, 38, 39, 40, 41, 42, 43, 44] },
    ],
  },
  {
    id: 'tax-modality',
    num: '五',
    title: '命题、情态与主观判断',
    jpTitle: '命題・モダリティ',
    groups: [
      { title: '推测、样态传闻与感情希望', parts: [18, 19, 20] },
      { title: '命题与情态系统', parts: [45, 46, 47, 48, 49, 50] },
    ],
  },
  {
    id: 'tax-register',
    num: '六',
    title: '语域、敬语与文体风格',
    jpTitle: 'レジスター・敬語',
    groups: [
      { title: '语域基础与敬语 / 负向待遇', parts: [61, 62, 63, 64] },
      { title: '口语、书面语与角色语', parts: [65, 66, 67] },
    ],
  },
  {
    id: 'tax-syntax',
    num: '七',
    title: '句法构造、复合表达与语篇',
    jpTitle: '文構造・複合表現・視点',
    groups: [
      { title: '句子成分与修饰关系', parts: [16, 17] },
      { title: '高频复合表达专题', parts: [83, 84, 85, 88, 89, 90, 92] },
      { title: '古语残留、はが辨析与视点', parts: [91, 95, 96, 97, 98, 99] },
    ],
  },
];

export interface TaxonomyCoord {
  pillarId: string;
  pillarLabel: string;
  groupTitle: string;
}

export function getTaxonomyCoord(part: number): TaxonomyCoord | null {
  for (const pillar of GRAMMAR_TAXONOMY) {
    for (const group of pillar.groups) {
      if (group.parts.includes(part)) {
        return {
          pillarId: pillar.id,
          pillarLabel: `${pillar.num}、${pillar.title}`,
          groupTitle: group.title,
        };
      }
    }
  }
  return null;
}
