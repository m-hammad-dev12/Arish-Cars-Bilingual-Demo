import { Phone, MessageCircle, MapPin, Clock3, Instagram, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { business } from '../config/business';
import { generalMessage } from '../lib/whatsapp';
import { PageIntro, WhatsAppLink } from '../components/ui';
import EnquiryForm from '../components/EnquiryForm';
import { enquiryContent } from '../lib/enquiries';
import '../styles/enquiries.css';

export default function Contact() {
  const { lang, localize } = useApp();
  const c = enquiryContent[lang];
  return <>
    <PageIntro eyebrow={c.contactEyebrow} title={c.contactTitle} description={c.contactDescription} />
    <section className="container enquiry-layout contact-layout">
      <aside className="enquiry-aside contact-aside">
        <div className="enquiry-dark-panel contact-details-panel">
          <h2>{c.contactCardTitle}</h2><p>{c.contactCardDescription}</p>
          <div className="contact-info-row"><Phone size={20} aria-hidden="true" /><div><span>{c.phoneLabel}</span><a href={`tel:${business.phone}`} className="contact-phone"><bdi dir="ltr">{business.phoneDisplay}</bdi></a></div></div>
          <div className="contact-info-row"><MapPin size={20} aria-hidden="true" /><div><span>{c.locationLabel}</span><p>{localize(business.location)}</p></div></div>
          <div className="contact-info-row"><Clock3 size={20} aria-hidden="true" /><div><span>{c.hoursLabel}</span><p>{localize(business.hours)}</p></div></div>
          <div className="contact-info-row"><Instagram size={20} aria-hidden="true" /><div><span>{c.socialLabel}</span><a href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label={c.instagram}><bdi dir="ltr">@arish.cars</bdi><ExternalLink size={14} aria-hidden="true" /></a></div></div>
          <div className="contact-direct-actions"><WhatsAppLink message={generalMessage(lang)} className="button button-whatsapp"><MessageCircle size={18} aria-hidden="true" />{c.whatsapp}</WhatsAppLink><a className="button contact-call-button" href={`tel:${business.phone}`}><Phone size={17} aria-hidden="true" />{c.call}</a></div>
        </div>
        <div className="contact-map-card"><MapPin size={26} strokeWidth={1.5} aria-hidden="true" /><h2>{c.mapTitle}</h2><p>{c.mapText}</p><a href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer">{c.mapAction}<ExternalLink size={15} aria-hidden="true" /></a><span className="contact-map-note">{c.mapNote}</span></div>
      </aside>
      <div><EnquiryForm type="contact" title={c.contactFormTitle} description={c.contactFormDescription} /><p className="contact-form-note">{c.contactNote}</p></div>
    </section>
  </>;
}
