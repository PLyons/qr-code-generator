import { useCallback } from 'react';

interface UseDownloadReturn {
  downloadQRCode: (container: HTMLElement | null, filename?: string) => boolean;
}

/**
 * Custom hook for downloading QR codes
 */
export const useDownload = (): UseDownloadReturn => {
  const downloadQRCode = useCallback((
    container: HTMLElement | null, 
    filename: string = 'qr-code.png'
  ): boolean => {
    if (!container) {
      console.error('No container provided for download');
      return false;
    }

    try {
      // Try to download from canvas first (best quality)
      const canvas = container.querySelector('canvas');
      if (canvas) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = canvas.toDataURL('image/png');
        link.click();
        return true;
      }

      // Fallback to image download
      const img = container.querySelector('img');
      if (img) {
        const link = document.createElement('a');
        link.download = filename;
        
        // For external images, we need to handle CORS
        if (img.src.startsWith('data:')) {
          link.href = img.src;
        } else {
          // Create a canvas to convert external image
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          if (!ctx) {
            // Direct download as fallback
            link.href = img.src;
            link.target = '_blank';
          } else {
            canvas.width = img.naturalWidth || img.width;
            canvas.height = img.naturalHeight || img.height;
            
            try {
              ctx.drawImage(img, 0, 0);
              link.href = canvas.toDataURL('image/png');
            } catch (corsError) {
              // CORS issue, direct download
              link.href = img.src;
              link.target = '_blank';
            }
          }
        }
        
        link.click();
        return true;
      }

      console.error('No QR code element found for download');
      return false;
    } catch (error) {
      console.error('Download failed:', error);
      return false;
    }
  }, []);

  return {
    downloadQRCode,
  };
};