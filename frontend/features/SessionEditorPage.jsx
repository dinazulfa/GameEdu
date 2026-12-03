import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  CLASS_OPTIONS,
  CHAPTER_OPTIONS,
  SESSION_TEMPLATES,
  SESSION_MODES,
} from '../services/dashboardData';

function normalizeTemplateName(name) {
  if (!name) return 'Speed Clash';
  if (name === 'Rebut Sawah') return 'Territory Grid';
  return name;
}

function getShortChapterLabel(chapter) {
  const parts = chapter.split('·');
  return parts[0].trim();
}

export default function SessionEditorPage({
  initialSession,
  initialTemplateName,
  backLabel = 'Kembali ke bank soal',
  onBack,
  onSaveSession,
}) {
  const isEditing = Boolean(initialSession?.id);

  const [className, setClassName] = useState(
    initialSession?.className || CLASS_OPTIONS[0]
  );
  const [chapter, setChapter] = useState(
    initialSession?.chapter || CHAPTER_OPTIONS[0]
  );
  const [questionCount, setQuestionCount] = useState(
    initialSession?.questionCount || 10
  );
  const [template, setTemplate] = useState(
    normalizeTemplateName(initialSession?.template || initialTemplateName)
  );
  const [mode, setMode] = useState(initialSession?.mode || 'Latihan');

  const [title, setTitle] = useState(initialSession?.title || '');
  const [schedule, setSchedule] = useState(
    initialSession?.schedule || 'Hari ini, 07.30'
  );
  const [status, setStatus] = useState(initialSession?.status || 'Berlangsung');

  useEffect(() => {
    setClassName(initialSession?.className || CLASS_OPTIONS[0]);
    setChapter(initialSession?.chapter || CHAPTER_OPTIONS[0]);
    setQuestionCount(initialSession?.questionCount || 10);
    setTemplate(
      normalizeTemplateName(initialSession?.template || initialTemplateName)
    );
    setMode(initialSession?.mode || 'Latihan');
    setTitle(initialSession?.title || '');
    setSchedule(initialSession?.schedule || 'Hari ini, 07.30');
    setStatus(initialSession?.status || 'Berlangsung');
  }, [initialSession, initialTemplateName]);

  const classList = CLASS_OPTIONS.includes(className)
    ? CLASS_OPTIONS
    : [className, ...CLASS_OPTIONS];

  const chapterList = CHAPTER_OPTIONS.includes(chapter)
    ? CHAPTER_OPTIONS
    : [chapter, ...CHAPTER_OPTIONS];

  const buildPayload = (overrideStatus) => {
    const shortChapter = getShortChapterLabel(chapter);
    const resolvedTitle =
      title.trim() || `${template} ${shortChapter}`;
    return {
      id: initialSession?.id || `ses-${Date.now()}`,
      title: resolvedTitle,
      chapter,
      mode,
      template:
        initialSession?.template === 'Rebut Sawah' &&
        template === 'Territory Grid'
          ? 'Rebut Sawah'
          : template,
      className,
      schedule:
        overrideStatus === 'Berlangsung' && !isEditing
          ? 'Hari ini, sekarang'
          : schedule.trim() || 'Belum dijadwalkan',
      status: overrideStatus || status,
      questionCount: Number(questionCount) || 10,
    };
  };

  return (
    <div className="session-editor-shell">
      <div className="session-editor-inner">
        <button type="button" className="back-link-btn" onClick={onBack}>
          <ArrowLeft size={14} />
          <span>{backLabel}</span>
        </button>

        <h1 className="editor-page-title">
          {isEditing ? 'Edit sesi game' : 'Buat sesi game'}
        </h1>

        {/* 1 · Pilih materi */}
        <section className="editor-step-card">
          <h2 className="editor-step-title">1 · Pilih materi</h2>
          <div className="editor-material-grid">
            <div>
              <label className="editor-field-label" htmlFor="editor-kelas">
                Kelas
              </label>
              <select
                id="editor-kelas"
                className="editor-input"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
              >
                {classList.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="editor-field-label" htmlFor="editor-bab">
                Bab
              </label>
              <select
                id="editor-bab"
                className="editor-input"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
              >
                {chapterList.map((chap) => (
                  <option key={chap} value={chap}>
                    {chap}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="editor-field-label" htmlFor="editor-jumlah">
                Jumlah soal
              </label>
              <input
                id="editor-jumlah"
                type="number"
                min={1}
                max={100}
                className="editor-input"
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
              />
            </div>
          </div>

          {isEditing && (
            <div className="editor-edit-extra-grid">
              <div>
                <label className="editor-field-label" htmlFor="editor-nama">
                  Nama sesi
                </label>
                <input
                  id="editor-nama"
                  type="text"
                  className="editor-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Pemanasan Bab 3"
                />
              </div>

              <div>
                <label className="editor-field-label" htmlFor="editor-jadwal">
                  Jadwal
                </label>
                <input
                  id="editor-jadwal"
                  type="text"
                  className="editor-input"
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                  placeholder="Hari ini, 07.30"
                />
              </div>

              <div>
                <label className="editor-field-label" htmlFor="editor-status">
                  Status
                </label>
                <select
                  id="editor-status"
                  className="editor-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Berlangsung">Berlangsung</option>
                  <option value="Terjadwal">Terjadwal</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Draf">Draf</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* 2 · Pilih template game */}
        <section className="editor-step-card">
          <h2 className="editor-step-title">2 · Pilih template game</h2>
          <div className="template-cards-grid">
            {SESSION_TEMPLATES.map((tpl) => {
              const isSelected = template === tpl.name;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  className={`template-select-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setTemplate(tpl.name)}
                >
                  <div>
                    <div className="template-card-top">
                      <span className="template-card-name">{tpl.name}</span>
                      <span className="template-card-badge">{tpl.badge}</span>
                    </div>
                    <p className="template-card-desc">{tpl.description}</p>
                  </div>
                  <div className="template-card-meta">{tpl.meta}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3 · Mode permainan */}
        <section className="editor-step-card">
          <h2 className="editor-step-title">3 · Mode permainan</h2>
          <div className="mode-pills-row">
            {SESSION_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`mode-toggle-btn ${mode === m.id ? 'active' : ''}`}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </section>

        {/* Bottom Summary Bar */}
        <div className="editor-summary-bar">
          <div className="editor-summary-text">
            Siap:{' '}
            <strong>
              {template} · mode {mode} · {questionCount || 0} soal{' '}
              {getShortChapterLabel(chapter)}
            </strong>
          </div>

          <div className="editor-summary-actions">
            {isEditing && (
              <button
                type="button"
                className="editor-save-draft-btn"
                onClick={() => onSaveSession(buildPayload(), 'save')}
              >
                Simpan perubahan
              </button>
            )}
            <button
              type="button"
              className="editor-launch-btn"
              onClick={() =>
                onSaveSession(buildPayload('Berlangsung'), 'smartboard')
              }
            >
              Tampilkan di smartboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
