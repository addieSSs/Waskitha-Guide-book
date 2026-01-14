import React from 'react';

interface GradientCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

const GradientCard: React.FC<GradientCardProps> = ({
  title,
  description,
  icon,
  className = '',
  variant = 'primary'
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'from-[#e0f2fb] to-[#2596be]';
      case 'accent':
        return 'from-[#1b79a0] to-[#2596be]';
      default:
        return 'from-[#2596be] to-[#68c0eb]';
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-xl p-6 shadow-lg hover-glow hover-scale transition-all duration-300 bg-gradient-to-br ${getVariantClasses()} ${className}`}>
      <div className="relative z-10">
        <div className="flex items-start space-x-4">
          {icon && <div className="flex-shrink-0">{icon}</div>}
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
            <p className="text-blue-50">{description}</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
    </div>
  );
};

export default GradientCard;