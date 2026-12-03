import React, { useMemo, useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  BLOOM_LEVELS,
  DIFFICULTY_LEVELS,
  QUESTION_TYPES,
} from '../services/dashboardData';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionFormPage({
  quizzes,
  initialQuestion,
  defaultQuizId,
  backLabel = 'Kembali ke bank soal',
  onBack,
  onSave,
  onShowToast,
}) {
  const isEditing = Boolean(initialQuestion);

  const initialQuiz = useMemo(() => {
    if (initialQuestion?.quizId) {
      return quizzes.find((q) => q.id === initialQuestion.quizId) || quizzes[0];
    }
    if (defaultQuizId) {
      return quizzes.find((q) => q.id === defaultQuizId) || quizzes[0];
    }
    return quizzes[0];
  }, [initialQuestion, defaultQuizId, quizzes]);

  const subjects = useMemo(
    () => Array.from(new Set(quizzes.map((q) => q.subject))),
    [quizzes]
  );

  const [subject, setSubject] = useState(
    initialQuestion?.subject || initialQuiz?.subject || subjects[0] || 'Matematika'
  );
  const [quizId, setQuizId] = useState(
    initialQuestion?.quizId || initialQuiz?.id || ''
  );
  const [type, setType] = useState(initialQuestion?.type || 'Pilihan ganda');
  const [bloom, setBloom] = useState(initialQuestion?.bloom || 'C3');
  const [difficulty, setDifficulty] = useState(
    initialQuestion?.difficulty || 'Sedang'
  );
  const [duration, setDuration] = useState(initialQuestion?.duration ?? 30);
  const [text, setText] = useState(initialQuestion?.text || '');
  const [options, setOptions] = useState(() => {
    const base = initialQuestion?.options || ['', '', '', ''];
    return [base[0] || '', base[1] || '', base[2] || '', base[3] || ''];
  });
  const [correctOption, setCorrectOption] = useState(
    initialQuestion?.correctOption ?? 1
  );
  const [shortAnswer, setShortAnswer] = useState(
    initialQuestion?.shortAnswer || ''
  );
  const [explanation, setExplanation] = useState(
    initialQuestion?.explanation || ''
  );
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const matching = quizzes.filter((q) => q.subject === subject);
    if (matching.length > 0 && !matching.some((q) => q.id === quizId)) {
      setQuizId(matching[0].id);
    }
  }, [subject, quizId, quizzes]);

  const matchingQuizzes = useMemo(() => {
    const list = quizzes.filter((q) => q.subject === subject);
    return list.length > 0 ? list : quizzes;
  }, [quizzes, subject]);

  const handleOptionChange = (idx, value) => {
    setOptions((prev) => prev.map((opt, i) => (i === idx ? value : opt)));
  };

  const handleTypeChange = (nextType) => {
    setType(nextType);
    if (nextType === 'Benar/salah' && correctOption > 1) {
      setCorrectOption(0);
    }
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setFormError('Teks soal wajib diisi.');
      return;
    }

    if (type === 'Pilihan ganda') {
      const filledCount = options.filter((opt) => opt.trim() !== '').length;
      if (filledCount < 2) {
        setFormError('Isi minimal 2 opsi jawaban untuk pilihan ganda.');
        return;
      }
      if (!options[correctOption]?.trim()) {
        setFormError('Opsi yang dipilih sebagai kunci jawaban tidak boleh kosong.');
        return;
      }
    }

    if (type === 'Isian singkat' && !shortAnswer.trim()) {
      setFormError('Kunci jawaban singkat wajib diisi.');
      return;
    }

    const chosenQuiz = quizzes.find((q) => q.id === quizId) || quizzes[0];

    onSave({
      id: initialQuestion?.id || `q-${Date.now()}`,
      quizId: chosenQuiz?.id || quizId,
      subject: chosenQuiz?.subject || subject,
      type,
      bloom,
      difficulty,
      duration: Math.max(5, Number(duration) || 30),
      text: text.trim(),
      options:
        type === 'Benar/salah'
          ? ['Benar', 'Salah', '', '']
          : options.map((o) => o.trim()),
      correctOption: type === 'Isian singkat' ? 0 : correctOption,
      shortAnswer: type === 'Isian singkat' ? shortAnswer.trim() : '',
      explanation: explanation.trim(),
    });
  };

  return (
    <div className="qform-page">
      <button type="button" className="qform-back-link" onClick={onBack}>
        <ArrowLeft size={14} strokeWidth={2.2} />
        <span>{backLabel}</span>
      </button>

      <div className="qform-header">
        <h1 className="qform-title">
          {isEditing ? 'Edit soal' : 'Tambah soal'}
        </h1>
        <button
          type="button"
          className="qform-ai-badge"
          onClick={() =>
            onShowToast &&
            onShowToast('Fitur Generator AI akan tersedia pada semester depan')
          }
        >
          Generator AI · semester depan
        </button>
      </div>

      <form onSubmit={handleSubmit} className="qform-stack">
        {/* Identitas soal */}
        <section className="qform-card" aria-label="Identitas soal">
          <h2 className="qform-section-title">Identitas soal</h2>

          <div className="qform-grid-3">
            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-subject">
                Mapel
              </label>
              <select
                id="qform-subject"
                className="form-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {subjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>

            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-quiz">
                Bab
              </label>
              <select
                id="qform-quiz"
                className="form-control"
                value={quizId}
                onChange={(e) => setQuizId(e.target.value)}
              >
                {matchingQuizzes.map((quiz) => (
                  <option key={quiz.id} value={quiz.id}>
                    {quiz.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-type">
                Tipe soal
              </label>
              <select
                id="qform-type"
                className="form-control"
                value={type}
                onChange={(e) => handleTypeChange(e.target.value)}
              >
                {QUESTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-bloom">
                Level Bloom
              </label>
              <select
                id="qform-bloom"
                className="form-control"
                value={bloom}
                onChange={(e) => setBloom(e.target.value)}
              >
                {BLOOM_LEVELS.map((lvl) => (
                  <option key={lvl.code} value={lvl.code}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-difficulty">
                Kesulitan
              </label>
              <select
                id="qform-difficulty"
                className="form-control"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {DIFFICULTY_LEVELS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-duration">
                Durasi (detik)
              </label>
              <input
                id="qform-duration"
                type="number"
                min={5}
                max={300}
                className="form-control"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Isi soal */}
        <section className="qform-card" aria-label="Isi soal">
          <h2 className="qform-section-title">Isi soal</h2>

          <div className="qform-field">
            <label className="qform-label" htmlFor="qform-text">
              Teks soal
            </label>
            <textarea
              id="qform-text"
              className="form-control qform-textarea"
              rows={3}
              placeholder="Contoh: Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (formError) setFormError('');
              }}
            />
          </div>

          {type === 'Pilihan ganda' && (
            <div className="qform-field">
              <span className="qform-label">
                Opsi jawaban — pilih satu sebagai kunci
              </span>
              <div className="qform-options-list">
                {OPTION_LETTERS.map((letter, idx) => {
                  const isCorrect = correctOption === idx;
                  return (
                    <div key={letter} className="qform-option-row">
                      <label className="qform-radio-wrap" title={`Pilih ${letter} sebagai kunci`}>
                        <input
                          type="radio"
                          name="correct-option"
                          checked={isCorrect}
                          onChange={() => {
                            setCorrectOption(idx);
                            if (formError) setFormError('');
                          }}
                          className="qform-radio-input"
                        />
                        <span className={`qform-radio-custom ${isCorrect ? 'checked' : ''}`} />
                      </label>
                      <span className={`qform-option-letter ${isCorrect ? 'active' : ''}`}>
                        {letter}
                      </span>
                      <input
                        type="text"
                        className="form-control qform-option-input"
                        placeholder={`Opsi ${letter}`}
                        value={options[idx] || ''}
                        onChange={(e) => {
                          handleOptionChange(idx, e.target.value);
                          if (formError) setFormError('');
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {type === 'Benar/salah' && (
            <div className="qform-field">
              <span className="qform-label">
                Opsi jawaban — pilih satu sebagai kunci
              </span>
              <div className="qform-tf-grid">
                {['Benar', 'Salah'].map((label, idx) => {
                  const isCorrect = correctOption === idx;
                  return (
                    <label
                      key={label}
                      className={`qform-tf-card ${isCorrect ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="tf-option"
                        checked={isCorrect}
                        onChange={() => setCorrectOption(idx)}
                        className="qform-radio-input"
                      />
                      <span className={`qform-radio-custom ${isCorrect ? 'checked' : ''}`} />
                      <span className="qform-tf-label">{label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {type === 'Isian singkat' && (
            <div className="qform-field">
              <label className="qform-label" htmlFor="qform-short-answer">
                Kunci jawaban singkat
              </label>
              <input
                id="qform-short-answer"
                type="text"
                className="form-control"
                placeholder="Contoh: Minggu ke-17"
                value={shortAnswer}
                onChange={(e) => {
                  setShortAnswer(e.target.value);
                  if (formError) setFormError('');
                }}
              />
            </div>
          )}

          <div className="qform-field">
            <label className="qform-label" htmlFor="qform-explanation">
              Pembahasan (tampil setelah jawaban dibuka)
            </label>
            <textarea
              id="qform-explanation"
              className="form-control qform-textarea"
              rows={2}
              placeholder="Contoh: S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
            />
          </div>

          {formError && (
            <p className="qform-error" role="alert">
              {formError}
            </p>
          )}
        </section>

        {/* Bottom Actions */}
        <div className="qform-footer">
          <button type="button" className="btn-secondary" onClick={onBack}>
            Batal
          </button>
          <button type="submit" className="btn-primary">
            Simpan soal
          </button>
        </div>
      </form>
    </div>
  );
}

