import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, FileCheck2, FileText, Mic, UserCheck } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { AnimatedWaveform } from '../shared/AnimatedWaveform';
import { CharacterIllustration } from '../shared/CharacterIllustration';
import { ReplayControls } from '../shared/ReplayControls';

const STAGES = [
  {
    id: 'jd',
    label: 'Job description',
    detail: 'Role requirements entered by the recruiter.',
    icon: FileText,
    color: '#14213D',
  },
  {
    id: 'plan',
    label: 'Interview plan',
    detail: 'Competencies, rubrics, and follow-up bounds.',
    icon: CheckSquare,
    color: '#2563EB',
  },
  {
    id: 'voice',
    label: 'Voice interview',
    detail: 'Structured conversation via browser or phone.',
    icon: Mic,
    color: '#2563EB',
  },
  {
    id: 'assessment',
    label: 'Assessment',
    detail: 'Timestamped transcript quotes linked to rubrics.',
    icon: FileCheck2,
    color: '#14B8A6',
  },
  {
    id: 'human',
    label: 'Human review',
    detail: 'Recruiter inspects evidence and makes the decision.',
    icon: UserCheck,
    color: '#EA580C',
  },
] as const;

export const Scene03Workflow: React.FC = () => {
  const { reducedMotion, replayScene } = useSceneController();
  const [revealedCount, setRevealedCount] = useState(1);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const timers = [1, 2, 3, 4].map((idx) =>
      window.setTimeout(() => {
        setRevealedCount(idx + 1);
        setSelectedIdx(idx);
      }, idx * 700)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const activeStage = STAGES[selectedIdx] ?? STAGES[0];

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#64748B]">Click any stage to inspect</span>
        <ReplayControls onReplay={replayScene} />
      </div>

      {/* Horizontal Flow Revealed One Stage at a Time */}
      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-2">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const visible = idx < revealedCount;
          const isActive = idx === selectedIdx;
          const isHuman = stage.id === 'human';

          return (
            <motion.button
              key={stage.id}
              type="button"
              onClick={() => {
                setRevealedCount(STAGES.length);
                setSelectedIdx(idx);
              }}
              initial={{ opacity: 0.15, y: 10 }}
              animate={{
                opacity: visible ? 1 : 0.15,
                y: visible ? 0 : 10,
                scale: isActive ? 1.04 : 1,
              }}
              transition={{ duration: 0.35 }}
              className="group relative flex cursor-pointer flex-col items-center rounded-xl p-2 text-center transition hover:bg-slate-50"
            >
              {/* Connector line on desktop */}
              {idx < STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-10 left-[60%] hidden h-[2px] w-[80%] sm:block"
                >
                  <div className="h-full w-full bg-slate-200" />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: idx < revealedCount - 1 ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    style={{ originX: 0 }}
                    className="absolute inset-0 bg-[#2563EB]"
                  />
                </div>
              )}

              {/* Stage Node */}
              <div
                className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border transition-all ${
                  isHuman && visible
                    ? 'border-orange-200 bg-orange-50 text-[#EA580C]'
                    : isActive
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                    : visible
                    ? 'border-slate-200 bg-white text-[#14213D] group-hover:border-[#2563EB]/50'
                    : 'border-slate-100 bg-slate-50 text-slate-300'
                }`}
              >
                {stage.id === 'voice' && visible ? (
                  <AnimatedWaveform
                    active={true}
                    tone="blue"
                    bars={6}
                    height={26}
                    reducedMotion={false}
                  />
                ) : stage.id === 'human' && visible ? (
                  <CharacterIllustration
                    role="recruiter"
                    pose="reviewing"
                    accent="amber"
                    size={54}
                    reducedMotion={reducedMotion}
                  />
                ) : (
                  <Icon className="h-6 w-6" aria-hidden="true" />
                )}
              </div>

              <span
                className={`mt-3 text-xs font-semibold transition-colors ${
                  isActive
                    ? isHuman
                      ? 'text-[#EA580C]'
                      : 'text-[#2563EB]'
                    : 'text-[#14213D] group-hover:text-[#2563EB]'
                }`}
              >
                {stage.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Minimal One-Line Contextual Caption */}
      <motion.div
        key={activeStage.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex items-center justify-center gap-3 pt-2 text-center text-sm text-[#475569]"
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: activeStage.color }}
        />
        <span>{activeStage.detail}</span>
      </motion.div>
    </div>
  );
};
