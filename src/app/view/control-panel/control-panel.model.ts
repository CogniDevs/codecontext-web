import { TranslationKey } from '@services/i18n.service';

export interface BudgetOption {
  readonly labelKey: TranslationKey;
  readonly countText?: string;
  readonly value: number | null;
}

export type BooleanTransformOption =
  | 'xml_format'
  | 'strip_comments'
  | 'compress_whitespace'
  | 'sanitize_secrets'
  | 'skeleton_mode'
  | 'auto_watch'
  | 'git_diff_mode';
