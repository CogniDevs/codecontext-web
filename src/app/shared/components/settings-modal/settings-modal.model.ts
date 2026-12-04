import { TranslationKey } from '@services/i18n.service';

export type SettingsTab = 'general' | 'extensions' | 'excludes' | 'gitignore';

export type SettingsPresetMap = Readonly<Record<string, readonly string[]>>;

export interface SettingsModalTabItem {
  readonly id: SettingsTab;
  readonly labelKey: TranslationKey;
}
