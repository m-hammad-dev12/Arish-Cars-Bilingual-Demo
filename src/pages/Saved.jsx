import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { vehicles } from '../data/vehicles';
import { PageIntro, DemoNotice } from '../components/ui';
import VehicleCard from '../components/VehicleCard';

export default function Saved() {
  const { localize, savedIds, formatNumber } = useApp();
  const savedVehicles = vehicles.filter(vehicle => savedIds.includes(vehicle.id));
  const label = (en, ar) => localize({ en, ar });
  return (
    <>
      <PageIntro eyebrow={label('YOUR SHORTLIST', 'قائمتك المختارة')} title={label('A few favourites.', 'سياراتك المفضلة.')}
        description={label('Keep the cars that caught your eye together. Your shortlist is saved in this browser, ready for your next visit.', 'اجمع السيارات التي لفتت انتباهك في مكان واحد. تُحفظ قائمتك في هذا المتصفح لتعود إليها لاحقاً.')} />
      <section className="section"><div className="container">
        {savedVehicles.length > 0 ? <>
          <DemoNotice />
          <div className="saved-results-heading"><p>{formatNumber(savedVehicles.length)} {label('saved vehicles', 'سيارات محفوظة')}</p><Link className="text-link" to="/cars">{label('Explore all cars', 'تصفح جميع السيارات')}</Link></div>
          <div className="vehicle-grid">{savedVehicles.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}</div>
        </> : <div className="vehicles-empty-state saved-empty-state">
          <span className="empty-state-icon"><Heart size={34} aria-hidden="true" /></span>
          <h2>{label('Your shortlist starts here.', 'ابدأ قائمتك المفضلة هنا.')}</h2>
          <p>{label('Tap the heart on any vehicle to save it here. Browse the collection and find a car that feels right for you.', 'اضغط على رمز القلب في أي سيارة لحفظها هنا. تصفح المجموعة واختر السيارة المناسبة لك.')}</p>
          <Link className="button button-primary" to="/cars">{label('Explore cars', 'تصفح السيارات')}</Link>
        </div>}
      </div></section>
    </>
  );
}
