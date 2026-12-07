import { useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext';
import { Header, Footer, MobileContactBar } from './components/Layout';
import { PageIntro } from './components/ui';
import Home from './pages/Home';
import Cars from './pages/Cars';
import VehicleDetail from './pages/VehicleDetail';
import Saved from './pages/Saved';
import Sell from './pages/Sell';
import ImportExport from './pages/ImportExport';
import About from './pages/About';
import Contact from './pages/Contact';
import Credits from './pages/Credits';

function RouteEffects() {
  const { pathname } = useLocation();
  const { lang, t } = useApp();
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
      lastPath.current = pathname;
    }
  }, [pathname]);
  useEffect(() => {
    const key = pathname === '/' ? 'home' : pathname.startsWith('/cars') ? 'cars' : ({ '/saved': 'saved', '/sell': 'sell', '/import-export': 'importExport', '/about': 'about', '/contact': 'contact', '/credits': 'imageCredits' }[pathname]);
    document.title = `${key ? t(key) : t('home')} | ${lang === 'ar' ? 'شركة أريش للسيارات' : 'Arish Cars'}`;
  }, [pathname, lang, t]);
  return null;
}

function NotFound() {
  const { t } = useApp();
  return <><PageIntro eyebrow="ARISH CARS" title={t('notFoundTitle')} description={t('notFoundBody')} /><div className="container not-found"><Link className="button button-primary" to="/">{t('backHome')}</Link></div></>;
}

export default function App() {
  return <><RouteEffects /><Header /><main id="main-content" tabIndex={-1}><Routes><Route path="/" element={<Home />} /><Route path="/cars" element={<Cars />} /><Route path="/cars/:id" element={<VehicleDetail />} /><Route path="/saved" element={<Saved />} /><Route path="/sell" element={<Sell />} /><Route path="/import-export" element={<ImportExport />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="/credits" element={<Credits />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /><MobileContactBar /></>;
}
