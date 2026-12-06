import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, FileText, Globe, Lock, Pause, Phone, Play, Send } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { AnimatedWaveform } from '../shared/AnimatedWaveform';
import { ReplayControls } from '../shared/ReplayControls';

// Continuous 7-beat narrative + 4 turn-by-turn interview beats (0..9)
const CONVERSATION = [
  { speaker: 'AI', text: 'What was your role in the project?' },
  { speaker: 'Candidate', text: 'I designed the database.' },
  { speaker: 'AI', text: 'How did you structure the relationships?', adaptive: true },
  {
    speaker: 'Candidate',
    text: 'I linked users, vehicles, and bookings with foreign keys.',
  },
];

const STAGE_TIMINGS_MS = [1100, 1300, 1200, 1100, 1300, 1500, 1300, 1400, 1500];

export const Scene04InterviewFlow: React.FC = () => {
  const { replayScene } = useSceneController();
  const [beat, setBeat] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [channel, setChannel] = useState<'browser' | 'phone'>('browser');

  useEffect(() => {
    if (!isPlaying) return;
    if (beat >= 9) return;

    const delay = STAGE_TIMINGS_MS[beat] ?? 1300;
    const timer = window.setTimeout(() => {
      setBeat((b) => {
        const next = Math.min(9, b + 1);
        if (next >= 9) setIsPlaying(false);
        return next;
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [beat, isPlaying]);

  const phase =
    beat <= 2 ? 'plan' : beat === 3 || beat === 4 ? 'invite' : beat === 5 ? 'consent' : 'interview';

  const visibleTurns = beat >= 6 ? Math.min(CONVERSATION.length, beat - 5) : 0;
  const activeSpeaker =
    visibleTurns > 0 ? CONVERSATION[visibleTurns - 1].speaker : 'AI';

  const jumpToBeat = (targetBeat: number) => {
    setIsPlaying(false);
    setBeat(targetBeat);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Clickable Phase Pills + Play/Pause + Replay */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: 'Plan', beat: 2, active: phase === 'plan' },
            { label: 'Invite & access', beat: 4, active: phase === 'invite' },
            { label: 'Consent', beat: 5, active: phase === 'consent' },
            { label: 'Voice interview', beat: 9, active: phase === 'interview' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => jumpToBeat(item.beat)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                item.active
                  ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'border-slate-200 bg-white text-[#64748B] hover:border-[#2563EB]/60 hover:text-[#14213D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (beat >= 9) {
                setBeat(0);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            aria-label={isPlaying ? 'Pause sequence' : 'Play sequence'}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#14213D] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
          <ReplayControls onReplay={replayScene} />
        </div>
      </div>

      {/* Morphing Single-Stage Film Area */}
      <div className="flex min-h-[360px] items-center justify-center">
        <AnimatePresence mode="wait">
          {/* Phase 1: JD -> Interview Plan -> Recruiter Approval */}
          {phase === 'plan' && (
            <motion.div
              key="phase-plan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-xl flex-col gap-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#14213D]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#14213D]">
                      Junior Software Developer
                    </div>
                    <div className="text-xs text-[#64748B]">
                      {beat === 0 ? 'Job description submitted' : 'Structured interview plan'}
                    </div>
                  </div>
                </div>

                {beat >= 2 && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0F766E]"
                  >
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Recruiter approved</span>
                  </motion.span>
                )}
              </div>

              {beat === 0 ? (
                <div className="space-y-2.5 pl-1">
                  {['Programming fundamentals', 'SQL database design', 'Problem-solving'].map(
                    (req, idx) => (
                      <motion.div
                        key={req}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.15 }}
                        className="flex items-center gap-2.5 text-sm text-[#475569]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                        <span>{req}</span>
                      </motion.div>
                    )
                  )}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  {[
                    { name: 'Programming fundamentals', weight: '35%' },
                    { name: 'SQL', weight: '30%' },
                    { name: 'Problem-solving', weight: '25%' },
                    { name: 'Communication clarity', weight: '10%' },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm"
                    >
                      <span className="font-medium text-[#14213D]">{item.name}</span>
                      <span className="font-mono-tech font-semibold text-[#2563EB]">
                        {item.weight}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Phase 2: Candidate Invitation & Browser/Phone Choice */}
          {phase === 'invite' && (
            <motion.div
              key="phase-invite"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-md flex-col items-center gap-6 text-center"
            >
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#2563EB]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Invitation delivered</span>
              </motion.div>

              <div className="w-full space-y-4">
                <div className="text-lg font-bold text-[#14213D]">
                  Choose how to join
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setChannel('browser')}
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border py-5 transition ${
                      channel === 'browser'
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB]/60'
                    }`}
                  >
                    <Globe className="h-6 w-6" aria-hidden="true" />
                    <span className="text-sm font-semibold">Browser link</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setChannel('phone')}
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border py-5 transition ${
                      channel === 'phone'
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB]/60'
                    }`}
                  >
                    <Phone className="h-6 w-6" aria-hidden="true" />
                    <span className="text-sm font-semibold">Phone call</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Phase 3: AI Interviewer Disclosure & Simulated Consent */}
          {phase === 'consent' && (
            <motion.div
              key="phase-consent"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-md flex-col items-start gap-5"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Before we begin
              </div>
              <p className="text-lg font-medium leading-relaxed text-[#14213D]">
                “You are speaking with SAKSHI, an AI interviewer. A human recruiter reviews all evidence.”
              </p>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 300, damping: 22 }}
                className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-semibold text-[#0F766E]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Simulated consent provided</span>
              </motion.div>
            </motion.div>
          )}

          {/* Phase 4: Live Voice Interview with Turn-by-Turn Adaptive Follow-up */}
          {phase === 'interview' && (
            <motion.div
              key="phase-interview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-xl flex-col gap-6"
            >
              {/* Waveform Header */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <AnimatedWaveform
                    active={isPlaying || beat < 9}
                    tone={activeSpeaker === 'AI' ? 'blue' : 'teal'}
                    bars={14}
                    height={30}
                    reducedMotion={false}
                  />
                  <span className="text-xs font-medium text-[#64748B]">
                    {activeSpeaker === 'AI' ? 'SAKSHI speaking' : 'Candidate speaking'}
                  </span>
                </div>
                <span className="font-mono-tech text-xs text-[#64748B]">
                  {channel === 'browser' ? 'Browser audio' : 'Phone call'}
                </span>
              </div>

              {/* Turn-by-turn Revealed Dialogue */}
              <div className="space-y-4">
                {CONVERSATION.slice(0, visibleTurns).map((turn, idx) => {
                  const isAi = turn.speaker === 'AI';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className={`flex flex-col gap-1 border-l-2 pl-4 ${
                        isAi ? 'border-[#2563EB]' : 'border-[#14B8A6]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
                        <span className={isAi ? 'text-[#2563EB]' : 'text-[#0F766E]'}>
                          {turn.speaker}
                        </span>
                        {turn.adaptive && (
                          <span className="font-normal normal-case text-[#64748B]">
                            · Adaptive follow-up
                          </span>
                        )}
                      </div>
                      <p className="text-base leading-relaxed text-[#14213D]">
                        “{turn.text}”
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
