import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardPage from '../features/DashboardPage';
import SecondaryViews from '../features/SecondaryViews';
import { QuestionModal, GameSessionModal } from '../components/Modals';
import {
  INITIAL_STATS,
  GAME_MODES,
  INITIAL_QUESTIONS,
  INITIAL_IMPORT,
  INITIAL_NOTIFICATIONS,
  DAILY_TIP,
  INITIAL_INVITES,
} from '../services/dashboardData';

export default function App() {
  const [activeNav, setActiveNav] = useState('beranda');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [extraCount, setExtraCount] = useState(0);
  const [importJob, setImportJob] = useState(INITIAL_IMPORT);
  const [invites, setInvites] = useState(INITIAL_INVITES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const [sessionModalOpen, setSessionModalOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState(null);

  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const totalQuestions = 24 + extraCount;
  const hotsQuestions = questions.filter((q) =>
    ['C4', 'C5', 'C6'].includes(q.bloom)
  ).length;
  const hotsBase = 6 + (hotsQuestions - 1);
  const hotsPercent = Math.round((hotsBase / totalQuestions) * 100);

  const computedStats = INITIAL_STATS.map((stat) => {
    if (stat.id === 'total-soal') {
      return {
        ...stat,
        value: `${totalQuestions} soal`,
        progress: Math.min(100, Math.round((totalQuestions / 35) * 100)),
      };
    }
    if (stat.id === 'sudah-direview') {
      return {
        ...stat,
        value: `18 dari ${totalQuestions}`,
        progress: Math.min(100, Math.round((18 / totalQuestions) * 100)),
      };
    }
    if (stat.id === 'soal-hots') {
      return {
        ...stat,
        value: `${hotsPercent}%`,
        progress: Math.min(100, hotsPercent),
      };
    }
    return stat;
  });

  const handleSaveQuestion = (saved) => {
    setQuestions((prev) => {
      const exists = prev.some((q) => q.id === saved.id);
      if (exists) {
        showToast('Soal berhasil diperbarui');
        return prev.map((q) => (q.id === saved.id ? saved : q));
      }
      setExtraCount((c) => c + 1);
      showToast('Soal baru ditambahkan ke Bab 3');
      return [saved, ...prev];
    });
  };

  const handleLaunchSession = ({ mode, className, chapter }) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `Sesi ${mode} siap`,
        subtitle: `${className} · ${chapter}`,
        tone: 'blue',
        icon: 'monitor',
      },
      ...prev.slice(0, 2),
    ]);
    showToast(`Sesi ${mode} dimulai untuk ${className}`);
  };

  const handleAcceptInvite = (inviteId) => {
    setInvites((prev) =>
      prev.map((inv) =>
        inv.id === inviteId ? { ...inv, accepted: true } : inv
      )
    );
    showToast('Ajakan berbagi soal diterima');
  };

  return (
    <div className="app-outer">
      <div className="app-shell">
        <Sidebar
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="main-area">
          <div className="mobile-topbar">
            <button
              type="button"
              className="edit-btn"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Buka menu navigasi"
            >
              <Menu size={18} />
            </button>
            <span className="brand-name">DOLAN</span>
          </div>

          {activeNav === 'beranda' ? (
            <DashboardPage
              stats={computedStats}
              gameModes={GAME_MODES}
              questions={questions}
              importJob={importJob}
              notifications={notifications}
              tip={DAILY_TIP}
              invites={invites}
              onCreateSession={() => {
                setSelectedMode(null);
                setSessionModalOpen(true);
              }}
              onUseMode={(mode) => {
                setSelectedMode(mode);
                setSessionModalOpen(true);
              }}
              onAddQuestion={() => {
                setEditingQuestion(null);
                setQuestionModalOpen(true);
              }}
              onEditQuestion={(q) => {
                setEditingQuestion(q);
                setQuestionModalOpen(true);
              }}
              onCancelImport={() => {
                setImportJob((prev) => ({ ...prev, active: false }));
                showToast('Impor CSV dibatalkan');
              }}
              onRestartImport={() => {
                setImportJob(INITIAL_IMPORT);
                showToast('Impor CSV dilanjutkan');
              }}
              onAcceptInvite={handleAcceptInvite}
              onNavigatePanel={(target) => {
                if (target === 'bank-soal') {
                  setActiveNav('bank-soal');
                } else {
                  showToast('Menampilkan detail panel');
                }
              }}
            />
          ) : (
            <SecondaryViews
              activeNav={activeNav}
              questions={questions}
              gameModes={GAME_MODES}
              onBackHome={() => setActiveNav('beranda')}
              onAddQuestion={() => {
                setEditingQuestion(null);
                setQuestionModalOpen(true);
              }}
              onEditQuestion={(q) => {
                setEditingQuestion(q);
                setQuestionModalOpen(true);
              }}
              onUseMode={(mode) => {
                setSelectedMode(mode);
                setSessionModalOpen(true);
              }}
              onShowToast={showToast}
            />
          )}
        </main>
      </div>

      <QuestionModal
        isOpen={questionModalOpen}
        initialQuestion={editingQuestion}
        onClose={() => setQuestionModalOpen(false)}
        onSave={handleSaveQuestion}
      />

      <GameSessionModal
        isOpen={sessionModalOpen}
        initialMode={selectedMode}
        onClose={() => setSessionModalOpen(false)}
        onLaunch={handleLaunchSession}
      />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
