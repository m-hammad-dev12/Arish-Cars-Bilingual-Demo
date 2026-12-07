import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Maximize2, ChevronLeft, ChevronRight, CalendarDays, MessageCircle, MapPin, Info, CarFront } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { business } from '../config/business';
import { whatsappUrl } from '../lib/whatsapp';
import { vehicles } from '../data/vehicles';
import { vehicleEnquiry, vehicleLabels, normalizeArabicDigits, omanDateTime, validateViewing } from '../lib/vehicleFilters';
import { Modal, DemoNotice, WhatsAppLink } from '../components/ui';
import VehicleCard from '../components/VehicleCard';
import '../styles/vehicles.css';

const emptyViewing = { name: '', phone: '', date: '', time: '', notes: '' };

export default function VehicleDetail() {
  const { id } = useParams();
  const { lang, localize, isSaved, toggleSaved, formatPrice, formatNumber } = useApp();
  const vehicle = vehicles.find(item => item.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [viewingOpen, setViewingOpen] = useState(false);
  const [viewing, setViewing] = useState(emptyViewing);
  const [errors, setErrors] = useState({});
  const [preparedMessage, setPreparedMessage] = useState('');
  const formRef = useRef(null);
  const label = (en, ar) => localize({ en, ar });
  const imageCount = vehicle?.images.length || 1;

  useEffect(() => {
    setSelectedImage(0); setLightboxOpen(false); setViewingOpen(false);
    setViewing(emptyViewing); setErrors({}); setPreparedMessage('');
  }, [id]);

  useEffect(() => { setPreparedMessage(''); }, [lang]);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKey(event) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const offset = (event.key === 'ArrowRight' ? 1 : -1) * (lang === 'ar' ? -1 : 1);
        setSelectedImage(index => (index + offset + imageCount) % imageCount);
      } else if (event.key === 'Home') { event.preventDefault(); setSelectedImage(0); }
      else if (event.key === 'End') { event.preventDefault(); setSelectedImage(imageCount - 1); }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxOpen, imageCount, lang]);

  if (!vehicle) return <section className="section"><div className="container vehicles-empty-state">
    <span className="empty-state-icon"><CarFront size={34} aria-hidden="true" /></span>
    <h1>{label('Vehicle not found.', 'لم يتم العثور على السيارة.')}</h1>
    <p>{label('This reference is not in our demo collection. Explore the available examples or ask our team for help.', 'هذا الرقم غير موجود في مجموعتنا التوضيحية. تصفح السيارات المعروضة أو تواصل مع فريقنا للمساعدة.')}</p>
    <Link className="button button-primary" to="/cars">{label('Explore cars', 'تصفح السيارات')}</Link>
  </div></section>;

  const name = `${vehicle.brand} ${vehicle.model}`;
  const image = vehicle.images[selectedImage] || vehicle.images[0];
  const saved = isSaved(vehicle.id);
  const related = [...vehicles].filter(item => item.id !== id).sort((a, b) =>
    Number(b.brand === vehicle.brand) - Number(a.brand === vehicle.brand) || Number(b.bodyType === vehicle.bodyType) - Number(a.bodyType === vehicle.bodyType)).slice(0, 3);
  const specs = [
    [label('Model year', 'سنة الموديل'), String(vehicle.year)],
    [label('Mileage', 'المسافة المقطوعة'), `${formatNumber(vehicle.mileage)} ${label('km', 'كم')}`],
    [label('Transmission', 'ناقل الحركة'), localize(vehicleLabels[vehicle.transmission])],
    [label('Fuel type', 'نوع الوقود'), localize(vehicleLabels[vehicle.fuel])],
    [label('Body type', 'نوع الهيكل'), localize(vehicleLabels[vehicle.bodyType])],
    [label('Colour', 'اللون'), localize(vehicle.color)],
    [label('Engine', 'المحرك'), lang === 'ar' ? vehicle.engine.replace(/\s*L\b/g, ' لتر') : vehicle.engine],
    [label('Seats', 'المقاعد'), formatNumber(vehicle.seats)],
  ];

  function updateViewing(event) {
    const { name: field, value } = event.target;
    setViewing(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: undefined, ...(field === 'date' ? { time: undefined } : {}) }));
    setPreparedMessage('');
  }

  function submitViewing(event) {
    event.preventDefault();
    const nextErrors = validateViewing(viewing);
    const phone = normalizeArabicDigits(viewing.phone.trim());
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }
    const message = lang === 'ar' ?
      `مرحباً ${business.name.ar}، أرغب في طلب معاينة السيارة ${vehicle.brand} ${vehicle.model} موديل ${vehicle.year}، رقم السيارة ${vehicle.stockId}.\nالاسم: ${viewing.name.trim()}\nرقم التواصل: ${phone}\nالتاريخ المفضل: ${viewing.date}\nالوقت المفضل (توقيت عُمان): ${viewing.time}${viewing.notes.trim() ? `\nملاحظات: ${viewing.notes.trim()}` : ''}\nيرجى تأكيد توفر السيارة وإمكانية الموعد. أفهم أن هذا طلب للمعاينة وليس موعداً مؤكداً، وأن السيارة ضمن بيانات الموقع التوضيحية.` :
      `Hello ${business.name.en}, I would like to request a viewing of the ${vehicle.year} ${name}, reference ${vehicle.stockId}.\nName: ${viewing.name.trim()}\nContact number: ${phone}\nPreferred date: ${viewing.date}\nPreferred time (Oman time): ${viewing.time}${viewing.notes.trim() ? `\nNotes: ${viewing.notes.trim()}` : ''}\nPlease confirm the vehicle's availability and whether this time is possible. I understand this is a viewing request, not a confirmed appointment, and the vehicle is part of the website's illustrative demo data.`;
    setPreparedMessage(message);
    try { window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer'); }
    catch { /* The prepared-message link remains available if a browser blocks new tabs. */ }
  }

  const errorText = {
    name: label('Please enter your name (at least 2 characters).', 'يرجى إدخال اسمك (حرفان على الأقل).'),
    phone: label('Enter a valid contact number with 7–15 digits.', 'أدخل رقم تواصل صحيحاً يتكون من 7 إلى 15 رقماً.'),
    date: label('Choose today or a future date.', 'اختر تاريخ اليوم أو تاريخاً لاحقاً.'),
    time: label('Choose a preferred time.', 'اختر وقتاً مفضلاً.'),
    timePast: label('Choose a time later than the current time in Oman.', 'اختر وقتاً لاحقاً للوقت الحالي في عُمان.'),
  };

  return (
    <>
      <section className="vehicle-detail-section"><div className="container">
        <nav className="vehicle-breadcrumb" aria-label={label('Breadcrumb', 'مسار التنقل')}>
          <Link to="/">{label('Home', 'الرئيسية')}</Link><ChevronRight size={14} className="directional-icon" aria-hidden="true" />
          <Link to="/cars">{label('Cars', 'السيارات')}</Link><ChevronRight size={14} className="directional-icon" aria-hidden="true" />
          <span aria-current="page"><bdi>{name}</bdi></span>
        </nav>
        <div className="vehicle-detail-title">
          <div><p className="eyebrow">{vehicle.year} <span aria-hidden="true">/</span> {localize(vehicleLabels[vehicle.bodyType])}</p><h1><bdi>{name}</bdi></h1><p className="vehicle-reference">{label('Reference', 'رقم السيارة')} <bdi>{vehicle.stockId}</bdi> <span>·</span> {label('Demo listing', 'عرض توضيحي')}</p></div>
          <button className={`button button-secondary detail-save ${saved ? 'is-saved' : ''}`} type="button" onClick={() => toggleSaved(vehicle.id)} aria-pressed={saved}>
            <Heart size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />{saved ? label('Saved', 'محفوظة') : label('Save vehicle', 'حفظ السيارة')}
          </button>
        </div>
        <div className="vehicle-detail-layout">
          <div className="vehicle-detail-main">
            <div className="vehicle-gallery">
              <button type="button" className="vehicle-main-image" onClick={() => setLightboxOpen(true)} aria-haspopup="dialog" aria-label={label(`Open image ${selectedImage + 1} of ${imageCount} in gallery`, `فتح الصورة ${selectedImage + 1} من ${imageCount} في المعرض`)}>
                <img src={image.src} alt={localize(image.alt)} style={{ objectPosition: image.position }} width="1200" height="800" fetchPriority="high" />
                <span className="gallery-expand"><Maximize2 size={17} aria-hidden="true" />{label('View gallery', 'عرض المعرض')}</span>
                <span className="gallery-image-count">{selectedImage + 1} / {imageCount}</span>
              </button>
              <div className="vehicle-thumbnails" role="group" aria-label={label('Vehicle photos', 'صور السيارة')}>
                {vehicle.images.map((item, index) => <button key={`${item.src}-${index}`} type="button" className={index === selectedImage ? 'is-active' : ''}
                  onClick={() => setSelectedImage(index)} aria-pressed={index === selectedImage} aria-label={label(`Show vehicle photo ${index + 1}`, `عرض صورة السيارة ${index + 1}`)}>
                  <img src={item.src} alt={localize(item.alt)} loading="lazy" width="220" height="150" />
                </button>)}
              </div>
              <p className="gallery-caption">{label('Illustrative model photography. Photos do not represent confirmed showroom stock.', 'صور توضيحية للموديل، ولا تمثل سيارات مؤكدة التوفر في المعرض.')} <Link to="/credits">{label('Photo credits', 'مصادر الصور')}</Link></p>
            </div>
            <div className="detail-description"><p className="eyebrow">{label('A CLOSER LOOK', 'نظرة أقرب')}</p><h2>{label('Made for your next chapter.', 'لرحلتك القادمة.')}</h2><p>{localize(vehicle.description)}</p></div>
            <div className="detail-specifications"><h2>{label('Vehicle specifications', 'مواصفات السيارة')}</h2>
              <p className="specification-note">{label('Sample specifications for demonstration. Confirm all details with Arish Cars.', 'مواصفات توضيحية للعرض. يرجى تأكيد جميع التفاصيل مع شركة أريش للسيارات.')}</p>
              <dl className="vehicle-spec-grid">{specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd><bdi>{value}</bdi></dd></div>)}</dl>
            </div>
          </div>
          <aside className="vehicle-detail-aside" aria-label={label('Vehicle enquiry', 'الاستفسار عن السيارة')}>
            <div className="vehicle-enquiry-panel">
              <p className="detail-price-label">{label('Illustrative asking price', 'السعر المعروض للتوضيح')}</p>
              <p className="detail-price">{vehicle.price == null ? label('Price on request', 'السعر عند الطلب') : formatPrice(vehicle.price)}</p>
              <p className="detail-price-note">{label('Current price and availability require confirmation.', 'يجب تأكيد السعر الحالي ومدى توفر السيارة.')}</p>
              <div className="detail-contact-actions">
                <WhatsAppLink message={vehicleEnquiry(vehicle, lang)} className="button button-whatsapp"><MessageCircle size={19} aria-hidden="true" />{label('Enquire on WhatsApp', 'استفسر عبر واتساب')}</WhatsAppLink>
                <button className="button button-secondary" type="button" onClick={() => setViewingOpen(true)} aria-haspopup="dialog"><CalendarDays size={18} aria-hidden="true" />{label('Request a viewing', 'اطلب معاينة السيارة')}</button>
              </div>
              <div className="detail-location"><MapPin size={18} aria-hidden="true" /><span>{localize(business.location)}</span></div>
              <div className="detail-clarification"><Info size={18} aria-hidden="true" /><p>{label('This is a demo vehicle. Ask our team for the current stock, actual specifications and viewing arrangements.', 'هذه سيارة توضيحية. اسأل فريقنا عن السيارات المتوفرة والمواصفات الفعلية وترتيبات المعاينة.')}</p></div>
              <a className="detail-call-link" href={business.phoneHref || `tel:${business.phone}`}>
                {label('Prefer a call?', 'تفضل الاتصال؟')} <bdi>{business.phoneDisplay}</bdi>
              </a>
            </div>
            <div className="detail-export-note"><h3>{label('Thinking beyond Oman?', 'تفكر في الشحن خارج عُمان؟')}</h3><p>{label('Ask about vehicle export and shipping enquiries from Oman to Iran.', 'استفسر عن تصدير السيارات وشحنها من عُمان إلى إيران.')}</p><Link to="/import-export">{label('Explore import & export', 'الاستيراد والتصدير')}</Link></div>
          </aside>
        </div>
      </div></section>
      <section className="section related-vehicles"><div className="container">
        <div className="related-heading"><div><p className="eyebrow">{label('KEEP EXPLORING', 'تابع الاستكشاف')}</p><h2>{label('You may also like.', 'قد تعجبك أيضاً.')}</h2></div><Link className="button button-secondary" to="/cars">{label('View all cars', 'عرض جميع السيارات')}</Link></div>
        <DemoNotice compact />
        <div className="vehicle-grid">{related.map(item => <VehicleCard key={item.id} vehicle={item} />)}</div>
      </div></section>
      <Modal open={lightboxOpen} onClose={() => setLightboxOpen(false)} title={`${name} — ${label('Photo gallery', 'معرض الصور')}`} className="vehicle-lightbox">
        <div className="lightbox-image-wrap"><img src={image.src} alt={localize(image.alt)} style={{ objectPosition: image.position }} />
          {imageCount > 1 && <><button type="button" className="lightbox-prev" onClick={() => setSelectedImage(index => (index - 1 + imageCount) % imageCount)} aria-label={label('Previous photo', 'الصورة السابقة')}>
            {lang === 'ar' ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}</button>
          <button type="button" className="lightbox-next" onClick={() => setSelectedImage(index => (index + 1) % imageCount)} aria-label={label('Next photo', 'الصورة التالية')}>
            {lang === 'ar' ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}</button></>}
        </div>
        <p className="lightbox-caption" aria-live="polite">{label(`Photo ${selectedImage + 1} of ${imageCount}`, `الصورة ${selectedImage + 1} من ${imageCount}`)} <span>·</span> {label('Illustrative model photography', 'صور توضيحية للموديل')}</p>
      </Modal>
      <Modal open={viewingOpen} onClose={() => setViewingOpen(false)} title={label('Request a viewing', 'طلب معاينة السيارة')} className="viewing-modal">
        <p className="viewing-intro">{label('Share a preferred time. Our team will confirm the vehicle and appointment directly with you.', 'حدد الموعد المفضل لديك، وسيتواصل فريقنا معك لتأكيد توفر السيارة وإمكانية الموعد.')}</p>
        <div className="viewing-vehicle"><bdi>{vehicle.year} {name}</bdi><span><bdi>{vehicle.stockId}</bdi></span></div>
        <form noValidate ref={formRef} onSubmit={submitViewing} className="viewing-form">
          <div className="viewing-form-grid">
            <div className="viewing-field"><label htmlFor="viewing-name">{label('Your name', 'الاسم')} <span aria-hidden="true">*</span></label>
              <input id="viewing-name" name="name" autoComplete="name" required maxLength="100" value={viewing.name} onChange={updateViewing} placeholder={label('Full name', 'الاسم الكامل')} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'viewing-name-error' : undefined} />
              {errors.name && <p id="viewing-name-error" className="field-error">{errorText.name}</p>}
            </div>
            <div className="viewing-field"><label htmlFor="viewing-phone">{label('Contact number', 'رقم التواصل')} <span aria-hidden="true">*</span></label>
              <input id="viewing-phone" name="phone" type="tel" autoComplete="tel" required maxLength="25" dir="ltr" value={viewing.phone} onChange={updateViewing} placeholder="+968 9XXX XXXX" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'viewing-phone-error' : undefined} />
              {errors.phone && <p id="viewing-phone-error" className="field-error">{errorText.phone}</p>}
            </div>
            <div className="viewing-field"><label htmlFor="viewing-date">{label('Preferred date', 'التاريخ المفضل')} <span aria-hidden="true">*</span></label>
              <input id="viewing-date" name="date" type="date" required min={omanDateTime().date} value={viewing.date} onChange={updateViewing} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'viewing-date-error' : undefined} />
              {errors.date && <p id="viewing-date-error" className="field-error">{errorText.date}</p>}
            </div>
            <div className="viewing-field"><label htmlFor="viewing-time">{label('Preferred time (Oman)', 'الوقت المفضل (توقيت عُمان)')} <span aria-hidden="true">*</span></label>
              <input id="viewing-time" name="time" type="time" required value={viewing.time} onChange={updateViewing} aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'viewing-time-error' : undefined} />
              {errors.time && <p id="viewing-time-error" className="field-error">{errorText[errors.time]}</p>}
            </div>
          </div>
          <div className="viewing-field"><label htmlFor="viewing-notes">{label('Anything else? (optional)', 'هل لديك ملاحظات؟ (اختياري)')}</label>
            <textarea id="viewing-notes" name="notes" maxLength="1500" rows="3" value={viewing.notes} onChange={updateViewing} placeholder={label('Let us know what you would like to discuss.', 'أخبرنا بما ترغب في مناقشته.')} />
          </div>
          <p className="viewing-hours">{label('Business hours:', 'ساعات العمل:')} {localize(business.hours)}. {label('All viewing requests require confirmation.', 'جميع طلبات المعاينة تحتاج إلى تأكيد.')}</p>
          <button className="button button-whatsapp" type="submit"><MessageCircle size={18} aria-hidden="true" />{label('Send request on WhatsApp', 'أرسل الطلب عبر واتساب')}</button>
          <p className="viewing-privacy">{label('Your details are used to prepare a WhatsApp message and are not saved by this demo.', 'تُستخدم بياناتك لإعداد رسالة واتساب، ولا يحفظها هذا الموقع التوضيحي.')}</p>
          {preparedMessage && <div className="viewing-message-ready" role="status"><p>{label('Your message is ready. Review and send it in WhatsApp. The team must confirm the viewing.', 'رسالتك جاهزة. راجعها وأرسلها عبر واتساب. يجب أن يؤكد الفريق موعد المعاينة.')}</p><WhatsAppLink message={preparedMessage}>{label('Open the prepared message', 'فتح الرسالة الجاهزة')}</WhatsAppLink></div>}
        </form>
      </Modal>
    </>
  );
}
