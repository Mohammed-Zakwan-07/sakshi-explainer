import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Phone, Send, WifiOff } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { AnimatedWaveform } from '../shared/AnimatedWaveform';
import { CharacterIllustration } from '../shared/CharacterIllustration';
import { ReplayControls } from '../shared/ReplayControls';

type ScenarioId = 'high-volume' | 'technical' | 'limited-internet';

const SCENARIOS: { id: ScenarioId; label: string }[] = [
  { id: 'high-volume', label: 'High-volume hiring' },
  { id: 'technical', label: 'Technical interviews' },
  { id: 'limited-internet', label: 'Limited internet access' },
];

const ScenarioPlayer: React.FC<{
  scenarioId: ScenarioId;
  reducedMotion: boolean;
}> = ({ scenarioId, reducedMotion }) => {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setBeat(1), 1600),
      window.setTimeout(() => setBeat(2), 3600),
      window.setTimeout(() => setBeat(3), 5800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (scenarioId === 'high-volume') {
    return (
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* Multiple Candidates Completing Independently */}
          <div className="grid grid-cols-2 gap-4 md:col-span-7">
            {['Aarav M.', 'Priya S.', 'Rohan K.', 'Neha K.'].map((name, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.12 }}
                className="flex items-center gap-3 rounded-xl bg-slate-50 px-3.5 py-3"
              >
                <CharacterIllustration
                  role="candidate"
                  pose={beat === 1 ? 'speaking' : 'idle'}
                  accent="teal"
                  size={52}
                  reducedMotion={reducedMotion}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#14213D]">{name}</div>
                  {beat === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#2563EB]"
                    >
                      <Send className="h-3 w-3" aria-hidden="true" />
                      <span>Invited</span>
                    </motion.div>
                  )}
                  {beat === 1 && (
                    <div className="mt-1">
                      <AnimatedWaveform
                        active={true}
                        tone="blue"
                        bars={8}
                        height={16}
                        reducedMotion={false}
                      />
                    </div>
                  )}
                  {beat >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E]"
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Scorecard ready</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recruiter Reviewing Queue */}
          <motion.div
            initial={{ opacity: 0.25 }}
            animate={{ opacity: beat >= 3 ? 1 : 0.25, scale: beat >= 3 ? 1.03 : 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-3 text-center md:col-span-5"
          >
            <CharacterIllustration
              role="recruiter"
              pose={beat >= 3 ? 'reviewing' : 'idle'}
              accent={beat >= 3 ? 'amber' : 'navy'}
              size={104}
              label="Recruiter review queue"
              reducedMotion={reducedMotion}
            />
            {beat >= 3 && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-medium text-[#0F766E]"
              >
                4 assessments ready without 4 screening calls
              </motion.span>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  if (scenarioId === 'technical') {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-l-2 border-slate-300 pl-4"
        >
          <div className="text-xs font-semibold text-[#64748B]">Candidate · Vague answer</div>
          <p className="mt-1 text-base text-[#14213D]">“I worked on the backend.”</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.15, y: 8 }}
          animate={{ opacity: beat >= 1 ? 1 : 0.15, y: beat >= 1 ? 0 : 8 }}
          transition={{ duration: 0.35 }}
          className="border-l-2 border-[#2563EB] pl-4"
        >
          <div className="text-xs font-semibold text-[#2563EB]">
            SAKSHI · Adaptive follow-up
          </div>
          <p className="mt-1 text-base text-[#14213D]">
            “Which components and tables did you personally design?”
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.15, y: 8 }}
          animate={{ opacity: beat >= 2 ? 1 : 0.15, y: beat >= 2 ? 0 : 8 }}
          transition={{ duration: 0.35 }}
          className="border-l-2 border-[#14B8A6] pl-4"
        >
          <div className="text-xs font-semibold text-[#0F766E]">Candidate · Specific answer</div>
          <p className="mt-1 text-base text-[#14213D]">
            “I built the booking API and normalized the SQL schema with foreign keys.”
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: beat >= 3 ? 1 : 0, y: beat >= 3 ? 0 : 8 }}
          transition={{ duration: 0.35 }}
          className="flex items-center justify-between rounded-xl bg-teal-50/70 px-4 py-3 text-xs"
        >
          <span className="font-semibold text-[#0F766E]">
            Evidence linked to SQL · 11:20
          </span>
          <span className="font-mono-tech text-sm font-bold text-[#0F766E]">4/5</span>
        </motion.div>
      </div>
    );
  }

  // limited-internet
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-8">
      <div className="grid w-full grid-cols-1 items-center gap-6 sm:grid-cols-3">
        {/* Candidate */}
        <div className="flex flex-col items-center gap-2 text-center">
          <CharacterIllustration
            role="candidate"
            pose={beat === 2 ? 'speaking' : 'idle'}
            accent="teal"
            size={92}
            reducedMotion={reducedMotion}
          />
          {beat === 0 ? (
            <motion.span
              animate={reducedMotion ? {} : { opacity: [1, 0.4, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EA580C]"
            >
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Weak browser signal</span>
            </motion.span>
          ) : (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Regular phone call</span>
            </motion.span>
          )}
        </div>

        {/* Connection / Voice Waveform */}
        <div className="flex flex-col items-center justify-center gap-3">
          {beat <= 1 ? (
            <motion.div
              animate={reducedMotion ? {} : { scale: [1, 1.08, 1] }}
              transition={{ duration: 1.1, repeat: Infinity }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]"
            >
              <Phone className="h-6 w-6" aria-hidden="true" />
            </motion.div>
          ) : (
            <AnimatedWaveform
              active={beat === 2}
              tone="blue"
              bars={12}
              height={36}
              reducedMotion={false}
            />
          )}
          <span className="text-xs text-[#64748B]">
            {beat === 0
              ? 'Switching channel'
              : beat === 1
              ? 'Dial-in connected'
              : beat === 2
              ? 'Voice interview active'
              : 'Transcript captured'}
          </span>
        </div>

        {/* Assessment Outcome */}
        <motion.div
          initial={{ opacity: 0.25 }}
          animate={{ opacity: beat >= 3 ? 1 : 0.25, scale: beat >= 3 ? 1.04 : 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-2 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-[#0F766E]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <span className="text-xs font-semibold text-[#14213D]">
            Same structured scorecard
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export const Scene06Scenarios: React.FC = () => {
  const { reducedMotion } = useSceneController();
  const [selectedId, setSelectedId] = useState<ScenarioId>('high-volume');
  const [localReplay, setLocalReplay] = useState(0);

  return (
    <div className="flex w-full flex-col gap-8">
      {/* Three Compact Selectors + Replay */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Hiring scenarios"
        >
          {SCENARIOS.map((sc) => {
            const active = sc.id === selectedId;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedId(sc.id);
                  setLocalReplay((k) => k + 1);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#14213D] bg-[#14213D] text-white'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#14213D]'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        <ReplayControls onReplay={() => setLocalReplay((k) => k + 1)} />
      </div>

      {/* Single Active Scenario Stage */}
      <div className="flex min-h-[320px] flex-col justify-center">
        <ScenarioPlayer
          key={`${selectedId}-${localReplay}`}
          scenarioId={selectedId}
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
};
