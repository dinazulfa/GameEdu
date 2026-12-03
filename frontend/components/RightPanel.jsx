import React from 'react';
import {
  ArrowRight,
  Check,
  AlertTriangle,
  Monitor,
  Play,
} from 'lucide-react';

function NotifIcon({ type }) {
  if (type === 'check') return <Check size={17} strokeWidth={2.3} />;
  if (type === 'alert') return <AlertTriangle size={17} strokeWidth={2} />;
  return <Monitor size={17} strokeWidth={2} />;
}

export default function RightPanel({
  notifications,
  tip,
  invites,
  onAcceptInvite,
  onNavigatePanel,
}) {
  return (
    <aside className="right-panel" aria-label="Notifikasi dan informasi">
      {/* Notifikasi */}
      <div>
        <div className="panel-header">
          <h2 className="panel-title">Notifikasi</h2>
          <button
            type="button"
            className="panel-arrow-btn"
            aria-label="Lihat semua notifikasi"
            onClick={() => onNavigatePanel('notifikasi')}
          >
            <ArrowRight size={15} strokeWidth={2.2} />
          </button>
        </div>

        <div className="notif-list">
          {notifications.map((item) => (
            <div key={item.id} className="notif-item">
              <div className={`notif-icon-box ${item.tone}`}>
                <NotifIcon type={item.icon} />
              </div>
              <div>
                <div className="notif-title">{item.title}</div>
                <div className="notif-desc">{item.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel-divider" />

      {/* Tips hari ini */}
      <div>
        <div className="panel-header">
          <h2 className="panel-title">Tips hari ini</h2>
          <button
            type="button"
            className="panel-arrow-btn"
            aria-label="Lihat tips lainnya"
            onClick={() => onNavigatePanel('tips')}
          >
            <ArrowRight size={15} strokeWidth={2.2} />
          </button>
        </div>

        <div className="panel-white-card">
          <div className="tip-play-box" aria-hidden="true">
            <Play size={17} fill="#111827" stroke="#111827" />
          </div>
          <div>
            <div className="tip-title">{tip.title}</div>
            <p className="tip-desc">{tip.description}</p>
          </div>
        </div>
      </div>

      <div className="panel-divider" />

      {/* Ajakan berbagi soal */}
      <div>
        <div className="panel-header">
          <h2 className="panel-title">Ajakan berbagi soal</h2>
          <button
            type="button"
            className="panel-arrow-btn"
            aria-label="Lihat semua ajakan berbagi soal"
            onClick={() => onNavigatePanel('bank-soal')}
          >
            <ArrowRight size={15} strokeWidth={2.2} />
          </button>
        </div>

        {invites.map((inv) => (
          <div key={inv.id} className="panel-white-card">
            <div className={`invite-avatar ${inv.avatarTone}`}>
              {inv.initials}
            </div>
            <div>
              <div className="invite-name">{inv.sender}</div>
              <div className="invite-desc">{inv.message}</div>
              <button
                type="button"
                className={`accept-btn ${inv.accepted ? 'accepted' : ''}`}
                disabled={inv.accepted}
                onClick={() => onAcceptInvite(inv.id)}
              >
                {inv.accepted ? 'Diterima' : 'Terima'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
