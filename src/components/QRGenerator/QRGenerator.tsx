import React, { useState, useEffect } from 'react';
import { TabNavigation } from './TabNavigation';
import { URLForm } from './InputForms/URLForm';
import { TextForm } from './InputForms/TextForm';
import { ContactForm } from './InputForms/ContactForm';
import { QRDisplay } from './QRDisplay';
import { Button } from '../ui/Button';
import { useQRGenerator } from '@/hooks/useQRGenerator';
import { formatUrl } from '@/utils/urlValidator';
import { generateVCard, isValidContactInfo } from '@/utils/vCardFormatter';
import type { QRType } from '@/types/qr.types';
import type { ContactInfo } from '@/types/contact.types';

export const QRGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<QRType>('url');
  const [qrData, setQrData] = useState('');
  
  // Form states for different types
  const [urlInput, setUrlInput] = useState('');
  const [textInput, setTextInput] = useState('');
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    organization: '',
    url: ''
  });

  const { containerRef, isGenerating, error, generateAndDisplay } = useQRGenerator();

  // Generate QR data based on current tab and inputs
  useEffect(() => {
    let data = '';
    
    switch (activeTab) {
      case 'url':
        data = formatUrl(urlInput);
        break;
      case 'text':
        data = textInput;
        break;
      case 'contact':
        if (isValidContactInfo(contactInfo)) {
          data = generateVCard(contactInfo);
        }
        break;
      default:
        data = '';
    }
    
    setQrData(data);
    
    // Add a small delay to ensure the DOM ref is ready
    const timer = setTimeout(() => {
      generateAndDisplay(data);
    }, 10);
    
    return () => clearTimeout(timer);
  }, [activeTab, urlInput, textInput, contactInfo, generateAndDisplay]);

  const resetForm = () => {
    setUrlInput('');
    setTextInput('');
    setContactInfo({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      organization: '',
      url: ''
    });
    setQrData('');
  };

  const renderActiveForm = () => {
    switch (activeTab) {
      case 'url':
        return <URLForm value={urlInput} onChange={setUrlInput} />;
      case 'text':
        return <TextForm value={textInput} onChange={setTextInput} />;
      case 'contact':
        return <ContactForm value={contactInfo} onChange={setContactInfo} />;
      default:
        return null;
    }
  };

  return (
    <div className="card">
      <TabNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      <div className="p-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            {renderActiveForm()}

            <Button
              onClick={resetForm}
              variant="secondary"
              fullWidth
            >
              Clear All Fields
            </Button>
          </div>

          {/* QR Code Display Section */}
          <QRDisplay
            qrData={qrData}
            qrContainerRef={containerRef}
            activeTab={activeTab}
            isGenerating={isGenerating}
            error={error}
          />
        </div>
      </div>
    </div>
  );
};