import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CarFront, KeyRound, MapPin, MessageCircle, Search, Ship, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { business } from '../config/business';
import { vehicles, heroImage } from '../data/vehicles';
import VehicleCard from '../components/VehicleCard';
import { ContactBanner, DemoNotice, WhatsAppLink } from '../components/ui';

const content = {
  en: {
    heroEyebrow: 'YOUR DRIVE. YOUR NEXT CHAPTER.', heroTitle: 'Your Next Car', heroTitleSecond: 'Starts Here.',
    heroBody: 'Explore buying, selling, and vehicle export enquiries with Arish Cars in Muscat, Oman.',
    heroLocation: 'Based in Muscat. Connected beyond borders.', heroImageNote: 'Illustrative vehicle photography',
    searchTitle: 'Find a car that feels like you.', brand: 'Brand', allBrands: 'All brands', body: 'Body type', allTypes: 'All body types',
    budget: 'Budget · OMR', anyBudget: 'Any budget', under8: 'Up to 8,000 OMR', under15: 'Up to 15,000 OMR', under25: 'Up to 25,000 OMR', under40: 'Up to 40,000 OMR', search: 'Find Your Car', sedan: 'Sedan', suv: 'SUV',
    brandsEyebrow: 'FAMILIAR NAMES. FRESH POSSIBILITIES.', featuredEyebrow: 'THE COLLECTION', featuredTitle: 'Find your next favourite.',
    featuredBody: 'From everyday companions to something a little extraordinary. Explore our sample showroom.',
    servicesEyebrow: 'MORE THAN THE NEXT CAR', servicesTitle: 'Where would you like to go?', servicesBody: 'Buy, sell, or explore opportunities across borders. It starts with a conversation.',
    buyTitle: 'Find a Car', buyBody: 'Explore the collection, save your favourites, and ask our team about the details that matter to you.', buyAction: 'Explore the Collection',
    sellTitle: 'Sell Your Car', sellBody: 'Ready for a change? Share your vehicle details with the team to start a selling enquiry.', sellAction: 'Tell Us About Your Car',
    exportTitle: 'Vehicle Export', exportBody: 'Planning a journey beyond Oman? Discuss vehicle shipping, destinations, and transit enquiries.', exportAction: 'Explore Import & Export',
    shippingEyebrow: 'BEYOND BORDERS', shippingTitle: 'From Oman.\nTowards new horizons.', shippingBody: 'Enquiring about shipping a vehicle from Oman to Iran? Share the vehicle and destination with Arish Cars to discuss the available options.', shippingAction: 'Ask About Shipping to Iran', shippingNote: 'Shipping options, documentation, timing and transit-plate arrangements are subject to confirmation by the team.',
    routeOrigin: 'Muscat, Oman', routeDestination: 'Iran', routeCaption: 'VEHICLE SHIPPING ENQUIRIES', routeLabel: 'Your vehicle. A new destination.',
    aboutEyebrow: 'MEET ARISH CARS', aboutTitle: 'A local conversation.\nA world of possibilities.', aboutBody: 'Based in Muscat, Arish Cars brings together buying and selling enquiries for used and foreign vehicles, alongside import and export discussions for light and heavy vehicles.', aboutAction: 'Get to Know Arish Cars',
    aboutNote: 'Come with a question. Start with a conversation.',
  },
  ar: {
    heroEyebrow: 'سيارتك. وبداية حكايتك القادمة.', heroTitle: 'سيارتك القادمة', heroTitleSecond: 'تبدأ من هنا.',
    heroBody: 'اكتشف خيارات شراء وبيع السيارات وخدمات التصدير مع شركة أريش للسيارات في مسقط، عُمان.',
    heroLocation: 'من مسقط، إلى آفاق تتخطى الحدود.', heroImageNote: 'صورة توضيحية للسيارة',
    searchTitle: 'اعثر على سيارة تشبهك.', brand: 'العلامة التجارية', allBrands: 'جميع العلامات', body: 'نوع الهيكل', allTypes: 'جميع الأنواع',
    budget: 'الميزانية · ر.ع.', anyBudget: 'جميع الميزانيات', under8: 'حتى ٨٬٠٠٠ ر.ع.', under15: 'حتى ١٥٬٠٠٠ ر.ع.', under25: 'حتى ٢٥٬٠٠٠ ر.ع.', under40: 'حتى ٤٠٬٠٠٠ ر.ع.', search: 'ابحث عن سيارتك', sedan: 'سيدان', suv: 'دفع رباعي',
    brandsEyebrow: 'أسماء مألوفة. وإمكانات جديدة.', featuredEyebrow: 'مجموعة السيارات', featuredTitle: 'اكتشف سيارتك المفضلة القادمة.',
    featuredBody: 'من سيارة تناسب يومك إلى تجربة أكثر تميزاً. تصفح مجموعة المعرض التوضيحية.',
    servicesEyebrow: 'أكثر من مجرد سيارة', servicesTitle: 'إلى أين تود أن تنطلق؟', servicesBody: 'اشترِ أو بع أو استكشف الفرص عبر الحدود. البداية دائماً حديث مع فريقنا.',
    buyTitle: 'اعثر على سيارة', buyBody: 'تصفح المجموعة، واحفظ سياراتك المفضلة، واسأل فريقنا عن التفاصيل التي تهمك.', buyAction: 'تصفح المجموعة',
    sellTitle: 'بع سيارتك', sellBody: 'هل تفكر في التغيير؟ شارك تفاصيل سيارتك مع الفريق لبدء الاستفسار عن بيعها.', sellAction: 'أخبرنا عن سيارتك',
    exportTitle: 'تصدير السيارات', exportBody: 'هل تخطط لنقل سيارتك خارج عُمان؟ استفسر عن الشحن والوجهات ولوحات العبور.', exportAction: 'اكتشف الاستيراد والتصدير',
    shippingEyebrow: 'عبر الحدود', shippingTitle: 'من عُمان.\nنحو آفاق جديدة.', shippingBody: 'هل ترغب في الاستفسار عن شحن سيارة من عُمان إلى إيران؟ شارك تفاصيل السيارة والوجهة مع شركة أريش للسيارات لمناقشة الخيارات المتاحة.', shippingAction: 'استفسر عن شحن السيارات إلى إيران', shippingNote: 'يجب تأكيد خيارات الشحن والمستندات والمواعيد وترتيبات لوحات العبور مع الفريق.',
    routeOrigin: 'مسقط، عُمان', routeDestination: 'إيران', routeCaption: 'استفسارات شحن السيارات', routeLabel: 'سيارتك. ووجهة جديدة.',
    aboutEyebrow: 'تعرّف على أريش للسيارات', aboutTitle: 'لقاء في مسقط.\nوآفاق بلا حدود.', aboutBody: 'تستقبل شركة أريش للسيارات في مسقط استفسارات شراء وبيع السيارات المستعملة والأجنبية، إلى جانب استفسارات استيراد وتصدير المركبات الخفيفة والثقيلة.', aboutAction: 'تعرّف علينا',
    aboutNote: 'ابدأ بسؤال. ودع الحديث يرسم الخطوة القادمة.',
  },
};

export default function Home() {
  const { lang, t, localize } = useApp();
  const copy = content[lang];
  const navigate = useNavigate();
  const [quick, setQuick] = useState({ brand: '', body: '', max: '' });
  const search = event => {
    event.preventDefault();
    const params = new URLSearchParams(Object.entries(quick).filter(([, value]) => value));
    navigate(`/cars${params.size ? `?${params}` : ''}`);
  };
  const shippingMessage = lang === 'ar' ? 'مرحباً شركة أريش للسيارات، أود الاستفسار عن شحن سيارة من عُمان إلى إيران. يرجى مشاركة خيارات الشحن والمستندات المطلوبة والتكلفة التقديرية.' : 'Hello Arish Cars, I would like to enquire about shipping a vehicle from Oman to Iran. Please share the available shipping options, required documents, and an indicative quotation.';
  const featured = vehicles.filter(vehicle => vehicle.featured).slice(0, 6);
  return <>
    <section className="hero">
      <div className="hero-visual"><img src={heroImage.src} alt={localize(heroImage.alt)} fetchPriority="high" width="1600" height="1000" /><span className="hero-photo-note">{copy.heroImageNote}</span></div>
      <div className="container hero-content"><div className="hero-copy"><p className="eyebrow hero-eyebrow"><span />{copy.heroEyebrow}</p><h1>{copy.heroTitle}<br /><span>{copy.heroTitleSecond}</span></h1><p className="hero-description">{copy.heroBody}</p><div className="hero-actions"><Link className="button button-gold" to="/cars">{t('explore')}</Link><WhatsAppLink className="button button-outline-light"><MessageCircle size={18} aria-hidden="true" />{t('whatsapp')}</WhatsAppLink></div><p className="hero-location"><MapPin size={16} aria-hidden="true" />{copy.heroLocation}</p></div></div>
    </section>
    <div className="container quick-search-wrap"><section className="quick-search"><div className="quick-search-title"><SlidersHorizontal size={18} aria-hidden="true" /><h2>{copy.searchTitle}</h2></div><form onSubmit={search} className="quick-search-form"><div className="field"><label htmlFor="quick-brand">{copy.brand}</label><select id="quick-brand" value={quick.brand} onChange={event => setQuick({ ...quick, brand: event.target.value })}><option value="">{copy.allBrands}</option>{business.brands.map(brand => <option key={brand} value={brand}>{brand}</option>)}</select></div><div className="field"><label htmlFor="quick-body">{copy.body}</label><select id="quick-body" value={quick.body} onChange={event => setQuick({ ...quick, body: event.target.value })}><option value="">{copy.allTypes}</option><option value="sedan">{copy.sedan}</option><option value="suv">{copy.suv}</option></select></div><div className="field"><label htmlFor="quick-budget">{copy.budget}</label><select id="quick-budget" value={quick.max} onChange={event => setQuick({ ...quick, max: event.target.value })}><option value="">{copy.anyBudget}</option><option value="8000">{copy.under8}</option><option value="15000">{copy.under15}</option><option value="25000">{copy.under25}</option><option value="40000">{copy.under40}</option></select></div><button type="submit" className="button button-primary"><Search size={18} aria-hidden="true" />{copy.search}</button></form></section></div>
    <section className="brand-strip container" aria-label={copy.brandsEyebrow}><p>{copy.brandsEyebrow}</p><div className="brand-names"><span className="brand-toyota">TOYOTA</span><span className="brand-hyundai">HYUNDAI</span><span className="brand-mercedes">Mercedes-Benz</span><span className="brand-bmw">BMW</span></div></section>
    <section className="section featured-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">{copy.featuredEyebrow}</p><h2>{copy.featuredTitle}</h2><p>{copy.featuredBody}</p></div><Link className="button button-secondary" to="/cars">{t('viewAll')}</Link></div><div className="featured-grid">{featured.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}</div><DemoNotice compact /></div></section>
    <section className="section services-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">{copy.servicesEyebrow}</p><h2>{copy.servicesTitle}</h2><p>{copy.servicesBody}</p></div></div><div className="service-grid">{[[CarFront, copy.buyTitle, copy.buyBody, copy.buyAction, '/cars'], [KeyRound, copy.sellTitle, copy.sellBody, copy.sellAction, '/sell'], [Ship, copy.exportTitle, copy.exportBody, copy.exportAction, '/import-export']].map(([Icon, title, body, action, path]) => <article className="service-card" key={path}><div className="service-icon"><Icon size={29} strokeWidth={1.4} aria-hidden="true" /></div><h3>{title}</h3><p>{body}</p><Link to={path}>{action}</Link></article>)}</div></div></section>
    <section className="shipping-section"><div className="container shipping-grid"><div className="shipping-copy"><p className="eyebrow">{copy.shippingEyebrow}</p><h2>{copy.shippingTitle}</h2><p>{copy.shippingBody}</p><WhatsAppLink message={shippingMessage} className="button button-gold"><MessageCircle size={18} aria-hidden="true" />{copy.shippingAction}</WhatsAppLink><small>{copy.shippingNote}</small></div><div className="shipping-route"><div className="route-pattern" aria-hidden="true" /><span className="route-eyebrow">{copy.routeCaption}</span><h3>{copy.routeLabel}</h3><div className="route-diagram"><div className="route-point"><span className="route-point-dot" /><strong>{copy.routeOrigin}</strong></div><div className="route-line"><Ship size={42} strokeWidth={1.2} aria-hidden="true" /></div><div className="route-point"><span className="route-point-dot" /><strong>{copy.routeDestination}</strong></div></div><span className="route-logo" aria-hidden="true" dir="ltr">ARISH CARS</span></div></div></section>
    <section className="section about-preview"><div className="container about-preview-grid"><div className="about-photo"><img src={vehicles.find(vehicle => vehicle.brand === 'Mercedes-Benz')?.images[1].src || heroImage.src} alt={localize(vehicles.find(vehicle => vehicle.brand === 'Mercedes-Benz')?.images[1].alt || heroImage.alt)} loading="lazy" width="800" height="600" /><div className="about-photo-caption"><CarFront size={18} aria-hidden="true" /><span>{copy.heroImageNote}</span></div></div><div className="about-preview-copy"><p className="eyebrow">{copy.aboutEyebrow}</p><h2>{copy.aboutTitle}</h2><p>{copy.aboutBody}</p><p className="about-note">{copy.aboutNote}</p><Link className="button button-secondary" to="/about">{copy.aboutAction}</Link></div></div></section>
    <ContactBanner />
  </>;
}
