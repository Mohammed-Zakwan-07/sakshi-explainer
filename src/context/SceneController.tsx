import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SCENES } from '../data/scenes';

interface SceneControllerValue {
  currentSceneIndex: number;
  totalScenes: number;
  replayKey: number;
  reducedMotion: boolean;
  activeView: 'explainer' | 'team';
  goToScene: (index: number) => void;
  nextScene: () => void;
  prevScene: () => void;
  replayScene: () => void;
  restartExperience: () => void;
  setActiveView: (view: 'explainer' | 'team') => void;
}

const SceneControllerContext = createContext<SceneControllerValue | null>(null);

export const SceneControllerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [activeView, setActiveView] = useState<'explainer' | 'team'>('explainer');

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goToScene = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, index));
    setCurrentSceneIndex(clamped);
    setReplayKey((k) => k + 1);
  }, []);

  const nextScene = useCallback(() => {
    setCurrentSceneIndex((curr) => {
      if (curr < SCENES.length - 1) {
        setReplayKey((k) => k + 1);
        return curr + 1;
      }
      return curr;
    });
  }, []);

  const prevScene = useCallback(() => {
    setCurrentSceneIndex((curr) => {
      if (curr > 0) {
        setReplayKey((k) => k + 1);
        return curr - 1;
      }
      return curr;
    });
  }, []);

  const replayScene = useCallback(() => {
    setReplayKey((k) => k + 1);
  }, []);

  const restartExperience = useCallback(() => {
    setCurrentSceneIndex(0);
    setReplayKey((k) => k + 1);
  }, []);

  // Global keyboard navigation (Left / Right arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextScene();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevScene();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextScene, prevScene]);

  return (
    <SceneControllerContext.Provider
      value={{
        currentSceneIndex,
        totalScenes: SCENES.length,
        replayKey,
        reducedMotion,
        activeView,
        goToScene,
        nextScene,
        prevScene,
        replayScene,
        restartExperience,
        setActiveView,
      }}
    >
      {children}
    </SceneControllerContext.Provider>
  );
};

export const useSceneController = () => {
  const ctx = useContext(SceneControllerContext);
  if (!ctx) {
    throw new Error('useSceneController must be used inside SceneControllerProvider');
  }
  return ctx;
};
