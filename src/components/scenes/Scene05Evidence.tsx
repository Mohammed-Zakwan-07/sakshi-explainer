import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Highlighter, UserCheck } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { ReplayControls } from '../shared/ReplayControls';

export const Scene05Evidence: React.FC = () => {
  const { replayScene } = useSceneController();
  const [step, setStep] = useState(0);
  const [raterMode, setRaterMode] = useState<'agreement' | 'disagreement'>('agreement');

  useEffect(() => {
    const t1 = window.setTimeout(() => setStep(1), 500);
    const t2 = window.setTimeout(() => setStep(2), 1600);
    const t3 = window.setTimeout(() => {
      setStep(3);
      setRaterMode('disagreement');
    }, 3600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const isAgreement = raterMode === 'agreement';

  return (
    <div className="flex w-full flex-col gap-7">
      {/* Clickable Rater Mode Pills + Replay */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setStep(3);
              setRaterMode('agreement');
            }}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              isAgreement
                ? 'border-[#0F766E] bg-teal-50 text-[#0F766E]'
                : 'border-slate-200 bg-white text-[#475569] hover:border-[#0F766E]/60 hover:text-[#14213D]'
            }`}
          >
            Raters agree
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(3);
              setRaterMode('disagreement');
            }}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              !isAgreement
                ? 'border-[#EA580C] bg-orange-50 text-[#EA580C]'
                : 'border-slate-200 bg-white text-[#475569] hover:border-[#EA580C]/60 hover:text-[#14213D]'
            }`}
          >
            Raters disagree
          </button>
        </div>

        <ReplayControls onReplay={replayScene} />
      </div>

      {/* Part 1: Transcript Quote -> Timestamp -> Competency Rating */}
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="border-l-2 border-[#2563EB] pl-4 md:col-span-6"
        >
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#14213D]">Candidate</span>
            <motion.span
              initial={{ opacity: 0.25 }}
              animate={{ opacity: step >= 1 ? 1 : 0.25 }}
              className="font-mono-tech rounded bg-teal-50 px-1.5 py-0.5 text-[11px] font-semibold text-[#0F766E]"
            >
              08:42
            </motion.span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#14213D]">
            “I created tables for users, vehicles and bookings, and{' '}
            <span
              className={`rounded px-1 transition-colors duration-500 ${
                step >= 1 ? 'bg-teal-100 font-medium text-[#0F766E]' : ''
              }`}
            >
              used foreign keys to connect them
            </span>
            .”
          </p>
        </motion.div>

        <div className="hidden justify-center md:col-span-1 md:flex" aria-hidden="true">
          <svg width="36" height="16" viewBox="0 0 36 16">
            <path d="M2 8 H30" stroke="#CBD5E1" strokeWidth="1.75" strokeLinecap="round" />
            <motion.path
              d="M2 8 H30 M25 3 L31 8 L25 13"
              fill="none"
              stroke="#14B8A6"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: step >= 1 ? 1 : 0,
                opacity: step >= 1 ? 1 : 0,
              }}
              transition={{ duration: 0.45 }}
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0.2, y: 8 }}
          animate={{ opacity: step >= 1 ? 1 : 0.2, y: step >= 1 ? 0 : 8 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between border-l-2 border-[#14B8A6] pl-4 md:col-span-5"
        >
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              SQL competency
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
              <Highlighter className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
              <span>Supporting quote at 08:42</span>
            </div>
          </div>
          <div className="font-mono-tech text-2xl font-bold text-[#14213D]">4/5</div>
        </motion.div>
      </div>

      {/* Part 2: Two Independent AI Raters & Uncertainty Surfacing */}
      <motion.div
        initial={{ opacity: 0.15, y: 10 }}
        animate={{ opacity: step >= 2 ? 1 : 0.15, y: step >= 2 ? 0 : 10 }}
        transition={{ duration: 0.4 }}
        className="border-t border-slate-200 pt-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            {isAgreement
              ? 'Two independent AI raters · SQL'
              : 'Two independent AI raters · Problem-solving'}
          </span>

          {isAgreement ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Raters agree · High confidence</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Reduced confidence · Human review</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: step >= 2 ? 1 : 0.2, x: step >= 2 ? 0 : -10 }}
            transition={{ duration: 0.35 }}
            className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3.5"
          >
            <div>
              <div className="text-xs font-semibold text-[#14213D]">AI Rater A</div>
              <div className="text-xs text-[#64748B]">
                {isAgreement ? 'Matches schema rubric' : 'Credited timeout workaround'}
              </div>
            </div>
            <span className="font-mono-tech text-lg font-bold text-[#2563EB]">4/5</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: step >= 2 ? 1 : 0.2, x: step >= 2 ? 0 : 10 }}
            transition={{ duration: 0.35 }}
            className={`flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors ${
              isAgreement ? 'bg-slate-50' : 'bg-orange-50/70'
            }`}
          >
            <div>
              <div className="text-xs font-semibold text-[#14213D]">AI Rater B</div>
              <div className="text-xs text-[#64748B]">
                {isAgreement ? 'Matches schema rubric' : 'Flagged missing root-cause'}
              </div>
            </div>
            <span
              className={`font-mono-tech text-lg font-bold ${
                isAgreement ? 'text-[#2563EB]' : 'text-[#EA580C]'
              }`}
            >
              {isAgreement ? '4/5' : '2/5'}
            </span>
          </motion.div>
        </div>

        {!isAgreement && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 text-xs font-medium text-[#EA580C]"
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            <span>Disagreement surfaced directly for human review.</span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
