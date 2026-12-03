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

export const CLASS_OPTIONS = [
  'XI IPA 2',
  'XI IPA 1',
  'X IPA 1',
  'XI IPS 1',
];

export const CHAPTER_OPTIONS = [
  'Bab 3 · Barisan dan deret',
  'Bab 2 · Fungsi',
  'Bab 1 · Eksponen dan logaritma',
  'Sistem gerak manusia',
];

export const SESSION_TEMPLATES = [
  {
    id: 'speed-clash',
    name: 'Speed Clash',
    badge: 'MVP',
    description:
      'Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.',
    meta: 'C1–C2 · individu',
  },
  {
    id: 'territory-grid',
    name: 'Territory Grid',
    badge: 'Bonus',
    description:
      'Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.',
    meta: 'C2–C3 · tim',
  },
  {
    id: 'coin-wager',
    name: 'Coin Wager',
    badge: 'Semester depan',
    description:
      'Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.',
    meta: 'C4–C5 · metakognisi',
  },
];

export const SESSION_MODES = [
  {
    id: 'Latihan',
    label: 'Latihan · semua siswa main sampai akhir',
  },
  {
    id: 'Arena',
    label: 'Arena · eliminasi + revival',
  },
];

export const INITIAL_GAME_SESSIONS = [
  {
    id: 'ses-1',
    title: 'Pemanasan Bab 3',
    chapter: 'Bab 3 · Barisan dan deret',
    mode: 'Latihan',
    template: 'Speed Clash',
    className: 'XI IPA 2',
    schedule: 'Hari ini, 07.30',
    status: 'Berlangsung',
    questionCount: 10,
  },
  {
    id: 'ses-2',
    title: 'Turnamen fungsi',
    chapter: 'Bab 2 · Fungsi',
    mode: 'Arena',
    template: 'Rebut Sawah',
    className: 'X IPA 1',
    schedule: 'Kamis 3 Des, 09.00',
    status: 'Terjadwal',
    questionCount: 15,
  },
  {
    id: 'ses-3',
    title: 'Remedial Bab 3',
    chapter: 'Bab 3 · Barisan dan deret',
    mode: 'Latihan',
    template: 'Speed Clash',
    className: 'XI IPA 2',
    schedule: 'Jumat 4 Des, 10.15',
    status: 'Terjadwal',
    questionCount: 10,
  },
  {
    id: 'ses-4',
    title: 'Kuis gerak manusia',
    chapter: 'Sistem gerak manusia',
    mode: 'Latihan',
    template: 'Speed Clash',
    className: 'XI IPA 1',
    schedule: 'Senin 30 Nov, 08.00',
    status: 'Selesai',
    questionCount: 12,
  },
  {
    id: 'ses-5',
    title: 'Rebut Sawah eksponen',
    chapter: 'Bab 1 · Eksponen dan logaritma',
    mode: 'Arena',
    template: 'Rebut Sawah',
    className: 'X IPA 1',
    schedule: 'Belum dijadwalkan',
    status: 'Draf',
    questionCount: 10,
  },
];
