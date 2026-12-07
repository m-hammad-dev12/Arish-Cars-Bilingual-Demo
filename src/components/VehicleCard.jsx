import { Link } from 'react-router-dom';
import { Heart, Gauge, Settings2, Fuel, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WhatsAppLink } from './ui';
import { vehicleEnquiry, vehicleLabels } from '../lib/vehicleFilters';
import '../styles/vehicles.css';

export default function VehicleCard({ vehicle }) {
  const { lang, localize, isSaved, toggleSaved, formatPrice, formatNumber } = useApp();
  const saved = isSaved(vehicle.id);
  const name = `${vehicle.brand} ${vehicle.model}`;
  const label = (en, ar) => localize({ en, ar });
  return (
    <article className="vehicle-card">
      <div className="vehicle-card-media">
        <Link to={`/cars/${vehicle.id}`} className="vehicle-image-link" aria-label={`${label('View details for', 'عرض تفاصيل')} ${name}`}>
          <img src={vehicle.images[0].src} alt={localize(vehicle.images[0].alt)} style={{ objectPosition: vehicle.images[0].position }} loading="lazy" width="800" height="560" />
        </Link>
        <span className="sample-pill">{label('Demo vehicle', 'سيارة توضيحية')}</span>
        <button className={`save-car ${saved ? 'is-saved' : ''}`} type="button" onClick={() => toggleSaved(vehicle.id)}
          aria-pressed={saved} aria-label={`${saved ? label('Remove from saved', 'إزالة من المحفوظات') : label('Save vehicle', 'حفظ السيارة')}: ${name}`}>
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>
      <div className="vehicle-card-content">
        <div className="vehicle-card-overline"><span>{localize(vehicleLabels[vehicle.bodyType] || { en: vehicle.bodyType, ar: vehicle.bodyType })}</span><span>{vehicle.year}</span></div>
        <h3><Link to={`/cars/${vehicle.id}`}><bdi>{name}</bdi></Link></h3>
        <div className="vehicle-card-specs">
          <span><Gauge size={15} aria-hidden="true" />{formatNumber(vehicle.mileage)} {label('km', 'كم')}</span>
          <span><Settings2 size={15} aria-hidden="true" />{localize(vehicleLabels[vehicle.transmission])}</span>
          <span><Fuel size={15} aria-hidden="true" />{localize(vehicleLabels[vehicle.fuel])}</span>
        </div>
        <div className="vehicle-card-price">
          <strong>{vehicle.price == null ? label('Price on request', 'السعر عند الطلب') : formatPrice(vehicle.price)}</strong>
          <span>{label('Illustrative price', 'سعر توضيحي')}</span>
        </div>
        <div className="vehicle-card-actions">
          <Link className="button button-primary car-details-button" to={`/cars/${vehicle.id}`}>{label('View details', 'عرض التفاصيل')}</Link>
          <WhatsAppLink message={vehicleEnquiry(vehicle, lang)} className="button car-enquire-button"
            aria-label={`${label('Enquire on WhatsApp about', 'استفسر عبر واتساب عن')} ${name}`}>
            <MessageCircle size={17} aria-hidden="true" /><span>{label('Enquire', 'استفسر')}</span>
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}
