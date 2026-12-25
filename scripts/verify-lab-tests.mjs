import { LABORATORY_TESTS, LAB_CATEGORIES } from '../src/data/laboratoryTests.js';
import { buildWhatsAppLabOrderUrl, HEALCORE_WHATSAPP_NUMBER } from '../src/config/whatsappConfig.js';

console.log('=== TEST 1: CATALOGUE VALIDATION ===');
console.log('Total tests:', LABORATORY_TESTS.length);
if (LABORATORY_TESTS.length !== 89) {
  throw new Error(`Expected 89 tests, got ${LABORATORY_TESTS.length}`);
}

// Check no forbidden services
const forbidden = ['ecg', 'ultrasound', 'dental x-ray', 'nebulization', 'stitching'];
LABORATORY_TESTS.forEach(t => {
  forbidden.forEach(f => {
    if (t.name.toLowerCase().includes(f)) {
      throw new Error(`Forbidden service found: ${t.name}`);
    }
  });
});
console.log('PASS: No forbidden non-laboratory services.');

// Check categories
console.log('Categories count:', LAB_CATEGORIES.length);
const categoriesInTests = new Set(LABORATORY_TESTS.map(t => t.category));
console.log('Categories in tests:', Array.from(categoriesInTests));

// Check search abbreviations
console.log('=== TEST 2: ABBREVIATIONS & SEARCH VALIDATION ===');
const testQueries = ['cbc', 'esr', 'rft', 'lft', 'pt', 'inr', 'aptt', 'hba1c', 'tsh', 'upt', 'dat', 'iat', 'b12', 'd3', 'sugar', 'iron', 'cardiac', 'dengue'];
testQueries.forEach(q => {
  const matches = LABORATORY_TESTS.filter(t => 
    t.name.toLowerCase().includes(q) || 
    t.category.toLowerCase().includes(q) || 
    (t.abbreviations && t.abbreviations.some(a => a.toLowerCase().includes(q)))
  );
  console.log(`Query: "${q}" -> matched ${matches.length} tests (e.g. ${matches.slice(0, 2).map(m => m.name).join(', ')})`);
  if (matches.length === 0) throw new Error(`Zero matches for query: ${q}`);
});
console.log('PASS: All test queries matched successfully.');

console.log('=== TEST 3: WHATSAPP MESSAGE FORMAT VALIDATION ===');
console.log('Configured WhatsApp Number:', HEALCORE_WHATSAPP_NUMBER);

const sampleUrl = buildWhatsAppLabOrderUrl({
  patientName: 'Ahmed Khan',
  mobileNumber: '0312-1234567',
  address: 'House 42, Street 7, F-8/2, Islamabad',
  preferredDate: '2026-11-15',
  additionalInstructions: 'Please send male phlebotomist early morning for fasting sample',
  selectedTests: [
    { name: 'CBC / Blood CP' },
    { name: 'HbA1c' },
    { name: 'Lipid Profile' }
  ]
});

const parsedUrl = new URL(sampleUrl);
const message = decodeURIComponent(parsedUrl.searchParams.get('text'));
console.log('Decoded WhatsApp Message:\n------------------------');
console.log(message);
console.log('------------------------');

// Validate exact required lines
if (!message.includes('HEALCORE – LABORATORY TEST ORDER')) throw new Error('Missing heading');
if (!message.includes('Patient Name: Ahmed Khan')) throw new Error('Missing Patient Name');
if (!message.includes('Mobile Number: 0312-1234567')) throw new Error('Missing Mobile Number');
if (!message.includes('Address: House 42, Street 7, F-8/2, Islamabad')) throw new Error('Missing Address');
if (!message.includes('Preferred Date: 2026-11-15')) throw new Error('Missing Preferred Date');
if (!message.includes('SELECTED LABORATORY TESTS:')) throw new Error('Missing SELECTED LABORATORY TESTS heading');
if (!message.includes('1. CBC / Blood CP')) throw new Error('Missing test 1');
if (!message.includes('2. HbA1c')) throw new Error('Missing test 2');
if (!message.includes('3. Lipid Profile')) throw new Error('Missing test 3');
if (!message.includes('Additional Instructions: Please send male phlebotomist early morning for fasting sample')) throw new Error('Missing instructions');
if (!message.includes('Please confirm this laboratory test booking.')) throw new Error('Missing closing confirmation sentence');

console.log('PASS: WhatsApp URL and message format matches 100% of specification!');
