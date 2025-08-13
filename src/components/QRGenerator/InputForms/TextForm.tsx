import React from 'react';
import { Textarea } from '@/components/ui/Textarea';

interface TextFormProps {
  value: string;
  onChange: (value: string) => void;
}

export const TextForm: React.FC<TextFormProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const characterCount = value.length;
  const maxRecommended = 2000; // QR codes become harder to scan with too much data

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Enter Text
      </h2>
      
      <Textarea
        label="Text Content"
        value={value}
        onChange={handleChange}
        placeholder="Enter any text to generate QR code..."
        rows={4}
        helpText={`${characterCount} characters ${characterCount > maxRecommended ? `(recommended max: ${maxRecommended})` : ''}`}
      />
      
      {characterCount > maxRecommended && (
        <p className="text-sm text-amber-600 mt-2">
          ⚠️ Large amounts of text may make the QR code difficult to scan
        </p>
      )}
    </div>
  );
};