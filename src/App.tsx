import React from 'react';
import { SceneControllerProvider, useSceneController } from './context/SceneController';
import { ExperienceShell } from './components/layout/ExperienceShell';
import { Scene01Promise } from './components/scenes/Scene01Promise';
import { Scene02Problem } from './components/scenes/Scene02Problem';
import { Scene03Workflow } from './components/scenes/Scene03Workflow';
import { Scene04InterviewFlow } from './components/scenes/Scene04InterviewFlow';
import { Scene05Evidence } from './components/scenes/Scene05Evidence';
import { Scene06Scenarios } from './components/scenes/Scene06Scenarios';
import { Scene07HumanControl } from './components/scenes/Scene07HumanControl';
import { Scene08TargetsClosing } from './components/scenes/Scene08TargetsClosing';
import { TeamPage } from './components/pages/TeamPage';

const SCENE_COMPONENTS: React.FC[] = [
  Scene01Promise,
  Scene02Problem,
  Scene03Workflow,
  Scene04InterviewFlow,
  Scene05Evidence,
  Scene06Scenarios,
  Scene07HumanControl,
  Scene08TargetsClosing,
];

const ExperienceStageRouter: React.FC = () => {
  const { currentSceneIndex, replayKey, activeView } = useSceneController();

  if (activeView === 'team') {
    return <TeamPage />;
  }

  const ActiveScene = SCENE_COMPONENTS[currentSceneIndex] ?? Scene01Promise;

  return (
    <ExperienceShell
      stageContent={<ActiveScene key={`${currentSceneIndex}-${replayKey}`} />}
    />
  );
};

export function App() {
  return (
    <SceneControllerProvider>
      <ExperienceStageRouter />
    </SceneControllerProvider>
  );
}

export default App;
