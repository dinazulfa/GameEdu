import React from 'react';
import {
  Home,
  AlignLeft,
  Gamepad2,
  Users,
  BarChart2,
  Settings,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'bank-soal', label: 'Bank soal', icon: AlignLeft },
  { id: 'sesi-game', label: 'Sesi game', icon: Gamepad2 },
  { id: 'kelas-siswa', label: 'Kelas & siswa', icon: Users },
  { id: 'laporan', label: 'Laporan', icon: BarChart2 },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export default function Sidebar({
  activeNav,
  onSelectNav,
  isOpen,
  onClose,
  teacherProfile,
}) {
  const initials = teacherProfile?.initials || 'RZ';
  const fullName = teacherProfile?.fullName || '[Nama Guru]';
  const subject = teacherProfile?.subject || 'Matematika';
  const school = teacherProfile?.school || 'SMA [Nama]';
  const avatarTone = teacherProfile?.avatarTone;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Navigasi utama">
      <div>
        <div className="brand-row">
          <div className="brand-icon" aria-hidden="true">
            <span className="brand-icon-cell" />
            <span className="brand-icon-cell" />
            <span className="brand-icon-cell" />
            <span className="brand-icon-cell circle" />
          </div>
          <span className="brand-name">DOLAN</span>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onSelectNav(item.id);
                  if (onClose) onClose();
                }}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-profile">
        <div
          className="profile-avatar"
          style={avatarTone ? { backgroundColor: avatarTone } : undefined}
        >
          {initials}
        </div>
        <div className="profile-name">{fullName}</div>
        <div className="profile-meta">
          {subject} · {school}
        </div>
      </div>
    </aside>
  );
}
