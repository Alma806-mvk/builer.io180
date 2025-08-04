import React, { useState, useEffect } from 'react';
import {
  ChartBarIcon,
  EditIcon,
  CogIcon,
  UserCircleIcon,
  CreditCardIcon,
  QuestionMarkCircleIcon,
  XMarkIcon
} from './IconComponents';

interface MobileNavigationProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  userPlan: string;
  onSignOut?: () => void;
  userName?: string;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({
  currentTab,
  onTabChange,
  userPlan,
  onSignOut,
  userName
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show mobile nav on mobile screens
    const checkScreenSize = () => {
      setIsVisible(window.innerWidth <= 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const navigationItems = [
    { id: 'studioHub', label: 'Studio Hub', icon: ChartBarIcon, description: 'Ultimate workspace' },
    { id: 'generator', label: 'AI Generator', icon: EditIcon, description: 'Create viral content' },
    { id: 'strategy', label: 'Strategy Planner', icon: ChartBarIcon, description: 'Plan your campaigns' },
    { id: 'trends', label: 'Trends Dashboard', icon: ChartBarIcon, description: 'Track viral trends' },
    { id: 'canvas', label: 'Visual Studio', icon: EditIcon, description: 'Design & edit visuals' },
    { id: 'ytAnalysis', label: 'YT Analysis', icon: ChartBarIcon, description: 'Analyze channels' },
    { id: 'account', label: 'Account', icon: UserCircleIcon, description: 'Manage your profile' },
  ];

  const getCurrentTabName = () => {
    const currentItem = navigationItems.find(item => item.id === currentTab);
    return currentItem?.label || 'CreateGen Studio';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setIsMenuOpen(false);
  };

  const handleOverlayClick = () => {
    setIsMenuOpen(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile Header */}
      <div className="mobile-tab-header">
        <div className="mobile-current-tab">
          {getCurrentTabName()}
        </div>
        
        <button
          onClick={toggleMenu}
          className={`hamburger-icon ${isMenuOpen ? 'active' : ''}`}
          aria-label="Toggle navigation menu"
        >
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`mobile-nav-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={handleOverlayClick}
      />

      {/* Mobile Navigation Menu */}
      <div className={`mobile-nav-menu ${isMenuOpen ? 'active' : ''}`}>
        {/* Menu Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-600">
          <div>
            <div className="text-lg font-bold text-white">CreateGen Studio</div>
            {userName && (
              <div className="text-sm text-slate-300">Welcome, {userName}</div>
            )}
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* User Plan Badge */}
        <div className="mb-6">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            userPlan === 'free' 
              ? 'bg-slate-700 text-slate-300' 
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
          }`}>
            <div className="w-2 h-2 rounded-full bg-current mr-2"></div>
            {userPlan === 'free' ? 'Free Plan' : 
             userPlan === 'creator pro' ? 'Creator Pro' :
             userPlan === 'agency pro' ? 'Agency Pro' : 
             'Enterprise'}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-2 mb-8">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 text-left ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-75">{item.description}</div>
                </div>
                {isActive && (
                  <div className="w-2 h-2 rounded-full bg-white ml-2"></div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Actions */}
        <div className="space-y-2 mb-8 pt-4 border-t border-slate-600">
          <div className="text-sm font-medium text-slate-400 mb-2">Quick Actions</div>
          
          <button
            onClick={() => handleTabClick('account')}
            className="w-full flex items-center p-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <CreditCardIcon className="h-4 w-4 mr-3" />
            <span className="text-sm">Billing & Credits</span>
          </button>
          
          <button
            onClick={() => window.open('https://docs.creategen.studio', '_blank')}
            className="w-full flex items-center p-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <QuestionMarkCircleIcon className="h-4 w-4 mr-3" />
            <span className="text-sm">Help & Support</span>
          </button>
          
          <button
            onClick={() => handleTabClick('generator')}
            className="w-full flex items-center p-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <CogIcon className="h-4 w-4 mr-3" />
            <span className="text-sm">Settings</span>
          </button>
        </div>

        {/* Sign Out */}
        {onSignOut && (
          <div className="pt-4 border-t border-slate-600">
            <button
              onClick={() => {
                onSignOut();
                setIsMenuOpen(false);
              }}
              className="w-full p-3 text-left text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors"
            >
              <span className="text-sm font-medium">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default MobileNavigation;
