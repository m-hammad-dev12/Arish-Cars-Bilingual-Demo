import { Globe2, Ship, Truck, FileText, MapPin, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageIntro } from '../components/ui';
import EnquiryForm from '../components/EnquiryForm';
import { enquiryContent } from '../lib/enquiries';
import '../styles/enquiries.css';

const serviceIcons = [Globe2, Ship, Truck, FileText];

export default function ImportExport() {
  const { lang } = useApp();
  const c = enquiryContent[lang];
  return <>
    <PageIntro eyebrow={c.exportEyebrow} title={c.exportTitle} description={c.exportDescription} />
    <section className="container export-introduction">
      <div className="export-route-card">
        <span className="eyebrow">{c.routeHeading}</span>
        <div className="export-route-visual" aria-hidden="true"><MapPin size={26} /><span className="export-route-line" /><Ship size={44} strokeWidth={1.2} /><span className="export-route-line" /><MapPin size={26} /></div>
        <div className="export-route-labels"><strong>{c.muscat}</strong><strong>{c.iran}</strong></div>
        <p>{c.routeCaption}</p>
      </div>
      <div className="export-services">{c.exportServices.map((service, index) => {
        const Icon = serviceIcons[index];
        return <article className="export-service" key={index}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><h2>{service.title}</h2><p>{service.text}</p></article>;
      })}</div>
    </section>
    <section className="export-process-section">
      <div className="container">
        <div className="enquiry-section-heading"><span className="eyebrow">{c.processEyebrow}</span><h2>{c.processTitle}</h2></div>
        <ol className="export-process">{c.exportSteps.map((step, index) => <li key={index}><span className="export-step-number" aria-hidden="true">{lang === 'ar' ? ['١','٢','٣','٤'][index] : index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </div>
    </section>
    <section className="container enquiry-layout export-form-layout" id="shipping-enquiry">
      <aside className="enquiry-aside"><div className="enquiry-explanation"><Info size={27} strokeWidth={1.6} aria-hidden="true" /><h2>{c.exportNoteTitle}</h2><p>{c.exportNote}</p></div></aside>
      <EnquiryForm type="export" title={c.exportFormTitle} description={c.exportFormDescription} />
    </section>
  </>;
}
