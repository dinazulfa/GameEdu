import React from 'react';

export default function RecentQuestionsCard({
  questions,
  onAddQuestion,
  onEditQuestion,
}) {
  return (
    <section className="questions-card" aria-label="Soal terbaru Bab 3">
      <div className="section-card-header">
        <h2 className="section-card-title">Soal terbaru · Bab 3</h2>
        <button
          type="button"
          className="text-action-btn"
          onClick={onAddQuestion}
        >
          + Tambah soal
        </button>
      </div>

      <div className="question-list">
        {questions.map((item) => {
          const bloomClass = item.bloom.toLowerCase();
          return (
            <div key={item.id} className="question-row">
              <div className={`bloom-badge ${bloomClass}`}>{item.bloom}</div>
              <div className="question-info">
                <div className="question-text" title={item.text}>
                  {item.text}
                </div>
                <div className="question-type">{item.type}</div>
              </div>
              <div className="question-meta-right">
                <span className="question-duration">{item.duration} dtk</span>
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => onEditQuestion(item)}
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
