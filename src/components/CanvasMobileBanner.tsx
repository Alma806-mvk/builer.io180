import React, { useState, useEffect } from 'react';
import { LaptopIcon, XMarkIcon } from './IconComponents';

interface CanvasMobileBannerProps {
  onDismiss?: () => void;
}

const CanvasMobileBanner: React.FC<CanvasMobileBannerProps> = ({ onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if user is on mobile and hasn't dismissed the banner
    const checkMobileAndDismissed = () => {
      const isMobile = window.innerWidth <= 768;
      const wasDismissed = localStorage.getItem('canvas-mobile-banner-dismissed') === 'true';
      
      setIsVisible(isMobile && !wasDismissed);
    };

    checkMobileAndDismissed();
    window.addEventListener('resize', checkMobileAndDismissed);
    
    return () => window.removeEventListener('resize', checkMobileAndDismissed);
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
    localStorage.setItem('canvas-mobile-banner-dismissed', 'true');
    onDismiss?.();
  };

  const handleTryDesktop = () => {
    // Copy current URL to clipboard for easy access on desktop
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('URL copied! Open it on your desktop for the full Canvas experience.');
      });
    } else {
      alert('For the full Canvas experience with advanced tools and precision editing, try opening CreateGen Studio on a desktop or laptop computer.');
    }
  };

  if (!isVisible || isDismissed) return null;

  return (
    <div className="canvas-mobile-banner">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <LaptopIcon className="h-5 w-5 text-white/90 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium text-sm leading-tight">
              🎨 For the full studio experience, try the Canvas on desktop!
            </p>
            <p className="text-white/80 text-xs mt-1">
              Advanced editing tools, precision controls, and larger workspace available.
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-3">
          <button
            onClick={handleTryDesktop}
            className="bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1 rounded-md transition-colors whitespace-nowrap"
          >
            Copy URL
          </button>
          <button
            onClick={handleDismiss}
            className="text-white/70 hover:text-white p-1 transition-colors"
            aria-label="Dismiss banner"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CanvasMobileBanner;
