import { CarFront, MessageCircle, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageIntro } from '../components/ui';
import EnquiryForm from '../components/EnquiryForm';
import { enquiryContent } from '../lib/enquiries';
import '../styles/enquiries.css';

export default function Sell() {
  const { lang } = useApp();
  const c = enquiryContent[lang];
  return <>
    <PageIntro eyebrow={c.sellEyebrow} title={c.sellTitle} description={c.sellDescription} />
    <section className="container enquiry-layout sell-layout">
      <aside className="enquiry-aside">
        <div className="enquiry-dark-panel">
          <span className="enquiry-feature-icon"><CarFront size={32} strokeWidth={1.5} aria-hidden="true" /></span>
          <h2>{c.sellAsideTitle}</h2>
          <p>{c.sellAsideDescription}</p>
          <ul className="enquiry-step-list">{c.sellSteps.map(step => <li key={step}><Check size={18} aria-hidden="true" /><span>{step}</span></li>)}</ul>
          <div className="enquiry-panel-foot"><MessageCircle size={20} aria-hidden="true" /><span>{c.sellNote}</span></div>
        </div>
      </aside>
      <EnquiryForm type="sell" title={c.sellFormTitle} description={c.sellFormDescription} />
    </section>
  </>;
}
