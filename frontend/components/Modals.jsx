import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Upload } from 'lucide-react';
import { DEFAULT_TEAMS, ACADEMIC_TERMS } from '../services/dashboardData';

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

<<<<<<< HEAD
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
  classes = [],
  onClose,
  onLaunch,
}) {
  const classOptions =
    classes && classes.length > 0
      ? classes.map((c) => c.name)
      : ['XI IPA 1', 'XI IPA 2', 'XI IPS 1'];
  const [className, setClassName] = useState(classOptions[0] || 'XI IPA 2');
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

  useEffect(() => {
    if (!classOptions.includes(className) && classOptions.length > 0) {
      setClassName(classOptions[0]);
    }
  }, [classOptions, className]);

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
              {classOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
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

export function StudentModal({ isOpen, initialStudent, teams, onClose, onSave }) {
  const teamOptions = teams && teams.length > 0 ? teams : ['Komering', 'Ogan', 'Lematang', 'Musi'];
  const [name, setName] = useState('');
  const [nis, setNis] = useState('');
  const [team, setTeam] = useState(teamOptions[0]);
  const [status, setStatus] = useState('Aktif');

  useEffect(() => {
    if (initialStudent) {
      setName(initialStudent.name || '');
      setNis(initialStudent.nis || '');
      setTeam(initialStudent.team || teamOptions[0]);
      setStatus(initialStudent.status || 'Aktif');
    } else {
      setName('');
      setNis('');
      setTeam(teamOptions[0]);
      setStatus('Belum login');
    }
  }, [initialStudent, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !nis.trim()) return;
    onSave({
      id: initialStudent?.id || `s-${Date.now()}`,
      name: name.trim(),
      nis: nis.trim(),
      team,
      status,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">
            {initialStudent ? 'Edit Data Siswa' : 'Tambah Siswa'}
          </h3>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nama lengkap</label>
            <input
              type="text"
              className="form-control"
              required
              placeholder="Contoh: Rara Anggraini"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">NIS</label>
              <input
                type="text"
                className="form-control"
                required
                placeholder="Contoh: 20261050"
                value={nis}
                onChange={(e) => setNis(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tim default</label>
              <select
                className="form-control"
                value={team}
                onChange={(e) => setTeam(e.target.value)}
              >
                {teamOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Status akun</label>
            <select
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Aktif">Aktif</option>
              <option value="Belum login">Belum login</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function EditClassModal({
  isOpen,
  classItem,
  academicTerms,
  onClose,
  onSave,
}) {
  const terms = academicTerms && academicTerms.length > 0
    ? academicTerms
    : ['2026/2027 · Ganjil', '2026/2027 · Genap', '2025/2026 · Genap'];
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Matematika');
  const [academicTerm, setAcademicTerm] = useState(terms[0]);
  const [joinCode, setJoinCode] = useState('');

  useEffect(() => {
    if (classItem) {
      setName(classItem.name || '');
      setSubject(classItem.subject || 'Matematika');
      setAcademicTerm(classItem.academicTerm || terms[0]);
      setJoinCode(classItem.joinCode || '');
    }
  }, [classItem, isOpen]);

  if (!isOpen || !classItem) return null;

  const generateJoinCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 3; i += 1) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    setJoinCode(`KLS-${suffix}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      ...classItem,
      name: name.trim(),
      subject: subject.trim() || 'Matematika',
      academicTerm,
      joinCode: joinCode.trim() || classItem.joinCode,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Edit Kelas</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nama kelas</label>
            <input
              type="text"
              className="form-control"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Mata pelajaran</label>
              <input
                type="text"
                className="form-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tahun ajaran</label>
              <select
                className="form-control"
                value={academicTerm}
                onChange={(e) => setAcademicTerm(e.target.value)}
              >
                {terms.map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Kode bergabung</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="form-control"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              />
              <button
                type="button"
                className="btn-secondary"
                onClick={generateJoinCode}
                style={{ whiteSpace: 'nowrap' }}
              >
                Acak kode
              </button>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ImportStudentsModal({ isOpen, className, teams, onClose, onImport }) {
  const teamOptions = teams && teams.length > 0 ? teams : ['Komering', 'Ogan', 'Lematang', 'Musi'];
  const [rawText, setRawText] = useState(
    'Putri Wulandari, 20261050, Komering\nReza Pahlevi, 20261051, Ogan\nNisa Amalia, 20261052, Lematang'
  );

  if (!isOpen) return null;

  const parseCsvLines = (content) => {
    const lines = content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const parsed = [];
    lines.forEach((line, idx) => {
      const parts = line.split(/[,;]/).map((p) => p.trim());
      if (idx === 0 && parts[0]?.toLowerCase() === 'nama') return;
      const studentName = parts[0];
      if (!studentName) return;
      const nis = parts[1] || String(20261060 + idx);
      const rawTeam = parts[2];
      const team = teamOptions.includes(rawTeam)
        ? rawTeam
        : teamOptions[idx % teamOptions.length];
      parsed.push({
        id: `s-csv-${Date.now()}-${idx}`,
        name: studentName,
        nis,
        team,
        status: 'Belum login',
      });
    });
    return parsed;
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setRawText(ev.target.result);
      }
    };
    reader.readAsText(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const students = parseCsvLines(rawText);
    if (students.length === 0) return;
    onImport(students);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Impor CSV Siswa · {className}</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Pilih file CSV (opsional)</label>
            <input
              type="file"
              accept=".csv,text/csv"
              className="form-control"
              onChange={handleFileChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Format baris: Nama, NIS, Tim (Komering/Ogan/Lematang/Musi)
            </label>
            <textarea
              className="form-control"
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              Impor Siswa
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
