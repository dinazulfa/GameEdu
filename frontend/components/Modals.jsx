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

export function QuizModal({ isOpen, initialQuiz, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [subject, setSubject] = useState('Matematika');
  const [grade, setGrade] = useState('Kelas XI');
  const [status, setStatus] = useState('Draf');
  const [badgeTone, setBadgeTone] = useState('amber');

  useEffect(() => {
    if (initialQuiz) {
      setTitle(initialQuiz.title);
      setCode(initialQuiz.code);
      setSubject(initialQuiz.subject);
      setGrade(initialQuiz.grade);
      setStatus(initialQuiz.status);
      setBadgeTone(initialQuiz.badgeTone || 'amber');
    } else {
      setTitle('');
      setCode('');
      setSubject('Matematika');
      setGrade('Kelas XI');
      setStatus('Draf');
      setBadgeTone('blue');
    }
  }, [initialQuiz, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const derivedCode =
      code.trim().toUpperCase().slice(0, 4) ||
      subject.slice(0, 3).toUpperCase();

    onSave({
      ...(initialQuiz || {}),
      id: initialQuiz?.id || `quiz-${Date.now()}`,
      title: title.trim(),
      code: derivedCode,
      subject: subject.trim() || 'Matematika',
      grade: grade.trim() || 'Kelas XI',
      status,
      badgeTone,
      baseExtraCount: initialQuiz?.baseExtraCount ?? 0,
      baseBloomCounts: initialQuiz?.baseBloomCounts ?? {
        low: 0,
        mid: 0,
        high: 0,
      },
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">
            {initialQuiz ? 'Edit Kuis' : 'Buat Kuis Baru'}
          </h3>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Judul Kuis / Bab</label>
            <input
              type="text"
              className="form-control"
              required
              placeholder="Contoh: Bab 4 · Matriks"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Mata Pelajaran</label>
              <input
                type="text"
                className="form-control"
                required
                placeholder="Contoh: Matematika"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Kelas</label>
              <select
                className="form-control"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              >
                <option value="Kelas X">Kelas X</option>
                <option value="Kelas XI">Kelas XI</option>
                <option value="Kelas XII">Kelas XII</option>
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Kode Kartu (maks. 4 huruf)</label>
              <input
                type="text"
                maxLength={4}
                className="form-control"
                placeholder="Contoh: B4 / BIO"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status Kuis</label>
              <select
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Siap">Siap</option>
                <option value="Draf">Draf</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Warna Lencana</label>
            <div className="tone-picker">
              {[
                { id: 'amber', label: 'Oranye' },
                { id: 'blue', label: 'Biru' },
                { id: 'teal', label: 'Tosca' },
                { id: 'pink', label: 'Merah muda' },
                { id: 'yellow', label: 'Kuning' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`tone-chip ${t.id} ${badgeTone === t.id ? 'active' : ''}`}
                  onClick={() => setBadgeTone(t.id)}
                  aria-label={t.label}
                  title={t.label}
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {initialQuiz ? 'Simpan Perubahan' : 'Buat Kuis'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ConfirmDeleteModal({
  isOpen,
  title,
  description,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card" style={{ maxWidth: 400 }}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button type="button" className="modal-close" onClick={onCancel}>
            <X size={18} />
          </button>
        </div>
        <p className="confirm-modal-desc">{description}</p>
        <div className="modal-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Batal
          </button>
          <button type="button" className="cancel-btn" onClick={onConfirm}>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export function GameSessionModal({
  isOpen,
  initialMode,
  initialChapter,
  quizzes = [],
  onClose,
  onLaunch,
}) {
  const [className, setClassName] = useState('XI IPA 2');
  const [chapter, setChapter] = useState('Bab 3 · Barisan dan deret');
  const [mode, setMode] = useState('Speed Clash');

  useEffect(() => {
    if (initialMode) {
      setMode(initialMode.name);
    }
    if (initialChapter) {
      setChapter(initialChapter);
    }
  }, [initialMode, initialChapter, isOpen]);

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
            {quizzes.length > 0 ? (
              <select
                className="form-control"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
              >
                {quizzes.map((q) => (
                  <option key={q.id} value={q.title}>
                    {q.title} ({q.subject})
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                className="form-control"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
              />
            )}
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
