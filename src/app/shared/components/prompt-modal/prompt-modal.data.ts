import { CategoryTab } from '@shared/components/prompt-modal/prompt-modal.model';

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { key: 'system_role', titleKey: 'prompt.cat.systemRole' },
  { key: 'interaction_protocol', titleKey: 'prompt.cat.interactionProtocol' },
  { key: 'quality_standards', titleKey: 'prompt.cat.qualityStandards' },
  { key: 'version_alignment', titleKey: 'prompt.cat.versionAlignment' },
];

export const XML_TAG_MAP: Readonly<Record<string, string>> = {
  system_role: 'expert_role',
  interaction_protocol: 'interaction_protocol',
  quality_standards: 'code_generation_standards',
  version_alignment: 'technology_alignment',
};
