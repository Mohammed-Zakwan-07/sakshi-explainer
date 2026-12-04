import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { TARGET_METRICS } from '../../data/demoData';

const PRIMARY_TARGETS = [
  { value: '≤ 24 hours', label: 'Median invite-to-scorecard time' },
  { value: '≥ 85%', label: 'Interview completion' },
  { value: '≥ 60%', label: 'Recruiter time saved' },
  { value: 'κ ≥ 0.7', label: 'Agreement with expert human raters' },
];

export const Scene08TargetsClosing: React.FC = () => {
  const { reducedMotion, restartExperience } = useSceneController();
  const [showAllTargets, setShowAllTargets] = useState(false);

  return (
    <div className="flex w-full flex-col gap-8">
      {/* Honesty Statement */}
      <div className="text-xs font-medium text-[#EA580C]">
        Release 1 targets — not measured results.
      </div>

      {/* Four Primary Editorial Numerical Targets (no progress bars) */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
        {PRIMARY_TARGETS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : idx * 0.08 }}
            className="space-y-1.5"
          >
            <div className="font-display text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              {item.value}
            </div>
            <div className="text-xs leading-snug text-[#475569]">{item.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Discreet Expandable "View all targets" */}
      <div>
        <button
          type="button"
          onClick={() => setShowAllTargets((s) => !s)}
          aria-expanded={showAllTargets}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:underline"
        >
          <span>View all targets</span>
          {showAllTargets ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {showAllTargets && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="stage-scroll mt-3 max-h-52 overflow-y-auto border-t border-slate-200 pt-3 pr-2"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {TARGET_METRICS.map((metric) => (
                  <div key={metric.id} className="space-y-1 text-xs">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-[#14213D]">{metric.title}</span>
                      <span className="font-mono-tech font-semibold text-[#2563EB]">
                        {metric.targets.join(' · ')}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569]">{metric.measurement}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {metric.methodologyTitle}: {metric.methodologySteps.join(' ')}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Closing Wordmark, Statement & Minimal Restart */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <div className="space-y-1">
          <div className="font-display text-lg font-extrabold tracking-tight text-[#14213D]">
            SAKSHI
          </div>
          <div className="text-sm font-medium text-[#475569]">
            SAKSHI recommends. A human decides.
          </div>
        </div>

        <button
          type="button"
          onClick={restartExperience}
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-[#14213D] transition hover:bg-slate-200"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Restart</span>
        </button>
      </div>
    </div>
  );
};
