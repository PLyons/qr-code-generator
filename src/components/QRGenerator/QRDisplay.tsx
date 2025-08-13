import React from 'react';
import { QrCode, Download, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useClipboard } from '@/hooks/useClipboard';
import { useDownload } from '@/hooks/useDownload';
import type { QRType } from '@/types/qr.types';

interface QRDisplayProps {
  qrData: string;
  qrContainerRef: React.RefObject<HTMLDivElement>;
  activeTab: QRType;
  isGenerating: boolean;
  error: string | null;
}

export const QRDisplay: React.FC<QRDisplayProps> = ({
  qrData,
  qrContainerRef,
  activeTab,
  isGenerating,
  error,
}) => {
  const { copied, copyToClipboard } = useClipboard();
  const { downloadQRCode } = useDownload();

  const handleDownload = () => {
    const filename = `qr-code-${activeTab}.png`;
    downloadQRCode(qrContainerRef.current, filename);
  };

  const handleCopy = () => {
    copyToClipboard(qrData);
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Generated QR Code</h2>
      
      <div className="bg-gray-50 rounded-2xl p-8 w-full max-w-sm">
        {error ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-red-600 text-sm">
              {error}
            </p>
          </div>
        ) : isGenerating ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <QrCode className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-gray-500">
              Generating QR code...
            </p>
          </div>
        ) : qrData ? (
          <div className="text-center">
            <div ref={qrContainerRef} className="flex justify-center">
              {/* QR code will be dynamically inserted here */}
            </div>
            <p className="text-sm text-gray-600 mt-4">
              Scan this QR code with your device
            </p>
          </div>
        ) : (
          <div className="text-center py-16">
            <QrCode className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              Fill in the form to generate your QR code
            </p>
          </div>
        )}
      </div>

      {qrData && !error && !isGenerating && (
        <div className="flex gap-4 w-full max-w-sm">
          <Button
            onClick={handleDownload}
            variant="primary"
            fullWidth
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          
          <Button
            onClick={handleCopy}
            variant="secondary"
            fullWidth
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Data
              </>
            )}
          </Button>
        </div>
      )}

      {qrData && !error && (
        <div className="w-full max-w-sm">
          <h3 className="text-sm font-medium text-gray-700 mb-2">QR Code Data:</h3>
          <div className="bg-gray-100 rounded-lg p-3 text-xs text-gray-600 max-h-32 overflow-y-auto">
            <pre className="whitespace-pre-wrap break-words">{qrData}</pre>
          </div>
        </div>
      )}
    </div>
  );
};