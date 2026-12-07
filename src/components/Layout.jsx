import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Clock3, Heart, Instagram, MapPin, Menu, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { business } from '../config/business';
import { Modal, WhatsAppLink } from './ui';

const navigation = [['/', 'home'], ['/cars', 'cars'], ['/import-export', 'importExport'], ['/about', 'about'], ['/contact', 'contact']];

export function Wordmark() {
  const { lang } = useApp();
  return <Link className="wordmark" to="/" aria-label={lang === 'ar' ? 'شركة أريش للسيارات — الرئيسية' : 'Arish Cars — Home'}><span className="brand-symbol" aria-hidden="true">A<span /></span><span className="wordmark-text"><span lang="en" dir="ltr">ARISH<span className="wordmark-cars"> CARS</span></span><small lang="ar" dir="rtl">شركة أريش للسيارات</small></span></Link>;
}

export function LanguageSwitch() {
  const { lang, setLang, t } = useApp();
  return <div className="language-switch" role="group" aria-label={t('language')} dir="ltr"><button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'} lang="en">English</button><span aria-hidden="true">|</span><button type="button" className={lang === 'ar' ? 'active' : ''} onClick={() => setLang('ar')} aria-pressed={lang === 'ar'} lang="ar">العربية</button></div>;
}

export function Header() {
  const { t, localize, savedIds } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  return <>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>{t('skip')}</a>
    <div className="topbar"><div className="container topbar-inner"><span className="topbar-location"><MapPin size={13} aria-hidden="true" />{localize(business.location)}</span><div className="topbar-right"><a href={`tel:${business.phone}`}><Phone size={13} aria-hidden="true" /><bdi>{business.phoneDisplay}</bdi></a><span className="topbar-divider" /><a href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label={localize({en: 'Arish.cars on Instagram', ar: 'أريش للسيارات على إنستغرام'})}><Instagram size={14} aria-hidden="true" /><span className="instagram-handle" dir="ltr">@arish.cars</span></a></div></div></div>
    <header className="site-header"><div className="container header-inner"><Wordmark /><nav className="desktop-nav" aria-label={t('menu')}>{navigation.map(([to, key]) => <NavLink key={to} to={to} end={to === '/'}>{t(key)}</NavLink>)}</nav><div className="header-actions"><LanguageSwitch /><NavLink className="icon-button saved-header" to="/saved" aria-label={`${t('saved')} (${savedIds.length})`}><Heart size={20} aria-hidden="true" />{savedIds.length > 0 && <span className="saved-count">{savedIds.length}</span>}</NavLink><WhatsAppLink className="button button-whatsapp desktop-contact"><MessageCircle size={17} aria-hidden="true" />{t('enquire')}</WhatsAppLink><button type="button" className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label={t('openMenu')} aria-expanded={menuOpen}><Menu size={23} aria-hidden="true" /></button></div></div></header>
    <Modal open={menuOpen} onClose={() => setMenuOpen(false)} title={t('menu')} className="navigation-drawer"><nav className="mobile-nav" aria-label={t('menu')}>{[...navigation, ['/sell', 'sell'], ['/saved', 'saved']].map(([to, key]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>{t(key)}{key === 'saved' && <span>{savedIds.length}</span>}</NavLink>)}</nav><div className="drawer-contact"><LanguageSwitch /><WhatsAppLink /><a className="button button-secondary" href={`tel:${business.phone}`}><Phone size={17} aria-hidden="true" />{t('call')} <bdi>{business.phoneDisplay}</bdi></a><p><MapPin size={16} aria-hidden="true" />{localize(business.location)}</p></div></Modal>
  </>;
}

export function Footer() {
  const { t, localize } = useApp();
  return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><Wordmark /><p>{t('footerIntro')}</p><a className="footer-social" href={business.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} aria-hidden="true" /><bdi>@arish.cars</bdi></a></div><div className="footer-links"><h3>{t('exploreLabel')}</h3>{[['/cars', 'cars'], ['/sell', 'sell'], ['/import-export', 'importExport'], ['/about', 'about']].map(([to, key]) => <Link key={to} to={to}>{t(key)}</Link>)}</div><div className="footer-contact"><h3>{t('contactLabel')}</h3><a href={`tel:${business.phone}`}><Phone size={16} aria-hidden="true" /><bdi>{business.phoneDisplay}</bdi></a><span><MapPin size={16} aria-hidden="true" />{localize(business.location)}</span><WhatsAppLink className="footer-whatsapp" /></div><div className="footer-hours"><h3>{t('hoursLabel')}</h3><Clock3 size={19} aria-hidden="true" /><p>{localize(business.hours)}</p><Link to="/contact">{t('contact')}</Link></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} <bdi>Arish Cars.</bdi> {t('footerNote')}</p><Link to="/credits">{t('imageCredits')}</Link></div></footer>;
}

export function MobileContactBar() {
  const { t } = useApp();
  return <div className="mobile-contact-bar"><a href={`tel:${business.phone}`}><Phone size={18} aria-hidden="true" />{t('call')}</a><WhatsAppLink className="mobile-whatsapp" /></div>;
}
