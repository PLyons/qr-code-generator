import type { QRGeneratorOptions, QRGenerationResult } from '@/types/qr.types';
import { QR_CONFIG, EXTERNAL_APIS } from './constants';

/**
 * Loads the QRious library dynamically
 */
const loadQRiousLibrary = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.QRious) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = EXTERNAL_APIS.QRIOUS_CDN;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load QRious library'));
    document.head.appendChild(script);
  });
};

/**
 * Creates QR code using QRious library
 */
const createQRiousCode = (text: string, options: QRGeneratorOptions): QRGenerationResult => {
  try {
    const canvas = document.createElement('canvas');
    
    new window.QRious({
      element: canvas,
      value: text,
      size: options.size || QR_CONFIG.DEFAULT_SIZE,
      background: options.background || QR_CONFIG.BACKGROUND_COLOR,
      foreground: options.foreground || QR_CONFIG.FOREGROUND_COLOR,
      level: options.level || QR_CONFIG.ERROR_CORRECTION_LEVEL,
    });

    canvas.className = 'w-full h-auto rounded-xl shadow-lg bg-white';
    canvas.style.maxWidth = `${options.size || QR_CONFIG.DEFAULT_SIZE}px`;
    canvas.style.height = 'auto';

    return {
      success: true,
      element: canvas,
      method: 'qrious',
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error in QRious generation',
    };
  }
};


/**
 * Creates QR code using QR Server API as final fallback
 */
const createQRServerCode = (text: string, options: QRGeneratorOptions): Promise<QRGenerationResult> => {
  return new Promise((resolve) => {
    try {
      const img = document.createElement('img');
      const size = options.size || QR_CONFIG.DEFAULT_SIZE;
      const encodedData = encodeURIComponent(text);
      
      const qrUrl = `${EXTERNAL_APIS.QR_SERVER}?size=${size}x${size}&data=${encodedData}&format=png&margin=10`;
      console.log('QR Server URL:', qrUrl);
      
      img.onload = () => {
        console.log('QR Server image loaded successfully');
        resolve({
          success: true,
          element: img,
          method: 'qr-server',
        });
      };
      
      img.onerror = (error) => {
        console.error('QR Server image failed to load:', error);
        resolve({
          success: false,
          error: 'QR Server API failed to load image',
        });
      };
      
      img.src = qrUrl;
      img.alt = 'Generated QR Code';
      img.className = 'w-full h-auto rounded-xl shadow-lg bg-white p-4';
      img.style.maxWidth = `${size}px`;
      img.style.height = 'auto';
      
      // Timeout after 10 seconds
      setTimeout(() => {
        if (!img.complete) {
          resolve({
            success: false,
            error: 'QR Server API timeout',
          });
        }
      }, 10000);
      
    } catch (error) {
      resolve({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error in QR Server generation',
      });
    }
  });
};

/**
 * Main QR code generation function with fallback support
 */
export const generateQRCode = async (text: string, options: QRGeneratorOptions = {}): Promise<QRGenerationResult> => {
  if (!text.trim()) {
    return {
      success: false,
      error: 'No text provided for QR code generation',
    };
  }

  // Start with QR Server API (reliable and working)
  try {
    const qrServerResult = await createQRServerCode(text, options);
    if (qrServerResult.success) {
      return qrServerResult;
    }
    console.warn('QR Server generation failed:', qrServerResult.error);
  } catch (error) {
    console.warn('QR Server generation error:', error);
  }

  // Try QRious as fallback (better quality when available)
  try {
    await loadQRiousLibrary();
    const qriousResult = createQRiousCode(text, options);
    if (qriousResult.success) {
      return qriousResult;
    }
    console.warn('QRious generation failed:', qriousResult.error);
  } catch (error) {
    console.warn('QRious library loading failed:', error);
  }

  return {
    success: false,
    error: 'All QR generation methods failed',
  };
};