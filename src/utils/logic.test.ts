import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMacroShares,
  calculateTimerProgress,
  formatTimerSeconds,
  hasValidationErrors,
  parseSavedInquiries,
  scaleNutritionValue,
  validateInquiry,
} from './logic';
import { SITE_DATA, type Locale } from '../data/siteData';

const errorMsgs = {
  nameRequired: 'Name required',
  phoneInvalid: 'Phone invalid',
  messageRequired: 'Message required',
};

test('validateInquiry flags empty fields cleanly', () => {
  const errors = validateInquiry({ name: ' ', phone: '123', message: 'hi' }, errorMsgs);
  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, 'Name required');
  assert.equal(errors.phone, 'Phone invalid');
  assert.equal(errors.message, 'Message required');
});

test('validateInquiry accepts valid Uzbek phone format and copy', () => {
  const errors = validateInquiry(
    { name: 'Алишер', phone: '+998 (95) 198-49-49', message: 'Интересует оптовая поставка.' },
    errorMsgs
  );
  assert.equal(hasValidationErrors(errors), false);
});

test('formatTimerSeconds formats minutes and seconds with zero padding', () => {
  assert.equal(formatTimerSeconds(720), '12:00');
  assert.equal(formatTimerSeconds(65), '01:05');
  assert.equal(formatTimerSeconds(0), '00:00');
  assert.equal(formatTimerSeconds(-12), '00:00');
});

test('calculateTimerProgress clamps bounds and reports completion percentage', () => {
  assert.equal(calculateTimerProgress(600, 600), 0);
  assert.equal(calculateTimerProgress(300, 600), 50);
  assert.equal(calculateTimerProgress(0, 600), 100);
  assert.equal(calculateTimerProgress(-5, 600), 100);
  assert.equal(calculateTimerProgress(10, 0), 0);
});

test('calculateMacroShares sums cleanly to 100 percent for ofab.uz values', () => {
  const shares = calculateMacroShares(9.7, 68.3, 14.8);
  assert.equal(shares.totalGrams, 92.8);
  const sumPct = Math.round((shares.proteinPct + shares.carbsPct + shares.fatPct) * 10) / 10;
  assert.equal(sumPct, 100);
  assert.ok(shares.carbsPct > shares.fatPct && shares.fatPct > shares.proteinPct);
});

test('parseSavedInquiries safely handles invalid JSON and filters malformed records', () => {
  assert.deepEqual(parseSavedInquiries(null), []);
  assert.deepEqual(parseSavedInquiries('{broken'), []);
  const valid = [
    {
      id: '1',
      name: 'Sardor',
      phone: '+998 90 123 45 67',
      message: 'Salom',
      createdAt: '2026-12-28T00:00:00.000Z',
      locale: 'uz',
    },
    { bad: true },
  ];
  const parsed = parseSavedInquiries(JSON.stringify(valid));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].name, 'Sardor');
});

test('SITE_DATA keeps identical nutrition metrics and contact facts across RU, UZ, and EN', () => {
  const locales: Locale[] = ['ru', 'uz', 'en'];
  for (const loc of locales) {
    const data = SITE_DATA[loc];
    assert.equal(data.pillars.length, 3);
    assert.equal(data.nutrition.ingredients.length, 6);
    assert.equal(data.nutrition.metrics.find((m) => m.key === 'protein')?.value, 9.7);
    assert.equal(data.nutrition.metrics.find((m) => m.key === 'carbs')?.value, 68.3);
    assert.equal(data.nutrition.metrics.find((m) => m.key === 'fat')?.value, 14.8);
    assert.equal(data.nutrition.metrics.find((m) => m.key === 'energy')?.value, 445);
    assert.equal(data.contact.phone, '+998 (95) 198-49-49');
    assert.equal(data.contact.email, 'info@ofab.uz');
    assert.equal(data.contact.website, 'www.ofab.uz');
  }
});

test('scaleNutritionValue scales 100g nutrition metrics accurately across portion sizes', () => {
  assert.equal(scaleNutritionValue(9.7, 100), 9.7);
  assert.equal(scaleNutritionValue(9.7, 200), 19.4);
  assert.equal(scaleNutritionValue(68.3, 250), 170.8);
  assert.equal(scaleNutritionValue(14.8, 500), 74);
  assert.equal(scaleNutritionValue(445, 200), 890);
  assert.equal(scaleNutritionValue(445, 0), 0);
});
