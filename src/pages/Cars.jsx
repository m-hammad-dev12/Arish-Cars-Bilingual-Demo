import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, SearchX, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { vehicles } from '../data/vehicles';
import { PageIntro, DemoNotice, Modal } from '../components/ui';
import VehicleCard from '../components/VehicleCard';
import { readFilters, filterVehicles, countActiveFilters, hasInvalidPriceRange, vehicleLabels } from '../lib/vehicleFilters';
import '../styles/vehicles.css';

export default function Cars() {
  const { localize, formatNumber, savedIds } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filters = readFilters(searchParams);
  const results = filterVehicles(vehicles, filters);
  const activeCount = countActiveFilters(filters);
  const invalidRange = hasInvalidPriceRange(filters);
  const label = (en, ar) => localize({ en, ar });
  const brands = [...new Set(vehicles.map(vehicle => vehicle.brand))].sort();
  const bodyTypes = [...new Set(vehicles.map(vehicle => vehicle.bodyType))];
  const years = [...new Set(vehicles.map(vehicle => vehicle.year))].sort((a, b) => b - a);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value && !(key === 'sort' && value === 'featured')) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  function clearFilters() { setSearchParams({}, { replace: true }); }

  function filterFields(prefix) {
    return (
      <div className="inventory-filter-fields">
        <div className="inventory-field">
          <label htmlFor={`${prefix}-brand`}>{label('Brand', 'العلامة التجارية')}</label>
          <select id={`${prefix}-brand`} value={filters.brand} onChange={event => updateFilter('brand', event.target.value)}>
            <option value="">{label('All brands', 'جميع العلامات')}</option>
            {brands.map(brand => <option key={brand} value={brand}>{brand}</option>)}
          </select>
        </div>
        <div className="inventory-field">
          <label htmlFor={`${prefix}-body`}>{label('Body type', 'نوع الهيكل')}</label>
          <select id={`${prefix}-body`} value={filters.body} onChange={event => updateFilter('body', event.target.value)}>
            <option value="">{label('All body types', 'جميع أنواع الهيكل')}</option>
            {bodyTypes.map(body => <option key={body} value={body}>{localize(vehicleLabels[body])}</option>)}
          </select>
        </div>
        <fieldset className="inventory-price-fieldset">
          <legend>{label('Budget (OMR)', 'الميزانية (ر.ع.)')}</legend>
          <div className="inventory-price-inputs">
            <div className="inventory-field">
              <label htmlFor={`${prefix}-min`}>{label('Minimum', 'الحد الأدنى')}</label>
              <input id={`${prefix}-min`} type="number" min="0" step="100" inputMode="numeric" value={filters.min}
                placeholder="0" onChange={event => updateFilter('min', event.target.value)} aria-invalid={invalidRange || undefined}
                aria-describedby={invalidRange ? `${prefix}-price-error` : undefined} />
            </div>
            <div className="inventory-field">
              <label htmlFor={`${prefix}-max`}>{label('Maximum', 'الحد الأعلى')}</label>
              <input id={`${prefix}-max`} type="number" min="0" step="100" inputMode="numeric" value={filters.max}
                placeholder={label('Any', 'بدون حد')} onChange={event => updateFilter('max', event.target.value)} aria-invalid={invalidRange || undefined}
                aria-describedby={invalidRange ? `${prefix}-price-error` : undefined} />
            </div>
          </div>
          {invalidRange && <p className="field-error" id={`${prefix}-price-error`}>{label('Maximum must be at least the minimum.', 'يجب أن يكون الحد الأعلى مساوياً للحد الأدنى أو أكبر منه.')}</p>}
        </fieldset>
        <div className="inventory-field">
          <label htmlFor={`${prefix}-year`}>{label('Model year', 'سنة الموديل')}</label>
          <select id={`${prefix}-year`} value={filters.year} onChange={event => updateFilter('year', event.target.value)}>
            <option value="">{label('All years', 'جميع السنوات')}</option>
            {years.map(year => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>
        <div className="inventory-field">
          <label htmlFor={`${prefix}-transmission`}>{label('Transmission', 'ناقل الحركة')}</label>
          <select id={`${prefix}-transmission`} value={filters.transmission} onChange={event => updateFilter('transmission', event.target.value)}>
            <option value="">{label('All transmissions', 'جميع أنواع النواقل')}</option>
            <option value="automatic">{label('Automatic', 'أوتوماتيك')}</option>
            <option value="manual">{label('Manual', 'يدوي')}</option>
          </select>
        </div>
        <button className="inventory-reset" type="button" onClick={clearFilters} disabled={!activeCount && filters.sort === 'featured'}>
          <RotateCcw size={16} aria-hidden="true" />{label('Clear all filters', 'مسح جميع الفلاتر')}
        </button>
      </div>
    );
  }

  return (
    <>
      <PageIntro eyebrow={label('THE COLLECTION', 'مجموعة السيارات')} title={label('Find your next car.', 'اعثر على سيارتك القادمة.')}
        description={label('From everyday journeys to something a little extraordinary. Explore our illustrative selection, then talk to our team.', 'من رحلاتك اليومية إلى تجربة قيادة مميزة. تصفح مجموعتنا التوضيحية ثم تواصل مع فريقنا.')} />
      <section className="section inventory-section" aria-label={label('Vehicle inventory', 'قائمة السيارات')}>
        <div className="container">
          <DemoNotice />
          <div className="inventory-toolbar">
            <div className="inventory-search-wrap">
              <Search size={20} aria-hidden="true" />
              <label className="sr-only" htmlFor="inventory-search">{label('Search vehicles', 'البحث عن سيارة')}</label>
              <input id="inventory-search" type="search" value={filters.q} placeholder={label('Search by make, model or reference…', 'ابحث بالعلامة أو الموديل أو رقم السيارة…')}
                onChange={event => updateFilter('q', event.target.value)} />
            </div>
            <button type="button" className="button button-secondary mobile-filter-trigger" onClick={() => setFiltersOpen(true)} aria-haspopup="dialog">
              <SlidersHorizontal size={18} aria-hidden="true" />{label('Filters', 'الفلاتر')}{activeCount > 0 && <span className="filter-count">{activeCount}</span>}
            </button>
            <Link to="/saved" className="inventory-saved-link"><Heart size={18} aria-hidden="true" />{label('Saved', 'المحفوظة')} ({formatNumber(savedIds.length)})</Link>
          </div>
          <div className="inventory-layout">
            <aside className="inventory-sidebar" aria-label={label('Filter vehicles', 'تصفية السيارات')}>
              <h2><SlidersHorizontal size={18} aria-hidden="true" />{label('Refine your search', 'خصص بحثك')}</h2>
              {filterFields('desktop')}
              <div className="inventory-help"><p>{label('Have something specific in mind?', 'هل تبحث عن سيارة معينة؟')}</p><Link to="/contact">{label('Let’s talk.', 'تواصل معنا.')}</Link></div>
            </aside>
            <div className="inventory-results">
              <div className="inventory-results-heading">
                <p aria-live="polite" aria-atomic="true"><strong>{formatNumber(results.length)}</strong> {label('demo vehicles', 'سيارات توضيحية')}
                  {activeCount > 0 && <span className="results-filtered">{label(' · Filtered', ' · بعد التصفية')}</span>}
                </p>
                <div className="inventory-sort">
                  <label htmlFor="inventory-sort">{label('Sort by', 'ترتيب حسب')}</label>
                  <select id="inventory-sort" value={filters.sort} onChange={event => updateFilter('sort', event.target.value)}>
                    <option value="featured">{label('Featured first', 'المميزة أولاً')}</option>
                    <option value="price-asc">{label('Price: low to high', 'السعر: من الأقل للأعلى')}</option>
                    <option value="price-desc">{label('Price: high to low', 'السعر: من الأعلى للأقل')}</option>
                    <option value="year-desc">{label('Year: newest first', 'السنة: الأحدث أولاً')}</option>
                    <option value="year-asc">{label('Year: oldest first', 'السنة: الأقدم أولاً')}</option>
                  </select>
                </div>
              </div>
              {results.length ? (
                <div className="vehicle-grid inventory-vehicle-grid">{results.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}</div>
              ) : (
                <div className="vehicles-empty-state">
                  <span className="empty-state-icon"><SearchX size={34} aria-hidden="true" /></span>
                  <h2>{label('No cars match just yet.', 'لا توجد سيارات مطابقة حالياً.')}</h2>
                  <p>{invalidRange ? label('Check your budget range, or clear your filters to explore the full demo collection.', 'راجع نطاق الميزانية أو امسح الفلاتر لاستعراض جميع السيارات التوضيحية.') : label('Try a different model, a wider budget, or fewer filters. You can also ask our team about the car you have in mind.', 'جرّب موديلًا آخر أو ميزانية أوسع أو عددًا أقل من الفلاتر. يمكنك أيضاً سؤال فريقنا عن السيارة التي تبحث عنها.')}</p>
                  <div className="empty-state-actions"><button className="button button-primary" type="button" onClick={clearFilters}>{label('Clear filters', 'مسح الفلاتر')}</button><Link className="button button-secondary" to="/contact">{label('Ask our team', 'اسأل فريقنا')}</Link></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <Modal open={filtersOpen} onClose={() => setFiltersOpen(false)} title={label('Refine your search', 'خصص بحثك')} className="filter-drawer">
        {filterFields('mobile')}
        <button className="button button-primary filter-show-results" type="button" onClick={() => setFiltersOpen(false)}>
          {label(`Show ${results.length} vehicles`, `عرض ${results.length} سيارات`)}
        </button>
      </Modal>
    </>
  );
}
