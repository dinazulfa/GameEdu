import React from 'react';

export default function LastImportCard({ importJob, onCancelImport, onRestartImport }) {
  if (!importJob) return null;

  return (
    <section className="import-section" aria-label="Impor terakhir">
      <h2 className="import-heading">Impor terakhir</h2>
      <div className="import-card">
        <div className="csv-badge">CSV</div>
        <div className="import-filename" title={importJob.filename}>
          {importJob.filename}
        </div>
        <div className="import-progress-wrap">
          <div className="import-progress-label">
            {importJob.active
              ? `${importJob.percent}% · ${importJob.doneCount} dari ${importJob.totalCount} soal`
              : 'Impor dibatalkan'}
          </div>
          <div className="import-bar-track">
            <div
              className="import-bar-fill"
              style={{
                width: `${importJob.active ? importJob.percent : 0}%`,
              }}
            />
          </div>
        </div>
        {importJob.active ? (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancelImport}
          >
            Batal
          </button>
        ) : (
          <button
            type="button"
            className="edit-btn"
            onClick={onRestartImport}
          >
            Ulangi
          </button>
        )}
      </div>
    </section>
  );
}
