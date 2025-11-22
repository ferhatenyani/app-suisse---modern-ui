import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hover = false,
  noPadding = false,
}) => {
  // Corporate design: soft shadow, rounded-2xl corners, subtle hover lift effect
  return (
    <div
      className={`bg-white rounded-xl sm:rounded-2xl border border-[#E5E9F0] ${
        hover
          ? 'transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5 hover:border-[#1D4ED8] cursor-pointer'
          : 'shadow-card'
      } ${onClick ? 'cursor-pointer' : ''} ${noPadding ? '' : 'p-4 sm:p-6'} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
