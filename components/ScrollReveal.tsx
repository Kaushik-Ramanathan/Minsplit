import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'slide-in' | 'rotate-in' | 'scale-up';
  delay?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  animation = 'fade-up', 
  delay = 0,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Toggle visibility based on intersection status for persistent animations
        setIsVisible(entry.isIntersecting);
      },
      { 
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset to trigger slightly before/after crossing
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
      observer.disconnect();
    };
  }, []);

  const getAnimationClass = () => {
    if (!isVisible) {
      switch (animation) {
        case 'slide-in': return 'opacity-0 -translate-x-12 pointer-events-none blur-sm';
        case 'rotate-in': return 'opacity-0 rotate-12 scale-90 pointer-events-none blur-sm';
        case 'scale-up': return 'opacity-0 scale-75 pointer-events-none blur-sm';
        case 'fade-up':
        default: return 'opacity-0 translate-y-12 pointer-events-none blur-sm';
      }
    }
    
    return 'opacity-100 translate-y-0 translate-x-0 rotate-0 scale-100 blur-0';
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 cubic-bezier(0.23, 1, 0.32, 1) ${className} ${getAnimationClass()}`}
      style={{ 
        transitionDelay: isVisible ? `${delay}ms` : '0ms'
      }}
    >
      {children}
    </div>
  );
};