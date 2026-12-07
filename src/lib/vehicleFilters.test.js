import test from 'node:test';
import assert from 'node:assert/strict';
import { readFilters, filterVehicles, hasInvalidPriceRange, countActiveFilters, vehicleEnquiry, normalizeArabicDigits, omanDateTime, validateViewing } from './vehicleFilters.js';

const cars = [
  { id: 'a', brand: 'Toyota', model: 'Corolla', stockId: 'AC-D001', year: 2021, price: 6000, bodyType: 'sedan', transmission: 'automatic', featured: true },
  { id: 'b', brand: 'Toyota', model: 'Camry', stockId: 'AC-D002', year: 2023, price: null, bodyType: 'sedan', transmission: 'automatic' },
  { id: 'c', brand: 'Hyundai', model: 'Tucson', stockId: 'AC-D003', year: 2022, price: 9000, bodyType: 'suv', transmission: 'automatic' },
  { id: 'd', brand: 'BMW', model: '3 Series', stockId: 'AC-D004', year: 2020, price: 8500, bodyType: 'sedan', transmission: 'manual' },
];

test('query filters compose and do not mutate source vehicles', () => {
  const filters = readFilters(new URLSearchParams('brand=Toyota&body=sedan&min=5000&max=7000&year=2021&transmission=automatic'));
  assert.deepEqual(filterVehicles(cars, filters).map(car => car.id), ['a']);
  assert.equal(countActiveFilters(filters), 6);
  assert.deepEqual(cars.map(car => car.id), ['a', 'b', 'c', 'd']);
});

test('Arabic brand aliases and references can be searched', () => {
  assert.deepEqual(filterVehicles(cars, { q: 'تويوتا' }).map(car => car.id), ['a', 'b']);
  assert.deepEqual(filterVehicles(cars, { q: ' ac-d003 ' }).map(car => car.id), ['c']);
});

test('price-on-request entries sort last in either price direction', () => {
  assert.deepEqual(filterVehicles(cars, { sort: 'price-asc' }).map(car => car.id), ['a', 'd', 'c', 'b']);
  assert.deepEqual(filterVehicles(cars, { sort: 'price-desc' }).map(car => car.id), ['c', 'd', 'a', 'b']);
  assert.deepEqual(filterVehicles(cars, { min: '0' }).map(car => car.id), ['a', 'c', 'd']);
});

test('inverted budgets produce a clear invalid range instead of misleading matches', () => {
  assert.equal(hasInvalidPriceRange({ min: '9000', max: '5000' }), true);
  assert.deepEqual(filterVehicles(cars, { min: '9000', max: '5000' }), []);
  assert.equal(hasInvalidPriceRange({ min: '5000', max: '5000' }), false);
});

test('year sort and a missing match behave correctly', () => {
  assert.deepEqual(filterVehicles(cars, { sort: 'year-desc' }).map(car => car.id), ['b', 'c', 'a', 'd']);
  assert.deepEqual(filterVehicles(cars, { q: 'not a vehicle' }), []);
});

test('English and Arabic enquiry templates identify the selected sample car', () => {
  for (const language of ['en', 'ar']) {
    const message = vehicleEnquiry(cars[0], language);
    assert.ok(message.includes('Toyota Corolla'));
    assert.ok(message.includes('2021'));
    assert.ok(message.includes('AC-D001'));
    assert.ok(decodeURIComponent(encodeURIComponent(message)) === message);
  }
});

test('viewing requests use Oman date and time, including midnight rollover', () => {
  assert.deepEqual(omanDateTime(new Date('2026-12-07T21:30:00Z')), { date: '2026-12-08', time: '01:30' });
  const values = { name: 'Test Customer', phone: '+96893588130', date: '2026-12-08', time: '01:00' };
  const now = new Date('2026-12-07T21:30:00Z');
  assert.equal(validateViewing(values, now).time, 'timePast');
  assert.deepEqual(validateViewing({ ...values, time: '10:00' }, now), {});
});

test('viewing requests reject impossible calendar dates and past days', () => {
  const now = new Date('2026-12-07T12:00:00Z');
  const values = { name: 'Test Customer', phone: '+96893588130', date: '2027-02-31', time: '10:00' };
  assert.equal(validateViewing(values, now).date, 'date');
  assert.equal(validateViewing({ ...values, date: '2026-12-06' }, now).date, 'date');
  assert.deepEqual(validateViewing({ ...values, date: '2028-02-29' }, now), {});
});

test('Arabic and Persian contact digits are accepted and normalized', () => {
  assert.equal(normalizeArabicDigits('+٩٦٨ ۹۳۵۸ ۸۱۳۰'), '+968 9358 8130');
  const values = { name: 'محمد', phone: '+٩٦٨ ٩٣٥٨ ٨١٣٠', date: '2026-12-08', time: '10:00' };
  assert.deepEqual(validateViewing(values, new Date('2026-12-07T12:00:00Z')), {});
});
