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
  INITIAL_CLASSES,
  DEFAULT_TEAMS,
} from '../services/dashboardData';

export default function App() {
  const [activeNav, setActiveNav] = useState('beranda');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [classes, setClasses] = useState(INITIAL_CLASSES);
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

  const handleAddClass = (newClass) => {
    setClasses((prev) => [newClass, ...prev]);
    showToast(`Kelas ${newClass.name} berhasil ditambahkan`);
  };

  const handleUpdateClass = (updatedClass) => {
    setClasses((prev) =>
      prev.map((cls) => (cls.id === updatedClass.id ? updatedClass : cls))
    );
    showToast(`Kelas ${updatedClass.name} diperbarui`);
  };

  const handleSaveStudent = (classId, savedStudent) => {
    let isUpdate = false;
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const exists = cls.students.some((s) => s.id === savedStudent.id);
        isUpdate = exists;
        const nextStudents = exists
          ? cls.students.map((s) => (s.id === savedStudent.id ? savedStudent : s))
          : [...cls.students, savedStudent];
        return {
          ...cls,
          students: nextStudents,
          totalStudents: exists
            ? cls.totalStudents
            : Math.max((cls.totalStudents || 0) + 1, nextStudents.length),
        };
      })
    );
    showToast(isUpdate ? 'Data siswa diperbarui' : 'Siswa baru ditambahkan');
  };

  const handleDeleteStudent = (classId, studentId) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const nextStudents = cls.students.filter((s) => s.id !== studentId);
        return {
          ...cls,
          students: nextStudents,
          totalStudents: Math.max(0, (cls.totalStudents || cls.students.length) - 1),
        };
      })
    );
    showToast('Siswa dihapus dari kelas');
  };

  const handleImportStudents = (classId, importedStudents) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const nextStudents = [...cls.students, ...importedStudents];
        return {
          ...cls,
          students: nextStudents,
          totalStudents: Math.max(
            (cls.totalStudents || 0) + importedStudents.length,
            nextStudents.length
          ),
        };
      })
    );
    showToast(`${importedStudents.length} siswa diimpor dari CSV`);
  };

  const handleShuffleTeams = (classId) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const indices = cls.students.map((_, i) => i);
        for (let i = indices.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        const reassigned = cls.students.map((student, idx) => ({
          ...student,
          team: DEFAULT_TEAMS[indices[idx] % DEFAULT_TEAMS.length],
        }));
        return { ...cls, students: reassigned };
      })
    );
    showToast('Tim default berhasil dibagi acak');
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
              classes={classes}
              onAddClass={handleAddClass}
              onUpdateClass={handleUpdateClass}
              onSaveStudent={handleSaveStudent}
              onDeleteStudent={handleDeleteStudent}
              onImportStudents={handleImportStudents}
              onShuffleTeams={handleShuffleTeams}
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
        classes={classes}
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
