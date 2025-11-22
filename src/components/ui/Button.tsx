import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  icon,
  iconPosition = 'left',
  ...props
}) => {
  // Corporate design: clean, professional button with proper shadows and hover states
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none';

  const variants = {
    primary: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] shadow-sm hover:shadow-md focus:ring-[#1D4ED8] active:scale-[0.98]',
    secondary: 'bg-[#06B6D4] text-white hover:bg-[#0891B2] shadow-sm hover:shadow-md focus:ring-[#06B6D4] active:scale-[0.98]',
    outline: 'border-2 border-[#E5E9F0] bg-white text-[#1E1E2E] hover:bg-[#F8F9FB] hover:border-[#1D4ED8] focus:ring-[#1D4ED8] active:scale-[0.98]',
    ghost: 'bg-transparent text-[#1E1E2E] hover:bg-[#F8F9FB] focus:ring-[#1D4ED8]',
    danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] shadow-sm hover:shadow-md focus:ring-[#EF4444] active:scale-[0.98]',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-sm h-9',
    md: 'px-5 py-2.5 text-base h-10',
    lg: 'px-6 py-3 text-base h-12',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
    </button>
  );
};
