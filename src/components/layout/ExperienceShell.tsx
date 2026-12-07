import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { SCENES } from '../../data/scenes';
import { SceneNavigator } from './SceneNavigator';

interface ExperienceShellProps {
  stageContent: React.ReactNode;
}

export const ExperienceShell: React.FC<ExperienceShellProps> = ({ stageContent }) => {
  const {
    currentSceneIndex,
    nextScene,
    prevScene,
    goToScene,
    reducedMotion,
    setActiveView,
  } = useSceneController();

  const currentScene = SCENES[currentSceneIndex];
  const isCentered = currentScene.layout === 'centered';

  // Touch swipe tracking for mobile navigation
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextScene();
      else prevScene();
    }
  };

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FCFCFD] text-[#14213D] lg:h-screen lg:overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Discreet Wordmark + Simulation label */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-5 pb-2 sm:px-10">
        <button
          type="button"
          onClick={() => goToScene(0)}
          aria-label="SAKSHI — Return to start"
          className="font-display text-base font-bold tracking-tight text-[#14213D] transition hover:opacity-75"
        >
          SAKSHI
        </button>

        <div className="flex items-center gap-4">
          <span className="hidden text-[11px] font-medium tracking-wide text-[#64748B] sm:inline">
            Interactive concept · Simulated data
          </span>
          <button
            type="button"
            onClick={() => setActiveView('team')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#14213D] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Team</span>
          </button>
        </div>
      </div>

      {/* Main Storytelling Canvas */}
      <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-6 py-2 sm:px-10 lg:min-h-0">
        {isCentered ? (
          <div className="flex flex-1 flex-col items-center justify-center lg:min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                className="flex w-full flex-1 flex-col items-center justify-center lg:min-h-0"
              >
                {stageContent}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-6 lg:min-h-0 lg:flex-row lg:items-center lg:gap-12">
            {/* Left 30%: Headline & optional supporting sentence */}
            <section
              aria-label="Scene narrative"
              className="flex flex-col justify-center lg:w-[30%]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScene.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.25 }}
                  className="space-y-4"
                >
                  <h1 className="font-display text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
                    {currentScene.headline}
                  </h1>
                  {currentScene.supportingSentence && (
                    <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                      {currentScene.supportingSentence}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </section>

            {/* Right 70%: Full animated visual demonstration */}
            <section
              aria-label="Animated demonstration"
              className="flex flex-1 flex-col lg:h-full lg:w-[70%] lg:min-h-0 lg:justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScene.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: reducedMotion ? 0 : 0.25 }}
                  className="flex h-full w-full flex-col justify-center lg:min-h-0"
                >
                  {stageContent}
                </motion.div>
              </AnimatePresence>
            </section>
          </div>
        )}
      </main>

      <SceneNavigator />
    </div>
  );
};
