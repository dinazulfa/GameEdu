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

export const REPORT_FILTER_OPTIONS = {
  classes: ['XI IPA 2', 'XI IPA 1', 'XI IPS 1'],
  quizzes: [
    'Semua kuis',
    'Bab 3 · Barisan dan deret',
    'Bab 2 · Fungsi',
    'Bab 1 · Induksi matematika',
  ],
  periods: ['November 2026', 'Oktober 2026', 'September 2026'],
};

export const REPORT_DATASETS = {
  'XI IPA 2|Semua kuis|November 2026': {
    kpis: [
      {
        id: 'sessions',
        label: 'Sesi dimainkan',
        value: '12',
        note: '4 sesi per minggu',
        noteTone: 'muted',
      },
      {
        id: 'avg-score',
        label: 'Rata-rata skor',
        value: '71',
        note: '+6 dari Oktober',
        noteTone: 'positive',
      },
      {
        id: 'participation',
        label: 'Partisipasi',
        value: '94%',
        note: '30 dari 32 siswa aktif',
        noteTone: 'muted',
      },
      {
        id: 'hots-accuracy',
        label: 'Akurasi soal HOTS',
        value: '44%',
        note: 'Di bawah target 60%',
        noteTone: 'warning',
      },
    ],
    chartTitle: 'Akurasi turun tajam mulai level C4',
    bloomAccuracy: [
      { level: 'C1', value: 88, tone: 'blue' },
      { level: 'C2', value: 79, tone: 'blue' },
      { level: 'C3', value: 64, tone: 'blue' },
      { level: 'C4', value: 48, tone: 'orange' },
      { level: 'C5', value: 35, tone: 'orange' },
    ],
    recommendation:
      'Saran: tambah 2–3 soal C4 per sesi, dan pakai Rebut Sawah supaya soal analisis dikerjakan berdiskusi.',
    studentsNeedingAttention: [
      {
        id: 'stu-1',
        initials: 'BP',
        name: 'Bagas Pratama',
        issue: 'Akurasi C3 rendah, sering menjawab di 2 detik pertama',
        score: '48',
        scoreTone: 'danger',
      },
      {
        id: 'stu-2',
        initials: 'IP',
        name: 'Intan Permata',
        issue: 'Tidak ikut 3 sesi terakhir',
        score: '—',
        scoreTone: 'muted',
      },
      {
        id: 'stu-3',
        initials: 'FR',
        name: 'Fajar Ramadhan',
        issue: 'Skor turun 15 poin dalam 2 minggu',
        score: '55',
        scoreTone: 'danger',
      },
      {
        id: 'stu-4',
        initials: 'RM',
        name: 'Rizky Maulana',
        issue: 'Benar di C1–C2, hampir selalu salah di C4',
        score: '58',
        scoreTone: 'danger',
      },
    ],
    hardestQuestions: [
      {
        id: 'hq-1',
        text: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
        bloom: 'C4',
        correctPct: 31,
        distractor: 'Jawaban 20 minggu (lupa nilai awal)',
        type: 'Isian singkat',
        duration: 45,
      },
      {
        id: 'hq-2',
        text: 'Model mana yang cocok untuk pertumbuhan bakteri: aritmetika atau geometri?',
        bloom: 'C5',
        correctPct: 35,
        distractor: 'Aritmetika',
        type: 'Pilihan ganda',
        duration: 30,
      },
      {
        id: 'hq-3',
        text: 'Suku ke-3 dan ke-7 barisan geometri adalah 12 dan 192. Tentukan rasio positifnya.',
        bloom: 'C4',
        correctPct: 42,
        distractor: 'Rasio 4 (membagi langsung 192 dengan 12)',
        type: 'Isian singkat',
        duration: 45,
      },
    ],
  },
  'XI IPA 1|Semua kuis|November 2026': {
    kpis: [
      {
        id: 'sessions',
        label: 'Sesi dimainkan',
        value: '10',
        note: '3 sesi per minggu',
        noteTone: 'muted',
      },
      {
        id: 'avg-score',
        label: 'Rata-rata skor',
        value: '78',
        note: '+4 dari Oktober',
        noteTone: 'positive',
      },
      {
        id: 'participation',
        label: 'Partisipasi',
        value: '97%',
        note: '31 dari 32 siswa aktif',
        noteTone: 'muted',
      },
      {
        id: 'hots-accuracy',
        label: 'Akurasi soal HOTS',
        value: '56%',
        note: 'Mendekati target 60%',
        noteTone: 'warning',
      },
    ],
    chartTitle: 'Pemahaman C1–C3 kuat, C5 perlu pengayaan',
    bloomAccuracy: [
      { level: 'C1', value: 92, tone: 'blue' },
      { level: 'C2', value: 84, tone: 'blue' },
      { level: 'C3', value: 74, tone: 'blue' },
      { level: 'C4', value: 58, tone: 'orange' },
      { level: 'C5', value: 49, tone: 'orange' },
    ],
    recommendation:
      'Saran: pertahankan porsi soal C4 dan sisipkan 1 soal pembuktian C5 di sesi Territory Grid.',
    studentsNeedingAttention: [
      {
        id: 'stu-11',
        initials: 'AK',
        name: 'Andi Kurniawan',
        issue: 'Sering kehabisan waktu pada soal cerita deret geometri',
        score: '59',
        scoreTone: 'danger',
      },
      {
        id: 'stu-12',
        initials: 'NS',
        name: 'Nadia Safitri',
        issue: 'Absen pada 2 sesi evaluasi terakhir',
        score: '—',
        scoreTone: 'muted',
      },
      {
        id: 'stu-13',
        initials: 'DR',
        name: 'Dimas Raharjo',
        issue: 'Akurasi C4 di bawah rata-rata kelas',
        score: '61',
        scoreTone: 'danger',
      },
    ],
    hardestQuestions: [
      {
        id: 'hq-11',
        text: 'Model mana yang cocok untuk pertumbuhan bakteri: aritmetika atau geometri?',
        bloom: 'C5',
        correctPct: 44,
        distractor: 'Aritmetika',
        type: 'Pilihan ganda',
        duration: 30,
      },
      {
        id: 'hq-12',
        text: 'Bola jatuh dari ketinggian 8 m dan memantul 3/4 tinggi sebelumnya. Hitung total lintasan.',
        bloom: 'C4',
        correctPct: 47,
        distractor: 'Hanya menghitung lintasan turun',
        type: 'Isian singkat',
        duration: 60,
      },
    ],
  },
};
