import { useId, useRef, useState } from 'react';
import { MessageCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { whatsappUrl } from '../lib/whatsapp';
import { enquiryContent, initialValues, prepareEnquiryMessage, validateEnquiry } from '../lib/enquiries';

const formFields = {
  sell: [
    { name: 'name', placeholder: 'namePlaceholder', autoComplete: 'name', required: true },
    { name: 'contact', placeholder: 'contactPlaceholder', type: 'tel', autoComplete: 'tel', required: true, numeric: true },
    { name: 'brand', placeholder: 'brandPlaceholder', required: true },
    { name: 'model', placeholder: 'modelPlaceholder', required: true },
    { name: 'year', placeholder: 'yearPlaceholder', inputMode: 'numeric', required: true, numeric: true, maxLength: 4 },
    { name: 'mileage', placeholder: 'mileagePlaceholder', inputMode: 'numeric', required: true, numeric: true },
    { name: 'expectedPrice', placeholder: 'pricePlaceholder', inputMode: 'decimal', numeric: true, wide: true },
    { name: 'details', placeholder: 'detailsPlaceholder', textarea: true, wide: true }
  ],
  export: [
    { name: 'name', placeholder: 'namePlaceholder', autoComplete: 'name', required: true },
    { name: 'contact', placeholder: 'contactPlaceholder', type: 'tel', autoComplete: 'tel', required: true, numeric: true },
    { name: 'vehicleType', options: ['car', 'suv', 'light', 'heavy', 'other'], required: true },
    { name: 'makeModel', placeholder: 'makeModelPlaceholder', required: true },
    { name: 'currentLocation', placeholder: 'currentLocationPlaceholder', required: true },
    { name: 'destination', placeholder: 'destinationPlaceholder', required: true },
    { name: 'notes', placeholder: 'notesPlaceholder', textarea: true, wide: true }
  ],
  contact: [
    { name: 'name', placeholder: 'namePlaceholder', autoComplete: 'name', required: true },
    { name: 'contact', placeholder: 'contactPlaceholder', type: 'tel', autoComplete: 'tel', required: true, numeric: true },
    { name: 'enquiryType', options: ['buying', 'selling', 'shipping', 'general'], required: true, wide: true },
    { name: 'message', placeholder: 'messagePlaceholder', textarea: true, required: true, wide: true }
  ]
};

export default function EnquiryForm({ type = 'contact', title, description }) {
  const { lang } = useApp();
  const c = enquiryContent[lang];
  const [values, setValues] = useState({ ...initialValues[type] });
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);
  const formRef = useRef(null);
  const id = useId();
  const draftUrl = whatsappUrl(prepareEnquiryMessage(type, values, lang));
  const submitLabel = c[{ sell: 'sendSell', export: 'sendExport', contact: 'sendContact' }[type]];

  function change(event) {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    setPrepared(false);
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateEnquiry(type, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setPrepared(false);
      formRef.current?.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    setPrepared(true);
    try { window.open(draftUrl, '_blank', 'noopener,noreferrer'); }
    catch { /* The prepared-message link stays available when new tabs are blocked. */ }
  }

  return (
    <section className="enquiry-form-card" aria-labelledby={`${id}-heading`}>
      <div className="enquiry-form-heading">
        <h2 id={`${id}-heading`}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <form ref={formRef} className="enquiry-form" onSubmit={submit} noValidate>
        <div className="enquiry-fields">
          {formFields[type].map(field => {
            const fieldId = `${id}-${field.name}`;
            const error = errors[field.name];
            const props = {
              id: fieldId, name: field.name, value: values[field.name], onChange: change,
              required: field.required, 'aria-invalid': !!error,
              'aria-describedby': error ? `${fieldId}-error` : undefined,
              placeholder: field.placeholder ? c[field.placeholder] : undefined,
              autoComplete: field.autoComplete || 'off',
              dir: field.numeric ? 'ltr' : undefined,
              maxLength: field.maxLength || (field.textarea ? 2000 : 120)
            };
            return (
              <div className={`field enquiry-field ${field.wide ? 'enquiry-field-wide' : ''}`} key={field.name}>
                <label htmlFor={fieldId}>
                  {c[field.name]}
                  {field.required ? <span className="enquiry-required" aria-label={c.required}>*</span> : <span className="enquiry-optional">{c.optional}</span>}
                </label>
                {field.options ? (
                  <select {...props}>
                    <option value="">{c.select}</option>
                    {field.options.map(option => <option key={option} value={option}>{c[option]}</option>)}
                  </select>
                ) : field.textarea ? <textarea {...props} rows={5} /> : <input {...props} type={field.type || 'text'} inputMode={field.inputMode} />}
                {error && <span className="enquiry-field-error" id={`${fieldId}-error`}>{c.errors[error]}</span>}
              </div>
            );
          })}
        </div>
        {Object.values(errors).some(Boolean) && <p className="enquiry-error-summary" role="alert"><AlertCircle size={17} aria-hidden="true" />{c.errorSummary}</p>}
        <div className="enquiry-submit">
          <button className="button button-whatsapp" type="submit"><MessageCircle size={19} aria-hidden="true" />{submitLabel}</button>
          <p>{c.formHint}</p>
        </div>
        {prepared && <div className="enquiry-ready" role="status">
          <strong>{c.ready}</strong><p>{c.readyHelp}</p>
          <a href={draftUrl} target="_blank" rel="noopener noreferrer">{c.continue}<ExternalLink size={15} aria-hidden="true" /></a>
        </div>}
      </form>
    </section>
  );
}
