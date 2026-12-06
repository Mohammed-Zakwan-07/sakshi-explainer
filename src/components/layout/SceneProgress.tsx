import React from 'react';
import { useSceneController } from '../../context/SceneController';
import { SCENES } from '../../data/scenes';

export const SceneProgress: React.FC = () => {
  const { currentSceneIndex, goToScene } = useSceneController();

  return (
    <div
      className="flex items-center gap-1.5"
      role="navigation"
      aria-label="Scene progress"
    >
      {SCENES.map((scene, idx) => {
        const isActive = idx === currentSceneIndex;
        const isPast = idx < currentSceneIndex;

        return (
          <button
            key={scene.id}
            type="button"
            onClick={() => goToScene(idx)}
            aria-label={`Scene ${scene.number}: ${scene.title}`}
            aria-current={isActive ? 'step' : undefined}
            title={scene.title}
            className="group flex h-7 cursor-pointer items-center px-0.5"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[#2563EB]'
                  : isPast
                  ? 'w-2.5 bg-[#14B8A6] group-hover:bg-[#0F766E]'
                  : 'w-2 bg-slate-300 group-hover:bg-slate-400'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
