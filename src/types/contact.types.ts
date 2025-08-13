export interface ContactInfo {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  organization: string;
  url: string;
}

export interface VCardData {
  version: string;
  fullName: string;
  name: {
    familyName: string;
    givenName: string;
  };
  organization?: string;
  telephone?: string;
  email?: string;
  url?: string;
}