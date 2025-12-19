

import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

declare global {
    interface Window {
        __baliAudit?: { type: string; key: string; locale: string; }[];
    }
}

const KEY_ALIAS: Record<string, string> = {
  "bali.core.themes": "bali.core.themes.title",
  "bali.core.theme.awareness,calm": "bali.core.theme.awareness_calm",
  "bali.social.dailyDrop": "bali.social.dailyDrop.title",
  "bali.journal.successBook": "bali.journal.successBook.title",
  "bali.coaching": "bali.coaching.title",
  "bali.coaching.topic": "bali.coaching.topic.title"
};
const BAD_RAW = /^(Title|Subtitle|Share|Desk|OpenModule|NAV\..*|Header\..*|Drawer\..*)$/;

export function I18nText({ k }: { k: string }) {
  const { t, language } = useLanguage();
  const nk = KEY_ALIAS[k] ?? k;
  let v = t(nk);

  if (v === nk || BAD_RAW.test(String(v))) {
    const tryKeys = [
      nk.replace(".desc",".title"),
      nk.replace(".label",".title"),
      nk.endsWith(".title") ? nk : nk + ".title"
    ];

    for (const alt of tryKeys) {
      const vv = t(alt);
      if (vv !== alt && !BAD_RAW.test(String(vv))) {
        return <>{vv}</>;
      }
    }
    
    if (window.__baliAudit) {
        // Avoid duplicates in the log for the same render pass
        if (!window.__baliAudit.some(item => item.key === nk)) {
            window.__baliAudit.push({ type: "missing", key: nk, locale: language });
        }
    }
    return null;
  }
  return <>{v}</>;
}