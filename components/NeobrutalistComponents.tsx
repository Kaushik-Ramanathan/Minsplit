import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const NeoButton: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  size = 'md',
  isLoading = false,
  ...props 
}) => {
  const baseStyle = "font-sans font-semibold rounded-full transition-all duration-200 flex items-center justify-center gap-2 shrink-0";
  
  const variants = {
    primary: "bg-modern-white text-modern-black hover:opacity-90",
    secondary: "bg-transparent border border-modern-white/20 text-modern-white hover:bg-modern-white/10",
    dark: "bg-modern-black text-modern-white hover:bg-neutral-800"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-10 py-5 text-lg",
  };

  return (
    <button 
      {...props}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} 
      disabled={isLoading || props.disabled}
    >
      {isLoading && <Loader2 className="animate-spin" size={20} />}
      {children}
    </button>
  );
};
