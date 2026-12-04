import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { SCENES } from '../../data/scenes';
import { CharacterIllustration } from '../shared/CharacterIllustration';
import { AnimatedWaveform } from '../shared/AnimatedWaveform';
import { ReplayControls } from '../shared/ReplayControls';

export const Scene01Promise: React.FC = () => {
  const { reducedMotion, replayScene, nextScene } = useSceneController();
  const [step, setStep] = useState(reducedMotion ? 4 : 0);

  useEffect(() => {
    if (reducedMotion) return;
    const timers = [
      window.setTimeout(() => setStep(1), 850),
      window.setTimeout(() => setStep(2), 1900),
      window.setTimeout(() => setStep(3), 3100),
      window.setTimeout(() => setStep(4), 4300),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  const headline = SCENES[0].headline;

  return (
    <div className="relative flex w-full max-w-[1160px] flex-col items-center justify-center gap-10 py-4">
      {/* Centered Headline */}
      <h1 className="font-display max-w-3xl text-center text-3xl font-bold tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {headline}
      </h1>

      {/* Continuous Visual Flow: Candidate -> Waveform -> Transcript -> Assessment -> Recruiter */}
      <div className="relative w-full py-4">
        <div className="flex justify-end pb-3">
          <ReplayControls onReplay={replayScene} />
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-11 md:gap-3">
          {/* 1. Candidate speaks */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center md:col-span-2"
          >
            <CharacterIllustration
              role="candidate"
              pose={step <= 2 ? 'speaking' : 'idle'}
              accent="teal"
              size={96}
              label="Candidate"
              reducedMotion={reducedMotion}
            />
          </motion.div>

          {/* Connector 1 */}
          <div className="hidden justify-center md:col-span-1 md:flex" aria-hidden="true">
            <svg width="44" height="16" viewBox="0 0 44 16">
              <motion.path
                d="M2 8 H38 M33 3 L39 8 L33 13"
                fill="none"
                stroke={step >= 1 ? '#2563EB' : '#E2E8F0'}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: step >= 1 ? 1 : 0.3 }}
                transition={{ duration: 0.45 }}
              />
            </svg>
          </div>

          {/* 2. Voice Waveform */}
          <motion.div
            initial={false}
            animate={{ opacity: step >= 1 ? 1 : 0.2, scale: step === 1 ? 1.04 : 1 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center justify-center md:col-span-2"
          >
            <div className="flex h-16 items-center justify-center">
              <AnimatedWaveform
                active={step >= 1 && step < 4}
                tone="blue"
                bars={14}
                height={42}
                reducedMotion={reducedMotion}
              />
            </div>
            <span className="mt-2 text-xs font-medium text-[#64748B]">Voice stream</span>
          </motion.div>

          {/* Connector 2 */}
          <div className="hidden justify-center md:col-span-1 md:flex" aria-hidden="true">
            <svg width="44" height="16" viewBox="0 0 44 16">
              <motion.path
                d="M2 8 H38 M33 3 L39 8 L33 13"
                fill="none"
                stroke={step >= 2 ? '#14B8A6' : '#E2E8F0'}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 3. Transcript -> Evidence-backed assessment */}
          <motion.div
            initial={false}
            animate={{ opacity: step >= 2 ? 1 : 0.15, y: step >= 2 ? 0 : 8 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-3 md:col-span-3"
          >
            <div className="border-l-2 border-[#2563EB] pl-3.5 text-left">
              <div className="font-mono-tech text-[11px] text-[#64748B]">08:42</div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#14213D]">
                “I created tables and{' '}
                <span
                  className={`rounded px-1 transition-colors duration-500 ${
                    step >= 3 ? 'bg-teal-100 font-medium text-[#0F766E]' : ''
                  }`}
                >
                  used foreign keys
                </span>{' '}
                to connect them.”
              </p>
            </div>

            <motion.div
              initial={false}
              animate={{ opacity: step >= 3 ? 1 : 0.15, y: step >= 3 ? 0 : 6 }}
              transition={{ duration: 0.45 }}
              className="flex items-center justify-between border-l-2 border-[#14B8A6] pl-3.5 text-left"
            >
              <div>
                <div className="text-xs font-semibold text-[#14213D]">SQL competency</div>
                <div className="text-[11px] text-[#0F766E]">Quote attached</div>
              </div>
              <span className="font-mono-tech text-sm font-bold text-[#0F766E]">4/5</span>
            </motion.div>
          </motion.div>

          {/* 4. Reaches Recruiter */}
          <motion.div
            initial={false}
            animate={{ opacity: step >= 4 ? 1 : 0.25, scale: step === 4 ? 1.03 : 1 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center md:col-span-2"
          >
            <CharacterIllustration
              role="recruiter"
              pose={step >= 4 ? 'reviewing' : 'idle'}
              accent={step >= 4 ? 'amber' : 'navy'}
              size={96}
              label="Recruiter"
              reducedMotion={reducedMotion}
            />
          </motion.div>
        </div>
      </div>

      {/* Single Primary CTA */}
      <button
        type="button"
        onClick={nextScene}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
      >
        <span>Explore SAKSHI</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
};
