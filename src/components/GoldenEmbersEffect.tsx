import React, { useMemo } from 'react';
import type { ThemeMode } from '../data/invitation';

interface EmberParticle {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

/**
 * Subtle rising golden diya-embers / warm bokeh particles
 */
export const GoldenEmbersEffect: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  const isDark = theme === 'dark';

  const embers: EmberParticle[] = useMemo(() => {
    const seeds = [
      { left: 6, size: 4, duration: 14, delay: -2, opacity: 0.45 },
      { left: 14, size: 3, duration: 18, delay: -9, opacity: 0.35 },
      { left: 22, size: 5, duration: 15, delay: -5, opacity: 0.5 },
      { left: 31, size: 3, duration: 19, delay: -11, opacity: 0.35 },
      { left: 42, size: 4, duration: 16, delay: -3, opacity: 0.45 },
      { left: 53, size: 5, duration: 13, delay: -7, opacity: 0.5 },
      { left: 64, size: 3, duration: 17, delay: -1, opacity: 0.35 },
      { left: 75, size: 4, duration: 15, delay: -10, opacity: 0.45 },
      { left: 86, size: 5, duration: 16, delay: -4, opacity: 0.48 },
      { left: 93, size: 3, duration: 18, delay: -8, opacity: 0.38 },
    ];
    return seeds.map((s, id) => ({
      id,
      left: `${s.left}%`,
      size: s.size,
      duration: `${s.duration}s`,
      delay: `${s.delay}s`,
      opacity: s.opacity,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-20"
    >
      {embers.map((ember) => (
        <span
          key={ember.id}
          className={`absolute -bottom-4 rounded-full animate-ember-rise ${
            isDark ? 'bg-[#E8C574]' : 'bg-[#C69749]'
          }`}
          style={{
            left: ember.left,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            animationDuration: ember.duration,
            animationDelay: ember.delay,
            opacity: ember.opacity,
            boxShadow: isDark
              ? '0 0 10px 2px rgba(217, 139, 40, 0.55)'
              : '0 0 10px 2px rgba(217, 139, 40, 0.38)',
          }}
        />
      ))}
    </div>
  );
};
