import React from 'react';
import { Link, MessageSquare, User } from 'lucide-react';
import type { QRType } from '@/types/qr.types';

interface TabNavigationProps {
  activeTab: QRType;
  onTabChange: (tab: QRType) => void;
}

const tabs = [
  { id: 'url' as const, label: 'URL', icon: Link },
  { id: 'text' as const, label: 'Text', icon: MessageSquare },
  { id: 'contact' as const, label: 'Contact', icon: User },
];

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="border-b border-gray-200">
      <nav className="flex">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <IconComponent className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};