import { TranslationKey } from '@services/i18n.service';

export type PromptModalMode = 'edit' | 'create';

export interface CategoryTab {
  readonly key: string;
  readonly titleKey: TranslationKey;
}
