import React, { useState } from 'react';

const STATUS_TABS = ['Semua', 'Berlangsung', 'Terjadwal', 'Selesai', 'Draf'];

function getTemplateClass(templateName) {
  const lower = templateName.toLowerCase();
  if (lower.includes('rebut')) return 'rebut-sawah';
  if (lower.includes('territory')) return 'territory-grid';
  if (lower.includes('coin')) return 'coin-wager';
  return 'speed-clash';
}

function getStatusClass(status) {
  return status.toLowerCase();
}

export default function GameSessionsPage({
  sessions,
  onCreateSession,
  onEditSession,
  onDuplicateSession,
  onDeleteSession,
  onPrimaryAction,
}) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  const counts = {
    Semua: sessions.length,
    Berlangsung: sessions.filter((s) => s.status === 'Berlangsung').length,
    Terjadwal: sessions.filter((s) => s.status === 'Terjadwal').length,
    Selesai: sessions.filter((s) => s.status === 'Selesai').length,
    Draf: sessions.filter((s) => s.status === 'Draf').length,
  };

  const filteredSessions =
    activeFilter === 'Semua'
      ? sessions
      : sessions.filter((s) => s.status === activeFilter);

  const renderPrimaryAction = (session) => {
    if (session.status === 'Berlangsung') {
      return (
        <button
          type="button"
          className="action-primary-teal"
          onClick={() => onPrimaryAction(session, 'smartboard')}
        >
          Buka di smartboard
        </button>
      );
    }
    if (session.status === 'Terjadwal') {
      return (
        <button
          type="button"
          className="action-soft-blue"
          onClick={() => onPrimaryAction(session, 'start')}
        >
          Mulai sekarang
        </button>
      );
    }
    if (session.status === 'Selesai') {
      return (
        <button
          type="button"
          className="action-soft-blue"
          onClick={() => onPrimaryAction(session, 'report')}
        >
          Lihat laporan
        </button>
      );
    }
    return (
      <button
        type="button"
        className="action-soft-blue"
        onClick={() => onEditSession(session)}
      >
        Lanjutkan
      </button>
    );
  };

  return (
    <div className="sessions-page">
      <div className="sessions-header">
        <div>
          <h1 className="sessions-title">Sesi game</h1>
          <p className="sessions-subtitle">
            Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard
            saat pelajaran dimulai.
          </p>
        </div>
        <button
          type="button"
          className="create-session-top-btn"
          onClick={onCreateSession}
        >
          + Buat sesi
        </button>
      </div>

      <section className="session-stats-grid" aria-label="Ringkasan status sesi">
        <article className="session-stat-card">
          <div className="session-count-box teal">{counts.Berlangsung}</div>
          <div>
            <div className="session-stat-label">Berlangsung</div>
            <div className="session-stat-sub">Sedang dimainkan</div>
          </div>
        </article>

        <article className="session-stat-card">
          <div className="session-count-box blue">{counts.Terjadwal}</div>
          <div>
            <div className="session-stat-label">Terjadwal</div>
            <div className="session-stat-sub">Minggu ini</div>
          </div>
        </article>

        <article className="session-stat-card">
          <div className="session-count-box amber">{counts.Draf}</div>
          <div>
            <div className="session-stat-label">Draf</div>
            <div className="session-stat-sub">Belum lengkap</div>
          </div>
        </article>
      </section>

      <div className="session-filter-row" role="tablist" aria-label="Filter status sesi">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeFilter === tab}
            className={`filter-pill ${activeFilter === tab ? 'active' : ''}`}
            onClick={() => setActiveFilter(tab)}
          >
            {tab} ({counts[tab]})
          </button>
        ))}
      </div>

      <section className="sessions-table-card" aria-label="Daftar sesi game">
        <table className="sessions-table">
          <thead>
            <tr>
              <th>Sesi</th>
              <th>Template</th>
              <th>Kelas</th>
              <th>Jadwal</th>
              <th>Status</th>
              <th aria-label="Aksi" />
            </tr>
          </thead>
          <tbody>
            {filteredSessions.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: '#64748b', padding: 28 }}>
                  Belum ada sesi untuk filter {activeFilter}.
                </td>
              </tr>
            ) : (
              filteredSessions.map((session) => (
                <tr key={session.id}>
                  <td>
                    <div className="session-name">{session.title}</div>
                    <div className="session-meta">
                      {session.chapter} · mode {session.mode}
                    </div>
                  </td>
                  <td>
                    <span className={`template-pill ${getTemplateClass(session.template)}`}>
                      {session.template}
                    </span>
                  </td>
                  <td>{session.className}</td>
                  <td>{session.schedule}</td>
                  <td>
                    <span className={`status-pill ${getStatusClass(session.status)}`}>
                      {session.status}
                    </span>
                  </td>
                  <td>
                    <div className="session-actions">
                      {renderPrimaryAction(session)}
                      <button
                        type="button"
                        className="action-outline-sm"
                        onClick={() => onEditSession(session)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="action-outline-sm"
                        onClick={() => onDuplicateSession(session)}
                      >
                        Duplikat
                      </button>
                      <button
                        type="button"
                        className="action-danger-sm"
                        onClick={() => onDeleteSession(session.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
