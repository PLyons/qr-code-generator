import type { ContactInfo } from '@/types/contact.types';

/**
 * Generates a vCard string from contact information
 */
export const generateVCard = (contact: ContactInfo): string => {
  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.firstName} ${contact.lastName}
N:${contact.lastName};${contact.firstName};;;
ORG:${contact.organization}
TEL:${contact.phone}
EMAIL:${contact.email}
URL:${contact.url}
END:VCARD`;

  return vcard;
};

/**
 * Validates if contact info has required fields for vCard generation
 */
export const isValidContactInfo = (contact: ContactInfo): boolean => {
  return !!(
    contact.firstName ||
    contact.lastName ||
    contact.phone ||
    contact.email
  );
};

/**
 * Formats contact display name
 */
export const getContactDisplayName = (contact: ContactInfo): string => {
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();
  return fullName || contact.email || contact.phone || 'Contact';
};