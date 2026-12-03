import React from 'react';
import HeroCard from '../components/HeroCard';
import StatsRow from '../components/StatsRow';
import GameModeCard from '../components/GameModeCard';
import RecentQuestionsCard from '../components/RecentQuestionsCard';
import LastImportCard from '../components/LastImportCard';
import RightPanel from '../components/RightPanel';

export default function DashboardPage({
  stats,
  gameModes,
  questions,
  importJob,
  notifications,
  tip,
  invites,
  onCreateSession,
  onUseMode,
  onAddQuestion,
  onEditQuestion,
  onCancelImport,
  onRestartImport,
  onAcceptInvite,
  onNavigatePanel,
}) {
  return (
    <div className="dashboard-grid">
      <div className="center-column">
        <HeroCard onCreateSession={onCreateSession} />

        <StatsRow stats={stats} />

        {gameModes.map((mode) => (
          <GameModeCard key={mode.id} mode={mode} onUseMode={onUseMode} />
        ))}

        <RecentQuestionsCard
          questions={questions}
          onAddQuestion={onAddQuestion}
          onEditQuestion={onEditQuestion}
        />

        <LastImportCard
          importJob={importJob}
          onCancelImport={onCancelImport}
          onRestartImport={onRestartImport}
        />
      </div>

      <RightPanel
        notifications={notifications}
        tip={tip}
        invites={invites}
        onAcceptInvite={onAcceptInvite}
        onNavigatePanel={onNavigatePanel}
      />
    </div>
  );
}
