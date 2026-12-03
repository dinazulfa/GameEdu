import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardPage from '../features/DashboardPage';
import BankSoalPage from '../features/BankSoalPage';
import QuestionFormPage from '../features/QuestionFormPage';
import GameSessionsPage from '../features/GameSessionsPage';
import SessionEditorPage from '../features/SessionEditorPage';
import SecondaryViews from '../features/SecondaryViews';
import {
  QuizModal,
  ConfirmDeleteModal,
} from '../components/Modals';
import {
  INITIAL_STATS,
  GAME_MODES,
  INITIAL_QUIZZES,
  INITIAL_QUESTIONS,
  INITIAL_IMPORT,
  INITIAL_NOTIFICATIONS,
  DAILY_TIP,
  INITIAL_INVITES,
  INITIAL_CLASSES,
  DEFAULT_TEAMS,
  INITIAL_TEACHER_PROFILE,
  INITIAL_SMARTBOARDS,
  INITIAL_GAME_PREFERENCES,
  INITIAL_SECURITY_SETTINGS,
  INITIAL_GAME_SESSIONS,
} from '../services/dashboardData';

export default function App() {
  const [activeNav, setActiveNav] = useState('beranda');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [quizzes, setQuizzes] = useState(INITIAL_QUIZZES);
  const [selectedQuizId, setSelectedQuizId] = useState('quiz-b3');
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [importJob, setImportJob] = useState(INITIAL_IMPORT);
  const [invites, setInvites] = useState(INITIAL_INVITES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [sessions, setSessions] = useState(INITIAL_GAME_SESSIONS);

  const [teacherProfile, setTeacherProfile] = useState(INITIAL_TEACHER_PROFILE);
  const [smartboards, setSmartboards] = useState(INITIAL_SMARTBOARDS);
  const [gamePreferences, setGamePreferences] = useState(
    INITIAL_GAME_PREFERENCES
  );
  const [securitySettings, setSecuritySettings] = useState(
    INITIAL_SECURITY_SETTINGS
  );

  // Full-page question add/edit state
  const [questionForm, setQuestionForm] = useState(null);

  // Quiz create/edit modal state
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [quizToDelete, setQuizToDelete] = useState(null);

  // Full-page session create/edit state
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

  const bab3Quiz = quizzes.find((q) => q.id === 'quiz-b3');
  const bab3Questions = questions.filter((q) => q.quizId === 'quiz-b3');
  const totalQuestions =
    (bab3Quiz?.baseExtraCount ?? 20) + bab3Questions.length;

  const hotsQuestions = bab3Questions.filter((q) =>
    ['C4', 'C5', 'C6'].includes(q.bloom)
  ).length;
  const hotsBase = (bab3Quiz?.baseBloomCounts?.high ?? 5) + hotsQuestions;
  const hotsPercent =
    totalQuestions > 0 ? Math.round((hotsBase / totalQuestions) * 100) : 0;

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
        progress: Math.min(
          100,
          Math.round((18 / Math.max(1, totalQuestions)) * 100)
        ),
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

  const openQuestionForm = ({
    question = null,
    defaultQuizId = selectedQuizId,
    returnTo = activeNav,
  }) => {
    setQuestionForm({
      question,
      defaultQuizId,
      returnTo,
    });
  };

  const handleSaveQuestion = (saved) => {
    const isEdit = questions.some((q) => q.id === saved.id);
    setQuestions((prev) => {
      if (isEdit) {
        return prev.map((q) => (q.id === saved.id ? saved : q));
      }
      return [...prev, saved];
    });
    if (saved.quizId) {
      setSelectedQuizId(saved.quizId);
    }
    const targetQuiz = quizzes.find((q) => q.id === saved.quizId);
    showToast(
      isEdit
        ? 'Soal berhasil diperbarui'
        : `Soal baru ditambahkan ke ${targetQuiz?.title || 'kuis'}`
    );
    const returnNav = questionForm?.returnTo || 'bank-soal';
    setQuestionForm(null);
    setActiveNav(returnNav);
  };

  const handleDeleteQuestion = (question) => {
    setQuestions((prev) => prev.filter((q) => q.id !== question.id));
    showToast('Soal dihapus dari kuis');
  };

  const handleSaveQuiz = (savedQuiz) => {
    const exists = quizzes.some((q) => q.id === savedQuiz.id);
    setQuizzes((prev) => {
      if (exists) {
        return prev.map((q) => (q.id === savedQuiz.id ? savedQuiz : q));
      }
      return [...prev, savedQuiz];
    });
    setSelectedQuizId(savedQuiz.id);
    showToast(exists ? 'Kuis diperbarui' : `Kuis "${savedQuiz.title}" dibuat`);
  };

  const handleConfirmDeleteQuiz = () => {
    if (!quizToDelete) return;
    const deletedId = quizToDelete.id;
    const deletedTitle = quizToDelete.title;
    const remaining = quizzes.filter((q) => q.id !== deletedId);
    setQuizzes(remaining);
    setQuestions((prev) => prev.filter((q) => q.quizId !== deletedId));
    if (selectedQuizId === deletedId) {
      setSelectedQuizId(remaining[0]?.id || '');
    }
    setQuizToDelete(null);
    showToast(`Kuis "${deletedTitle}" dihapus`);
  };

  const openCreateSession = ({
    templateName = null,
    chapter = null,
    returnTo = activeNav,
    backLabel = 'Kembali ke bank soal',
  } = {}) => {
    setSessionEditor({
      open: true,
      session: chapter
        ? {
            chapter,
            className: classes[0]?.name || 'XI IPA 2',
            questionCount: 10,
            mode: 'Latihan',
            template: templateName || 'Speed Clash',
          }
        : null,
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

  const handleSelectNav = (navId) => {
    setQuestionForm(null);
    setActiveNav(navId);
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

  const handleSaveProfile = (updatedProfile) => {
    setTeacherProfile(updatedProfile);
    showToast('Profil guru berhasil disimpan');
  };

  const handleConnectSmartboard = ({ name }) => {
    const newBoard = {
      id: `sb-${Date.now()}`,
      name,
      status: 'Aktif sekarang · baru saja terhubung',
      connected: true,
    };
    setSmartboards((prev) => [newBoard, ...prev]);
    showToast(`${name} berhasil dihubungkan`);
  };

  const handleDisconnectSmartboard = (boardId) => {
    setSmartboards((prev) => prev.filter((b) => b.id !== boardId));
    showToast('Koneksi smartboard diputuskan');
  };

  const handleUpdateGamePreferences = (patch) => {
    setGamePreferences((prev) => ({ ...prev, ...patch }));
    showToast('Preferensi game diperbarui');
  };

  const handleUpdateSecuritySettings = (patch) => {
    setSecuritySettings((prev) => ({ ...prev, ...patch }));
    showToast('Pengaturan keamanan & notifikasi diperbarui');
  };

  const renderMainContent = () => {
    if (questionForm) {
      const backLabel =
        questionForm.returnTo === 'beranda'
          ? 'Kembali ke beranda'
          : 'Kembali ke bank soal';
      return (
        <QuestionFormPage
          quizzes={quizzes}
          initialQuestion={questionForm.question}
          defaultQuizId={questionForm.defaultQuizId}
          backLabel={backLabel}
          onBack={() => setQuestionForm(null)}
          onSave={handleSaveQuestion}
          onShowToast={showToast}
        />
      );
    }

    if (activeNav === 'beranda') {
      return (
        <DashboardPage
          stats={computedStats}
          gameModes={GAME_MODES}
          questions={bab3Questions}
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
          onAddQuestion={() =>
            openQuestionForm({
              question: null,
              defaultQuizId: 'quiz-b3',
              returnTo: 'beranda',
            })
          }
          onEditQuestion={(q) =>
            openQuestionForm({
              question: q,
              defaultQuizId: q.quizId || 'quiz-b3',
              returnTo: 'beranda',
            })
          }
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
              handleSelectNav('bank-soal');
            } else {
              showToast('Menampilkan detail panel');
            }
          }}
        />
      );
    }

    if (activeNav === 'bank-soal') {
      return (
        <BankSoalPage
          quizzes={quizzes}
          questions={questions}
          selectedQuizId={selectedQuizId}
          onSelectQuiz={setSelectedQuizId}
          onOpenNewQuiz={() => {
            setEditingQuiz(null);
            setQuizModalOpen(true);
          }}
          onEditQuiz={(quiz) => {
            setEditingQuiz(quiz);
            setQuizModalOpen(true);
          }}
          onDeleteQuiz={(quiz) => setQuizToDelete(quiz)}
          onAddQuestion={(quizId) =>
            openQuestionForm({
              question: null,
              defaultQuizId: quizId || selectedQuizId || quizzes[0]?.id,
              returnTo: 'bank-soal',
            })
          }
          onEditQuestion={(q) =>
            openQuestionForm({
              question: q,
              defaultQuizId: q.quizId,
              returnTo: 'bank-soal',
            })
          }
          onDeleteQuestion={handleDeleteQuestion}
          onUseQuizInSession={(quiz) =>
            openCreateSession({
              chapter: quiz.title,
              returnTo: 'bank-soal',
              backLabel: 'Kembali ke bank soal',
            })
          }
        />
      );
    }

    if (activeNav === 'sesi-game') {
      return (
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
      );
    }

    return (
      <SecondaryViews
        activeNav={activeNav}
        classes={classes}
        onAddClass={handleAddClass}
        onUpdateClass={handleUpdateClass}
        onSaveStudent={handleSaveStudent}
        onDeleteStudent={handleDeleteStudent}
        onImportStudents={handleImportStudents}
        onShuffleTeams={handleShuffleTeams}
        onEditQuestion={(q) =>
          openQuestionForm({
            question: q,
            defaultQuizId: q?.quizId || 'quiz-b3',
            returnTo: activeNav,
          })
        }
        onBackHome={() => handleSelectNav('beranda')}
        onShowToast={showToast}
        teacherProfile={teacherProfile}
        onSaveProfile={handleSaveProfile}
        smartboards={smartboards}
        onConnectSmartboard={handleConnectSmartboard}
        onDisconnectSmartboard={handleDisconnectSmartboard}
        gamePreferences={gamePreferences}
        onUpdateGamePreferences={handleUpdateGamePreferences}
        securitySettings={securitySettings}
        onUpdateSecuritySettings={handleUpdateSecuritySettings}
      />
    );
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
            onSelectNav={handleSelectNav}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            teacherProfile={teacherProfile}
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

            {renderMainContent()}
          </main>
        </div>
      )}

      <QuizModal
        isOpen={quizModalOpen}
        initialQuiz={editingQuiz}
        onClose={() => setQuizModalOpen(false)}
        onSave={handleSaveQuiz}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(quizToDelete)}
        title="Hapus kuis?"
        description={
          quizToDelete
            ? `Kuis "${quizToDelete.title}" beserta soal di dalamnya akan dihapus dari daftar.`
            : ''
        }
        onCancel={() => setQuizToDelete(null)}
        onConfirm={handleConfirmDeleteQuiz}
      />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
