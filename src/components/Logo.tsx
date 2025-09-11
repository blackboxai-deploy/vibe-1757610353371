"use client";

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  variant?: 'light' | 'dark';
  className?: string;
}

export default function Logo({ 
  size = 'medium', 
  showText = true, 
  variant = 'light',
  className = '' 
}: LogoProps) {
  
  // Size configurations
  const sizeConfig = {
    small: {
      image: 'w-6 h-6',
      text: 'text-lg',
      spacing: 'space-x-2'
    },
    medium: {
      image: 'w-10 h-10',
      text: 'text-2xl',
      spacing: 'space-x-3'
    },
    large: {
      image: 'w-16 h-16',
      text: 'text-4xl',
      spacing: 'space-x-4'
    }
  };

  // Your custom logo from ImgBB - trying different URL patterns
  const logoUrls = [
    "https://i.ibb.co/m5JwM2m/logo.png",
    "https://i.ibb.co/m5JwM2m/logo.jpg", 
    "https://i.ibb.co/m5JwM2m.png",
    "https://i.ibb.co/m5JwM2m.jpg"
  ];
  
  const logoUrl = logoUrls[0]; // Will try first URL with fallbacks
  
  // Alternative: You can use a local logo from the public folder
  // const logoUrl = "/logo.png";
  
  // Text color variants
  const textColor = variant === 'light' 
    ? 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
    : 'text-white';

  return (
    <div className={`flex items-center ${sizeConfig[size].spacing} ${className}`}>
      {/* Logo Image */}
      <img 
        src={logoUrl}
        alt="SocialPro Logo" 
        className={`${sizeConfig[size].image} object-contain`}
        style={{ maxWidth: '100%', height: 'auto' }}
        onError={(e) => {
          const img = e.target as HTMLImageElement;
          const currentIndex = logoUrls.indexOf(img.src);
          
          // Try next URL in the array
          if (currentIndex < logoUrls.length - 1) {
            img.src = logoUrls[currentIndex + 1];
          } else {
            // Final fallback to placeholder
            img.src = "https://placehold.co/80x80/3b82f6/ffffff?text=SP";
          }
        }}
      />
      
      {/* Company Name */}
      {showText && (
        <div className={`${sizeConfig[size].text} font-bold ${textColor}`}>
          SocialPro
        </div>
      )}
    </div>
  );
}