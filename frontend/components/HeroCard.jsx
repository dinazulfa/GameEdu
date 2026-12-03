import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { HERO_BOARD_TILES } from '../services/dashboardData';

export default function HeroCard({ onCreateSession }) {
  return (
    <section className="hero-card" aria-label="Hero arena kelas">
      <h1 className="hero-title">
        Ubah bab jadi
        <br />
        arena kelas
      </h1>

      <button type="button" className="hero-cta" onClick={onCreateSession}>
        <span>Buat sesi game</span>
        <span className="hero-cta-circle" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2.4} />
        </span>
      </button>

      <div className="hero-board-wrap" aria-hidden="true">
        <div className="hero-board-grid">
          {HERO_BOARD_TILES.map((tile) => (
            <div key={tile.id} className={`hero-tile ${tile.color}`}>
              {tile.label === 'star' ? (
                <Star size={20} fill="#ffffff" stroke="#ffffff" />
              ) : (
                tile.label
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
