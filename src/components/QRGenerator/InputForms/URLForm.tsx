import React from 'react';
import { Input } from '@/components/ui/Input';
import { isValidUrl } from '@/utils/urlValidator';

interface URLFormProps {
  value: string;
  onChange: (value: string) => void;
}

export const URLForm: React.FC<URLFormProps> = ({ value, onChange }) => {
  const [error, setError] = React.useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    
    // Validate URL if not empty
    if (newValue.trim() && !isValidUrl(newValue)) {
      setError('Please enter a valid URL');
    } else {
      setError('');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Enter URL
      </h2>
      
      <Input
        type="url"
        label="Website URL"
        value={value}
        onChange={handleChange}
        placeholder="example.com or https://example.com"
        error={error}
        helpText="Enter a website URL. If you don't include http://, we'll add https:// automatically."
      />
    </div>
  );
};