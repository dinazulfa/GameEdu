import React, { useMemo, useState } from 'react';
import { REPORT_DATASETS, REPORT_FILTER_OPTIONS } from '../services/dashboardData';

function getReportData(selectedClass, selectedQuiz, selectedPeriod) {
  const exactKey = `${selectedClass}|${selectedQuiz}|${selectedPeriod}`;
  if (REPORT_DATASETS[exactKey]) {
    return REPORT_DATASETS[exactKey];
  }

  const classBaseKey = `${selectedClass}|Semua kuis|November 2026`;
  const base =
    REPORT_DATASETS[classBaseKey] ||
    REPORT_DATASETS['XI IPA 2|Semua kuis|November 2026'];

  // Apply deterministic offset when another quiz or period is chosen so filtering feels responsive
  let delta = 0;
  if (selectedQuiz !== 'Semua kuis') delta -= 3;
  if (selectedPeriod === 'Oktober 2026') delta -= 5;
  if (selectedPeriod === 'September 2026') delta -= 8;

  if (delta === 0) return base;

  const clampPct = (val) => Math.max(15, Math.min(98, val + delta));

  return {
    ...base,
    kpis: base.kpis.map((kpi) => {
      if (kpi.id === 'avg-score') {
        const nextScore = Math.max(40, Number(kpi.value) + delta);
        return {
          ...kpi,
          value: String(nextScore),
          note:
            selectedPeriod === 'Oktober 2026'
              ? '+3 dari September'
              : selectedPeriod === 'September 2026'
                ? 'Awal semester'
                : kpi.note,
        };
      }
      if (kpi.id === 'hots-accuracy') {
        const current = parseInt(kpi.value, 10) || 44;
        const next = clampPct(current);
        return {
          ...kpi,
          value: `${next}%`,
          note: next >= 60 ? 'Memenuhi target 60%' : 'Di bawah target 60%',
          noteTone: next >= 60 ? 'positive' : 'warning',
        };
      }
      return kpi;
    }),
    bloomAccuracy: base.bloomAccuracy.map((bar) => {
      const nextVal = clampPct(bar.value);
      return {
        ...bar,
        value: nextVal,
        tone: nextVal < 55 ? 'orange' : 'blue',
      };
    }),
  };
}

export default function LaporanPage({ onReviewQuestion, onShowToast }) {
  const [selectedClass, setSelectedClass] = useState(
    REPORT_FILTER_OPTIONS.classes[0]
  );
  const [selectedQuiz, setSelectedQuiz] = useState(
    REPORT_FILTER_OPTIONS.quizzes[0]
  );
  const [selectedPeriod, setSelectedPeriod] = useState(
    REPORT_FILTER_OPTIONS.periods[0]
  );

  const report = useMemo(
    () => getReportData(selectedClass, selectedQuiz, selectedPeriod),
    [selectedClass, selectedQuiz, selectedPeriod]
  );

  const handleExportExcel = () => {
    const headers = ['Soal', 'Level Bloom', 'Benar (%)', 'Pengecoh Terbanyak'];
    const rows = report.hardestQuestions.map((q) => [
      `"${q.text.replace(/"/g, '""')}"`,
      q.bloom,
      `${q.correctPct}%`,
      `"${q.distractor.replace(/"/g, '""')}"`,
    ]);
    const summaryRows = [
      ['Laporan Capaian Kelas', `${selectedClass} - ${selectedQuiz} - ${selectedPeriod}`],
      [],
      ['Ringkasan KPI', 'Nilai', 'Keterangan'],
      ...report.kpis.map((k) => [k.label, k.value, k.note]),
      [],
      ['Level Bloom', 'Akurasi (%)'],
      ...report.bloomAccuracy.map((b) => [b.level, `${b.value}%`]),
      [],
      headers,
      ...rows,
    ];

    const csvContent =
      '\uFEFF' + summaryRows.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-${selectedClass.toLowerCase().replace(/\s+/g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (onShowToast) {
      onShowToast('Laporan berhasil diekspor ke Excel (CSV)');
    }
  };

  const handleExportPdf = () => {
    if (onShowToast) {
      onShowToast('Menyiapkan tampilan cetak / Ekspor PDF...');
    }
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="report-page">
      {/* Header */}
      <header className="report-header">
        <div>
          <h1 className="page-heading">Laporan</h1>
          <p className="page-subheading">
            Capaian kelas per level Bloom, dari semua sesi yang sudah selesai.
          </p>
        </div>

        <div className="report-actions">
          <button
            type="button"
            className="btn-outline-neutral"
            onClick={handleExportExcel}
          >
            Ekspor Excel
          </button>
          <button
            type="button"
            className="btn-primary-solid"
            onClick={handleExportPdf}
          >
            Ekspor PDF
          </button>
        </div>
      </header>

      {/* Filter Bar */}
      <section className="report-filter-card" aria-label="Filter laporan">
        <div className="filter-field">
          <label className="filter-label" htmlFor="filter-kelas">
            Kelas
          </label>
          <select
            id="filter-kelas"
            className="filter-select"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {REPORT_FILTER_OPTIONS.classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field filter-field-wide">
          <label className="filter-label" htmlFor="filter-kuis">
            Kuis
          </label>
          <select
            id="filter-kuis"
            className="filter-select"
            value={selectedQuiz}
            onChange={(e) => setSelectedQuiz(e.target.value)}
          >
            {REPORT_FILTER_OPTIONS.quizzes.map((quiz) => (
              <option key={quiz} value={quiz}>
                {quiz}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label className="filter-label" htmlFor="filter-periode">
            Periode
          </label>
          <select
            id="filter-periode"
            className="filter-select"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            {REPORT_FILTER_OPTIONS.periods.map((period) => (
              <option key={period} value={period}>
                {period}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* KPI Row */}
      <section className="report-kpi-grid" aria-label="Ringkasan capaian">
        {report.kpis.map((kpi) => (
          <article key={kpi.id} className="report-kpi-card">
            <div className="report-kpi-label">{kpi.label}</div>
            <div className="report-kpi-value">{kpi.value}</div>
            <div className={`report-kpi-note ${kpi.noteTone}`}>{kpi.note}</div>
          </article>
        ))}
      </section>

      {/* Analytics Row: Bloom Chart + Students Needing Attention */}
      <section className="report-analytics-grid">
        <article className="report-card bloom-card">
          <h2 className="report-card-title">{report.chartTitle}</h2>
          <p className="report-card-subtitle">
            Persentase jawaban benar per level Bloom, {selectedClass},{' '}
            {selectedPeriod}
          </p>

          <div
            className="bloom-chart"
            role="img"
            aria-label="Grafik akurasi per level Bloom"
          >
            {report.bloomAccuracy.map((bar) => (
              <div key={bar.level} className="bloom-bar-col">
                <div className="bloom-bar-area">
                  <span className="bloom-bar-pct">{bar.value}%</span>
                  <div
                    className={`bloom-bar-fill ${bar.tone}`}
                    style={{ height: `${Math.max(12, bar.value * 1.75)}px` }}
                  />
                </div>
                <span className="bloom-bar-label">{bar.level}</span>
              </div>
            ))}
          </div>

          <div className="bloom-suggestion-box">{report.recommendation}</div>
        </article>

        <article className="report-card attention-card">
          <h2 className="report-card-title">Siswa perlu perhatian</h2>

          <div className="attention-list">
            {report.studentsNeedingAttention.map((student) => (
              <div key={student.id} className="attention-row">
                <div className="attention-avatar">{student.initials}</div>
                <div className="attention-info">
                  <div className="attention-name">{student.name}</div>
                  <div className="attention-issue">{student.issue}</div>
                </div>
                <div className={`attention-score ${student.scoreTone}`}>
                  {student.score}
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Hardest Questions Table */}
      <section className="report-card">
        <h2 className="report-card-title">Soal paling sulit</h2>

        <div className="hardest-table-wrap">
          <table className="hardest-table">
            <thead>
              <tr>
                <th>Soal</th>
                <th>Bloom</th>
                <th>Benar</th>
                <th>Pengecoh terbanyak</th>
                <th aria-label="Aksi" />
              </tr>
            </thead>
            <tbody>
              {report.hardestQuestions.map((item) => (
                <tr key={item.id}>
                  <td className="hardest-question-cell">{item.text}</td>
                  <td>
                    <span className="hardest-bloom-text">{item.bloom}</span>
                  </td>
                  <td>
                    <span className="hardest-correct-pct">
                      {item.correctPct}%
                    </span>
                  </td>
                  <td className="hardest-distractor-cell">
                    {item.distractor}
                  </td>
                  <td className="hardest-action-cell">
                    <button
                      type="button"
                      className="review-link-btn"
                      onClick={() =>
                        onReviewQuestion &&
                        onReviewQuestion({
                          id: item.id,
                          text: item.text,
                          bloom: item.bloom,
                          type: item.type,
                          duration: item.duration,
                        })
                      }
                    >
                      Tinjau
                      <br />
                      soal
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
