import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <div className={`flex flex-col justify-center ${className}`}>
      <span className="font-bold text-slate-900 leading-none text-lg sm:text-xl tracking-tight">
        Floris-Jelle Berkhout.
      </span>
      <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 leading-none text-sm sm:text-base mt-0.5">
        Fysiotherapeut.
      </span>
    </div>
  );
};