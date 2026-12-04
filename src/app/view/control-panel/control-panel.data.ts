import { PromptPreset } from '@models/prompt.model';
import { BudgetOption } from '@view/control-panel/control-panel.model';

export const FALLBACK_PRESETS: readonly PromptPreset[] = [
  { key: 'just_code', title: 'Context only (No instructions)', prompt: '' },
];

export const BUDGET_OPTIONS: readonly BudgetOption[] = [
  { labelKey: 'control.budgetUnlimited', value: null },
  { labelKey: 'control.budgetTokens', countText: '32,000', value: 32000 },
  { labelKey: 'control.budgetTokens', countText: '64,000', value: 64000 },
  { labelKey: 'control.budgetTokens', countText: '128,000', value: 128000 },
  { labelKey: 'control.budgetTokens', countText: '200,000', value: 200000 },
];
