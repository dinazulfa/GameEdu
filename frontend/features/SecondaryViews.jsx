import React from 'react';
import { ArrowLeft } from 'lucide-react';
import KelasSiswaPage from './KelasSiswaPage';
import LaporanPage from './LaporanPage';
import PengaturanPage from './PengaturanPage';

export default function SecondaryViews({
  activeNav,
  classes,
  onAddClass,
  onUpdateClass,
  onSaveStudent,
  onDeleteStudent,
  onImportStudents,
  onShuffleTeams,
  onEditQuestion,
  onBackHome,
  onShowToast,
  teacherProfile,
  onSaveProfile,
  smartboards,
  onConnectSmartboard,
  onDisconnectSmartboard,
  gamePreferences,
  onUpdateGamePreferences,
  securitySettings,
  onUpdateSecuritySettings,
}) {
  if (activeNav === 'kelas-siswa') {
    return (
      <KelasSiswaPage
        classes={classes}
        onAddClass={onAddClass}
        onUpdateClass={onUpdateClass}
        onSaveStudent={onSaveStudent}
        onDeleteStudent={onDeleteStudent}
        onImportStudents={onImportStudents}
        onShuffleTeams={onShuffleTeams}
      />
    );
  }

  if (activeNav === 'laporan') {
    return (
      <LaporanPage
        onReviewQuestion={onEditQuestion}
        onShowToast={onShowToast}
      />
    );
  }

  if (activeNav === 'pengaturan') {
    return (
      <PengaturanPage
        teacherProfile={teacherProfile}
        onSaveProfile={onSaveProfile}
        smartboards={smartboards}
        onConnectSmartboard={onConnectSmartboard}
        onDisconnectSmartboard={onDisconnectSmartboard}
        gamePreferences={gamePreferences}
        onUpdateGamePreferences={onUpdateGamePreferences}
        securitySettings={securitySettings}
        onUpdateSecuritySettings={onUpdateSecuritySettings}
        onShowToast={onShowToast}
      />
    );
  }

  return (
    <div className="subpage-card">
      <div className="subpage-header">
        <div>
          <h1 className="section-card-title">Halaman</h1>
          <p className="mode-desc">Informasi fitur tersedia di sini.</p>
        </div>
        <button type="button" className="edit-btn" onClick={onBackHome}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={14} /> Beranda
          </span>
        </button>
      </div>
    </div>
  );
}
