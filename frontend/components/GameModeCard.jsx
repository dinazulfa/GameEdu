import React from 'react';

export default function GameModeCard({ mode, onUseMode }) {
  return (
    <article className="mode-card">
      <div className={`mode-badge ${mode.badgeTone}`}>{mode.code}</div>
      <div className="mode-body">
        <h2 className="mode-title">{mode.name}</h2>
        <p className="mode-desc">{mode.description}</p>
        <button
          type="button"
          className="mode-btn"
          onClick={() => onUseMode(mode)}
        >
          Pakai
        </button>
      </div>
    </article>
  );
}
