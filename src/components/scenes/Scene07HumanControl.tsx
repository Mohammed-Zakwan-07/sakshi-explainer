import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, Highlighter } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { CharacterIllustration } from '../shared/CharacterIllustration';
import { ReplayControls } from '../shared/ReplayControls';

const PRIMARY_BOUNDARIES = [
  'No automatic rejection.',
  'No emotion or personality inference.',
  'No accent-based scoring.',
  'No third-party meeting platform required.',
];

const MORE_BOUNDARIES = [
  'No facial inference.',
  'No integrated coding or whiteboard assessments in the initial releases.',
  'No candidate sourcing, job posting or offer management.',
  'No competency rating without supporting evidence.',
];

type Decision = 'Advance' | 'Hold' | 'Do not advance';

export const Scene07HumanControl: React.FC = () => {
  const { reducedMotion, replayScene } = useSceneController();
  const [evidenceOpen, setEvidenceOpen] = useState(reducedMotion);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [revealedBoundaries, setRevealedBoundaries] = useState(
    reducedMotion ? PRIMARY_BOUNDARIES.length : 1
  );
  const [showMoreBoundaries, setShowMoreBoundaries] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const tEvidence = window.setTimeout(() => setEvidenceOpen(true), 1100);
    const tBoundaries = [1, 2, 3].map((idx) =>
      window.setTimeout(() => setRevealedBoundaries(idx + 1), 1600 + idx * 650)
    );
    return () => {
      clearTimeout(tEvidence);
      tBoundaries.forEach(clearTimeout);
    };
  }, [reducedMotion]);

  return (
    <div className="flex w-full flex-col gap-7">
      <div className="flex justify-end">
        <ReplayControls onReplay={replayScene} />
      </div>

      {/* Top: Recruiter Inspecting Evidence & Making Simulated Final Decision */}
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Candidate Assessment & Evidence */}
        <div className="space-y-4 md:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <div className="text-base font-bold text-[#14213D]">
                Aarav Menon{' '}
                <span className="text-xs font-normal text-[#64748B]">(Fictional)</span>
              </div>
              <div className="text-xs text-[#64748B]">SQL 4/5 · Programming 4/5</div>
            </div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0F766E]">
              Advance — advisory
            </span>
          </div>

          <button
            type="button"
            onClick={() => setEvidenceOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
          >
            <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{evidenceOpen ? 'Hide supporting evidence' : 'Open supporting evidence'}</span>
          </button>

          <AnimatePresence initial={false}>
            {evidenceOpen && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="border-l-2 border-[#14B8A6] pl-4 text-sm text-[#14213D]"
              >
                <div className="font-mono-tech text-[11px] text-[#0F766E]">08:42 · SQL</div>
                <p className="mt-0.5 italic">
                  “I created tables for users, vehicles and bookings, and used foreign keys to connect them.”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Human Decision Control */}
        <div className="flex flex-col items-center gap-3 md:col-span-5">
          <CharacterIllustration
            role="recruiter"
            pose="reviewing"
            accent="amber"
            size={84}
            reducedMotion={reducedMotion}
          />
          <div className="flex flex-wrap justify-center gap-2">
            {(['Advance', 'Hold', 'Do not advance'] as Decision[]).map((opt) => {
              const active = decision === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDecision(opt)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#14213D] text-white'
                      : 'bg-slate-100 text-[#14213D] hover:bg-slate-200'
                  }`}
                >
                  {active && <Check className="h-3 w-3" aria-hidden="true" />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#64748B]">
            {decision
              ? `Simulated human decision: ${decision}`
              : 'Select a simulated human decision'}
          </span>
        </div>
      </div>

      {/* Bottom: Calm Sequential Product Boundaries */}
      <div className="border-t border-slate-200 pt-5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {PRIMARY_BOUNDARIES.map((line, idx) => (
            <motion.div
              key={line}
              initial={false}
              animate={{ opacity: idx < revealedBoundaries ? 1 : 0.12 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2.5 text-sm text-[#14213D]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
              <span>{line}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowMoreBoundaries((s) => !s)}
            aria-expanded={showMoreBoundaries}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] transition hover:text-[#14213D]"
          >
            <span>Product boundaries</span>
            {showMoreBoundaries ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <AnimatePresence initial={false}>
            {showMoreBoundaries && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {MORE_BOUNDARIES.map((line) => (
                    <div key={line} className="flex items-start gap-2.5 text-xs text-[#475569]">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
