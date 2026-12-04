import React from 'react';
import { motion } from 'framer-motion';

export type FigureRole = 'candidate' | 'recruiter' | 'manager';
export type FigurePose = 'idle' | 'speaking' | 'listening' | 'busy' | 'reviewing' | 'thinking';

interface CharacterIllustrationProps {
  role: FigureRole;
  pose?: FigurePose;
  accent?: 'navy' | 'blue' | 'teal' | 'amber' | 'coral';
  size?: number;
  label?: string;
  reducedMotion?: boolean;
  className?: string;
}

const ACCENT_MAP = {
  navy: { shirt: '#14213D', detail: '#334155', badge: '#E2E8F0', skin: '#CBD5E1' },
  blue: { shirt: '#2563EB', detail: '#1D4ED8', badge: '#DBEAFE', skin: '#CBD5E1' },
  teal: { shirt: '#0F766E', detail: '#14B8A6', badge: '#CCFBF1', skin: '#CBD5E1' },
  amber: { shirt: '#B45309', detail: '#F59E0B', badge: '#FEF3C7', skin: '#CBD5E1' },
  coral: { shirt: '#B91C1C', detail: '#F87171', badge: '#FEE2E2', skin: '#CBD5E1' },
};

/**
 * Simplified, faceless human SVG figure with expressive body posture and gestures.
 * Strictly avoids realistic faces or robot mascots.
 */
export const CharacterIllustration: React.FC<CharacterIllustrationProps> = ({
  role,
  pose = 'idle',
  accent,
  size = 110,
  label,
  reducedMotion = false,
  className = '',
}) => {
  const defaultAccent =
    role === 'recruiter' ? 'navy' : role === 'manager' ? 'amber' : 'teal';
  const colors = ACCENT_MAP[accent ?? defaultAccent];

  const headTilt =
    pose === 'thinking' ? -6 : pose === 'listening' ? 4 : pose === 'busy' ? 5 : 0;

  const armAnimate =
    reducedMotion
      ? {}
      : pose === 'speaking'
      ? { rotate: [0, -8, 2, -6, 0] }
      : pose === 'busy'
      ? { rotate: [-6, 8, -6] }
      : pose === 'reviewing'
      ? { rotate: [0, -4, 0] }
      : {};

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={label || `${role} illustration`}
      >
        {/* Subtle ground shadow */}
        <ellipse cx="60" cy="108" rx="32" ry="5" fill="#E2E8F0" />

        {/* Torso / posture */}
        <motion.g
          animate={
            reducedMotion
              ? {}
              : pose === 'speaking'
              ? { y: [0, -1.5, 0] }
              : pose === 'busy'
              ? { x: [0, -1.5, 1.5, 0] }
              : {}
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Shoulders & Shirt */}
          <path
            d="M32 98 C32 72, 42 62, 60 62 C78 62, 88 72, 88 98 Z"
            fill={colors.shirt}
          />
          {/* Collar / lapel nuance per role */}
          {role === 'recruiter' && (
            <path d="M50 62 L60 76 L70 62" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {role === 'manager' && (
            <>
              <path d="M48 63 L56 80 L60 68 L64 80 L72 63" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="67" y="76" width="10" height="6" rx="1.5" fill="#F59E0B" />
            </>
          )}
          {role === 'candidate' && (
            <path d="M48 63 Q60 71 72 63" stroke={colors.badge} strokeWidth="2.5" strokeLinecap="round" />
          )}

          {/* Neck */}
          <rect x="55" y="51" width="10" height="14" rx="5" fill={colors.skin} />

          {/* Faceless head with subtle hair silhouette */}
          <motion.g
            style={{ originX: '60px', originY: '52px' }}
            animate={{ rotate: headTilt }}
            transition={{ duration: 0.4 }}
          >
            <circle cx="60" cy="37" r="15" fill={colors.skin} />
            {role === 'candidate' && (
              <path
                d="M45 35 C45 24, 54 20, 62 21 C71 22, 75 28, 75 35 C71 30, 56 28, 45 35 Z"
                fill="#1E293B"
              />
            )}
            {role === 'recruiter' && (
              <path
                d="M45 36 C45 23, 55 19, 65 21 C73 23, 76 30, 75 38 C72 31, 66 28, 56 29 C50 30, 47 33, 45 36 Z"
                fill="#334155"
              />
            )}
            {role === 'manager' && (
              <path
                d="M46 33 C47 22, 56 19, 65 21 C72 23, 75 29, 74 34 C67 29, 53 29, 46 33 Z"
                fill="#14213D"
              />
            )}
          </motion.g>

          {/* Expressive arms */}
          <motion.path
            d={
              pose === 'speaking'
                ? 'M35 74 Q22 72 24 58'
                : pose === 'reviewing'
                ? 'M35 74 Q28 84 44 88'
                : pose === 'busy'
                ? 'M35 74 Q20 66 22 52'
                : 'M35 74 Q28 86 34 96'
            }
            stroke={colors.detail}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            style={{ originX: '35px', originY: '74px' }}
            animate={armAnimate}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d={
              pose === 'speaking'
                ? 'M85 74 Q97 70 94 58'
                : pose === 'reviewing'
                ? 'M85 74 Q92 84 76 88'
                : pose === 'thinking'
                ? 'M85 74 Q95 62 74 44'
                : pose === 'busy'
                ? 'M85 74 Q100 66 98 52'
                : 'M85 74 Q92 86 86 96'
            }
            stroke={colors.detail}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            style={{ originX: '85px', originY: '74px' }}
            animate={armAnimate}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
          />
        </motion.g>
      </svg>
      {label && (
        <span className="mt-1 text-xs font-medium tracking-wide text-[#475569]">
          {label}
        </span>
      )}
    </div>
  );
};
