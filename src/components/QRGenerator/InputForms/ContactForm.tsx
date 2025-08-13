import React from 'react';
import { Input } from '@/components/ui/Input';
import type { ContactInfo } from '@/types/contact.types';

interface ContactFormProps {
  value: ContactInfo;
  onChange: (value: ContactInfo) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ value, onChange }) => {
  const handleFieldChange = (field: keyof ContactInfo) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    onChange({
      ...value,
      [field]: e.target.value,
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Contact Information
      </h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            type="text"
            label="First Name"
            value={value.firstName}
            onChange={handleFieldChange('firstName')}
            placeholder="John"
          />
          <Input
            type="text"
            label="Last Name"
            value={value.lastName}
            onChange={handleFieldChange('lastName')}
            placeholder="Doe"
          />
        </div>
        
        <Input
          type="tel"
          label="Phone Number"
          value={value.phone}
          onChange={handleFieldChange('phone')}
          placeholder="+1 (555) 123-4567"
        />
        
        <Input
          type="email"
          label="Email Address"
          value={value.email}
          onChange={handleFieldChange('email')}
          placeholder="john.doe@example.com"
        />
        
        <Input
          type="text"
          label="Organization"
          value={value.organization}
          onChange={handleFieldChange('organization')}
          placeholder="Company Name"
        />
        
        <Input
          type="url"
          label="Website"
          value={value.url}
          onChange={handleFieldChange('url')}
          placeholder="https://example.com"
        />
      </div>
    </div>
  );
};