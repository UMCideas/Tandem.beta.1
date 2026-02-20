import { useState, useEffect } from 'react';

export default function Logo({ className = "", textClassName = "" }: { className?: string, textClassName?: string }) {
  const [logoUrl, setLogoUrl] = useState('');

  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem('tandem_app_config');
      if (saved) {
        setLogoUrl(JSON.parse(saved).logo || '');
      }
    };

    handleStorage();
    window.addEventListener('storage', handleStorage);
    // Custom event for when we save in the same window
    window.addEventListener('tandem_config_updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('tandem_config_updated', handleStorage);
    };
  }, []);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {logoUrl ? (
        <img src={logoUrl} alt="Tandem TV Logo" className="h-8 w-auto object-contain" />
      ) : (
        <div className="relative w-10 h-8 bg-primary rounded-md flex items-center justify-center overflow-hidden">
          {/* Clapboard stripes */}
          <div className="absolute top-0 left-0 w-full h-2.5 bg-black/20 flex gap-1 transform -skew-x-12 -translate-x-1">
            <div className="w-2 h-full bg-transparent" />
            <div className="w-1.5 h-full bg-black/40" />
            <div className="w-3 h-full bg-transparent" />
            <div className="w-1.5 h-full bg-black/40" />
            <div className="w-3 h-full bg-transparent" />
            <div className="w-1.5 h-full bg-black/40" />
          </div>

          {/* Sparkles */}
          <div className="absolute bottom-1.5 left-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="black" className="opacity-80" />
            </svg>
          </div>
          <div className="absolute bottom-3 right-2">
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="black" className="opacity-80" />
            </svg>
          </div>
        </div>
      )}

      {/* Text */}
      {!logoUrl && (
        <span className={`font-display font-black tracking-tighter text-2xl uppercase text-primary ${textClassName}`}>
          Tandem TV
        </span>
      )}
    </div>
  );
}
