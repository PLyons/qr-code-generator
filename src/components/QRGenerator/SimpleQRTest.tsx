import React, { useState, useRef } from 'react';

export const SimpleQRTest: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const generateSimpleQR = async () => {
    if (!inputValue.trim()) return;
    
    setError('');
    
    if (!containerRef.current) {
      setError('Container ref is null');
      return;
    }

    try {
      // Clear previous content
      containerRef.current.innerHTML = '';
      
      // Create simple QR Server QR code
      const img = document.createElement('img');
      const encodedData = encodeURIComponent(inputValue);
      img.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedData}`;
      img.alt = 'QR Code';
      img.className = 'w-full h-auto rounded-xl shadow-lg bg-white p-4';
      img.style.maxWidth = '300px';
      
      img.onload = () => {
        console.log('QR image loaded successfully');
      };
      
      img.onerror = () => {
        setError('Failed to load QR image from QR Server API');
      };
      
      containerRef.current.appendChild(img);
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      console.error('QR generation error:', err);
    }
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-lg max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">QR Test</h2>
      
      <div className="mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter text for QR code"
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
      
      <button
        onClick={generateSimpleQR}
        className="w-full bg-blue-500 text-white p-2 rounded mb-4"
      >
        Generate QR
      </button>
      
      {error && (
        <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
          {error}
        </div>
      )}
      
      <div 
        ref={containerRef} 
        className="min-h-[200px] bg-gray-50 rounded p-4 flex items-center justify-center"
      >
        <p className="text-gray-500">QR code will appear here</p>
      </div>
    </div>
  );
};