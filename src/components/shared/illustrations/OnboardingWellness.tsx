/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function OnboardingWellness({ className = 'w-64 h-64' }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Soft Glow */}
      <circle 
        cx="100" 
        cy="100" 
        r="80" 
        className="fill-[#CCFBF1] dark:fill-[#064E3B]" 
        opacity="0.8" 
      />
      {/* Droplet shape (the inner petal) */}
      <path 
        d="M100 40C100 40 120 70 120 90C120 110 100 130 100 130C100 130 80 110 80 90C80 70 100 40 100 40Z" 
        className="fill-[#0D9488] dark:fill-[#34D399]"
        opacity="0.9" 
      />
      <path 
        d="M100 60C100 60 135 80 135 100C135 120 110 135 100 135C90 135 65 120 65 100C65 80 100 60 100 60Z" 
        fill="#C4789E" 
        opacity="0.5" 
      />
      <path 
        d="M100 80C100 80 150 90 150 110C150 130 110 140 100 140C90 140 50 130 50 110C50 90 100 80 100 80Z" 
        fill="#7B9DD4" 
        opacity="0.4" 
      />
      {/* Rhythmic concentric ripples */}
      <circle cx="100" cy="115" r="45" stroke="#E8A94A" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="100" cy="115" r="5" fill="#E8A94A" />
    </svg>
  );
}
export { OnboardingWellness };
