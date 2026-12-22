export interface JpSegment {
  text: string;
  reading?: string;
  accent?: 'blue' | 'red' | 'muted';
}

// Inline prose can include plain strings or interactive glossary terms: { term: '格助词' }
export type RichTextPart = string | { term: string } | { strong: string } | { red: string } | { blue: string };

export interface ExampleItem {
  jp: JpSegment[];
  plainJp: string;
  cn: string;
  note?: string;
}

export interface LessonRowItem {
  label: string;
  pattern: JpSegment[];
  plainPattern?: string;
  notes?: RichTextPart[][];
  example?: ExampleItem;
  warning?: RichTextPart[];
}

export interface ContrastCol {
  tag: string;
  title: string;
  accent: 'blue' | 'red';
  sentence: JpSegment[];
  plainJp: string;
  cn: string;
  scene: string;
  note: RichTextPart[];
}

export type SectionBlock =
  | {
      type: 'formula';
      parts: { text: string; sub: string; accent?: 'blue' | 'red' }[];
      bullets: RichTextPart[][];
      example: ExampleItem;
    }
  | {
      type: 'items';
      lead?: RichTextPart[];
      items: LessonRowItem[];
      callout?: { kind: 'info' | 'warning'; text: RichTextPart[] };
    }
  | {
      type: 'contrast';
      lead: RichTextPart[];
      columns: [ContrastCol, ContrastCol];
      rule: RichTextPart[];
    }
  | {
      type: 'summary';
      copulaHeaders: [string, string, string, string, string];
      copulaRows: {
        style: string;
        affirm: string;
        neg: string;
        question: string;
        usage: string;
        highlight?: boolean;
      }[];
      particleHeaders: [string, string, string, string];
      particleRows: {
        particle: string;
        kind: RichTextPart[];
        role: string;
        tip: RichTextPart[];
      }[];
      keyRules: RichTextPart[][];
      takeaway: RichTextPart[];
    };

export interface LessonSection {
  id: string;
  num: string;
  title: string;
  block: SectionBlock;
}

export interface LessonHandout {
  part: number;
  bvid: string;
  title: string;
  jpTitle: string;
  intro: RichTextPart[];
  agenda: string[];
  sections: LessonSection[];
  nextPreview: string;
}

export interface CurriculumEntry {
  part: number;
  title: string;
  durationSec: number;
  stageId: string;
  ready: boolean;
}

export interface CurriculumStage {
  id: string;
  name: string;
  jpName: string;
  range: string;
  description: string;
  accent: string;
}
