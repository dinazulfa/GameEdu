export const INITIAL_STATS = [
  {
    id: 'total-soal',
    title: 'Total soal',
    subtitle: 'Bab 3 · Barisan dan deret',
    value: '24 soal',
    progress: 68,
    tone: 'amber',
    icon: 'list',
  },
  {
    id: 'sudah-direview',
    title: 'Sudah direview',
    subtitle: 'Siap dipakai di game',
    value: '18 dari 24',
    progress: 75,
    tone: 'teal',
    icon: 'check',
  },
  {
    id: 'soal-hots',
    title: 'Soal HOTS',
    subtitle: 'Level C4–C6',
    value: '25%',
    progress: 25,
    tone: 'blue',
    icon: 'star',
  },
];

export const HERO_BOARD_TILES = [
  { id: 't1', label: 'A', color: 'indigo' },
  { id: 't2', label: '', color: 'indigo' },
  { id: 't3', label: '', color: 'slate' },
  { id: 't4', label: 'B', color: 'amber' },
  { id: 't5', label: '', color: 'slate' },
  { id: 't6', label: 'star', color: 'blue' },
  { id: 't7', label: '', color: 'slate' },
  { id: 't8', label: '', color: 'amber' },
  { id: 't9', label: 'C', color: 'teal' },
  { id: 't10', label: '', color: 'slate' },
  { id: 't11', label: '', color: 'pink' },
  { id: 't12', label: 'D', color: 'pink' },
];

export const GAME_MODES = [
  {
    id: 'speed-clash',
    code: 'SC',
    name: 'Speed Clash',
    description: 'Adu cepat menjawab benar. Cocok untuk pemanasan.',
    badgeTone: 'amber',
  },
  {
    id: 'territory-grid',
    code: 'TG',
    name: 'Territory Grid',
    description: 'Tim merebut petak. Petak sulit bernilai lebih tinggi.',
    badgeTone: 'indigo',
  },
];

export const INITIAL_QUESTIONS = [
  {
    id: 'q1',
    bloom: 'C2',
    text: 'Suku ke-5 barisan aritmetika 3, 7, 11, ... adalah?',
    type: 'Pilihan ganda',
    duration: 20,
  },
  {
    id: 'q2',
    bloom: 'C3',
    text: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
    type: 'Pilihan ganda',
    duration: 30,
  },
  {
    id: 'q3',
    bloom: 'C4',
    text: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. ...',
    type: 'Isian singkat',
    duration: 45,
  },
];

export const INITIAL_IMPORT = {
  id: 'imp-1',
  filename: 'bank_soal_bab3_barisan_deret.csv',
  percent: 65,
  doneCount: 13,
  totalCount: 20,
  active: true,
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Sesi selesai',
    subtitle: 'Speed Clash · XI IPA 2',
    tone: 'teal',
    icon: 'check',
  },
  {
    id: 'n2',
    title: '6 soal perlu review',
    subtitle: 'Hasil impor CSV Bab 3',
    tone: 'amber',
    icon: 'alert',
  },
  {
    id: 'n3',
    title: 'Smartboard terhubung',
    subtitle: 'Ruang XI IPA 2',
    tone: 'blue',
    icon: 'monitor',
  },
];

export const DAILY_TIP = {
  title: 'Campur level Bloom',
  description:
    'Sisipkan 1 soal C4 tiap 3 soal C1–C2 supaya siswa tidak hanya adu cepat.',
};

export const INITIAL_INVITES = [
  {
    id: 'inv-1',
    initials: 'GM',
    avatarTone: 'pink',
    sender: '[Guru Matematika]',
    message: 'Membagikan 30 soal Bab 2 Fungsi',
    accepted: false,
  },
  {
    id: 'inv-2',
    initials: 'GF',
    avatarTone: 'teal',
    sender: '[Guru Fisika]',
    message: 'Mengajak menyusun soal lintas mapel',
    accepted: false,
  },
];

export const DEFAULT_TEAMS = ['Komering', 'Ogan', 'Lematang', 'Musi'];

export const ACADEMIC_TERMS = [
  '2026/2027 · Ganjil',
  '2026/2027 · Genap',
  '2025/2026 · Genap',
];

export const INITIAL_CLASSES = [
  {
    id: 'cls-xi-ipa-2',
    name: 'XI IPA 2',
    subject: 'Matematika',
    academicTerm: '2026/2027 · Ganjil',
    joinCode: 'KLS-7Q2',
    totalStudents: 32,
    students: [
      { id: 's-1', name: 'Rara Anggraini', nis: '20261040', team: 'Komering', status: 'Aktif' },
      { id: 's-2', name: 'Dimas Saputra', nis: '20261041', team: 'Ogan', status: 'Aktif' },
      { id: 's-3', name: 'Salsabila Putri', nis: '20261042', team: 'Lematang', status: 'Aktif' },
      { id: 's-4', name: 'Fajar Ramadhan', nis: '20261043', team: 'Musi', status: 'Belum login' },
      { id: 's-5', name: 'Nadia Kusuma', nis: '20261044', team: 'Komering', status: 'Aktif' },
      { id: 's-6', name: 'Bagas Pratama', nis: '20261045', team: 'Ogan', status: 'Aktif' },
      { id: 's-7', name: 'Intan Permata', nis: '20261046', team: 'Lematang', status: 'Aktif' },
      { id: 's-8', name: 'Rizky Maulana', nis: '20261047', team: 'Musi', status: 'Aktif' },
      { id: 's-9', name: 'Aulia Rahma', nis: '20261048', team: 'Komering', status: 'Aktif' },
      { id: 's-10', name: 'Galih Prasetyo', nis: '20261049', team: 'Ogan', status: 'Belum login' },
    ],
  },
  {
    id: 'cls-xi-ipa-1',
    name: 'XI IPA 1',
    subject: 'Matematika',
    academicTerm: '2026/2027 · Ganjil',
    joinCode: 'KLS-5M8',
    totalStudents: 30,
    students: [
      { id: 's-101', name: 'Nayla Azzahra', nis: '20261001', team: 'Komering', status: 'Aktif' },
      { id: 's-102', name: 'Rafi Akbar', nis: '20261002', team: 'Ogan', status: 'Aktif' },
      { id: 's-103', name: 'Keisha Maharani', nis: '20261003', team: 'Lematang', status: 'Aktif' },
      { id: 's-104', name: 'Ilham Nugroho', nis: '20261004', team: 'Musi', status: 'Belum login' },
      { id: 's-105', name: 'Tiara Puspita', nis: '20261005', team: 'Komering', status: 'Aktif' },
      { id: 's-106', name: 'Zaki Firmansyah', nis: '20261006', team: 'Ogan', status: 'Aktif' },
    ],
  },
  {
    id: 'cls-xi-ips-1',
    name: 'XI IPS 1',
    subject: 'Matematika',
    academicTerm: '2026/2027 · Ganjil',
    joinCode: 'KLS-9T5',
    totalStudents: 31,
    students: [
      { id: 's-201', name: 'Dinda Larasati', nis: '20261070', team: 'Komering', status: 'Aktif' },
      { id: 's-202', name: 'Bayu Wijaya', nis: '20261071', team: 'Ogan', status: 'Aktif' },
      { id: 's-203', name: 'Citra Kirana', nis: '20261072', team: 'Lematang', status: 'Belum login' },
      { id: 's-204', name: 'Hendra Gunawan', nis: '20261073', team: 'Musi', status: 'Aktif' },
      { id: 's-205', name: 'Maya Safitri', nis: '20261074', team: 'Komering', status: 'Aktif' },
    ],
  },
];
