import { useApp } from '../context/AppContext';
import { imageCredits } from '../data/vehicles';
import { PageIntro } from '../components/ui';

export default function Credits() {
  const { lang } = useApp();
  const text = lang === 'ar' ? {
    eyebrow: 'الصور والمصادر', title: 'مصادر صور المعرض.',
    description: 'صور مرخصة تُستخدم لتوضيح تجربة التصفح. لا تمثل هذه الصور سيارات مؤكدة في مخزون أريش للسيارات.',
    intro: 'قد تختلف الصور التوضيحية عن سنة الموديل الدقيقة أو التجهيزات أو السيارة المعروضة فعلياً. تواصل مع أريش للسيارات لتأكيد الصور والمواصفات والتوفر قبل اتخاذ أي قرار.',
    by: 'التصوير', source: 'المصدر الأصلي', license: 'الترخيص',
  } : {
    eyebrow: 'PHOTOGRAPHY & SOURCES', title: 'Behind the showroom imagery.',
    description: 'Licensed photography illustrating the browsing experience. These photographs do not represent confirmed Arish Cars stock.',
    intro: 'Illustrative photography may differ from the exact model year, trim, or vehicle offered by the business. Ask Arish Cars to confirm the photographs, specifications, and availability before making a decision.',
    by: 'Photography', source: 'Original photo', license: 'License',
  };
  return <><PageIntro eyebrow={text.eyebrow} title={text.title} description={text.description} /><section className="container credits-page"><p className="credits-intro">{text.intro}</p><ul className="credit-list">{imageCredits.map((credit, index) => <li className="credit-item" key={credit.id || index}><h2><bdi>{lang === 'ar' ? credit.titleAr || credit.title : credit.title}</bdi></h2><p>{text.by}: <bdi>{credit.photographer}</bdi></p><p>{text.license}: <bdi>{credit.license}</bdi></p><div className="credit-links"><a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">{text.source}</a><a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{text.license}</a></div></li>)}</ul></section></>;
}
