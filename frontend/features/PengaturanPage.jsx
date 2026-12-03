import React, { useEffect, useState } from 'react';
import { Monitor, X } from 'lucide-react';

const AVATAR_TONES = ['#22c4ac', '#2563eb', '#99a7f9', '#f6b773', '#f19cd1'];

const SUBJECT_OPTIONS = [
  'Matematika',
  'Fisika',
  'Kimia',
  'Biologi',
  'Bahasa Indonesia',
  'Bahasa Inggris',
];

const DURATION_OPTIONS = [
  '15 detik',
  '20 detik',
  '30 detik',
  '45 detik',
  '60 detik',
];

const MODE_OPTIONS = [
  'Latihan (semua main sampai akhir)',
  'Kompetisi (Speed Clash)',
  'Rebut Sawah (Territory Grid)',
];

const AUTO_LOGOUT_OPTIONS = [
  '15 menit tidak aktif',
  '30 menit tidak aktif',
  '60 menit tidak aktif',
  'Jangan keluar otomatis',
];

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle-switch ${checked ? 'on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-knob" />
    </button>
  );
}

function getInitialsFromName(name, fallback = 'RZ') {
  const cleaned = name.replace(/[[\]]/g, '').trim();
  if (!cleaned || cleaned.toLowerCase() === 'nama guru') {
    return fallback;
  }
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function PengaturanPage({
  teacherProfile,
  onSaveProfile,
  smartboards,
  onConnectSmartboard,
  onDisconnectSmartboard,
  gamePreferences,
  onUpdateGamePreferences,
  securitySettings,
  onUpdateSecuritySettings,
  onShowToast,
}) {
  const [profileForm, setProfileForm] = useState(teacherProfile);

  const [smartboardModalOpen, setSmartboardModalOpen] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');
  const [newBoardCode, setNewBoardCode] = useState('');

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    setProfileForm(teacherProfile);
  }, [teacherProfile]);

  const handleCycleAvatarTone = () => {
    const idx = AVATAR_TONES.indexOf(profileForm.avatarTone);
    const nextTone = AVATAR_TONES[(idx + 1) % AVATAR_TONES.length];
    setProfileForm((prev) => ({ ...prev, avatarTone: nextTone }));
    if (onShowToast) {
      onShowToast('Warna foto profil diperbarui');
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    const nextInitials = getInitialsFromName(
      profileForm.fullName,
      teacherProfile.initials
    );
    const updated = {
      ...profileForm,
      initials: nextInitials,
    };
    onSaveProfile(updated);
  };

  const handleAddSmartboard = (e) => {
    e.preventDefault();
    if (!newBoardName.trim()) return;
    onConnectSmartboard({
      name: newBoardName.trim(),
      code: newBoardCode.trim(),
    });
    setNewBoardName('');
    setNewBoardCode('');
    setSmartboardModalOpen(false);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return;
    if (newPassword !== confirmPassword) {
      if (onShowToast) {
        onShowToast('Konfirmasi kata sandi tidak cocok');
      }
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordModalOpen(false);
    if (onShowToast) {
      onShowToast('Kata sandi berhasil diperbarui');
    }
  };

  return (
    <div className="settings-page">
      <header className="settings-header">
        <h1 className="page-heading">Pengaturan</h1>
      </header>

      {/* Card 1: Profil guru */}
      <section className="settings-card" aria-labelledby="profil-guru-heading">
        <h2 id="profil-guru-heading" className="settings-card-title">
          Profil guru
        </h2>

        <form onSubmit={handleProfileSubmit}>
          <div className="settings-avatar-row">
            <div
              className="settings-avatar-box"
              style={{ backgroundColor: profileForm.avatarTone || '#22c4ac' }}
            >
              {getInitialsFromName(profileForm.fullName, profileForm.initials)}
            </div>
            <button
              type="button"
              className="btn-outline-neutral"
              onClick={handleCycleAvatarTone}
            >
              Ganti foto
            </button>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label className="settings-label" htmlFor="prof-name">
                Nama lengkap
              </label>
              <input
                id="prof-name"
                type="text"
                className="settings-input"
                value={profileForm.fullName}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    fullName: e.target.value,
                  }))
                }
              />
            </div>

            <div className="settings-field">
              <label className="settings-label" htmlFor="prof-email">
                Email
              </label>
              <input
                id="prof-email"
                type="email"
                className="settings-input"
                value={profileForm.email}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>

            <div className="settings-field">
              <label className="settings-label" htmlFor="prof-subject">
                Mapel utama
              </label>
              <select
                id="prof-subject"
                className="settings-select"
                value={profileForm.subject}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    subject: e.target.value,
                  }))
                }
              >
                {SUBJECT_OPTIONS.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-field">
              <label className="settings-label" htmlFor="prof-school">
                Sekolah
              </label>
              <input
                id="prof-school"
                type="text"
                className="settings-input"
                value={profileForm.school}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    school: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <div className="settings-card-footer">
            <button type="submit" className="btn-primary-solid">
              Simpan profil
            </button>
          </div>
        </form>
      </section>

      {/* Card 2: Smartboard terhubung */}
      <section className="settings-card" aria-labelledby="smartboard-heading">
        <div className="settings-card-header-row">
          <h2 id="smartboard-heading" className="settings-card-title">
            Smartboard terhubung
          </h2>
          <button
            type="button"
            className="btn-teal-solid"
            onClick={() => setSmartboardModalOpen(true)}
          >
            Hubungkan smartboard
          </button>
        </div>

        <div className="smartboard-list">
          {smartboards.length === 0 ? (
            <div className="smartboard-empty">
              Belum ada smartboard yang terhubung. Klik &ldquo;Hubungkan
              smartboard&rdquo; untuk memasangkan perangkat kelas.
            </div>
          ) : (
            smartboards.map((board) => (
              <div key={board.id} className="smartboard-item">
                <div className="smartboard-left">
                  <div className="smartboard-icon-box" aria-hidden="true">
                    <Monitor size={18} strokeWidth={1.9} />
                  </div>
                  <div>
                    <div className="smartboard-name">{board.name}</div>
                    <div className="smartboard-status">{board.status}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-disconnect"
                  onClick={() => onDisconnectSmartboard(board.id)}
                >
                  Putuskan
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Card 3: Preferensi game */}
      <section className="settings-card" aria-labelledby="pref-game-heading">
        <h2 id="pref-game-heading" className="settings-card-title">
          Preferensi game
        </h2>

        <div className="settings-form-grid settings-pref-top">
          <div className="settings-field">
            <label className="settings-label" htmlFor="pref-duration">
              Durasi default per soal
            </label>
            <select
              id="pref-duration"
              className="settings-select"
              value={gamePreferences.defaultDuration}
              onChange={(e) =>
                onUpdateGamePreferences({ defaultDuration: e.target.value })
              }
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="settings-field">
            <label className="settings-label" htmlFor="pref-mode">
              Mode default
            </label>
            <select
              id="pref-mode"
              className="settings-select"
              value={gamePreferences.defaultMode}
              onChange={(e) =>
                onUpdateGamePreferences({ defaultMode: e.target.value })
              }
            >
              {MODE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="settings-toggle-list">
          <div className="settings-toggle-row">
            <div>
              <div className="toggle-title">Tampilkan pembahasan</div>
              <div className="toggle-desc">
                Pembahasan muncul di HP siswa setelah jawaban dibuka
              </div>
            </div>
            <ToggleSwitch
              checked={gamePreferences.showExplanation}
              label="Tampilkan pembahasan"
              onChange={(val) =>
                onUpdateGamePreferences({ showExplanation: val })
              }
            />
          </div>

          <div className="settings-toggle-row">
            <div>
              <div className="toggle-title">Efek suara di smartboard</div>
              <div className="toggle-desc">
                Bunyi saat timer habis dan saat petak direbut
              </div>
            </div>
            <ToggleSwitch
              checked={gamePreferences.soundEffects}
              label="Efek suara di smartboard"
              onChange={(val) => onUpdateGamePreferences({ soundEffects: val })}
            />
          </div>

          <div className="settings-toggle-row">
            <div>
              <div className="toggle-title">Acak urutan opsi jawaban</div>
              <div className="toggle-desc">
                Mengurangi siswa saling menyontek pilihan huruf
              </div>
            </div>
            <ToggleSwitch
              checked={gamePreferences.shuffleOptions}
              label="Acak urutan opsi jawaban"
              onChange={(val) =>
                onUpdateGamePreferences({ shuffleOptions: val })
              }
            />
          </div>
        </div>
      </section>

      {/* Card 4: Keamanan dan notifikasi */}
      <section className="settings-card" aria-labelledby="security-heading">
        <h2 id="security-heading" className="settings-card-title">
          Keamanan dan notifikasi
        </h2>

        <div className="security-top-row">
          <div className="settings-field security-select-field">
            <label className="settings-label" htmlFor="sec-autologout">
              Keluar otomatis di smartboard
            </label>
            <select
              id="sec-autologout"
              className="settings-select"
              value={securitySettings.autoLogout}
              onChange={(e) =>
                onUpdateSecuritySettings({ autoLogout: e.target.value })
              }
            >
              {AUTO_LOGOUT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn-outline-neutral"
            onClick={() => setPasswordModalOpen(true)}
          >
            Ganti kata sandi
          </button>
        </div>

        <div className="settings-toggle-list">
          <div className="settings-toggle-row">
            <div>
              <div className="toggle-title">
                Pengingat sebelum sesi terjadwal
              </div>
              <div className="toggle-desc">
                Notifikasi 10 menit sebelum sesi dimulai
              </div>
            </div>
            <ToggleSwitch
              checked={securitySettings.sessionReminder}
              label="Pengingat sebelum sesi terjadwal"
              onChange={(val) =>
                onUpdateSecuritySettings({ sessionReminder: val })
              }
            />
          </div>

          <div className="settings-toggle-row">
            <div>
              <div className="toggle-title">Ringkasan mingguan lewat email</div>
              <div className="toggle-desc">
                Rekap capaian kelas setiap Senin pagi
              </div>
            </div>
            <ToggleSwitch
              checked={securitySettings.weeklyEmailSummary}
              label="Ringkasan mingguan lewat email"
              onChange={(val) =>
                onUpdateSecuritySettings({ weeklyEmailSummary: val })
              }
            />
          </div>
        </div>
      </section>

      {/* Modal: Hubungkan Smartboard */}
      {smartboardModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">Hubungkan Smartboard</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSmartboardModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleAddSmartboard}>
              <div className="form-group">
                <label className="form-label" htmlFor="sb-name-input">
                  Nama Ruang / Perangkat
                </label>
                <input
                  id="sb-name-input"
                  type="text"
                  className="form-control"
                  required
                  placeholder="Contoh: Smartboard ruang XI IPA 1"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sb-code-input">
                  Kode Pairing (6 digit)
                </label>
                <input
                  id="sb-code-input"
                  type="text"
                  className="form-control"
                  placeholder="Contoh: 482910"
                  value={newBoardCode}
                  onChange={(e) => setNewBoardCode(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setSmartboardModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Hubungkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Ganti Kata Sandi */}
      {passwordModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">Ganti Kata Sandi</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setPasswordModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="pw-current">
                  Kata sandi saat ini
                </label>
                <input
                  id="pw-current"
                  type="password"
                  className="form-control"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="pw-new">
                  Kata sandi baru
                </label>
                <input
                  id="pw-new"
                  type="password"
                  className="form-control"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="pw-confirm">
                  Konfirmasi kata sandi baru
                </label>
                <input
                  id="pw-confirm"
                  type="password"
                  className="form-control"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setPasswordModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan kata sandi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
