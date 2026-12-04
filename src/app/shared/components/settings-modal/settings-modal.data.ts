import { SettingsModalTabItem } from '@shared/components/settings-modal/settings-modal.model';

export const SETTINGS_TABS: readonly SettingsModalTabItem[] = [
  { id: 'general', labelKey: 'settings.tab.general' },
  { id: 'extensions', labelKey: 'settings.tab.extensions' },
  { id: 'excludes', labelKey: 'settings.tab.excludes' },
  { id: 'gitignore', labelKey: 'settings.tab.gitignore' },
];
