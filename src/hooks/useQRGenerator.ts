import { useState, useRef, useCallback } from 'react';
import { generateQRCode } from '@/utils/qrGenerator';
import type { QRGeneratorOptions } from '@/types/qr.types';

interface UseQRGeneratorReturn {
  containerRef: React.RefObject<HTMLDivElement>;
  isGenerating: boolean;
  error: string | null;
  lastGenerationMethod: string | null;
  generateAndDisplay: (text: string) => Promise<void>;
}

/**
 * Custom hook for QR code generation with container management
 */
export const useQRGenerator = (options: QRGeneratorOptions = {}): UseQRGeneratorReturn => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastGenerationMethod, setLastGenerationMethod] = useState<string | null>(null);

  const clearContainer = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }
  }, []);

  const generateAndDisplay = useCallback(async (text: string) => {
    if (!text.trim()) {
      clearContainer();
      setError(null);
      setLastGenerationMethod(null);
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const result = await generateQRCode(text, options);

      if (result.success && result.element) {
        clearContainer();
        // Double-check that the container exists before appending
        if (containerRef.current) {
          containerRef.current.appendChild(result.element);
        }
        setLastGenerationMethod(result.method || null);
      } else {
        setError(result.error || 'Failed to generate QR code');
        clearContainer();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      clearContainer();
    } finally {
      setIsGenerating(false);
    }
  }, [options, clearContainer]);

  return {
    containerRef,
    isGenerating,
    error,
    lastGenerationMethod,
    generateAndDisplay,
  };
};