/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  scrolled?: boolean;
}

export default function Logo({ className = '', size = 'md', scrolled = false }: LogoProps) {
  // Dimension mappings adjusted for better aspect ratio display
  const dimensions = {
    sm: 'w-10 h-20',
    md: 'w-14 h-28',
    lg: 'w-24 h-48',
    xl: 'w-36 h-72'
  }[size];

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${dimensions} ${className}`} id="dosti-official-logo">
      <img
        src="/logo.jpg"
        alt="Dosti Logo"
        className="w-full h-full object-contain drop-shadow-md"
      />
    </div>
  );
}
