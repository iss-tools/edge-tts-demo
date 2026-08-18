import { languages } from 'google-translate-api-x';

export default defineEventHandler(() => {
  // Return all languages except 'auto' and boolean functions
  const langs = Object.keys(languages)
    .filter(k => typeof languages[k as keyof typeof languages] === 'string' && k !== 'auto' && k !== 'isSupported' && k !== 'getCode')
    .map(k => ({
      code: k,
      label: languages[k as keyof typeof languages] as string
    }));
  
  // Sort alphabetically by label
  langs.sort((a, b) => a.label.localeCompare(b.label));
  return langs;
});
