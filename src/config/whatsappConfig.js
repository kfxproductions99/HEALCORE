// HealCore & KFX Productions WhatsApp Configuration
// ========================================================
// STRICT SEPARATION:
// 1. HEALCORE WHATSAPP: Used for all customer healthcare bookings (Nursing & Lab Tests)
//    Number: 03128323800 (International: 923128323800)
//
// 2. KFX PRODUCTIONS WHATSAPP: Used ONLY in website footer for development credit
//    Number: 03355707010 (International: 923355707010)
// ========================================================

// 1. HEALCORE CUSTOMER BOOKINGS CONFIGURATION
export const HEALCORE_WHATSAPP = 
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_HEALCORE_WHATSAPP_NUMBER) || 
  '923128323800';

export const HEALCORE_DISPLAY_PHONE = '03128323800';

// Backward-compatibility alias
export const HEALCORE_WHATSAPP_NUMBER = HEALCORE_WHATSAPP;

// 2. KFX PRODUCTIONS WEBSITE CREDIT CONFIGURATION
export const KFX_PRODUCTIONS_WHATSAPP = 
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_KFX_WHATSAPP_NUMBER) || 
  '923355707010';

export const KFX_DISPLAY_PHONE = '03355707010';

/**
 * Builds the WhatsApp booking URL for HealCore Home Nursing Services
 * Sends directly to HEALCORE_WHATSAPP (923128323800)
 */
export function buildWhatsAppNursingOrderUrl({
  patientName,
  mobileNumber,
  area,
  address,
  selectedServices = []
}) {
  const servicesList = selectedServices
    .map((service, index) => `${index + 1}. ${service.title || service.name || service}`)
    .join('\n');

  const addressLine = address && address.trim() ? `Address: ${address.trim()}` : '';

  const messageLines = [
    'HEALCORE – HOME NURSING SERVICE BOOKING',
    '',
    `Patient Name: ${patientName.trim()}`,
    `Mobile Number: ${mobileNumber.trim()}`,
    `Area / Location: ${area.trim()}`,
    ...(addressLine ? [addressLine] : []),
    '',
    'SELECTED SERVICES:',
    '',
    servicesList,
    '',
    'Please confirm this home healthcare booking.'
  ];

  const message = messageLines.join('\n');
  const cleanNumber = HEALCORE_WHATSAPP.replace(/\D/g, '');

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the WhatsApp order URL for HealCore Laboratory Tests
 * Sends directly to HEALCORE_WHATSAPP (923128323800)
 */
export function buildWhatsAppLabOrderUrl({
  patientName,
  mobileNumber,
  area,
  address,
  preferredDate,
  additionalInstructions,
  selectedTests = []
}) {
  const testsList = selectedTests
    .map((test, index) => `${index + 1}. ${test.name || test}`)
    .join('\n');

  const addressLine = address && address.trim() ? `Address: ${address.trim()}` : '';
  const dateLine = preferredDate && preferredDate.trim() ? `Preferred Date: ${preferredDate.trim()}` : '';
  const instructionsLine = additionalInstructions && additionalInstructions.trim() 
    ? `Additional Instructions: ${additionalInstructions.trim()}` 
    : '';

  const messageLines = [
    'HEALCORE – LABORATORY TEST ORDER',
    '',
    `Patient Name: ${patientName.trim()}`,
    `Mobile Number: ${mobileNumber.trim()}`,
    `Area / Location: ${area ? area.trim() : ''}`,
    ...(addressLine ? [addressLine] : []),
    ...(dateLine ? [dateLine] : []),
    '',
    'SELECTED LABORATORY TESTS:',
    '',
    testsList,
    '',
    ...(instructionsLine ? [instructionsLine, ''] : []),
    'Please confirm this laboratory test booking.'
  ].filter((line, i, arr) => {
    // Remove accidental empty lines where area is empty
    return line !== 'Area / Location: ';
  });

  const message = messageLines.join('\n');
  const cleanNumber = HEALCORE_WHATSAPP.replace(/\D/g, '');

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
