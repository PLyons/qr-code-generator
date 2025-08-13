import { useState, useCallback } from 'react';

interface UseClipboardReturn {
  copied: boolean;
  copyToClipboard: (text: string) => Promise<boolean>;
  error: string | null;
}

/**
 * Custom hook for clipboard operations
 */
export const useClipboard = (resetDelay: number = 2000): UseClipboardReturn => {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copyToClipboard = useCallback(async (text: string): Promise<boolean> => {
    if (!text.trim()) {
      setError('No text to copy');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setError(null);
      
      // Reset the copied state after delay
      setTimeout(() => setCopied(false), resetDelay);
      
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to copy to clipboard';
      setError(errorMessage);
      console.error('Clipboard copy failed:', err);
      return false;
    }
  }, [resetDelay]);

  return {
    copied,
    copyToClipboard,
    error,
  };
};