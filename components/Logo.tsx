import React from 'react';

export default function Logo({ className = '', variant = 'default' }: { className?: string; variant?: 'default' | 'white' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/logo.jpeg"
        alt="Prime Hospital"
        width={40}
        height={40}
        className="object-contain"
        style={{ display: 'block' }}
      />
      <div className="flex flex-col">
        <span className={`text-lg font-bold ${
          variant === 'white' ? 'text-white' : 'text-[#8574A2]'
        }`}>
          Prime
        </span>
        <span className={`text-xs font-light tracking-widest ${
          variant === 'white' ? 'text-white' : 'text-[#8574A2]'
        }`}>
          HOSPITAL
        </span>
      </div>
    </div>
  );
}
