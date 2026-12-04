import { effect, Injectable, signal } from '@angular/core';

import en from '@core/i18n/en.json';
import ru from '@core/i18n/ru.json';
import { STORAGE_KEY_LANG } from '@core/utils/constants';

export type Lang = 'en' | 'ru';
export type TranslationKey = keyof typeof en;

const EN_DICT: Record<TranslationKey, string> = en;
const RU_DICT: Record<TranslationKey, string> = ru;

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  readonly lang = signal<Lang>(this.getInitialLang());

  constructor() {
    effect(() => {
      const currentLang = this.lang();
      document.documentElement.lang = currentLang;
      try {
        localStorage.setItem(STORAGE_KEY_LANG, currentLang);
      } catch {}
    });
  }

  toggleLang(): void {
    this.lang.update((prev) => (prev === 'ru' ? 'en' : 'ru'));
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  t(key: TranslationKey, params?: Record<string, string | number>): string {
    const dict = this.lang() === 'ru' ? RU_DICT : EN_DICT;
    let text = dict[key];
    if (params) {
      for (const [paramKey, paramValue] of Object.entries(params)) {
        text = text.replaceAll(`{${paramKey}}`, String(paramValue));
      }
    }
    return text;
  }

  private getInitialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === 'en' || saved === 'ru') {
        return saved;
      }
    } catch {}
    const browserLang =
      typeof navigator !== 'undefined' ? navigator.language : '';
    return browserLang.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  }
}
