import React from 'react';
import { ArrowLeft } from 'lucide-react';
import RecentQuestionsCard from '../components/RecentQuestionsCard';

export default function SecondaryViews({
  activeNav,
  questions,
  onBackHome,
  onAddQuestion,
  onEditQuestion,
}) {
  if (activeNav === 'bank-soal') {
    return (
      <div className="center-column">
        <div className="subpage-card">
          <div className="subpage-header">
            <div>
              <h1 className="section-card-title">Bank Soal</h1>
              <p className="mode-desc">
                Kelola kumpulan soal per bab dan level taksonomi Bloom.
              </p>
            </div>
            <button type="button" className="edit-btn" onClick={onBackHome}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ArrowLeft size={14} /> Beranda
              </span>
            </button>
          </div>
          <RecentQuestionsCard
            questions={questions}
            onAddQuestion={onAddQuestion}
            onEditQuestion={onEditQuestion}
          />
        </div>
      </div>
    );
  }

  const titles = {
    'kelas-siswa': {
      title: 'Kelas & Siswa',
      desc: 'Daftar kelas aktif: XI IPA 1, XI IPA 2, dan X IPA 1.',
    },
    laporan: {
      title: 'Laporan',
      desc: 'Ringkasan hasil sesi game dan analisis tingkat kesulitan soal.',
    },
    pengaturan: {
      title: 'Pengaturan',
      desc: 'Konfigurasi profil guru, integrasi Smartboard, dan preferensi sesi.',
    },
  };

  const info = titles[activeNav] || {
    title: 'Halaman',
    desc: 'Informasi fitur tersedia di sini.',
  };

  return (
    <div className="subpage-card">
      <div className="subpage-header">
        <div>
          <h1 className="section-card-title">{info.title}</h1>
          <p className="mode-desc">{info.desc}</p>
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
