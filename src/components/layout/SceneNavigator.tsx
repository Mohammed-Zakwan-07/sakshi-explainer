import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSceneController } from '../../context/SceneController';
import { SceneProgress } from './SceneProgress';

export const SceneNavigator: React.FC = () => {
  const { currentSceneIndex, totalScenes, prevScene, nextScene } = useSceneController();

  const isFirst = currentSceneIndex === 0;
  const isLast = currentSceneIndex === totalScenes - 1;

  return (
    <footer className="relative z-20 px-6 py-4 sm:px-10">
      <div className="mx-auto flex max-w-[1360px] items-center justify-center gap-6">
        <button
          type="button"
          onClick={prevScene}
          disabled={isFirst}
          aria-label="Previous scene"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#14213D] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <SceneProgress />

        <button
          type="button"
          onClick={nextScene}
          disabled={isLast}
          aria-label="Next scene"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#14213D] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
};
