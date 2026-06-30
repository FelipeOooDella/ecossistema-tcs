'use client'
import { ReactNode } from 'react';

interface FloatingBalloonProps {
  children: ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function FloatingBalloon({
  children,
  isActive = false,
  onClick,
  className = '',
  size = 'md',
}: FloatingBalloonProps) {
  const sizeClasses = {
    sm: 'w-24 h-24 text-xs',
    md: 'w-32 h-32 text-sm',
    lg: 'w-40 h-40 text-base',
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses[size]}
        rounded-full flex items-center justify-center text-center p-3 font-bold
        transition-all duration-300 cursor-pointer select-none
        ${isActive
          ? 'bg-cozy-dark text-white shadow-xl scale-110 ring-4 ring-cozy-accent'
          : 'bg-cozy-card text-cozy-dark shadow-md hover:scale-105 hover:shadow-lg hover:bg-cozy-dark/20'
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}
