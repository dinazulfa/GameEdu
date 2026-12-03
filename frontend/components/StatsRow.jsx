import React from 'react';
import { AlignLeft, Check, Star } from 'lucide-react';

function StatIcon({ type }) {
  if (type === 'list') return <AlignLeft size={18} strokeWidth={2.1} />;
  if (type === 'check') return <Check size={18} strokeWidth={2.4} />;
  return <Star size={18} strokeWidth={2.1} />;
}

export default function StatsRow({ stats }) {
  return (
    <section className="stats-grid" aria-label="Ringkasan soal">
      {stats.map((stat) => (
        <article key={stat.id} className="stat-card">
          <div className={`stat-icon-box ${stat.tone}`}>
            <StatIcon type={stat.icon} />
          </div>
          <div className="stat-content">
            <div className="stat-title">{stat.title}</div>
            <div className="stat-subtitle">{stat.subtitle}</div>
            <div className="stat-bar-track">
              <div
                className={`stat-bar-fill ${stat.tone}`}
                style={{ width: `${stat.progress}%` }}
              />
            </div>
            <div className={`stat-value ${stat.tone}`}>{stat.value}</div>
          </div>
        </article>
      ))}
    </section>
  );
}
