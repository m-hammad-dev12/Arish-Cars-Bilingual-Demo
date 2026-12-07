import { business } from '../config/business';
export const whatsappUrl = message => `${business.whatsappUrl}?text=${encodeURIComponent(message)}`;
export const generalMessage = lang => lang === 'ar'
  ? 'مرحباً شركة أريش للسيارات، أود الاستفسار عن شراء أو بيع سيارة وخدمات الشحن. يُرجى التواصل معي.'
  : 'Hello Arish Cars, I would like to enquire about buying or selling a vehicle and your shipping services. Please share more information.';
