import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardPage from '../features/DashboardPage';
import GameSessionsPage from '../features/GameSessionsPage';
import SessionEditorPage from '../features/SessionEditorPage';
import SecondaryViews from '../features/SecondaryViews';
import { QuestionModal } from '../components/Modals';
import {
  INITIAL_STATS,
  GAME_MODES,
  INITIAL_QUESTIONS,
  INITIAL_IMPORT,
  INITIAL_NOTIFICATIONS,
  DAILY_TIP,
  INITIAL_INVITES,
  INITIAL_GAME_SESSIONS,
} from '../services/dashboardData';

export default function App() {
  const [activeNav, setActiveNav] = useState('beranda');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [extraCount, setExtraCount] = useState(0);
  const [importJob, setImportJob] = useState(INITIAL_IMPORT);
  const [invites, setInvites] = useState(INITIAL_INVITES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [sessions, setSessions] = useState(INITIAL_GAME_SESSIONS);

  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const [sessionEditor, setSessionEditor] = useState({
    open: false,
    session: null,
    templateName: null,
    returnTo: 'sesi-game',
    backLabel: 'Kembali ke bank soal',
  });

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

  const openCreateSession = ({
    templateName = null,
    returnTo = activeNav,
    backLabel = 'Kembali ke bank soal',
  } = {}) => {
    setSessionEditor({
      open: true,
      session: null,
      templateName,
      returnTo,
      backLabel,
    });
  };

  const openEditSession = (session) => {
    setSessionEditor({
      open: true,
      session,
      templateName: null,
      returnTo: 'sesi-game',
      backLabel: 'Kembali ke sesi game',
    });
  };

  const handleSaveSession = (savedSession, actionType) => {
    setSessions((prev) => {
      const exists = prev.some((s) => s.id === savedSession.id);
      if (exists) {
        return prev.map((s) => (s.id === savedSession.id ? savedSession : s));
      }
      return [savedSession, ...prev];
    });

    if (actionType === 'smartboard') {
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          title: `Smartboard aktif · ${savedSession.template}`,
          subtitle: `${savedSession.className} · ${savedSession.chapter}`,
          tone: 'blue',
          icon: 'monitor',
        },
        ...prev.slice(0, 2),
      ]);
      showToast(
        `${savedSession.title} ditampilkan di smartboard (${savedSession.className})`
      );
    } else {
      showToast(`Perubahan sesi "${savedSession.title}" disimpan`);
    }

    setSessionEditor((prev) => ({ ...prev, open: false, session: null }));
    setActiveNav('sesi-game');
  };

  const handleDuplicateSession = (session) => {
    const copy = {
      ...session,
      id: `ses-${Date.now()}`,
      title: `${session.title} (Salinan)`,
      status: 'Draf',
      schedule: 'Belum dijadwalkan',
    };
    setSessions((prev) => [copy, ...prev]);
    showToast(`Sesi "${session.title}" diduplikat`);
  };

  const handleDeleteSession = (sessionId) => {
    const target = sessions.find((s) => s.id === sessionId);
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    showToast(`Sesi "${target?.title || ''}" dihapus`);
  };

  const handleSessionPrimaryAction = (session, type) => {
    if (type === 'start') {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === session.id
            ? { ...s, status: 'Berlangsung', schedule: 'Hari ini, sekarang' }
            : s
        )
      );
      showToast(`Sesi "${session.title}" dimulai`);
      return;
    }
    if (type === 'smartboard') {
      showToast(`Membuka "${session.title}" di smartboard`);
      return;
    }
    if (type === 'report') {
      setActiveNav('laporan');
      showToast(`Menampilkan laporan "${session.title}"`);
    }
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
      {sessionEditor.open ? (
        <SessionEditorPage
          initialSession={sessionEditor.session}
          initialTemplateName={sessionEditor.templateName}
          backLabel={sessionEditor.backLabel}
          onBack={() => {
            setSessionEditor((prev) => ({ ...prev, open: false }));
            setActiveNav(sessionEditor.returnTo);
          }}
          onSaveSession={handleSaveSession}
        />
      ) : (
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

            {activeNav === 'beranda' && (
              <DashboardPage
                stats={computedStats}
                gameModes={GAME_MODES}
                questions={questions}
                importJob={importJob}
                notifications={notifications}
                tip={DAILY_TIP}
                invites={invites}
                onCreateSession={() =>
                  openCreateSession({
                    returnTo: 'beranda',
                    backLabel: 'Kembali ke bank soal',
                  })
                }
                onUseMode={(mode) =>
                  openCreateSession({
                    templateName: mode.name,
                    returnTo: 'beranda',
                    backLabel: 'Kembali ke bank soal',
                  })
                }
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
            )}

            {activeNav === 'sesi-game' && (
              <GameSessionsPage
                sessions={sessions}
                onCreateSession={() =>
                  openCreateSession({
                    returnTo: 'sesi-game',
                    backLabel: 'Kembali ke sesi game',
                  })
                }
                onEditSession={openEditSession}
                onDuplicateSession={handleDuplicateSession}
                onDeleteSession={handleDeleteSession}
                onPrimaryAction={handleSessionPrimaryAction}
              />
            )}

            {activeNav !== 'beranda' && activeNav !== 'sesi-game' && (
              <SecondaryViews
                activeNav={activeNav}
                questions={questions}
                onBackHome={() => setActiveNav('beranda')}
                onAddQuestion={() => {
                  setEditingQuestion(null);
                  setQuestionModalOpen(true);
                }}
                onEditQuestion={(q) => {
                  setEditingQuestion(q);
                  setQuestionModalOpen(true);
                }}
              />
            )}
          </main>
        </div>
      )}

      <QuestionModal
        isOpen={questionModalOpen}
        initialQuestion={editingQuestion}
        onClose={() => setQuestionModalOpen(false)}
        onSave={handleSaveQuestion}
      />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
