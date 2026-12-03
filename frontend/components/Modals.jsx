import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export function QuestionModal({ isOpen, initialQuestion, onClose, onSave }) {
  const [text, setText] = useState('');
  const [bloom, setBloom] = useState('C2');
  const [type, setType] = useState('Pilihan ganda');
  const [duration, setDuration] = useState(30);

  useEffect(() => {
    if (initialQuestion) {
      setText(initialQuestion.text);
      setBloom(initialQuestion.bloom);
      setType(initialQuestion.type);
      setDuration(initialQuestion.duration);
    } else {
      setText('');
      setBloom('C2');
      setType('Pilihan ganda');
      setDuration(30);
    }
  }, [initialQuestion, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSave({
      id: initialQuestion?.id || `q-${Date.now()}`,
      text: text.trim(),
      bloom,
      type,
      duration: Number(duration) || 30,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">
            {initialQuestion ? 'Edit Soal · Bab 3' : 'Tambah Soal Baru'}
          </h3>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Pertanyaan</label>
            <textarea
              className="form-control"
              rows={3}
              required
              placeholder="Tulis pertanyaan barisan atau deret..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Level Bloom</label>
              <select
                className="form-control"
                value={bloom}
                onChange={(e) => setBloom(e.target.value)}
              >
                <option value="C2">C2 · Memahami</option>
                <option value="C3">C3 · Menerapkan</option>
                <option value="C4">C4 · Menganalisis</option>
                <option value="C5">C5 · Mengevaluasi</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Durasi (detik)</label>
              <input
                type="number"
                min={10}
                max={180}
                className="form-control"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tipe Soal</label>
            <select
              className="form-control"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="Pilihan ganda">Pilihan ganda</option>
              <option value="Isian singkat">Isian singkat</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              Simpan Soal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function GameSessionModal({ isOpen, initialMode, onClose, onLaunch }) {
  const [className, setClassName] = useState('XI IPA 2');
  const [chapter, setChapter] = useState('Bab 3 · Barisan dan deret');
  const [mode, setMode] = useState('Speed Clash');

  useEffect(() => {
    if (initialMode) {
      setMode(initialMode.name);
    }
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLaunch({ className, chapter, mode });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Buat Sesi Game</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Mode Permainan</label>
            <select
              className="form-control"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="Speed Clash">Speed Clash</option>
              <option value="Territory Grid">Territory Grid</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Materi / Bab</label>
            <input
              type="text"
              className="form-control"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Kelas</label>
            <select
              className="form-control"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            >
              <option value="XI IPA 1">XI IPA 1</option>
              <option value="XI IPA 2">XI IPA 2</option>
              <option value="XI IPS 1">XI IPS 1</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Tutup
            </button>
            <button type="submit" className="btn-primary">
              Mulai Arena
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
