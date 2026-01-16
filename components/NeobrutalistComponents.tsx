import React, { forwardRef } from 'react';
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

export const NeoCard: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  color?: string; 
  onClick?: () => void 
}> = ({ 
  children, 
  className = '',
  color = 'bg-modern-white',
  onClick
}) => {
  return (
    <div 
      onClick={onClick}
      className={`rounded-modern p-8 ${color} ${className} transition-all duration-300 ${onClick ? 'cursor-pointer hover:scale-[1.02]' : ''}`}
    >
      {children}
    </div>
  );
};

export const NeoInput = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className = '', ...props }, ref) => {
  return (
    <input 
      ref={ref}
      className={`w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-5 font-sans text-lg text-modern-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-modern-white/20 transition-all ${className}`}
      {...props}
    />
  );
});

export const NeoBadge: React.FC<{ children: React.ReactNode; color?: string; className?: string }> = ({ 
  children, 
  color = 'bg-neutral-800',
  className = '' 
}) => {
  return (
    <span className={`inline-block rounded-full px-4 py-1 text-xs font-semibold tracking-tight ${color} ${className}`}>
      {children}
    </span>
  );
};

export const NeoMarquee: React.FC<{ items: string[] }> = ({ items }) => {
  return (
    <div className="overflow-hidden py-10 flex whitespace-nowrap bg-modern-black border-y border-neutral-900">
      <div className="animate-[marquee_40s_linear_infinite] flex items-center">
        {Array(4).fill(0).map((_, i) => (
          <React.Fragment key={i}>
            {items.map((item, idx) => (
              <span key={idx} className="mx-8 font-display font-bold text-5xl uppercase tracking-tighter opacity-20">
                {item}
              </span>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};