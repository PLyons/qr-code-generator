export const QR_CONFIG = {
  DEFAULT_SIZE: 300,
  BACKGROUND_COLOR: 'white',
  FOREGROUND_COLOR: 'black',
  ERROR_CORRECTION_LEVEL: 'M' as const,
} as const;

export const EXTERNAL_APIS = {
  QRIOUS_CDN: 'https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js',
  QR_SERVER: 'https://api.qrserver.com/v1/create-qr-code/',
  // Google Charts QR API was deprecated, we'll use QR Server as primary
} as const;

export const TAB_CONFIG = [
  { id: 'url' as const, label: 'URL' },
  { id: 'text' as const, label: 'Text' },
  { id: 'contact' as const, label: 'Contact' },
] as const;