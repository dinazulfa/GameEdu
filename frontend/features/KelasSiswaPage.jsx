import React, { useState } from 'react';
import {
  ACADEMIC_TERMS,
  DEFAULT_TEAMS,
} from '../services/dashboardData';
import {
  StudentModal,
  EditClassModal,
  ImportStudentsModal,
} from '../components/Modals';

const TEAM_TONE_CLASS = {
  Komering: 'komering',
  Ogan: 'ogan',
  Lematang: 'lematang',
  Musi: 'musi',
};

function generateJoinCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 3; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KLS-${suffix}`;
}

export default function KelasSiswaPage({
  classes,
  onAddClass,
  onUpdateClass,
  onSaveStudent,
  onDeleteStudent,
  onImportStudents,
  onShuffleTeams,
}) {
  const [selectedClassId, setSelectedClassId] = useState(
    classes[0]?.id || null
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newAcademicTerm, setNewAcademicTerm] = useState(ACADEMIC_TERMS[0]);

  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editClassOpen, setEditClassOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);

  const activeClass =
    classes.find((c) => c.id === selectedClassId) || classes[0] || null;

  const handleCreateClass = (e) => {
    e.preventDefault();
    const trimmed = newClassName.trim();
    if (!trimmed) return;

    const created = {
      id: `cls-${Date.now()}`,
      name: trimmed,
      subject: 'Matematika',
      academicTerm: newAcademicTerm,
      joinCode: generateJoinCode(),
      totalStudents: 0,
      students: [],
    };
    onAddClass(created);
    setSelectedClassId(created.id);
    setNewClassName('');
    setNewAcademicTerm(ACADEMIC_TERMS[0]);
    setShowAddForm(false);
  };

  const getDisplayTotal = (cls) =>
    Math.max(cls.totalStudents || 0, cls.students.length);

  return (
    <div className="kelas-page">
      <header className="kelas-page-header">
        <h1 className="kelas-page-title">Kelas &amp; siswa</h1>
        <p className="kelas-page-subtitle">
          Siswa bergabung ke kelas dengan kode kelas. Tim default dipakai otomatis di Rebut Sawah.
        </p>
      </header>

      <div className="kelas-layout">
        <section className="kelas-sidebar-col" aria-label="Daftar kelas saya">
          <div className="kelas-list-header">
            <h2 className="kelas-list-title">Kelas saya</h2>
            <button
              type="button"
              className="btn-primary-pill"
              onClick={() => setShowAddForm((prev) => !prev)}
            >
              + Kelas
            </button>
          </div>

          {showAddForm && (
            <form className="add-class-card" onSubmit={handleCreateClass}>
              <div className="add-class-field">
                <label className="add-class-label" htmlFor="new-class-name">
                  Nama kelas
                </label>
                <input
                  id="new-class-name"
                  type="text"
                  className="add-class-input"
                  placeholder="Contoh: XII IPS 1"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              <div className="add-class-field">
                <label className="add-class-label" htmlFor="new-class-term">
                  Tahun ajaran
                </label>
                <select
                  id="new-class-term"
                  className="add-class-input"
                  value={newAcademicTerm}
                  onChange={(e) => setNewAcademicTerm(e.target.value)}
                >
                  {ACADEMIC_TERMS.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </div>

              <div className="add-class-actions">
                <button
                  type="button"
                  className="kelas-outline-btn"
                  onClick={() => {
                    setShowAddForm(false);
                    setNewClassName('');
                  }}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary-sm">
                  Simpan
                </button>
              </div>
            </form>
          )}

          <div className="kelas-cards-stack">
            {classes.map((cls) => {
              const isSelected = activeClass?.id === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  className={`kelas-item-card ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedClassId(cls.id)}
                >
                  <div className="kelas-item-top">
                    <span className="kelas-item-name">{cls.name}</span>
                    <span className="kelas-item-count">
                      {getDisplayTotal(cls)} siswa
                    </span>
                  </div>
                  <div className="kelas-item-code">
                    Kode bergabung: <strong>{cls.joinCode}</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {activeClass && (
          <section className="kelas-detail-card" aria-label={`Detail ${activeClass.name}`}>
            <div className="kelas-detail-top">
              <h2 className="kelas-detail-title">{activeClass.name}</h2>
              <p className="kelas-detail-meta">
                {activeClass.subject} · {getDisplayTotal(activeClass)} siswa · Kode bergabung{' '}
                {activeClass.joinCode} (ditampilkan {activeClass.students.length} siswa)
              </p>
            </div>

            <div className="kelas-toolbar">
              <button
                type="button"
                className="kelas-outline-btn"
                onClick={() => setEditClassOpen(true)}
              >
                Edit kelas
              </button>
              <button
                type="button"
                className="kelas-outline-btn"
                onClick={() => setImportModalOpen(true)}
              >
                Impor CSV
              </button>
              <button
                type="button"
                className="kelas-outline-btn"
                onClick={() => onShuffleTeams(activeClass.id)}
              >
                Bagi tim acak
              </button>
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  setEditingStudent(null);
                  setStudentModalOpen(true);
                }}
              >
                + Tambah siswa
              </button>
            </div>

            <div className="kelas-table-wrap">
              <table className="kelas-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama</th>
                    <th>NIS</th>
                    <th>Tim default</th>
                    <th>Akun</th>
                    <th className="col-actions">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {activeClass.students.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="kelas-empty-row">
                        Belum ada siswa di kelas ini. Klik &ldquo;+ Tambah siswa&rdquo; atau &ldquo;Impor CSV&rdquo; untuk menambahkan siswa.
                      </td>
                    </tr>
                  ) : (
                    activeClass.students.map((student, index) => {
                      const tone = TEAM_TONE_CLASS[student.team] || 'komering';
                      const isActiveAccount = student.status === 'Aktif';
                      return (
                        <tr key={student.id}>
                          <td className="col-no">{index + 1}</td>
                          <td className="col-name">{student.name}</td>
                          <td className="col-nis">{student.nis}</td>
                          <td>
                            <span className={`team-pill ${tone}`}>
                              {student.team}
                            </span>
                          </td>
                          <td
                            className={`col-status ${
                              isActiveAccount ? 'aktif' : 'pending'
                            }`}
                          >
                            {student.status}
                          </td>
                          <td className="col-actions">
                            <div className="row-actions">
                              <button
                                type="button"
                                className="table-action-btn"
                                onClick={() => {
                                  setEditingStudent(student);
                                  setStudentModalOpen(true);
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="table-action-btn danger"
                                onClick={() =>
                                  onDeleteStudent(activeClass.id, student.id)
                                }
                              >
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      <StudentModal
        isOpen={studentModalOpen}
        initialStudent={editingStudent}
        teams={DEFAULT_TEAMS}
        onClose={() => setStudentModalOpen(false)}
        onSave={(savedStudent) =>
          activeClass && onSaveStudent(activeClass.id, savedStudent)
        }
      />

      <EditClassModal
        isOpen={editClassOpen}
        classItem={activeClass}
        academicTerms={ACADEMIC_TERMS}
        onClose={() => setEditClassOpen(false)}
        onSave={onUpdateClass}
      />

      <ImportStudentsModal
        isOpen={importModalOpen}
        className={activeClass?.name || ''}
        teams={DEFAULT_TEAMS}
        onClose={() => setImportModalOpen(false)}
        onImport={(imported) =>
          activeClass && onImportStudents(activeClass.id, imported)
        }
      />
    </div>
  );
}
