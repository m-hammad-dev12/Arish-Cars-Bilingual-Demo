import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../i18n/translations';
import { business } from '../config/business';

const AppContext = createContext(null);
const readLocal = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => readLocal('arish-language', 'en') === 'ar' ? 'ar' : 'en');
  const [savedIds, setSavedIds] = useState(() => {
    const saved = readLocal('arish-saved-cars', []);
    return Array.isArray(saved) ? saved.filter(id => typeof id === 'string') : [];
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('arish-language', JSON.stringify(lang)); } catch { /* Session state still works. */ }
  }, [lang]);
  useEffect(() => {
    try { localStorage.setItem('arish-saved-cars', JSON.stringify(savedIds)); } catch { /* Session state still works. */ }
  }, [savedIds]);
  useEffect(() => {
    const sync = event => {
      if (event.key === 'arish-saved-cars') {
        const ids = readLocal('arish-saved-cars', []);
        setSavedIds(Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []);
      }
      if (event.key === 'arish-language') setLang(readLocal('arish-language', 'en') === 'ar' ? 'ar' : 'en');
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const toggleSaved = useCallback(id => setSavedIds(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]), []);
  const value = useMemo(() => ({
    lang, language: lang, setLang, setLanguage: setLang, savedIds, toggleSaved, business,
    t: key => translations[lang][key] ?? translations.en[key] ?? key,
    localize: object => typeof object === 'string' ? object : (object?.[lang] ?? object?.en ?? ''),
    isSaved: id => savedIds.includes(id),
    formatNumber: value => new Intl.NumberFormat(lang === 'ar' ? 'ar-OM' : 'en-GB').format(value),
    formatPrice: value => value == null ? (lang === 'ar' ? 'السعر عند الطلب' : 'Price on Request') : new Intl.NumberFormat(lang === 'ar' ? 'ar-OM' : 'en-GB', { maximumFractionDigits: 0 }).format(value) + (lang === 'ar' ? ' ر.ع.' : ' OMR'),
  }), [lang, savedIds, toggleSaved]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
