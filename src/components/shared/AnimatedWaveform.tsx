import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedWaveformProps {
  active?: boolean;
  tone?: 'blue' | 'cyan' | 'teal' | 'navy';
  bars?: number;
  height?: number;
  reducedMotion?: boolean;
  label?: string;
}

const TONE_COLORS = {
  blue: '#2563EB',
  cyan: '#06B6D4',
  teal: '#14B8A6',
  navy: '#14213D',
};

const BAR_PATTERN = [0.32, 0.58, 0.85, 0.45, 0.96, 0.72, 0.4, 0.88, 0.62, 0.94, 0.5, 0.78, 0.36, 0.68, 0.44];

export const AnimatedWaveform: React.FC<AnimatedWaveformProps> = ({
  active = true,
  tone = 'blue',
  bars = 15,
  height = 44,
  reducedMotion = false,
  label = 'Voice waveform',
}) => {
  const color = TONE_COLORS[tone];
  const barIndices = Array.from({ length: bars }, (_, i) => i);

  return (
    <div
      className="inline-flex items-center gap-1"
      style={{ height }}
      role="img"
      aria-label={label}
    >
      {barIndices.map((idx) => {
        const base = BAR_PATTERN[idx % BAR_PATTERN.length];
        const minH = Math.max(6, Math.round(height * 0.18));
        const maxH = Math.max(minH + 4, Math.round(height * base));
        const midH = Math.round((minH + maxH) * 0.62);

        return (
          <motion.span
            key={idx}
            className="w-1 rounded-full block"
            style={{ backgroundColor: color, opacity: active ? 0.92 : 0.32 }}
            initial={{ height: active ? midH : minH }}
            animate={
              active && !reducedMotion
                ? {
                    height: [minH, maxH, minH + 4, maxH * 0.8, minH],
                  }
                : { height: active ? midH : minH }
            }
            transition={
              active && !reducedMotion
                ? {
                    duration: 1.05 + (idx % 4) * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.06,
                  }
                : { duration: 0.25 }
            }
          />
        );
      })}
    </div>
  );
};
