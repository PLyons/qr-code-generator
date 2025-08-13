export type QRType = 'url' | 'text' | 'contact';

export interface QRGeneratorOptions {
  size?: number;
  background?: string;
  foreground?: string;
  level?: 'L' | 'M' | 'Q' | 'H';
}

export interface QRGenerationResult {
  success: boolean;
  element?: HTMLCanvasElement | HTMLImageElement;
  error?: string;
  method?: 'qrious' | 'google-charts' | 'qr-server';
}