import { business } from '../config/business.js';

export const defaultFilters = {
  q: '', brand: '', body: '', min: '', max: '', year: '', transmission: '', sort: 'featured',
};

export function readFilters(searchParams) {
  return Object.fromEntries(Object.entries(defaultFilters).map(([key, value]) => [key, searchParams.get(key) ?? value]));
}

const validPrice = (value) => value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0;

export function hasInvalidPriceRange(filters) {
  return validPrice(filters.min) && validPrice(filters.max) && Number(filters.min) > Number(filters.max);
}

export function countActiveFilters(filters) {
  return ['q', 'brand', 'body', 'min', 'max', 'year', 'transmission'].filter(key => Boolean(filters[key])).length;
}

const brandAliases = {
  Toyota: 'تويوتا', Hyundai: 'هيونداي', 'Mercedes-Benz': 'مرسيدس بنز مرسيدس', BMW: 'بي إم دبليو بي ام دبليو',
};

export function filterVehicles(vehicles, filters = {}) {
  if (hasInvalidPriceRange(filters)) return [];
  const query = String(filters.q || '').trim().toLocaleLowerCase();
  const matches = vehicles.filter(vehicle => {
    const searchable = [vehicle.brand, brandAliases[vehicle.brand], vehicle.model, vehicle.year, vehicle.stockId,
      vehicle.color?.en, vehicle.color?.ar].filter(Boolean).join(' ').toLocaleLowerCase();
    if (query && !searchable.includes(query)) return false;
    if (filters.brand && vehicle.brand !== filters.brand) return false;
    if (filters.body && vehicle.bodyType !== filters.body) return false;
    if (filters.year && String(vehicle.year) !== String(filters.year)) return false;
    if (filters.transmission && vehicle.transmission !== filters.transmission) return false;
    if (validPrice(filters.min) && (vehicle.price == null || vehicle.price < Number(filters.min))) return false;
    if (validPrice(filters.max) && (vehicle.price == null || vehicle.price > Number(filters.max))) return false;
    return true;
  });
  const byPrice = (direction) => (a, b) => {
    if (a.price == null && b.price == null) return 0;
    if (a.price == null) return 1;
    if (b.price == null) return -1;
    return (a.price - b.price) * direction;
  };
  switch (filters.sort) {
    case 'price-asc': return matches.sort(byPrice(1));
    case 'price-desc': return matches.sort(byPrice(-1));
    case 'year-asc': return matches.sort((a, b) => a.year - b.year);
    case 'year-desc': return matches.sort((a, b) => b.year - a.year);
    default: return matches.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
}

export function vehicleEnquiry(vehicle, lang = 'en') {
  if (lang === 'ar') return `مرحباً ${business.name.ar}، أرغب في الاستفسار عن ${vehicle.brand} ${vehicle.model} موديل ${vehicle.year}، رقم السيارة ${vehicle.stockId}. يرجى تزويدي بالسعر الحالي ومدى التوفر وتفاصيل السيارة. شاهدت هذه السيارة ضمن النماذج التوضيحية على الموقع.`;
  return `Hello ${business.name.en}, I am interested in the ${vehicle.year} ${vehicle.brand} ${vehicle.model}, reference ${vehicle.stockId}. Please share the current price, availability, and vehicle details. I viewed this vehicle in the website's illustrative demo collection.`;
}

export const vehicleLabels = {
  sedan: { en: 'Sedan', ar: 'سيدان' }, suv: { en: 'SUV', ar: 'دفع رباعي' },
  hatchback: { en: 'Hatchback', ar: 'هاتشباك' }, pickup: { en: 'Pickup', ar: 'بيك أب' },
  automatic: { en: 'Automatic', ar: 'أوتوماتيك' }, manual: { en: 'Manual', ar: 'يدوي' },
  petrol: { en: 'Petrol', ar: 'بنزين' }, diesel: { en: 'Diesel', ar: 'ديزل' }, hybrid: { en: 'Hybrid', ar: 'هجين' },
};

export function normalizeArabicDigits(value) {
  return String(value ?? '').replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));
}

export function omanDateTime(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Muscat', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now).map(part => [part.type, part.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

export function validateViewing(values, now = new Date()) {
  const errors = {};
  const phone = normalizeArabicDigits(values.phone).trim();
  const date = normalizeArabicDigits(values.date);
  const time = normalizeArabicDigits(values.time);
  if (String(values.name || '').trim().length < 2) errors.name = 'name';
  if (!/^\+?[\d\s()-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15) errors.phone = 'phone';
  const dateObject = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  const realDate = dateObject && !Number.isNaN(dateObject.getTime()) && dateObject.toISOString().slice(0, 10) === date;
  if (!realDate || date < omanDateTime(now).date) errors.date = 'date';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.time = 'time';
  else if (!errors.date && new Date(`${date}T${time}:00+04:00`).getTime() <= now.getTime()) errors.time = 'timePast';
  return errors;
}
