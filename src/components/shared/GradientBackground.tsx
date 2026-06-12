/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useThemeLanguage } from '../../lib/ThemeLanguageContext';

export const GRADIENTS = [
  'linear-gradient(135deg, #F4A98A 0%, #FAD4C0 100%)', // Coral Morning
  'linear-gradient(135deg, #A8C4F0 0%, #C9B8F5 100%)', // Periwinkle Calm
  'linear-gradient(135deg, #A8D5C2 0%, #C8EAD8 100%)', // Sage Clarity
  'linear-gradient(135deg, #F0C97A 0%, #FAE0A0 100%)', // Amber Ease
  'linear-gradient(135deg, #F5B8C8 0%, #FAD0DC 100%)'  // Blush Warmth
];

export default function GradientBackground({ isFullHeight = true }: { isFullHeight?: boolean }) {
  const { themeAccent } = useThemeLanguage();
  const [index, setIndex] = useState(0);

  // Compute tonal variation if a custom theme is selected, else use sequence
  // Let us check if theme is custom (not default rose) vs sequence
  // If user changed custom preferences, programmatically shift the gradient cycle.
  const getCustomGradients = (): string[] => {
    if (themeAccent === 'rose') return GRADIENTS;
    // Map alternate tones for other accents
    switch (themeAccent) {
      case 'lavender':
        return [
          'linear-gradient(135deg, #9B84C4 0%, #EAE5F5 100%)',
          'linear-gradient(135deg, #B29FE1 0%, #F4F0FC 100%)',
          'linear-gradient(135deg, #8169A9 0%, #DBCFF4 100%)',
          'linear-gradient(135deg, #AE9BD6 0%, #EFECFB 100%)',
          'linear-gradient(135deg, #C7BCE6 0%, #FBF9FF 100%)'
        ];
      case 'mint':
        return [
          'linear-gradient(135deg, #6EC4A7 0%, #E0F2EC 100%)',
          'linear-gradient(135deg, #5BAF97 0%, #E9F6F2 100%)',
          'linear-gradient(135deg, #8CD6BE 0%, #F1FAF7 100%)',
          'linear-gradient(135deg, #4AA087 0%, #D8EFE9 100%)',
          'linear-gradient(135deg, #A3E2CD 0%, #FCFFFE 100%)'
        ];
      case 'gold':
        return [
          'linear-gradient(135deg, #D4A847 0%, #F9F3E4 100%)',
          'linear-gradient(135deg, #E8A94A 0%, #FAF1E0 100%)',
          'linear-gradient(135deg, #F0C97A 0%, #FAF5EA 100%)',
          'linear-gradient(135deg, #C09230 0%, #F4EEDF 100%)',
          'linear-gradient(135deg, #E4C37B 0%, #FFFDF9 100%)'
        ];
      case 'blush':
        return [
          'linear-gradient(135deg, #E8A0B4 0%, #FCEEF2 100%)',
          'linear-gradient(135deg, #F5B8C8 0%, #FEF5F7 100%)',
          'linear-gradient(135deg, #D58AA0 0%, #FAECF0 100%)',
          'linear-gradient(135deg, #FAD0DC 0%, #FFF9FA 100%)',
          'linear-gradient(135deg, #ECAEBF 0%, #FFFDFE 100%)'
        ];
      case 'sage':
        return [
          'linear-gradient(135deg, #7BA888 0%, #EAF2EC 100%)',
          'linear-gradient(135deg, #96C1A2 0%, #F1F6F2 100%)',
          'linear-gradient(135deg, #649372 0%, #DFECE2 100%)',
          'linear-gradient(135deg, #A8CBB2 0%, #F8FAF8 100%)',
          'linear-gradient(135deg, #8EBA9A 0%, #FDFFFD 100%)'
        ];
      default:
        return GRADIENTS;
    }
  };

  const activeGradients = getCustomGradients();

  useEffect(() => {
    // 10 second hold
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeGradients.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [activeGradients]);

  return (
    <div 
      className={`absolute inset-0 pointer-events-none transition-all duration-[3000ms] ease-in-out -z-20`}
      style={{
        backgroundImage: activeGradients[index],
        height: isFullHeight ? '100vh' : '100%',
        width: '100%',
        position: isFullHeight ? 'fixed' : 'absolute',
        left: 0,
        top: 0
      }}
    />
  );
}
export { GradientBackground };
