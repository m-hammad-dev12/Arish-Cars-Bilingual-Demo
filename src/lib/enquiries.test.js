import test from 'node:test';
import assert from 'node:assert/strict';
import { enquiryContent, initialValues, normalizeDigits, prepareEnquiryMessage, validateEnquiry } from './enquiries.js';

const seller = {
  name: 'Hammad Ali', contact: '+968 9358 8130', brand: 'Toyota', model: 'Camry',
  year: '2021', mileage: '45000', expectedPrice: '', details: ''
};

test('a blank selling enquiry requires the six essential contact and vehicle fields', () => {
  assert.deepEqual(validateEnquiry('sell', initialValues.sell, 2026), {
    name: 'required', contact: 'required', brand: 'required', model: 'required', year: 'required', mileage: 'required'
  });
});

test('a valid selling enquiry permits zero mileage and omitted optional asking price', () => {
  assert.deepEqual(validateEnquiry('sell', { ...seller, mileage: '0' }, 2026), {});
});

test('model-year validation rejects malformed, historical out-of-range and implausibly future years', () => {
  for (const year of ['21', '18xx', '1899', '2028']) {
    assert.equal(validateEnquiry('sell', { ...seller, year }, 2026).year, 'year');
  }
  assert.deepEqual(validateEnquiry('sell', { ...seller, year: '2027' }, 2026), {});
});

test('mileage must be a nonnegative whole number of kilometres', () => {
  for (const mileage of ['-1', '3.5', '12km']) {
    assert.equal(validateEnquiry('sell', { ...seller, mileage }, 2026).mileage, 'mileage');
  }
});

test('contact numbers accept normal international formatting and reject letters or invalid lengths', () => {
  assert.deepEqual(validateEnquiry('sell', { ...seller, contact: '+968 (9358) 8130' }, 2026), {});
  for (const contact of ['abc93588130', '12345', '+1234567890123456']) {
    assert.equal(validateEnquiry('sell', { ...seller, contact }, 2026).contact, 'contact');
  }
});

test('Arabic and Persian numeral inputs are accepted and normalized without changing punctuation', () => {
  assert.equal(normalizeDigits('+٩٦٨ (۹۳۵۸) ٨١٣٠'), '+968 (9358) 8130');
  assert.deepEqual(validateEnquiry('sell', {
    ...seller, year: '٢٠٢١', mileage: '۴۵۰۰۰', contact: '+٩٦٨٩٣٥٨٨١٣٠', expectedPrice: '۷۵۰۰.۲۵۰'
  }, 2026), {});
});

test('asking-price validation accepts OMR thousandths and rejects negative or malformed amounts', () => {
  assert.deepEqual(validateEnquiry('sell', { ...seller, expectedPrice: '7500.250' }, 2026), {});
  for (const expectedPrice of ['-5', 'free', '7.1234']) {
    assert.equal(validateEnquiry('sell', { ...seller, expectedPrice }, 2026).expectedPrice, 'price');
  }
});

test('the selling draft preserves all submitted vehicle details without adding an offer or valuation', () => {
  const message = prepareEnquiryMessage('sell', {
    ...seller, expectedPrice: '7500.250', details: 'Please discuss the bodywork & available viewing times.'
  }, 'en');
  for (const detail of ['Hammad Ali', '+968 9358 8130', 'Toyota', 'Camry', '2021', '45000', '7500.250', 'bodywork & available viewing times']) {
    assert.ok(message.includes(detail), `Missing submitted detail: ${detail}`);
  }
  assert.ok(message.startsWith('Hello Arish Cars, I would like to enquire about selling my vehicle.'));
  assert.ok(!prepareEnquiryMessage('sell', seller, 'en').includes('Expected price (OMR):'));
});

test('an Arabic shipping draft translates vehicle type and preserves origin, destination and notes', () => {
  const values = {
    name: 'محمد', contact: '+٩٦٨٩٣٥٨٨١٣٠', vehicleType: 'heavy', makeModel: 'Toyota',
    currentLocation: 'مسقط، عُمان', destination: 'إيران', notes: 'ما الوثائق المطلوبة؟'
  };
  assert.deepEqual(validateEnquiry('export', values), {});
  const message = prepareEnquiryMessage('export', values, 'ar');
  for (const detail of ['نوع المركبة: مركبة ثقيلة', '+96893588130', 'الموقع الحالي: مسقط، عُمان', 'الوجهة: إيران', 'ما الوثائق المطلوبة؟']) {
    assert.ok(message.includes(detail), `Missing translated or submitted detail: ${detail}`);
  }
});

test('a contact enquiry requires a meaningful message and includes its selected subject', () => {
  const values = { name: 'Ali', contact: '+96893588130', enquiryType: 'buying', message: 'Hi' };
  assert.equal(validateEnquiry('contact', values).message, 'message');
  values.message = 'Please share available Toyota models.';
  assert.deepEqual(validateEnquiry('contact', values), {});
  const message = prepareEnquiryMessage('contact', values, 'en');
  assert.ok(message.includes('Buying a vehicle'));
  assert.ok(message.includes(values.message));
});

test('English and Arabic enquiry copy cover the same interface and validation keys', () => {
  assert.deepEqual(Object.keys(enquiryContent.en).sort(), Object.keys(enquiryContent.ar).sort());
  assert.deepEqual(Object.keys(enquiryContent.en.errors).sort(), Object.keys(enquiryContent.ar.errors).sort());
  for (const language of ['en', 'ar']) {
    assert.equal(enquiryContent[language].exportSteps.length, 4);
    assert.equal(enquiryContent[language].exportServices.length, 4);
  }
});
