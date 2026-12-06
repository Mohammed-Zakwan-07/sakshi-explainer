import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, PhoneCall } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { CharacterIllustration } from '../shared/CharacterIllustration';
import { ReplayControls } from '../shared/ReplayControls';

export const Scene02Problem: React.FC = () => {
  const { reducedMotion, replayScene } = useSceneController();
  const [phase, setPhase] = useState<'overload' | 'inconsistent'>('overload');
  const [queueCount, setQueueCount] = useState(2);

  useEffect(() => {
    const t0 = window.setTimeout(() => setQueueCount(4), 350);
    const t1 = window.setTimeout(() => setQueueCount(6), 1100);
    const t2 = window.setTimeout(() => setQueueCount(9), 1900);
    const t3 = window.setTimeout(() => setQueueCount(11), 2700);
    const t4 = window.setTimeout(() => setPhase('inconsistent'), 4000);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const calendarSlots = Array.from({ length: 10 }, (_, i) => ({
    time: `${9 + Math.floor(i / 2)}:${i % 2 === 0 ? '00' : '30'}`,
    booked: i < Math.min(10, queueCount),
    conflict: i >= 4 && i < Math.min(10, queueCount),
  }));

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Clear Clickable Mode Pills + Replay */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPhase('overload');
              setQueueCount(9);
            }}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              phase === 'overload'
                ? 'border-[#14213D] bg-[#14213D] text-white'
                : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#14213D]'
            }`}
          >
            Screening backlog
          </button>
          <button
            type="button"
            onClick={() => setPhase('inconsistent')}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              phase === 'inconsistent'
                ? 'border-[#14213D] bg-[#14213D] text-white'
                : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#14213D]'
            }`}
          >
            Inconsistent notes
          </button>
        </div>

        <ReplayControls onReplay={replayScene} />
      </div>

      {/* Main Visual Canvas */}
      <div className="flex min-h-[380px] flex-col justify-center">
        <AnimatePresence mode="wait">
          {phase === 'overload' ? (
            <motion.div
              key="overload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-12"
            >
              {/* Accumulating Candidate Queue */}
              <div className="space-y-2 md:col-span-4">
                <div className="font-mono-tech text-xs font-semibold text-[#64748B]">
                  {queueCount} candidates waiting
                </div>
                <div className="space-y-1.5">
                  {Array.from({ length: Math.min(queueCount, 7) }, (_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs ${
                        idx >= 4
                          ? 'bg-orange-50 text-[#C2410C]'
                          : 'bg-slate-100/80 text-[#14213D]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          idx >= 4 ? 'bg-[#F97316]' : 'bg-[#14213D]/50'
                        }`}
                      />
                      <span className="font-medium">Candidate #{idx + 1}</span>
                    </motion.div>
                  ))}
                  {queueCount > 7 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="px-3 py-1 font-mono-tech text-xs text-[#C2410C]"
                    >
                      +{queueCount - 7} more queued
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Center: Busy Recruiter, Ringing Calls, Scattered Notes & Conflicting Calendar */}
              <div className="flex flex-col items-center gap-5 md:col-span-8">
                <div className="flex items-center justify-center gap-5">
                  <motion.div
                    animate={reducedMotion ? {} : { rotate: [-6, 6, -6, 0] }}
                    transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.6 }}
                    className="flex flex-col items-center gap-1 text-[#2563EB]"
                  >
                    <PhoneCall className="h-6 w-6" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] text-[#64748B]">
                      Repeated calls
                    </span>
                  </motion.div>

                  <CharacterIllustration
                    role="recruiter"
                    pose="busy"
                    accent="navy"
                    size={120}
                    reducedMotion={reducedMotion}
                  />

                  <div className="flex flex-col gap-2">
                    <motion.div
                      initial={{ opacity: 0, y: 6, rotate: -4 }}
                      animate={{ opacity: 1, y: 0, rotate: -2 }}
                      transition={{ delay: 0.4 }}
                      className="rounded bg-amber-50 px-2.5 py-1.5 text-xs text-[#92400E]"
                    >
                      “SQL ok?”
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 6, rotate: 4 }}
                      animate={{ opacity: 1, y: 0, rotate: 2 }}
                      transition={{ delay: 0.8 }}
                      className="rounded bg-slate-100 px-2.5 py-1.5 text-xs text-[#475569]"
                    >
                      “Reschedule 4pm”
                    </motion.div>
                  </div>
                </div>

                {/* Conflicting Schedule Slots */}
                <div className="w-full max-w-md space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      <span>Screening calendar</span>
                    </span>
                    <span className="font-mono-tech text-[#C2410C]">Conflicts</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {calendarSlots.map((slot) => (
                      <motion.div
                        key={slot.time}
                        animate={
                          slot.conflict && !reducedMotion ? { scale: [1, 1.04, 1] } : {}
                        }
                        transition={{ duration: 1.4, repeat: Infinity }}
                        className={`rounded-md py-1.5 text-center font-mono-tech text-[11px] font-medium transition-colors ${
                          slot.conflict
                            ? 'bg-orange-100 text-[#C2410C]'
                            : slot.booked
                            ? 'bg-[#14213D] text-white'
                            : 'bg-slate-100 text-[#64748B]'
                        }`}
                      >
                        {slot.time}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="inconsistent"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-8"
            >
              {/* Two Candidates Assessed with Inconsistent Notes */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-4 border-l-2 border-slate-300 pl-4"
                >
                  <CharacterIllustration
                    role="candidate"
                    pose="idle"
                    accent="navy"
                    size={72}
                    reducedMotion={reducedMotion}
                  />
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-[#64748B]">
                      Candidate A · Interviewer 1
                    </div>
                    <p className="text-sm font-medium text-[#14213D]">
                      “Tell me about your previous project.”
                    </p>
                    <ul className="space-y-1 text-xs text-[#475569]">
                      <li>• Project experience: good</li>
                      <li>• Teamwork: friendly</li>
                      <li className="text-[#C2410C]">• SQL depth: not asked</li>
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 }}
                  className="flex items-start gap-4 border-l-2 border-orange-300 pl-4"
                >
                  <CharacterIllustration
                    role="candidate"
                    pose="idle"
                    accent="teal"
                    size={72}
                    reducedMotion={reducedMotion}
                  />
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-[#64748B]">
                      Candidate B · Interviewer 2
                    </div>
                    <p className="text-sm font-medium text-[#14213D]">
                      “What tools have you worked with?”
                    </p>
                    <ul className="space-y-1 text-xs text-[#475569]">
                      <li>• Tools listed: VS Code, Git</li>
                      <li>• Availability: immediate</li>
                      <li className="text-[#C2410C]">• Problem-solving: not asked</li>
                    </ul>
                  </div>
                </motion.div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2 text-xs font-medium text-[#C2410C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                <span>Different questions. Incompatible notes. No fair comparison.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
