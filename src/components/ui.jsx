import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Info, MessageCircle, Phone, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { whatsappUrl, generalMessage } from '../lib/whatsapp';
import { business } from '../config/business';

export function WhatsAppLink({ message, className = 'button button-whatsapp', children, ...props }) {
  const { lang, t } = useApp();
  return <a href={whatsappUrl(message || generalMessage(lang))} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children || <><MessageCircle size={18} aria-hidden="true" />{t('whatsapp')}</>}</a>;
}

export function PageIntro({ eyebrow, title, description, children }) {
  return <header className="page-intro"><div className="container"><div className="page-intro-copy">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <p className="page-intro-description">{description}</p>}</div>{children}</div></header>;
}

export function DemoNotice({ compact = false }) {
  const { t } = useApp();
  return <aside className={`demo-notice${compact ? ' compact' : ''}`}><Info size={17} aria-hidden="true" /><p>{!compact && <strong>{t('demoTitle')} </strong>}{t('demoNotice')}</p></aside>;
}

export function Modal({ open, onClose, title, children, className = '' }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  const labelId = useId();
  const { t } = useApp();
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const focused = document.activeElement;
    const root = document.getElementById('root');
    const previousOverflow = document.body.style.overflow;
    const previousInert = root.inert;
    document.body.style.overflow = 'hidden';
    root.inert = true;
    const panel = panelRef.current;
    const focusables = () => [...panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')].filter(element => element.getClientRects().length > 0);
    (focusables()[0] || panel).focus();
    const keydown = event => {
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); }
      if (event.key === 'Tab') {
        const nodes = focusables();
        if (!nodes.length) { event.preventDefault(); panel.focus(); return; }
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', keydown);
    return () => {
      document.removeEventListener('keydown', keydown);
      document.body.style.overflow = previousOverflow;
      root.inert = previousInert;
      if (focused instanceof HTMLElement && focused.isConnected) focused.focus();
    };
  }, [open]);
  if (!open) return null;
  return createPortal(<div className={`modal-backdrop ${className.includes('drawer') ? 'drawer-backdrop' : ''}`} onClick={event => { if (event.target === event.currentTarget) onClose(); }}><section className={`modal-panel ${className}`} ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={labelId} tabIndex={-1}><div className="modal-heading"><h2 id={labelId}>{title}</h2><button type="button" className="icon-button" onClick={onClose} aria-label={t('close')}><X size={22} aria-hidden="true" /></button></div><div className="modal-content">{children}</div></section></div>, document.body);
}

export function ContactBanner() {
  const { t } = useApp();
  return <section className="contact-banner"><div className="container contact-banner-inner"><div><p className="eyebrow">{t('contactEyebrow')}</p><h2>{t('contactTitle')}</h2><p>{t('contactBody')}</p></div><div className="contact-banner-actions"><WhatsAppLink /><a className="button button-outline-light" href={`tel:${business.phone}`}><Phone size={17} aria-hidden="true" /><bdi>{business.phoneDisplay}</bdi></a></div></div></section>;
}
