import React, { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';

function getBloomGroup(bloom) {
  if (bloom === 'C1' || bloom === 'C2') return 'low';
  if (bloom === 'C3') return 'mid';
  return 'high';
}

function getQuizStats(quiz, questions) {
  const quizQuestions = questions.filter((q) => q.quizId === quiz.id);
  const base = quiz.baseBloomCounts || { low: 0, mid: 0, high: 0 };
  const counts = {
    low: base.low,
    mid: base.mid,
    high: base.high,
  };

  quizQuestions.forEach((q) => {
    const group = getBloomGroup(q.bloom);
    counts[group] += 1;
  });

  const totalCount = (quiz.baseExtraCount || 0) + quizQuestions.length;
  const totalForBar = counts.low + counts.mid + counts.high;

  const pct =
    totalForBar > 0
      ? {
          low: (counts.low / totalForBar) * 100,
          mid: (counts.mid / totalForBar) * 100,
          high: (counts.high / totalForBar) * 100,
        }
      : { low: 0, mid: 0, high: 0 };

  return {
    quizQuestions,
    totalCount,
    pct,
  };
}

export default function BankSoalPage({
  quizzes,
  questions,
  selectedQuizId,
  onSelectQuiz,
  onOpenNewQuiz,
  onEditQuiz,
  onDeleteQuiz,
  onAddQuestion,
  onEditQuestion,
  onDeleteQuestion,
  onUseQuizInSession,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('Semua');

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(quizzes.map((q) => q.subject)));
    return ['Semua', ...unique];
  }, [quizzes]);

  const filteredQuizzes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return quizzes.filter((quiz) => {
      const matchesSubject =
        subjectFilter === 'Semua' || quiz.subject === subjectFilter;
      const matchesQuery =
        !query ||
        quiz.title.toLowerCase().includes(query) ||
        quiz.subject.toLowerCase().includes(query) ||
        quiz.grade.toLowerCase().includes(query) ||
        quiz.code.toLowerCase().includes(query);
      return matchesSubject && matchesQuery;
    });
  }, [quizzes, searchQuery, subjectFilter]);

  const selectedQuiz =
    quizzes.find((q) => q.id === selectedQuizId) || filteredQuizzes[0] || null;

  const selectedStats = selectedQuiz
    ? getQuizStats(selectedQuiz, questions)
    : { quizQuestions: [], totalCount: 0, pct: { low: 0, mid: 0, high: 0 } };

  return (
    <div className="bank-soal-page">
      {/* Header */}
      <div className="bank-header">
        <div>
          <h1 className="bank-title">Bank soal</h1>
          <p className="bank-subtitle">
            Kuis adalah kumpulan soal per bab. Satu kuis bisa dipakai di banyak sesi game.
          </p>
        </div>
        <div className="bank-header-actions">
          <button
            type="button"
            className="btn-outline-blue"
            onClick={() => onAddQuestion(selectedQuiz?.id || null)}
          >
            + Tambah soal
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={onOpenNewQuiz}
          >
            + Kuis baru
          </button>
        </div>
      </div>

      {/* Search & Subject Filters */}
      <div className="bank-toolbar">
        <input
          type="text"
          className="bank-search-input"
          placeholder="Cari kuis atau bab..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Cari kuis atau bab"
        />

        <div className="subject-pills" role="tablist" aria-label="Filter mata pelajaran">
          {subjects.map((subject) => {
            const active = subjectFilter === subject;
            return (
              <button
                key={subject}
                type="button"
                role="tab"
                aria-selected={active}
                className={`subject-pill ${active ? 'active' : ''}`}
                onClick={() => setSubjectFilter(subject)}
              >
                {subject}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiz Cards Grid */}
      {filteredQuizzes.length === 0 ? (
        <div className="bank-empty-card">
          <p className="bank-empty-text">
            Tidak ada kuis yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSearchQuery('');
              setSubjectFilter('Semua');
            }}
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="quiz-grid">
          {filteredQuizzes.map((quiz) => {
            const isSelected = selectedQuiz?.id === quiz.id;
            const { totalCount, pct } = getQuizStats(quiz, questions);
            const isReady = quiz.status === 'Siap';

            return (
              <article
                key={quiz.id}
                className={`quiz-card ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectQuiz(quiz.id)}
              >
                <div className="quiz-card-top">
                  <div className={`quiz-code-badge ${quiz.badgeTone}`}>
                    {quiz.code}
                  </div>
                  <div className="quiz-card-heading">
                    <h2 className="quiz-card-title" title={quiz.title}>
                      {quiz.title}
                    </h2>
                    <div className="quiz-card-meta">
                      {quiz.subject} · {quiz.grade}
                    </div>
                  </div>
                </div>

                <div className="quiz-count-row">
                  <span className="quiz-count-text">{totalCount} soal</span>
                  <span className={`quiz-status-pill ${isReady ? 'ready' : 'draft'}`}>
                    {quiz.status}
                  </span>
                </div>

                <div
                  className="bloom-dist-bar"
                  aria-label="Distribusi level Bloom"
                  title={`C1–C2: ${Math.round(pct.low)}%, C3: ${Math.round(pct.mid)}%, C4–C6: ${Math.round(pct.high)}%`}
                >
                  {totalCount > 0 && (
                    <>
                      {pct.low > 0 && (
                        <span
                          className="bloom-dist-seg low"
                          style={{ width: `${pct.low}%` }}
                        />
                      )}
                      {pct.mid > 0 && (
                        <span
                          className="bloom-dist-seg mid"
                          style={{ width: `${pct.mid}%` }}
                        />
                      )}
                      {pct.high > 0 && (
                        <span
                          className="bloom-dist-seg high"
                          style={{ width: `${pct.high}%` }}
                        />
                      )}
                    </>
                  )}
                </div>

                <div
                  className="quiz-card-actions"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="quiz-view-btn"
                    onClick={() => onSelectQuiz(quiz.id)}
                  >
                    Lihat soal
                  </button>
                  <button
                    type="button"
                    className="quiz-edit-btn"
                    onClick={() => onEditQuiz(quiz)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="quiz-delete-btn"
                    aria-label={`Hapus kuis ${quiz.title}`}
                    onClick={() => onDeleteQuiz(quiz)}
                  >
                    <Trash2 size={14} strokeWidth={2} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bloom Legend */}
      <div className="bloom-legend" aria-label="Legenda level Bloom">
        <span className="bloom-legend-item">
          <span className="bloom-legend-dot low" />
          C1–C2
        </span>
        <span className="bloom-legend-item">
          <span className="bloom-legend-dot mid" />
          C3
        </span>
        <span className="bloom-legend-item">
          <span className="bloom-legend-dot high" />
          C4–C6 (HOTS)
        </span>
      </div>

      {/* Bottom Selected Quiz Questions Table */}
      {selectedQuiz && (
        <section
          className="quiz-detail-card"
          aria-label={`Soal dalam kuis ${selectedQuiz.title}`}
        >
          <div className="quiz-detail-header">
            <div>
              <h2 className="quiz-detail-title">
                Soal dalam kuis: {selectedQuiz.title}
              </h2>
              <p className="quiz-detail-subtitle">
                {selectedQuiz.subject} · {selectedQuiz.grade} · {selectedStats.totalCount} soal
                {selectedStats.totalCount > selectedStats.quizQuestions.length
                  ? ' (contoh ditampilkan sebagian)'
                  : ''}
              </p>
            </div>
            <div className="quiz-detail-actions">
              <button
                type="button"
                className="btn-teal"
                onClick={() => onUseQuizInSession(selectedQuiz)}
              >
                Pakai di sesi
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onAddQuestion(selectedQuiz.id)}
              >
                + Tambah soal ke kuis
              </button>
            </div>
          </div>

          {selectedStats.quizQuestions.length === 0 ? (
            <div className="quiz-detail-empty">
              <p>Belum ada soal di kuis ini.</p>
              <button
                type="button"
                className="btn-outline-blue"
                onClick={() => onAddQuestion(selectedQuiz.id)}
              >
                + Tambah soal pertama
              </button>
            </div>
          ) : (
            <div className="quiz-table-wrap">
              <table className="quiz-table">
                <thead>
                  <tr>
                    <th style={{ width: 46 }}>No</th>
                    <th>Soal</th>
                    <th style={{ width: 82 }}>Bloom</th>
                    <th style={{ width: 130 }}>Tipe</th>
                    <th style={{ width: 84 }}>Durasi</th>
                    <th style={{ width: 112 }} className="th-actions">
                      <span className="sr-only">Aksi</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {selectedStats.quizQuestions.map((item, idx) => {
                    const bloomLower = item.bloom.toLowerCase();
                    return (
                      <tr key={item.id}>
                        <td className="td-num">{idx + 1}</td>
                        <td className="td-question">{item.text}</td>
                        <td>
                          <span className={`table-bloom-badge ${bloomLower}`}>
                            {item.bloom}
                          </span>
                        </td>
                        <td className="td-muted">{item.type}</td>
                        <td className="td-muted">{item.duration} dtk</td>
                        <td className="td-actions">
                          <button
                            type="button"
                            className="table-action-edit"
                            onClick={() => onEditQuestion(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="table-action-delete"
                            onClick={() => onDeleteQuestion(item)}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

