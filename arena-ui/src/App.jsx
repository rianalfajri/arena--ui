import React, { useEffect, useState } from 'react';
import {
  Home,
  Menu,
  Gamepad2,
  Users,
  BarChart3,
  Settings,
  ArrowRight,
  ArrowLeft,
  Star,
  List,
  Check,
  AlertTriangle,
  Monitor,
  Play,
  Sparkles,
  QrCode,
  Sprout,
  Eye,
  SkipForward,
  Smartphone,
  User,
  LogOut,
  Loader2,
  Zap,
  Plus,
  Search,
  Trash2,
  Shuffle,
  Download,
  Bell,
  Trophy,
  Presentation,
  Swords,
  Shield,
  Heart,
  Flame,
  RotateCcw,
} from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState('smartboard-territory');
  const [activeNav, setActiveNav] = useState('beranda');
  const [progress, setProgress] = useState(25);

  const [userProfile, setUserProfile] = useState({
    name: '[Nama Guru]',
    role: 'Matematika · SMA',
    school: 'SMA [Nama Sekolah] · UNUHA',
    email: 'guru@sekolah.sch.id',
    activeClass: 'XI IPA 2',
    avatarCode: 'RZ',
  });

  useEffect(() => {
    if (screen !== 'dolan-loading') return;
    setProgress(20);
    const step1 = setTimeout(() => setProgress(58), 350);
    const step2 = setTimeout(() => setProgress(90), 750);
    const done = setTimeout(() => {
      setProgress(100);
      setScreen('dashboard');
      setActiveNav('beranda');
    }, 1250);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(done);
    };
  }, [screen]);

  const [soalList, setSoalList] = useState([
    {
      id: 1,
      mapel: 'Matematika',
      bab: 'Bab 3 · Barisan dan deret',
      tipeSoal: 'Pilihan ganda',
      levelBloom: 'C2',
      bloomLabel: 'C2 · Memahami',
      kesulitan: 'Mudah',
      durasi: 20,
      teksSoal: 'Suku ke-5 barisan aritmetika 3, 7, 11, ... adalah?',
      opsi: { A: '15', B: '17', C: '19', D: '21' },
      kunciJawaban: 'C',
      pembahasan: 'U5 = 3 + (5 - 1) × 4 = 3 + 16 = 19',
    },
    {
      id: 2,
      mapel: 'Matematika',
      bab: 'Bab 3 · Barisan dan deret',
      tipeSoal: 'Pilihan ganda',
      levelBloom: 'C3',
      bloomLabel: 'C3 · Menerapkan',
      kesulitan: 'Sedang',
      durasi: 30,
      teksSoal: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
      opsi: { A: '100', B: '110', C: '120', D: '90' },
      kunciJawaban: 'B',
      pembahasan: 'S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110',
    },
    {
      id: 3,
      mapel: 'Matematika',
      bab: 'Bab 3 · Barisan dan deret',
      tipeSoal: 'Benar/salah',
      levelBloom: 'C1',
      bloomLabel: 'C1 · Mengingat',
      kesulitan: 'Mudah',
      durasi: 15,
      teksSoal: 'Rasio barisan geometri 5, 15, 45, ... adalah 3.',
      opsi: { A: 'Benar', B: 'Salah', C: '-', D: '-' },
      kunciJawaban: 'A',
      pembahasan: 'r = 15 / 5 = 3',
    },
    {
      id: 4,
      mapel: 'Matematika',
      bab: 'Bab 3 · Barisan dan deret',
      tipeSoal: 'Isian singkat',
      levelBloom: 'C4',
      bloomLabel: 'C4 · Menganalisis',
      kesulitan: 'Sulit',
      durasi: 45,
      teksSoal:
        'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
      opsi: { A: 'Minggu ke-15', B: 'Minggu ke-16', C: 'Minggu ke-17', D: 'Minggu ke-18' },
      kunciJawaban: 'C',
      pembahasan: '20.000 + (n - 1) × 5.000 = 100.000 -> n - 1 = 16 -> minggu ke-17',
    },
  ]);

  const [editingSoalId, setEditingSoalId] = useState(null);

  const [form, setForm] = useState({
    mapel: 'Matematika',
    bab: 'Bab 3 · Barisan dan deret',
    tipeSoal: 'Pilihan ganda',
    levelBloom: 'C3',
    bloomLabel: 'C3 · Menerapkan',
    kesulitan: 'Sedang',
    durasi: 30,
    teksSoal: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
    opsi: { A: '100', B: '110', C: '120', D: '90' },
    kunciJawaban: 'B',
    pembahasan: 'S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110',
  });

  const openTambahSoal = (soal = null) => {
    if (soal) {
      setEditingSoalId(soal.id);
      setForm({
        mapel: soal.mapel || 'Matematika',
        bab: soal.bab || 'Bab 3 · Barisan dan deret',
        tipeSoal: soal.tipeSoal || 'Pilihan ganda',
        levelBloom: soal.levelBloom || 'C3',
        bloomLabel: soal.bloomLabel || soal.levelBloom || 'C3 · Menerapkan',
        kesulitan: soal.kesulitan || 'Sedang',
        durasi: soal.durasi || 30,
        teksSoal: soal.teksSoal || '',
        opsi: soal.opsi || { A: '', B: '', C: '', D: '' },
        kunciJawaban: soal.kunciJawaban || 'B',
        pembahasan: soal.pembahasan || '',
      });
    } else {
      setEditingSoalId(null);
      setForm({
        mapel: 'Matematika',
        bab: 'Bab 3 · Barisan dan deret',
        tipeSoal: 'Pilihan ganda',
        levelBloom: 'C3',
        bloomLabel: 'C3 · Menerapkan',
        kesulitan: 'Sedang',
        durasi: 30,
        teksSoal: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
        opsi: { A: '100', B: '110', C: '120', D: '90' },
        kunciJawaban: 'B',
        pembahasan: 'S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110',
      });
    }
    setScreen('tambah-soal');
  };

  // State Bank Soal
  const [kuisSearch, setKuisSearch] = useState('');
  const [kuisMapelFilter, setKuisMapelFilter] = useState('Semua');
  const [selectedKuisId, setSelectedKuisId] = useState('B3');
  const [kuisList, setKuisList] = useState([
    {
      id: 'B3',
      code: 'B3',
      codeCls: 'bg-[#dbeafe] text-[#1e40af]',
      title: 'Bab 3 · Barisan dan deret',
      sub: 'Matematika · Kelas XI',
      count: 24,
      status: 'Siap',
      c12: 45,
      c3: 30,
      hots: 25,
      mapel: 'Matematika',
    },
    {
      id: 'B2',
      code: 'B2',
      codeCls: 'bg-[#e0e7ff] text-[#3730a3]',
      title: 'Bab 2 · Fungsi',
      sub: 'Matematika · Kelas X',
      count: 30,
      status: 'Siap',
      c12: 40,
      c3: 35,
      hots: 25,
      mapel: 'Matematika',
    },
    {
      id: 'B1',
      code: 'B1',
      codeCls: 'bg-[#cffafe] text-[#0e7490]',
      title: 'Bab 1 · Eksponen dan logaritma',
      sub: 'Matematika · Kelas X',
      count: 12,
      status: 'Draf',
      c12: 50,
      c3: 30,
      hots: 20,
      mapel: 'Matematika',
    },
    {
      id: 'BIO',
      code: 'BIO',
      codeCls: 'bg-[#dcfce7] text-[#15803d]',
      title: 'Sistem gerak manusia',
      sub: 'Biologi · Kelas XI',
      count: 18,
      status: 'Siap',
      c12: 55,
      c3: 25,
      hots: 20,
      mapel: 'Biologi',
    },
    {
      id: 'SEJ',
      code: 'SEJ',
      codeCls: 'bg-[#fef3c7] text-[#b45309]',
      title: 'Pergerakan nasional',
      sub: 'Sejarah · Kelas XI',
      count: 9,
      status: 'Draf',
      c12: 60,
      c3: 25,
      hots: 15,
      mapel: 'Sejarah',
    },
  ]);

  // State Sesi Game
  const [sesiTab, setSesiTab] = useState('Semua');
  const [sesiDaftar, setSesiDaftar] = useState([
    {
      id: 1,
      title: 'Pemanasan Bab 3',
      sub: 'Bab 3 · Barisan dan deret · mode Latihan',
      template: 'Speed Clash',
      tplCls: 'bg-[#ffedd5] text-[#c2410c]',
      kelas: 'XI IPA 2',
      jadwal: 'Hari ini, 07.30',
      status: 'Berlangsung',
      actionLabel: 'Buka di smartboard',
      actionCls: 'bg-[#10b981] hover:bg-[#059669] text-white',
      target: 'host-speed-clash',
    },
    {
      id: 2,
      title: 'Turnamen fungsi',
      sub: 'Bab 2 · Fungsi · mode Arena',
      template: 'Rebut Sawah',
      tplCls: 'bg-[#dcfce7] text-[#15803d]',
      kelas: 'XI IPA 1',
      jadwal: 'Kamis 3 Des, 09.00',
      status: 'Terjadwal',
      actionLabel: 'Mulai sekarang',
      actionCls: 'bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#2563eb]',
      target: 'smartboard-territory',
    },
    {
      id: 3,
      title: 'Remedial Bab 3',
      sub: 'Bab 3 · Barisan dan deret · mode Latihan',
      template: 'Speed Clash',
      tplCls: 'bg-[#ffedd5] text-[#c2410c]',
      kelas: 'XI IPA 2',
      jadwal: 'Jumat 4 Des, 10.15',
      status: 'Terjadwal',
      actionLabel: 'Mulai sekarang',
      actionCls: 'bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#2563eb]',
      target: 'host-speed-clash',
    },
    {
      id: 4,
      title: 'Kuis gerak manusia',
      sub: 'Sistem gerak manusia · mode Latihan',
      template: 'Speed Clash',
      tplCls: 'bg-[#ffedd5] text-[#c2410c]',
      kelas: 'XI IPA 1',
      jadwal: 'Senin 30 Nov, 08.00',
      status: 'Selesai',
      actionLabel: 'Lihat laporan',
      actionCls: 'bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155]',
      target: 'laporan',
    },
    {
      id: 5,
      title: 'Rebut Sawah eksponen',
      sub: 'Bab 1 · Eksponen dan logaritma · mode Arena',
      template: 'Rebut Sawah',
      tplCls: 'bg-[#dcfce7] text-[#15803d]',
      kelas: 'XI IPA 1',
      jadwal: 'Belum dijadwalkan',
      status: 'Draf',
      actionLabel: 'Lanjutkan',
      actionCls: 'bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#2563eb]',
      target: 'buat-sesi',
    },
  ]);

  // State Kelas & Siswa
  const [selectedKelasId, setSelectedKelasId] = useState('XI IPA 2');
  const [kelasList] = useState([
    { id: 'XI IPA 2', nama: 'XI IPA 2', jumlah: '32 siswa', kode: 'KLS-7Q2' },
    { id: 'XI IPA 1', nama: 'XI IPA 1', jumlah: '30 siswa', kode: 'KLS-4M8' },
    { id: 'XI IPA 1B', nama: 'XI IPA 1', jumlah: '31 siswa', kode: 'KLS-9T5' },
  ]);
  const [siswaList, setSiswaList] = useState([
    { no: 1, nama: 'Rara Anggraini', nis: '20261040', tim: 'Komering', status: 'Aktif' },
    { no: 2, nama: 'Dimas Saputra', nis: '20261041', tim: 'Ogan', status: 'Aktif' },
    { no: 3, nama: 'Salsabila Putri', nis: '20261042', tim: 'Lematang', status: 'Aktif' },
    { no: 4, nama: 'Fajar Ramadhan', nis: '20261043', tim: 'Musi', status: 'Belum login' },
    { no: 5, nama: 'Nadia Kusuma', nis: '20261044', tim: 'Komering', status: 'Aktif' },
    { no: 6, nama: 'Bagas Pratama', nis: '20261045', tim: 'Ogan', status: 'Aktif' },
    { no: 7, nama: 'Intan Permata', nis: '20261046', tim: 'Lematang', status: 'Aktif' },
    { no: 8, nama: 'Rizky Maulana', nis: '20261047', tim: 'Musi', status: 'Aktif' },
  ]);

  // State Laporan
  const [lapKelas, setLapKelas] = useState('XI IPA 2');
  const [lapKuis, setLapKuis] = useState('Semua kuis');
  const [lapPeriode, setLapPeriode] = useState('November 2026');
  const [laporanNotice, setLaporanNotice] = useState('');

  // State Pengaturan
  const [prefGame, setPrefGame] = useState({
    durasiDefault: '30 detik',
    modeDefault: 'Latihan (semua main sampai akhir)',
    tampilkanPembahasan: true,
    efekSuara: true,
    acakOpsi: true,
    keluarOtomatis: '30 menit tidak aktif',
    pengingatJadwal: true,
    ringkasanEmail: false,
    smartboardKelasAktif: true,
    smartboardLabAktif: true,
    hapusDataAkhirTahun: true,
  });

  // State Mobile Siswa
  const [roomCodeInput, setRoomCodeInput] = useState('482 913');
  const [nicknameInput, setNicknameInput] = useState('Rara');
  const [mobileTab, setMobileTab] = useState('beranda');
  const [teamVotes, setTeamVotes] = useState({ A: 0, B: 1, C: 3, D: 0 });
  const [selectedTeamOption, setSelectedTeamOption] = useState('C');
  const [teamSubmittedMsg, setTeamSubmittedMsg] = useState('');

  const [sesiConfig, setSesiConfig] = useState({
    kelas: 'XI IPA 2',
    bab: 'Bab 3 · Barisan dan deret',
    jumlahSoal: 10,
    template: 'Speed Clash',
    mode: 'Latihan',
  });

  const [guruInfo, setGuruInfo] = useState({
    email: 'nama@sekolah.sch.id',
    autoLogout: true,
  });

  const [soalIndex, setSoalIndex] = useState(0);
  const [showJawaban, setShowJawaban] = useState(false);
  const [sisaWaktu] = useState(12);

  // State Rebut Sawah (Territory Grid) — Persis Referensi
  const [selectedTile, setSelectedTile] = useState(null);
  const [activeTeamIdx, setActiveTeamIdx] = useState(0);
  const [teams, setTeams] = useState([
    { name: 'Tim Komering', code: 'A', badgeCls: 'bg-[#c4b5fd] text-[#1e1b4b]', tiles: 3, points: 300 },
    { name: 'Tim Ogan', code: 'B', badgeCls: 'bg-[#fdba74] text-[#431407]', tiles: 3, points: 300 },
    { name: 'Tim Musi', code: 'D', badgeCls: 'bg-[#f9a8d4] text-[#500724]', tiles: 3, points: 300 },
    { name: 'Tim Lematang', code: 'C', badgeCls: 'bg-[#86efac] text-[#052e16]', tiles: 2, points: 200 },
  ]);

  // State Menu Game Pixel Full Set Lengkap
  const pixelHeroes = [
    {
      id: 'ksatria',
      name: 'Ksatria Baja',
      role: 'Tank · Barisan Depan',
      maxHp: 140,
      atk: 26,
      def: 14,
      skillName: 'Tebasan Petir',
      skillCost: 40,
      accent: '#38bdf8',
      pixels: [
        0, 1, 1, 1, 1, 0,
        1, 1, 2, 2, 1, 1,
        1, 1, 1, 1, 1, 1,
        0, 1, 3, 3, 1, 0,
        1, 1, 1, 1, 1, 1,
        0, 1, 0, 0, 1, 0,
      ],
    },
    {
      id: 'penyihir',
      name: 'Penyihir Logika',
      role: 'Mage · Serangan Tinggi',
      maxHp: 100,
      atk: 38,
      def: 8,
      skillName: 'Badai Rumus',
      skillCost: 45,
      accent: '#c084fc',
      pixels: [
        0, 0, 1, 1, 0, 0,
        0, 1, 1, 1, 1, 0,
        1, 1, 1, 1, 1, 1,
        0, 1, 2, 2, 1, 0,
        0, 3, 1, 1, 3, 0,
        0, 1, 0, 0, 1, 0,
      ],
    },
    {
      id: 'penjaga',
      name: 'Penjaga Lumbung',
      role: 'Support · Pemulihan',
      maxHp: 125,
      atk: 22,
      def: 12,
      skillName: 'Panen Raya',
      skillCost: 35,
      accent: '#4ade80',
      pixels: [
        0, 1, 0, 0, 1, 0,
        1, 1, 1, 1, 1, 1,
        0, 1, 2, 2, 1, 0,
        1, 1, 1, 1, 1, 1,
        0, 1, 3, 3, 1, 0,
        0, 1, 0, 0, 1, 0,
      ],
    },
    {
      id: 'pemburu',
      name: 'Pemanah Cepat',
      role: 'Crit · Kecepatan Tinggi',
      maxHp: 110,
      atk: 32,
      def: 10,
      skillName: 'Hujan Panah',
      skillCost: 30,
      accent: '#fb923c',
      pixels: [
        0, 1, 1, 1, 1, 0,
        0, 1, 2, 2, 1, 0,
        1, 1, 1, 1, 1, 1,
        0, 0, 1, 1, 0, 0,
        0, 1, 3, 3, 1, 0,
        1, 0, 0, 0, 0, 1,
      ],
    },
  ];

  const [selectedHeroId, setSelectedHeroId] = useState('ksatria');
  const activeHero = pixelHeroes.find((h) => h.id === selectedHeroId) || pixelHeroes[0];
  const [playerHp, setPlayerHp] = useState(140);
  const [enemyHp, setEnemyHp] = useState(150);
  const enemyMaxHp = 150;
  const [energy, setEnergy] = useState(50);
  const [roundNum, setRoundNum] = useState(1);
  const [pixelScore, setPixelScore] = useState(450);
  const [playerPos, setPlayerPos] = useState(6); // index pada grid 4x4 (0..15)
  const [enemyPos, setEnemyPos] = useState(9);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [battleLogs, setBattleLogs] = useState([
    'Ronde 1 dimulai! Ksatria Baja siap beraksi di Arena Pixel.',
    'Jawab soal cepat atau tekan Serang / Skill untuk mengurangi HP Boss.',
  ]);

  const handleSelectPixelHero = (hero) => {
    setSelectedHeroId(hero.id);
    setPlayerHp(hero.maxHp);
    setEnergy(50);
    setBattleLogs((prev) => [
      `Hero diganti menjadi ${hero.name} (HP ${hero.maxHp}, ATK ${hero.atk}).`,
      ...prev.slice(0, 5),
    ]);
  };

  const handlePixelAttack = (isSkill = false) => {
    if (enemyHp <= 0 || playerHp <= 0) return;
    if (isSkill && energy < activeHero.skillCost) {
      setBattleLogs((prev) => [
        `Energi kurang! Butuh ${activeHero.skillCost} SP untuk ${activeHero.skillName}.`,
        ...prev.slice(0, 5),
      ]);
      return;
    }

    const dmg = isSkill ? Math.round(activeHero.atk * 1.65) : activeHero.atk;
    const nextEnemy = Math.max(0, enemyHp - dmg);
    const nextEnergy = isSkill
      ? energy - activeHero.skillCost
      : Math.min(100, energy + 20);

    setEnemyHp(nextEnemy);
    setEnergy(nextEnergy);
    setPixelScore((s) => s + dmg * 5);
    setPlayerPos((p) => (p + 1) % 16);

    const logs = [
      `${activeHero.name} memakai ${isSkill ? activeHero.skillName : 'Serangan Dasar'} (-${dmg} HP ke Boss)!`,
    ];

    if (nextEnemy > 0) {
      const bossDmg = Math.max(8, 22 - activeHero.def);
      const nextPlayer = Math.max(0, playerHp - bossDmg);
      setPlayerHp(nextPlayer);
      setEnemyPos((ep) => (ep + 3) % 16);
      logs.unshift(`Boss Pixel membalas (-${bossDmg} HP ke ${activeHero.name}).`);
    } else {
      logs.unshift(`Boss Pixel tumbang! Ronde ${roundNum} dimenangkan (+250 skor).`);
      setPixelScore((s) => s + 250);
    }

    setBattleLogs((prev) => [...logs, ...prev.slice(0, 4)]);
  };

  const handlePixelHeal = () => {
    if (playerHp <= 0) return;
    const healAmt = 25;
    setPlayerHp((hp) => Math.min(activeHero.maxHp, hp + healAmt));
    setEnergy((e) => Math.min(100, e + 15));
    setBattleLogs((prev) => [
      `${activeHero.name} memulihkan +${healAmt} HP dan +15 SP.`,
      ...prev.slice(0, 5),
    ]);
  };

  const handlePixelReset = () => {
    setPlayerHp(activeHero.maxHp);
    setEnemyHp(enemyMaxHp);
    setEnergy(50);
    setRoundNum((r) => r + 1);
    setPlayerPos(6);
    setEnemyPos(9);
    setQuizAnswer('');
    setBattleLogs((prev) => [
      `Arena direset ke Ronde ${roundNum + 1}. Siap bertarung!`,
      ...prev.slice(0, 5),
    ]);
  };

  const handlePixelQuizCheck = (ans) => {
    setQuizAnswer(ans);
    if (ans === 'B') {
      const bonusDmg = activeHero.atk + 15;
      setEnemyHp((hp) => Math.max(0, hp - bonusDmg));
      setEnergy((e) => Math.min(100, e + 30));
      setPixelScore((s) => s + 150);
      setBattleLogs((prev) => [
        `Jawaban benar (S10 = 110)! Serangan bonus -${bonusDmg} HP & +30 SP!`,
        ...prev.slice(0, 5),
      ]);
    } else {
      setBattleLogs((prev) => [
        `Jawaban ${ans} kurang tepat. Coba perhatikan rumus deret aritmetika (B = 110).`,
        ...prev.slice(0, 5),
      ]);
    }
  };

  const petakSawah = [
    // Baris 0
    { id: 0, badge: 'A', badgeCls: 'bg-[#c4b5fd] text-[#1e1b4b]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 1, badge: 'A', badgeCls: 'bg-[#c4b5fd] text-[#1e1b4b]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 2, badge: null, badgeCls: '', points: 200, isLumbung: false, isTarget: true, hasSprout: true },
    { id: 3, badge: 'B', badgeCls: 'bg-[#fdba74] text-[#431407]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 4, badge: 'B', badgeCls: 'bg-[#fdba74] text-[#431407]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    // Baris 1
    { id: 5, badge: 'A', badgeCls: 'bg-[#c4b5fd] text-[#1e1b4b]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 6, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: true, hasSprout: true },
    { id: 7, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 8, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 9, badge: 'B', badgeCls: 'bg-[#fdba74] text-[#431407]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    // Baris 2
    { id: 10, badge: null, badgeCls: '', points: 200, isLumbung: false, isTarget: true, hasSprout: true },
    { id: 11, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 12, badge: null, badgeCls: '', points: 500, isLumbung: true, isTarget: false, hasSprout: false },
    { id: 13, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 14, badge: null, badgeCls: '', points: 200, isLumbung: false, isTarget: false, hasSprout: false },
    // Baris 3
    { id: 15, badge: 'C', badgeCls: 'bg-[#86efac] text-[#052e16]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 16, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 17, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 18, badge: null, badgeCls: '', points: 300, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 19, badge: 'D', badgeCls: 'bg-[#f9a8d4] text-[#500724]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    // Baris 4
    { id: 20, badge: 'C', badgeCls: 'bg-[#86efac] text-[#052e16]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 21, badge: null, badgeCls: '', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 22, badge: null, badgeCls: '', points: 200, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 23, badge: 'D', badgeCls: 'bg-[#f9a8d4] text-[#500724]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
    { id: 24, badge: 'D', badgeCls: 'bg-[#f9a8d4] text-[#500724]', points: 100, isLumbung: false, isTarget: false, hasSprout: false },
  ];

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home, badgeCls: 'bg-[#dbeafe] text-[#1d4ed8]', target: 'dashboard' },
    { id: 'bank-soal', label: 'Bank soal', icon: Menu, badgeCls: 'bg-[#ffedd5] text-[#c2410c]', target: 'bank-soal-list' },
    { id: 'sesi-game', label: 'Sesi game', icon: Gamepad2, badgeCls: 'bg-[#e0e7ff] text-[#3730a3]', target: 'sesi-game-list' },
    { id: 'kelas-siswa', label: 'Kelas & siswa', icon: Users, badgeCls: 'bg-[#d1fae5] text-[#047857]', target: 'kelas-siswa' },
    { id: 'laporan', label: 'Laporan', icon: BarChart3, badgeCls: 'bg-[#fce7f3] text-[#be185d]', target: 'laporan' },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings, badgeCls: 'bg-[#fef3c7] text-[#b45309]', target: 'pengaturan' },
    { id: 'profil', label: 'Profil pengguna', icon: User, badgeCls: 'bg-[#ede9fe] text-[#6d28d9]', target: 'profil' },
  ];

  const bottomShortcuts = [
    { id: 'mobile-beranda', label: 'Mobile · Beranda siswa', icon: Smartphone, badgeCls: 'bg-[#dbeafe] text-[#1d4ed8]', target: 'mobile-beranda' },
    { id: 'bajak-sawah', label: 'Bajak sawah · Territory Grid', icon: Sprout, badgeCls: 'bg-[#d1fae5] text-[#047857]', target: 'smartboard-territory' },
    { id: 'pixel-game-arena', label: 'Game Pixel · Full Set Arena', icon: Swords, badgeCls: 'bg-[#fef08a] text-[#854d0e]', target: 'pixel-game-arena' },
    { id: 'host-speed-clash', label: 'Host Speed Clash', icon: Zap, badgeCls: 'bg-[#ffedd5] text-[#ea580c]', target: 'host-speed-clash' },
    { id: 'cover-presentasi', label: 'Cover presentasi DOLAN', icon: Presentation, badgeCls: 'bg-[#e0e7ff] text-[#4338ca]', target: 'cover-presentasi' },
  ];

  const heroGridTiles = [
    { id: 0, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 1, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 2, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 3, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 4, text: 'A', cls: 'bg-[#93c5fd] text-[#1e3a8a]' },
    { id: 5, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 6, text: 'B', cls: 'bg-[#fdba74] text-[#7c2d12]' },
    { id: 7, text: '', cls: 'bg-[#fdba74]' },
    { id: 8, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 9, text: 'star', cls: 'bg-[#2563eb] text-white' },
    { id: 10, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 11, text: '', cls: 'bg-[#fdba74]' },
    { id: 12, text: 'C', cls: 'bg-[#6ee7b7] text-[#064e3b]' },
    { id: 13, text: '', cls: 'bg-[#e2e8f0]' },
    { id: 14, text: '', cls: 'bg-[#f9a8d4]' },
    { id: 15, text: 'D', cls: 'bg-[#f472b6] text-[#831843]' },
  ];

  const handleSimpanSoal = (e) => {
    e.preventDefault();
    if (!form.teksSoal.trim()) return;
    if (editingSoalId !== null) {
      setSoalList((prev) =>
        prev.map((item) =>
          item.id === editingSoalId ? { ...item, ...form } : item
        )
      );
      setEditingSoalId(null);
    } else {
      setSoalList((prev) => [{ id: Date.now(), ...form }, ...prev]);
      setKuisList((prev) =>
        prev.map((k) => (k.id === selectedKuisId ? { ...k, count: k.count + 1 } : k))
      );
    }
    setScreen('bank-soal-list');
    setActiveNav('bank-soal');
  };

  const renderAdminSidebar = () => (
    <aside className="w-full md:w-56 bg-white border-b md:border-b-0 md:border-r border-[#e2e8f0] p-4 shrink-0 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2.5 px-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-[#2563eb] text-white grid grid-cols-2 gap-0.5 p-1.5">
            <span className="bg-white/95 rounded-[2px]" />
            <span className="bg-white/60 rounded-[2px]" />
            <span className="bg-white/60 rounded-[2px]" />
            <span className="bg-white/95 rounded-[2px]" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-extrabold text-[#0f172a]">DOLAN</div>
            <div className="text-[10px] font-medium text-[#64748b]">ASALink Arena</div>
          </div>
        </div>

        <nav className="flex md:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const aktif = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setScreen(item.target);
                }}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  aktif
                    ? 'bg-[#eef2ff] text-[#2563eb] font-semibold'
                    : 'text-[#475569] hover:bg-[#f8fafc]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${item.badgeCls}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:flex flex-col gap-1.5 pt-4 mt-4 border-t border-[#e2e8f0] text-[11px]">
        {bottomShortcuts.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <button
              key={shortcut.id}
              type="button"
              onClick={() => setScreen(shortcut.target)}
              className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-[#334155] hover:bg-[#f8fafc] text-left transition-colors cursor-pointer"
            >
              <span
                className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${shortcut.badgeCls}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="truncate font-medium">{shortcut.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setActiveNav('profil');
            setScreen('profil');
          }}
          className="mt-2 p-2.5 rounded-xl bg-[#f8fafc] hover:bg-[#eef2ff] border border-[#e2e8f0] flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-[#2dd4bf] text-slate-950 text-xs font-extrabold flex items-center justify-center shrink-0">
            {userProfile.avatarCode}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0f172a] truncate">
              {userProfile.name}
            </div>
            <div className="text-[10px] text-[#64748b] truncate">
              {userProfile.role}
            </div>
          </div>
        </button>
      </div>
    </aside>
  );

  // MENU GAME PIXEL FULL SET LENGKAP
  if (screen === 'pixel-game-arena') {
    const renderPixelSprite = (hero, sizeCls = 'w-14 h-14') => (
      <div
        className={`${sizeCls} grid grid-cols-6 gap-[2px] p-1.5 rounded bg-[#090d1a] border-2 border-[#334155] shrink-0`}
      >
        {hero.pixels.map((px, idx) => {
          let bg = 'bg-transparent';
          if (px === 1) bg = 'bg-[#f8fafc]';
          if (px === 2) bg = 'bg-[#fde047]';
          if (px === 3) bg = 'bg-[#fb7185]';
          return <span key={idx} className={`rounded-[1px] ${bg}`} />;
        })}
      </div>
    );

    return (
      <div className="min-h-screen bg-[#070b14] text-slate-100 font-mono p-4 sm:p-6">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] border-2 border-[#1e293b] rounded-xl px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setScreen('dashboard')}
                className="text-xs font-bold text-[#38bdf8] hover:underline cursor-pointer"
              >
                ← Dashboard
              </button>
              <button
                type="button"
                onClick={() => setScreen('smartboard-territory')}
                className="text-xs font-bold text-[#4ade80] hover:underline cursor-pointer"
              >
                Rebut Sawah
              </button>
              <span className="text-sm sm:text-base font-black tracking-wide text-[#fde047]">
                PIXEL ARENA FULL SET
              </span>
              <span className="bg-[#1e293b] text-[#38bdf8] px-2 py-0.5 rounded text-[10px] font-bold">
                RONDE #{roundNum}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="bg-[#1e293b] px-3 py-1 rounded text-[#fde047] font-bold">
                SKOR: {pixelScore}
              </span>
              <button
                type="button"
                onClick={handlePixelReset}
                className="inline-flex items-center gap-1 bg-[#334155] hover:bg-[#475569] text-white px-3 py-1 rounded text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Ronde
              </button>
            </div>
          </div>

          {/* Pilih Set Hero Pixel */}
          <section className="bg-[#111827] border-2 border-[#1e293b] rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#94a3b8]">
                1 · Pilih Karakter Pixel (Full Set)
              </h2>
              <span className="text-[11px] text-[#4ade80]">Aktif: {activeHero.name}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {pixelHeroes.map((hero) => {
                const aktif = hero.id === selectedHeroId;
                return (
                  <button
                    key={hero.id}
                    type="button"
                    onClick={() => handleSelectPixelHero(hero)}
                    className={`text-left p-3 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-3 ${
                      aktif
                        ? 'bg-[#172554] border-[#38bdf8]'
                        : 'bg-[#0b101d] border-[#1e293b] hover:border-[#475569]'
                    }`}
                  >
                    {renderPixelSprite(hero)}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-xs font-extrabold text-white truncate">
                        {hero.name}
                      </div>
                      <div className="text-[10px] text-[#94a3b8] truncate">{hero.role}</div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-[#fde047]">
                        <span>HP {hero.maxHp}</span>
                        <span>ATK {hero.atk}</span>
                        <span>DEF {hero.def}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Main Grid Arena + Kontrol */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Papan Arena Pixel 4x4 */}
            <section className="lg:col-span-6 bg-[#111827] border-2 border-[#1e293b] rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#38bdf8]">2 · Arena Grid Pixel 4×4</span>
                <span className="text-[11px] text-[#94a3b8]">
                  Posisi Hero #{playerPos + 1} · Boss #{enemyPos + 1}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 bg-[#070b14] p-3 rounded-xl border-2 border-[#1e293b]">
                {Array.from({ length: 16 }).map((_, idx) => {
                  const isPlayer = playerPos === idx;
                  const isEnemy = enemyPos === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPlayerPos(idx)}
                      className={`h-20 rounded-lg border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        isPlayer
                          ? 'bg-[#172554] border-[#38bdf8]'
                          : isEnemy
                          ? 'bg-[#450a0a] border-[#f87171]'
                          : 'bg-[#0f172a] border-[#1e293b] hover:border-[#334155]'
                      }`}
                    >
                      {isPlayer && (
                        <>
                          <span className="text-[10px] font-extrabold text-[#38bdf8]">
                            {activeHero.code || 'HERO'}
                          </span>
                          <span className="text-[9px] text-white">★</span>
                        </>
                      )}
                      {isEnemy && (
                        <>
                          <span className="text-[10px] font-extrabold text-[#f87171]">BOSS</span>
                          <span className="text-[9px] text-rose-200">☠</span>
                        </>
                      )}
                      {!isPlayer && !isEnemy && (
                        <span className="text-[10px] text-[#475569]">#{idx + 1}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Status HP & SP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#0b101d] border border-[#1e293b] rounded-xl p-3 space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span className="inline-flex items-center gap-1 text-[#4ade80]">
                      <Heart className="w-3.5 h-3.5" /> {activeHero.name}
                    </span>
                    <span>
                      {playerHp}/{activeHero.maxHp} HP
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-[#1e293b] rounded overflow-hidden">
                    <div
                      style={{
                        width: `${Math.max(0, Math.min(100, (playerHp / activeHero.maxHp) * 100))}%`,
                      }}
                      className="h-full bg-[#4ade80] transition-all"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#fde047] pt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="w-3 h-3" /> Energi Skill
                    </span>
                    <span>{energy}/100 SP</span>
                  </div>
                </div>

                <div className="bg-[#0b101d] border border-[#1e293b] rounded-xl p-3 space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span className="inline-flex items-center gap-1 text-[#f87171]">
                      <Flame className="w-3.5 h-3.5" /> Raja Logika (Boss)
                    </span>
                    <span>
                      {enemyHp}/{enemyMaxHp} HP
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-[#1e293b] rounded overflow-hidden">
                    <div
                      style={{
                        width: `${Math.max(0, Math.min(100, (enemyHp / enemyMaxHp) * 100))}%`,
                      }}
                      className="h-full bg-[#ef4444] transition-all"
                    />
                  </div>
                  <div className="text-[11px] text-[#94a3b8] pt-0.5">
                    Serangan balasan otomatis tiap giliran
                  </div>
                </div>
              </div>

              {/* Tombol Aksi Pixel */}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handlePixelAttack(false)}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Swords className="w-4 h-4" /> Serang
                </button>
                <button
                  type="button"
                  onClick={() => handlePixelAttack(true)}
                  className="bg-[#f97316] hover:bg-[#ea580c] text-white py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-4 h-4" /> {activeHero.skillName} ({activeHero.skillCost} SP)
                </button>
                <button
                  type="button"
                  onClick={handlePixelHeal}
                  className="bg-[#10b981] hover:bg-[#059669] text-white py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Shield className="w-4 h-4" /> Pulih (+25 HP)
                </button>
              </div>
            </section>

            {/* Panel Kanan: Kuis Energi Pixel + Log Pertarungan */}
            <div className="lg:col-span-6 space-y-4">
              <section className="bg-[#111827] border-2 border-[#1e293b] rounded-xl p-4 space-y-3">
                <div className="text-xs font-bold text-[#fde047]">
                  3 · Soal Energi Pixel (Benar = Bonus Damage +30 SP)
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Jumlah 10 suku pertama deret aritmetika 2 + 4 + 6 + ... adalah?
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { k: 'A', v: '100' },
                    { k: 'B', v: '110' },
                    { k: 'C', v: '120' },
                    { k: 'D', v: '90' },
                  ].map((opt) => (
                    <button
                      key={opt.k}
                      type="button"
                      onClick={() => handlePixelQuizCheck(opt.k)}
                      className={`p-2.5 rounded-lg border text-left font-bold cursor-pointer ${
                        quizAnswer === opt.k
                          ? opt.k === 'B'
                            ? 'bg-[#064e3b] border-[#34d399] text-white'
                            : 'bg-[#7f1d1d] border-[#f87171] text-white'
                          : 'bg-[#0b101d] border-[#1e293b] text-slate-200 hover:border-[#475569]'
                      }`}
                    >
                      {opt.k}. {opt.v}
                    </button>
                  ))}
                </div>
              </section>

              <section className="bg-[#111827] border-2 border-[#1e293b] rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-bold text-[#38bdf8]">4 · Log Pertarungan Pixel</div>
                <div className="space-y-1.5 text-xs max-h-52 overflow-y-auto">
                  {battleLogs.map((log, i) => (
                    <div
                      key={i}
                      className="bg-[#0b101d] border border-[#1e293b] rounded-lg px-3 py-2 text-slate-300"
                    >
                      &gt; {log}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TERRITORY GRID DI SMARTBOARD (Rebut Sawah — Identik Referensi)
  if (screen === 'smartboard-territory') {
    const giliran = teams[activeTeamIdx];

    const handlePanenPetak = () => {
      const idx = selectedTile ?? 6;
      const pts = petakSawah[idx]?.points || 200;
      const timAktif = teams[activeTeamIdx];
      setTeams((prev) =>
        prev.map((t, i) =>
          i === activeTeamIdx ? { ...t, tiles: t.tiles + 1, points: t.points + pts } : t
        )
      );
      setActiveTeamIdx((prev) => (prev + 1) % teams.length);
    };

    return (
      <div className="min-h-screen bg-[#09241d] text-white font-sans px-4 py-5 flex flex-col justify-center">
        <div className="max-w-[730px] w-full mx-auto space-y-2.5">
          {/* Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveNav('beranda');
                  setScreen('dashboard');
                }}
                className="text-[#4ade80] hover:underline font-semibold mr-1 cursor-pointer"
              >
                ← Beranda
              </button>
              <span className="text-sm font-bold text-white">Rebut Sawah</span>
              <span className="bg-[#143d32] text-[#6ee7b7] border border-[#245c4c] px-1.5 py-0.5 rounded text-[10px] font-semibold">
                Territory Grid
              </span>
              <span className="text-[#789e94] text-[11px]">
                Matematika · Bab 2 Fungsi · mode Arena
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="text-[#789e94]">Musim tanam 4 / 12</span>
              <span className="text-[#789e94]">
                Kode room{' '}
                <strong className="text-xs font-mono font-bold text-[#60a5fa] ml-0.5">
                  615 207
                </strong>
              </span>
            </div>
          </div>

          {/* Grid 5x5 Kotak Ringkas + Panel Kanan */}
          <div className="flex flex-col md:flex-row items-start gap-3.5">
            {/* Papan Sawah 5x5 */}
            <div className="w-[296px] sm:w-[308px] shrink-0 bg-[#6c4823] rounded-xl p-1.5 shadow-md">
              <div className="grid grid-cols-5 gap-1">
                {petakSawah.map((tile) => {
                  const terpilih = selectedTile === tile.id;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => setSelectedTile(tile.id)}
                      style={
                        tile.isLumbung
                          ? undefined
                          : {
                              backgroundImage:
                                'repeating-linear-gradient(to bottom, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 6px)',
                            }
                      }
                      className={`aspect-square rounded-[5px] border flex flex-col items-center justify-center p-0.5 cursor-pointer transition-all ${
                        tile.isLumbung
                          ? 'bg-[#e3a234] text-[#2b1a04] border-[#f2c265]'
                          : tile.isTarget
                          ? 'bg-[#256952] text-[#d1fae5] border-dashed border-[#5eead4]'
                          : 'bg-[#3f9678] text-[#ecfdf5] border-[#2d785e]'
                      } ${terpilih ? 'ring-2 ring-white' : 'hover:brightness-105'}`}
                    >
                      {tile.badge && (
                        <span
                          className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center mb-0.5 ${tile.badgeCls}`}
                        >
                          {tile.badge}
                        </span>
                      )}

                      {tile.hasSprout && (
                        <Sprout
                          strokeWidth={2}
                          className="w-3.5 h-3.5 text-[#a7f3d0] mb-0.5"
                        />
                      )}

                      {tile.isLumbung ? (
                        <div className="flex flex-col items-center leading-none gap-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            className="w-3.5 h-3.5 text-[#3b2305]"
                          >
                            <path d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
                            <path d="M9 21v-6h6v6" />
                          </svg>
                          <span className="text-[7.5px] font-bold">Lumbung</span>
                          <span className="text-[8.5px] font-extrabold">500</span>
                        </div>
                      ) : (
                        <span className="text-[9.5px] font-bold leading-none">
                          {tile.points}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel Kanan (3 Kartu Persis Gambar Referensi) */}
            <div className="flex-1 w-full flex flex-col gap-2.5">
              <div
                onClick={handlePanenPetak}
                className="bg-[#0e2d25] border border-[#19473b] rounded-xl px-4 py-3.5 space-y-0.5 cursor-pointer hover:border-[#2a6b59]"
              >
                <div className="text-[10px] font-semibold text-[#5eead4]">
                  Giliran menanam
                </div>
                <div className="text-lg font-extrabold text-[#60a5fa] leading-tight">
                  {giliran.name}
                </div>
                <div className="text-[10.5px] text-[#7ea399]">
                  Kapten memilih petak bertanda tunas, yang bersebelahan dengan sawah tim.
                </div>
              </div>

              <div className="bg-[#0c261f] border border-[#163b31] rounded-xl px-4 py-3">
                <p className="text-[10.5px] text-[#8ab0a5] leading-relaxed">
                  Ketuk petak bertanda tunas untuk membuka soal. Petak tengah adalah{' '}
                  <strong className="text-[#d1fae5] font-semibold">lumbung padi (500)</strong>: soal tersulit, panen terbesar.
                </p>
              </div>

              <div className="bg-[#0e2d25] border border-[#19473b] rounded-xl px-4 py-3.5 space-y-2 text-[11px]">
                <div className="text-[10px] font-semibold text-[#789e94]">
                  Hasil panen sementara
                </div>
                {teams.map((t) => (
                  <div
                    key={t.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${t.badgeCls}`}
                      >
                        {t.code}
                      </span>
                      <span className="font-semibold text-[#e2f1ec]">{t.name}</span>
                    </div>
                    <div className="flex items-center gap-5">
                      <span className="text-[#789e94] text-[10px]">{t.tiles} petak</span>
                      <span className="font-bold text-white w-6 text-right text-[11px]">
                        {t.points}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // COVER PRESENTASI DOLAN
  if (screen === 'cover-presentasi') {
    return (
      <div className="min-h-screen bg-[#eef2f7] text-[#0f172a] font-sans p-4 sm:p-8 flex flex-col items-center justify-center">
        <div className="w-full max-w-5xl mb-3 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setScreen('dashboard')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#2563eb] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Beranda Guru
          </button>
          <span className="text-[#64748b] font-medium">Cover presentasi DOLAN</span>
        </div>

        <div className="w-full max-w-5xl bg-[#f4f6fb] rounded-3xl border border-[#e2e8f0] shadow-xl p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5 z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2563eb] p-2 grid grid-cols-2 gap-1 shadow">
                  <span className="rounded-sm bg-[#fdba74]" />
                  <span className="rounded-sm bg-[#fde047]" />
                  <span className="rounded-sm bg-[#6ee7b7]" />
                  <span className="rounded-sm bg-[#c4b5fd]" />
                </div>
                <span className="bg-[#eff6ff] text-[#2563eb] text-[11px] font-bold px-3 py-1 rounded-full">
                  Main sambil mikir
                </span>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#0f172a]">
                  DOLAN
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#334155]">
                  Digital Olah Logika Ajar Nusantara
                </p>
                <p className="text-xs text-[#64748b] leading-relaxed pt-1">
                  Platform game edukasi berbasis kuis untuk kelas SMA/SMK. Guru menyusun soal per bab, kelas bertanding di smartboard, siswa bermain lewat HP.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setScreen('dashboard')}
                  className="w-full bg-white hover:bg-[#eff6ff] border border-[#e2e8f0] rounded-xl px-4 py-2.5 flex items-center justify-between text-xs shadow-sm cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 font-bold text-[#0f172a]">
                    <span className="w-5 h-5 rounded-full bg-[#dbeafe] text-[#1d4ed8] text-[10px] font-extrabold flex items-center justify-center">
                      1
                    </span>
                    Dashboard guru
                  </span>
                  <span className="text-[11px] text-[#64748b]">Pemrograman Web II</span>
                </button>

                <button
                  type="button"
                  onClick={() => setScreen('smartboard-territory')}
                  className="w-full bg-white hover:bg-[#eff6ff] border border-[#e2e8f0] rounded-xl px-4 py-2.5 flex items-center justify-between text-xs shadow-sm cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 font-bold text-[#0f172a]">
                    <span className="w-5 h-5 rounded-full bg-[#dbeafe] text-[#1d4ed8] text-[10px] font-extrabold flex items-center justify-center">
                      2
                    </span>
                    Arena di smartboard
                  </span>
                  <span className="text-[11px] text-[#64748b]">Pemrograman Web II</span>
                </button>

                <button
                  type="button"
                  onClick={() => setScreen('mobile-beranda')}
                  className="w-full bg-white hover:bg-[#eff6ff] border border-[#e2e8f0] rounded-xl px-4 py-2.5 flex items-center justify-between text-xs shadow-sm cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 font-bold text-[#0f172a]">
                    <span className="w-5 h-5 rounded-full bg-[#d1fae5] text-[#047857] text-[10px] font-extrabold flex items-center justify-center">
                      3
                    </span>
                    Aplikasi siswa
                  </span>
                  <span className="text-[11px] text-[#64748b]">Pemrograman Mobile</span>
                </button>
              </div>

              <div className="pt-2 flex items-center gap-2.5 text-[11px] text-[#64748b]">
                <div className="w-8 h-8 rounded border border-dashed border-[#cbd5e1] flex items-center justify-center text-[9px] font-bold">
                  UNUHA
                </div>
                <div className="leading-tight">
                  <div className="font-semibold text-[#334155]">Pendidikan Teknologi Informasi</div>
                  <div>Universitas Nurul Huda · 2026</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative flex flex-col gap-4 items-end">
              <div
                onClick={() => setScreen('smartboard-territory')}
                className="w-full max-w-md bg-[#0a241e] text-white rounded-2xl p-3.5 shadow-xl border border-[#1a473b] cursor-pointer"
              >
                <div className="flex items-center justify-between text-[10px] text-[#7da399] mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white">Rebut Sawah</span>
                    <span className="bg-[#163b31] text-[#6ee7b7] px-1.5 py-0.5 rounded text-[9px]">
                      Territory Grid
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Musim tanam 4 / 12</span>
                    <span className="text-[#60a5fa] font-mono font-bold">615 207</span>
                  </div>
                </div>
                <div className="bg-[#6d4923] p-1.5 rounded-lg">
                  <div className="grid grid-cols-5 gap-1">
                    {petakSawah.slice(0, 15).map((t) => (
                      <div
                        key={t.id}
                        style={
                          t.isLumbung
                            ? undefined
                            : {
                                backgroundImage:
                                  'repeating-linear-gradient(to bottom, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 6px)',
                              }
                        }
                        className={`h-7 rounded-[4px] border text-[9px] font-bold flex items-center justify-center ${
                          t.isLumbung
                            ? 'bg-[#e5a638] text-[#2b1a04] border-[#f3c463]'
                            : t.isTarget
                            ? 'bg-[#276c55] text-[#d1fae5] border-dashed border-[#6ee7b7]'
                            : 'bg-[#41997a] text-[#ecfdf5] border-[#2e7a60]'
                        }`}
                      >
                        {t.isLumbung ? '500' : t.badge || t.points}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-full flex items-end justify-between gap-4">
                <div
                  onClick={() => setScreen('dashboard')}
                  className="flex-1 bg-white rounded-2xl p-3.5 shadow-md border border-[#e2e8f0] cursor-pointer"
                >
                  <div className="text-xs font-extrabold text-[#0f172a]">
                    Ubah bab jadi arena kelas
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 mt-2.5 w-28">
                    {heroGridTiles.slice(0, 8).map((tile) => (
                      <div
                        key={tile.id}
                        className={`h-6 rounded text-[10px] font-bold flex items-center justify-center ${tile.cls}`}
                      >
                        {tile.text === 'star' ? '★' : tile.text}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  onClick={() => setScreen('mobile-beranda')}
                  className="w-36 bg-white rounded-2xl p-3 shadow-md border border-[#e2e8f0] cursor-pointer space-y-2"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-full bg-[#2dd4bf] text-slate-950 text-[10px] font-extrabold flex items-center justify-center">
                      RA
                    </span>
                    <div className="text-[10px] font-bold text-[#0f172a]">Hai, Rara</div>
                  </div>
                  <div className="bg-[#2563eb] text-white rounded-lg p-2">
                    <div className="text-[10px] font-bold">Speed Clash</div>
                    <div className="text-[9px] text-blue-100">Matematika · Bab 3</div>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-center text-[9px]">
                    <div className="bg-[#f8fafc] rounded p-1 font-bold">940</div>
                    <div className="bg-[#f8fafc] rounded p-1 font-bold">#2</div>
                    <div className="bg-[#f8fafc] rounded p-1 font-bold">78%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MOBILE · BERANDA SISWA
  if (screen === 'mobile-beranda') {
    return (
      <div className="min-h-screen bg-[#e2e8f0] text-[#0f172a] font-sans flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm mb-2 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setScreen('dashboard')}
            className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
          >
            ← Dashboard guru
          </button>
          <span className="text-[#475569] font-medium">Mobile · Beranda siswa</span>
        </div>

        <div className="w-full max-w-sm bg-[#f8fafc] rounded-[28px] border-4 border-[#0f172a] shadow-2xl overflow-hidden flex flex-col min-h-[680px] justify-between">
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#2dd4bf] text-slate-950 text-xs font-extrabold flex items-center justify-center">
                  RA
                </div>
                <div>
                  <div className="text-[10px] text-[#64748b]">XI IPA 2 · SMA [Nama]</div>
                  <div className="text-base font-extrabold text-[#0f172a]">Hai, Rara</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('mobile-join-room')}
                className="w-9 h-9 rounded-full bg-white border border-[#e2e8f0] flex items-center justify-center text-[#334155] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-white rounded-2xl p-4 space-y-3 shadow">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-blue-100">
                <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
                Sedang berlangsung di kelasmu
              </div>
              <div>
                <div className="text-xl font-extrabold leading-tight">Speed Clash</div>
                <div className="text-xs font-semibold text-blue-100">Matematika · Bab 3</div>
                <div className="text-[11px] text-blue-200 mt-1">
                  [Nama Guru] · 18 siswa sudah bergabung
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('mobile-join-room')}
                className="w-full bg-white hover:bg-blue-50 text-[#2563eb] font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-between cursor-pointer"
              >
                <span>Gabung sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setScreen('mobile-join-room')}
              className="w-full bg-white hover:bg-[#f1f5f9] border border-[#e2e8f0] rounded-2xl p-3.5 flex items-center justify-between text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#eef2ff] text-[#2563eb] flex items-center justify-center">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0f172a]">Punya kode room?</div>
                  <div className="text-[11px] text-[#64748b]">
                    Ketik kode atau pindai QR di smartboard
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#94a3b8]" />
            </button>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3">
                <div className="text-[10px] text-[#64748b]">Poin minggu ini</div>
                <div className="text-lg font-extrabold text-[#0f172a] my-0.5">940</div>
                <div className="text-[10px] font-semibold text-[#059669]">+20%</div>
              </div>
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3">
                <div className="text-[10px] text-[#64748b]">Peringkat kelas</div>
                <div className="text-lg font-extrabold text-[#2563eb] my-0.5">#2</div>
                <div className="text-[10px] text-[#64748b]">dari 32</div>
              </div>
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3">
                <div className="text-[10px] text-[#64748b]">Akurasi</div>
                <div className="text-lg font-extrabold text-[#0f172a] my-0.5">78%</div>
                <div className="text-[10px] font-semibold text-[#059669]">4 hari beruntun</div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#0f172a]">Latihan mandiri</span>
                <button
                  type="button"
                  onClick={() => setScreen('mobile-diskusi-tim')}
                  className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
                >
                  Semua
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2 py-1 rounded-lg bg-[#ffedd5] text-[#c2410c] text-[10px] font-bold shrink-0">
                    Bab 3
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0f172a] truncate">
                      Barisan dan deret
                    </div>
                    <div className="text-[10px] text-[#64748b]">
                      Matematika · 10 soal · lanjutkan 6/10
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('mobile-hasil-soal')}
                  className="bg-[#10b981] hover:bg-[#059669] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shrink-0 cursor-pointer"
                >
                  Main
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2 py-1 rounded-lg bg-[#e0f2fe] text-[#0369a1] text-[10px] font-bold shrink-0">
                    Bab 2
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0f172a] truncate">
                      Sistem gerak manusia
                    </div>
                    <div className="text-[10px] text-[#64748b]">Biologi · 12 soal · baru</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('mobile-diskusi-tim')}
                  className="bg-[#10b981] hover:bg-[#059669] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shrink-0 cursor-pointer"
                >
                  Main
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border-t border-[#e2e8f0] px-4 py-2.5 grid grid-cols-4 text-center text-[10px]">
            {[
              { id: 'beranda', label: 'Beranda', icon: Home, target: 'mobile-beranda' },
              { id: 'latihan', label: 'Latihan', icon: List, target: 'mobile-diskusi-tim' },
              { id: 'peringkat', label: 'Peringkat', icon: Trophy, target: 'mobile-hasil-soal' },
              { id: 'profil', label: 'Profil', icon: User, target: 'mobile-join-room' },
            ].map((tab) => {
              const Icon = tab.icon;
              const aktif = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setMobileTab(tab.id);
                    setScreen(tab.target);
                  }}
                  className={`flex flex-col items-center gap-1 cursor-pointer ${
                    aktif ? 'text-[#2563eb] font-bold' : 'text-[#64748b]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // MOBILE · JOIN ROOM
  if (screen === 'mobile-join-room') {
    return (
      <div className="min-h-screen bg-[#e2e8f0] text-white font-sans flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm mb-2 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setScreen('mobile-beranda')}
            className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
          >
            ← Beranda siswa
          </button>
          <span className="text-[#475569] font-medium">Mobile · Join room</span>
        </div>

        <div className="w-full max-w-sm bg-[#090d22] rounded-[28px] border-4 border-[#1e293b] shadow-2xl p-6 min-h-[680px] flex flex-col justify-between">
          <div className="space-y-6 pt-4">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#4f46e5] text-white text-lg font-extrabold flex items-center justify-center shadow">
                A
              </div>
              <h1 className="text-2xl font-extrabold">ASALink Arena</h1>
              <p className="text-xs text-slate-300 max-w-[220px]">
                Masukkan kode yang tampil di smartboard kelas.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] text-slate-300 mb-1.5">Kode room</label>
                <input
                  type="text"
                  value={roomCodeInput}
                  onChange={(e) => setRoomCodeInput(e.target.value)}
                  className="w-full h-14 rounded-xl bg-[#181f48] border border-white/15 text-center text-2xl font-mono font-extrabold tracking-widest text-[#fde047]"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-300 mb-1.5">Nama panggilan</label>
                <input
                  type="text"
                  placeholder="Contoh: Rara"
                  value={nicknameInput}
                  onChange={(e) => setNicknameInput(e.target.value)}
                  className="w-full h-11 rounded-xl bg-[#181f48] border border-white/15 px-3.5 text-xs text-white"
                />
              </div>

              <button
                type="button"
                onClick={() => setScreen('mobile-diskusi-tim')}
                className="w-full h-11 rounded-xl bg-[#141a3d] hover:bg-[#1c2454] border border-white/15 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-[#93c5fd]" />
                <span>Pindai QR di smartboard</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setScreen('mobile-hasil-soal')}
            className="w-full h-12 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-bold cursor-pointer"
          >
            Masuk arena
          </button>
        </div>
      </div>
    );
  }

  // MOBILE · HASIL PER SOAL
  if (screen === 'mobile-hasil-soal') {
    return (
      <div className="min-h-screen bg-[#e2e8f0] text-white font-sans flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm mb-2 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setScreen('mobile-beranda')}
            className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
          >
            ← Beranda siswa
          </button>
          <span className="text-[#475569] font-medium">Mobile · Hasil per soal</span>
        </div>

        <div className="w-full max-w-sm bg-[#090d22] rounded-[28px] border-4 border-[#1e293b] shadow-2xl p-5 min-h-[680px] flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="text-xs font-semibold text-slate-300">Soal 3 / 10</div>

            <div className="bg-[#4ade80] text-[#052e16] rounded-2xl p-6 text-center space-y-2 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-[#052e16]/10 mx-auto flex items-center justify-center">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <div className="text-3xl font-black">Benar!</div>
              <div className="text-xs font-bold">+120 poin · menjawab dalam 6 detik</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#181f48] rounded-2xl p-4">
                <div className="text-[11px] text-slate-300">Peringkat</div>
                <div className="text-2xl font-extrabold text-white mt-1">#2</div>
              </div>
              <div className="bg-[#181f48] rounded-2xl p-4">
                <div className="text-[11px] text-slate-300">Total poin</div>
                <div className="text-2xl font-extrabold text-[#fb923c] mt-1">940</div>
              </div>
            </div>

            <div className="bg-[#181f48] rounded-2xl p-4 space-y-1.5">
              <div className="text-[11px] font-semibold text-slate-300">Pembahasan</div>
              <div className="text-xs font-bold text-white font-mono">
                S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110
              </div>
            </div>
          </div>

          <div className="space-y-3 text-center">
            <p className="text-[11px] text-slate-400">
              Soal berikutnya muncul saat guru melanjutkan di smartboard.
            </p>
            <button
              type="button"
              onClick={() => setScreen('host-speed-clash')}
              className="w-full h-11 rounded-xl bg-[#181f48] hover:bg-[#222c63] border border-white/15 text-xs font-bold text-white cursor-pointer"
            >
              Kembali ke soal (simulasi)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MOBILE · DISKUSI DAN JAWAB TIM
  if (screen === 'mobile-diskusi-tim') {
    const teamOpts = [
      { key: 'A', val: '5', cls: 'bg-[#93c5fd] text-[#1e3a8a]' },
      { key: 'B', val: '6', cls: 'bg-[#fdba74] text-[#7c2d12]' },
      { key: 'C', val: '9', cls: 'bg-[#6ee7b7] text-[#064e3b]' },
      { key: 'D', val: '4', cls: 'bg-[#f9a8d4] text-[#831843]' },
    ];

    const handleVoteAndSelect = (key) => {
      setSelectedTeamOption(key);
      setTeamVotes((prev) => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
    };

    return (
      <div className="min-h-screen bg-[#e2e8f0] text-white font-sans flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm mb-2 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setScreen('mobile-beranda')}
            className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
          >
            ← Beranda siswa
          </button>
          <span className="text-[#475569] font-medium">Mobile · Diskusi dan jawab tim</span>
        </div>

        <div className="w-full max-w-sm bg-[#090d22] rounded-[28px] border-4 border-[#1e293b] shadow-2xl p-5 min-h-[680px] flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#93c5fd]">
                Tim Komering · petak 2·2 · 300 poin
              </span>
              <span className="font-extrabold text-[#fb923c]">38 dtk</span>
            </div>

            <div className="bg-[#181f48] rounded-2xl p-4">
              <p className="text-sm font-bold text-white leading-relaxed">
                Jika f(x) = x² dan g(x) = x + 1, berapakah (f ∘ g)(2)?
              </p>
            </div>

            <p className="text-[11px] text-slate-300">
              Pilih jawabanmu. Suara tim terlihat oleh semua anggota.
            </p>

            <div className="space-y-2.5">
              {teamOpts.map((opt) => {
                const terpilih = selectedTeamOption === opt.key;
                const suara = teamVotes[opt.key] ?? 0;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleVoteAndSelect(opt.key)}
                    className={`w-full rounded-xl px-3.5 py-3 flex items-center justify-between text-xs font-extrabold cursor-pointer transition-all ${
                      opt.cls
                    } ${terpilih ? 'ring-4 ring-white' : 'opacity-95 hover:opacity-100'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded bg-white/50 flex items-center justify-center font-black">
                        {opt.key}
                      </span>
                      <span className="text-sm">{opt.val}</span>
                    </div>
                    <span className="text-[11px] font-bold">{suara} suara</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#141a3d] border border-white/10 rounded-xl p-3 text-[11px] text-slate-300 leading-relaxed">
              Kapten mengirim jawaban akhir tim. Jawaban dengan suara terbanyak ditandai sebagai saran.
            </div>

            {teamSubmittedMsg && (
              <div className="bg-[#064e3b] text-[#a7f3d0] text-[11px] font-semibold px-3 py-2 rounded-xl">
                {teamSubmittedMsg}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setTeamSubmittedMsg(
                `Jawaban tim opsi ${selectedTeamOption} dikirim oleh kapten!`
              );
              setTimeout(() => setScreen('smartboard-territory'), 700);
            }}
            className="w-full h-11 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold cursor-pointer"
          >
            Kirim jawaban tim (kapten)
          </button>
        </div>
      </div>
    );
  }

  // LOADING TAMPILAN MASUK DOLAN
  if (screen === 'dolan-loading') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] text-white font-sans flex flex-col items-center justify-between p-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="w-full max-w-sm flex items-center justify-between text-[11px] text-blue-100 z-10">
          <span>ASALink Arena · Mobile & Web</span>
          <span className="bg-white/15 px-2.5 py-0.5 rounded-full font-semibold">
            Loading masuk
          </span>
        </div>

        <div className="flex flex-col items-center text-center space-y-5 z-10 max-w-xs">
          <div className="w-24 h-24 rounded-3xl bg-white p-3 grid grid-cols-2 gap-2 shadow-2xl">
            <span className="rounded-lg bg-[#fdba74]" />
            <span className="rounded-lg bg-[#2563eb] text-white flex items-center justify-center">
              <Star className="w-4 h-4 fill-current" />
            </span>
            <span className="rounded-lg bg-[#6ee7b7]" />
            <span className="rounded-lg bg-[#c4b5fd]" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-4xl font-black tracking-wider">DOLAN</h1>
            <p className="text-xs font-medium text-blue-100 leading-relaxed">
              Digital Olah Logika
              <br />
              Ajar Nusantara
            </p>
          </div>

          <span className="bg-white/20 text-white text-xs font-semibold px-5 py-2 rounded-full">
            Main sambil mikir
          </span>

          <div className="w-full space-y-2 pt-2">
            <div className="w-full h-2 bg-white/25 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-blue-100">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Menyiapkan ruang belajar... ({progress}%)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setScreen('dashboard');
              setActiveNav('beranda');
            }}
            className="text-xs font-semibold text-white underline hover:text-blue-100 cursor-pointer pt-1"
          >
            Masuk langsung ke Beranda →
          </button>
        </div>

        <div className="space-y-2 text-[11px] text-center z-10">
          <div className="w-12 h-12 rounded-lg border border-dashed border-white/50 mx-auto flex items-center justify-center text-[9px] leading-tight">
            Logo
            <br />
            UNUHA
          </div>
          <div className="text-blue-200">Dikembangkan oleh</div>
          <div className="font-semibold text-white leading-snug">
            Pendidikan Teknologi Informasi
            <br />
            Universitas Nurul Huda
          </div>
        </div>
      </div>
    );
  }

  // BANK SOAL (DAFTAR KUIS)
  if (screen === 'bank-soal-list') {
    const filteredKuis = kuisList.filter((k) => {
      const matchMapel = kuisMapelFilter === 'Semua' || k.mapel === kuisMapelFilter;
      const matchSearch =
        !kuisSearch.trim() ||
        k.title.toLowerCase().includes(kuisSearch.toLowerCase()) ||
        k.sub.toLowerCase().includes(kuisSearch.toLowerCase());
      return matchMapel && matchSearch;
    });

    const aktifKuis = kuisList.find((k) => k.id === selectedKuisId) || kuisList[0];

    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans flex flex-col md:flex-row">
        {renderAdminSidebar()}

        <main className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto w-full space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-[26px] font-bold tracking-tight text-[#0f172a]">
                Bank soal
              </h1>
              <p className="text-xs text-[#64748b] mt-0.5">
                Kuis adalah kumpulan soal per bab. Satu kuis bisa dipakai di banyak sesi game.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openTambahSoal(null)}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] text-xs font-semibold px-3.5 py-2 rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah soal
              </button>
              <button
                type="button"
                onClick={() => {
                  const newId = `K${kuisList.length + 1}`;
                  setKuisList((prev) => [
                    ...prev,
                    {
                      id: newId,
                      code: newId,
                      codeCls: 'bg-[#ede9fe] text-[#6d28d9]',
                      title: `Kuis baru · ${kuisMapelFilter === 'Semua' ? 'Matematika' : kuisMapelFilter}`,
                      sub: `${kuisMapelFilter === 'Semua' ? 'Matematika' : kuisMapelFilter} · Kelas XI`,
                      count: 4,
                      status: 'Draf',
                      c12: 50,
                      c3: 30,
                      hots: 20,
                      mapel: kuisMapelFilter === 'Semua' ? 'Matematika' : kuisMapelFilter,
                    },
                  ]);
                  setSelectedKuisId(newId);
                }}
                className="inline-flex items-center gap-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold px-3.5 py-2 rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Kuis baru
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="w-3.5 h-3.5 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari kuis atau bab..."
                value={kuisSearch}
                onChange={(e) => setKuisSearch(e.target.value)}
                className="w-full h-9 pl-8 pr-3 rounded-lg bg-white border border-[#cbd5e1] text-xs"
              />
            </div>

            {['Semua', 'Matematika', 'Biologi', 'Sejarah'].map((mp) => (
              <button
                key={mp}
                type="button"
                onClick={() => setKuisMapelFilter(mp)}
                className={`h-9 px-3.5 rounded-lg text-xs font-medium cursor-pointer ${
                  kuisMapelFilter === mp
                    ? 'bg-[#0f172a] text-white font-semibold'
                    : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]'
                }`}
              >
                {mp}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredKuis.map((k) => {
              const terpilih = k.id === aktifKuis.id;
              return (
                <div
                  key={k.id}
                  onClick={() => setSelectedKuisId(k.id)}
                  className={`bg-white rounded-2xl border p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3 cursor-pointer transition-all ${
                    terpilih ? 'border-[#2563eb] ring-2 ring-[#2563eb]/15' : 'border-[#e2e8f0]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${k.codeCls}`}
                    >
                      {k.code}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#0f172a] truncate">{k.title}</div>
                      <div className="text-[11px] text-[#64748b]">{k.sub}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#334155]">{k.count} soal</span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        k.status === 'Siap'
                          ? 'bg-[#ecfdf5] text-[#059669]'
                          : 'bg-[#f1f5f9] text-[#64748b]'
                      }`}
                    >
                      {k.status}
                    </span>
                  </div>

                  <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-[#f1f5f9]">
                    <div style={{ width: `${k.c12}%` }} className="bg-[#3b82f6]" />
                    <div style={{ width: `${k.c3}%` }} className="bg-[#10b981]" />
                    <div style={{ width: `${k.hots}%` }} className="bg-[#f97316]" />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedKuisId(k.id);
                      }}
                      className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
                    >
                      Lihat soal
                    </button>
                    <div className="flex items-center gap-2.5 text-[#64748b]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openTambahSoal(soalList[0] || null);
                        }}
                        className="hover:text-[#0f172a] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (kuisList.length > 1) {
                            const sisa = kuisList.filter((item) => item.id !== k.id);
                            setKuisList(sisa);
                            if (selectedKuisId === k.id) setSelectedKuisId(sisa[0].id);
                          }
                        }}
                        className="text-[#94a3b8] hover:text-[#dc2626] cursor-pointer"
                        aria-label="Hapus kuis"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#64748b]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#3b82f6]" /> C1–C2
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#10b981]" /> C3
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#f97316]" /> C4–C6 (HOTS)
            </span>
          </div>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-[#0f172a]">
                  Soal dalam kuis: {aktifKuis.title}
                </h2>
                <p className="text-[11px] text-[#64748b]">
                  {aktifKuis.sub} · {aktifKuis.count} soal (contoh ditampilkan sebagian)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSesiConfig((prev) => ({
                      ...prev,
                      bab: aktifKuis.title,
                      jumlahSoal: aktifKuis.count,
                    }));
                    setScreen('buat-sesi');
                  }}
                  className="bg-[#10b981] hover:bg-[#059669] text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  Pakai di sesi
                </button>
                <button
                  type="button"
                  onClick={() => openTambahSoal(null)}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  + Tambah soal ke kuis
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#e2e8f0] text-[11px] text-[#64748b]">
                    <th className="py-2 pr-3 font-semibold">No</th>
                    <th className="py-2 pr-3 font-semibold">Soal</th>
                    <th className="py-2 pr-3 font-semibold">Bloom</th>
                    <th className="py-2 pr-3 font-semibold">Tipe</th>
                    <th className="py-2 pr-3 font-semibold">Durasi</th>
                    <th className="py-2 text-right font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {soalList.map((s, idx) => (
                    <tr key={s.id}>
                      <td className="py-3 pr-3 text-[#64748b]">{idx + 1}</td>
                      <td className="py-3 pr-3 font-medium text-[#0f172a] max-w-md">
                        {s.teksSoal}
                      </td>
                      <td className="py-3 pr-3">
                        <span className="px-2 py-0.5 rounded bg-[#eef2ff] text-[#3730a3] text-[10px] font-bold">
                          {s.levelBloom}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-[#475569]">{s.tipeSoal}</td>
                      <td className="py-3 pr-3 text-[#475569]">{s.durasi} dtk</td>
                      <td className="py-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openTambahSoal(s)}
                          className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSoalList((prev) => prev.filter((item) => item.id !== s.id))
                          }
                          className="text-[#dc2626] font-semibold hover:underline cursor-pointer"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // SESI GAME (DAFTAR)
  if (screen === 'sesi-game-list') {
    const tabs = ['Semua', 'Berlangsung', 'Terjadwal', 'Selesai', 'Draf'];
    const visibleSesi = sesiDaftar.filter(
      (item) => sesiTab === 'Semua' || item.status === sesiTab
    );

    const berlangsungCount = sesiDaftar.filter((s) => s.status === 'Berlangsung').length;
    const terjadwalCount = sesiDaftar.filter((s) => s.status === 'Terjadwal').length;
    const drafCount = sesiDaftar.filter((s) => s.status === 'Draf').length;

    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans flex flex-col md:flex-row">
        {renderAdminSidebar()}

        <main className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto w-full space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-[26px] font-bold tracking-tight text-[#0f172a]">
                Sesi game
              </h1>
              <p className="text-xs text-[#64748b] mt-0.5">
                Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard saat pelajaran dimulai.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setScreen('buat-sesi')}
              className="inline-flex items-center gap-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold px-3.5 py-2 rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Buat sesi
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 flex items-center gap-3.5">
              <div className="text-2xl font-extrabold text-[#059669]">{berlangsungCount}</div>
              <div>
                <div className="text-xs font-bold text-[#0f172a]">Berlangsung</div>
                <div className="text-[11px] text-[#64748b]">Sedang dimainkan</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 flex items-center gap-3.5">
              <div className="text-2xl font-extrabold text-[#2563eb]">{terjadwalCount}</div>
              <div>
                <div className="text-xs font-bold text-[#0f172a]">Terjadwal</div>
                <div className="text-[11px] text-[#64748b]">Minggu ini</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 flex items-center gap-3.5">
              <div className="text-2xl font-extrabold text-[#d97706]">{drafCount}</div>
              <div>
                <div className="text-xs font-bold text-[#0f172a]">Draf</div>
                <div className="text-[11px] text-[#64748b]">Belum lengkap</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tabs.map((t) => {
              const count =
                t === 'Semua'
                  ? sesiDaftar.length
                  : sesiDaftar.filter((s) => s.status === t).length;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSesiTab(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                    sesiTab === t
                      ? 'bg-[#0f172a] text-white font-semibold'
                      : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]'
                  }`}
                >
                  {t} ({count})
                </button>
              );
            })}
          </div>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#e2e8f0] text-[11px] text-[#64748b]">
                  <th className="py-2.5 pr-4 font-semibold">Sesi</th>
                  <th className="py-2.5 pr-4 font-semibold">Template</th>
                  <th className="py-2.5 pr-4 font-semibold">Kelas</th>
                  <th className="py-2.5 pr-4 font-semibold">Jadwal</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {visibleSesi.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-[#0f172a]">{row.title}</div>
                      <div className="text-[11px] text-[#64748b]">{row.sub}</div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap ${row.tplCls}`}
                      >
                        {row.template}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-[#334155] whitespace-nowrap">
                      {row.kelas}
                    </td>
                    <td className="py-3.5 pr-4 text-[#475569] whitespace-nowrap">{row.jadwal}</td>
                    <td className="py-3.5 pr-4 whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          row.status === 'Berlangsung'
                            ? 'text-[#059669]'
                            : row.status === 'Terjadwal'
                            ? 'text-[#2563eb]'
                            : row.status === 'Draf'
                            ? 'text-[#d97706]'
                            : 'text-[#64748b]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (row.target === 'laporan') setActiveNav('laporan');
                          setScreen(row.target);
                        }}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer ${row.actionCls}`}
                      >
                        {row.actionLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => setScreen('buat-sesi')}
                        className="text-[11px] text-[#64748b] hover:text-[#0f172a] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSesiDaftar((prev) => [
                            ...prev,
                            { ...row, id: Date.now(), title: `${row.title} (Salinan)` },
                          ])
                        }
                        className="text-[11px] text-[#64748b] hover:text-[#0f172a] cursor-pointer"
                      >
                        Duplikat
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSesiDaftar((prev) => prev.filter((item) => item.id !== row.id))
                        }
                        className="text-[11px] text-[#dc2626] hover:underline cursor-pointer"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      </div>
    );
  }

  // KELAS & SISWA
  if (screen === 'kelas-siswa') {
    const timColors = {
      Komering: 'bg-[#dbeafe] text-[#1d4ed8]',
      Ogan: 'bg-[#ffedd5] text-[#c2410c]',
      Lematang: 'bg-[#d1fae5] text-[#047857]',
      Musi: 'bg-[#fce7f3] text-[#be185d]',
    };

    const handleAcakTim = () => {
      const pool = ['Komering', 'Ogan', 'Lematang', 'Musi'];
      setSiswaList((prev) =>
        prev.map((s, i) => ({
          ...s,
          tim: pool[(i + Math.floor(Math.random() * 3) + 1) % pool.length],
        }))
      );
    };

    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans flex flex-col md:flex-row">
        {renderAdminSidebar()}

        <main className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto w-full space-y-5">
          <div>
            <h1 className="text-[26px] font-bold tracking-tight text-[#0f172a]">
              Kelas & siswa
            </h1>
            <p className="text-xs text-[#64748b] mt-0.5">
              Siswa bergabung ke kelas dengan kode kelas. Tim default dipakai otomatis di Rebut Sawah.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <section className="lg:col-span-4 bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-[#0f172a]">Kelas saya</h2>
                <button
                  type="button"
                  onClick={handleAcakTim}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[11px] font-semibold px-2.5 py-1 rounded-md cursor-pointer"
                >
                  + Kelas
                </button>
              </div>

              <div className="space-y-2">
                {kelasList.map((k) => {
                  const aktif = selectedKelasId === k.id;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setSelectedKelasId(k.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        aktif
                          ? 'border-[#2563eb] bg-[#eff6ff]'
                          : 'border-[#e2e8f0] bg-white hover:bg-[#f8fafc]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0f172a]">{k.nama}</span>
                        <span className="text-[11px] font-semibold text-[#2563eb]">{k.jumlah}</span>
                      </div>
                      <div className="text-[11px] text-[#64748b] mt-0.5">
                        Kode bergabung: <strong className="font-mono">{k.kode}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="lg:col-span-8 bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-[#0f172a]">{selectedKelasId}</h2>
                  <p className="text-[11px] text-[#64748b]">
                    Matematika · 32 siswa · kode bergabung KLS-7Q2 (ditampilkan {siswaList.length} siswa)
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    className="px-2.5 py-1 rounded-md border border-[#cbd5e1] text-[11px] font-medium text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
                  >
                    Edit kelas
                  </button>
                  <button
                    type="button"
                    className="px-2.5 py-1 rounded-md border border-[#cbd5e1] text-[11px] font-medium text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
                  >
                    Impor CSV
                  </button>
                  <button
                    type="button"
                    onClick={handleAcakTim}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#cbd5e1] text-[11px] font-medium text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
                  >
                    <Shuffle className="w-3 h-3" /> Bagi tim acak
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSiswaList((prev) => [
                        ...prev,
                        {
                          no: prev.length + 1,
                          nama: `Siswa Baru ${prev.length + 1}`,
                          nis: `2026104${prev.length}`,
                          tim: 'Komering',
                          status: 'Aktif',
                        },
                      ])
                    }
                    className="px-2.5 py-1 rounded-md bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[11px] font-semibold cursor-pointer"
                  >
                    + Tambah siswa
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#e2e8f0] text-[11px] text-[#64748b]">
                      <th className="py-2 pr-3 font-semibold">No</th>
                      <th className="py-2 pr-3 font-semibold">Nama</th>
                      <th className="py-2 pr-3 font-semibold">NIS</th>
                      <th className="py-2 pr-3 font-semibold">Tim default</th>
                      <th className="py-2 pr-3 font-semibold">Akun</th>
                      <th className="py-2 text-right font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {siswaList.map((s) => (
                      <tr key={s.nis}>
                        <td className="py-2.5 pr-3 text-[#64748b]">{s.no}</td>
                        <td className="py-2.5 pr-3 font-semibold text-[#0f172a]">{s.nama}</td>
                        <td className="py-2.5 pr-3 font-mono text-[11px] text-[#475569]">{s.nis}</td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              timColors[s.tim] || 'bg-[#f1f5f9] text-[#334155]'
                            }`}
                          >
                            {s.tim}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`text-[11px] font-semibold ${
                              s.status === 'Aktif' ? 'text-[#059669]' : 'text-[#94a3b8]'
                            }`}
                          >
                            {s.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right space-x-2">
                          <button
                            type="button"
                            onClick={handleAcakTim}
                            className="text-[#2563eb] hover:underline text-[11px] font-medium cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSiswaList((prev) => prev.filter((item) => item.nis !== s.nis))
                            }
                            className="text-[#dc2626] hover:underline text-[11px] font-medium cursor-pointer"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  // LAPORAN
  if (screen === 'laporan') {
    const bloomBars = [
      { level: 'C1', pct: 88, cls: 'bg-[#2563eb]' },
      { level: 'C2', pct: 79, cls: 'bg-[#2563eb]' },
      { level: 'C3', pct: 64, cls: 'bg-[#2563eb]' },
      { level: 'C4', pct: 48, cls: 'bg-[#f97316]' },
      { level: 'C5', pct: 35, cls: 'bg-[#f97316]' },
    ];

    const siswaPerluPerhatian = [
      {
        code: 'BP',
        codeCls: 'bg-[#fee2e2] text-[#b91c1c]',
        nama: 'Bagas Pratama',
        catatan: 'Akurasi C3 rendah, sering menjawab di 2 detik pertama',
        skor: '48',
      },
      {
        code: 'IP',
        codeCls: 'bg-[#fef3c7] text-[#b45309]',
        nama: 'Intan Permata',
        catatan: 'Tidak ikut 3 sesi terakhir',
        skor: '—',
      },
      {
        code: 'FR',
        codeCls: 'bg-[#ffedd5] text-[#c2410c]',
        nama: 'Fajar Ramadhan',
        catatan: 'Skor turun 18 poin dalam 2 minggu',
        skor: '55',
      },
      {
        code: 'RM',
        codeCls: 'bg-[#e0e7ff] text-[#3730a3]',
        nama: 'Rizky Maulana',
        catatan: 'Benar di C1–C2, hampir selalu salah di C4',
        skor: '58',
      },
    ];

    const soalSulit = [
      {
        soal: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
        bloom: 'C4',
        benar: '31%',
        pengecoh: 'Jawaban 20 minggu (lupa nilai awal)',
      },
      {
        soal: 'Model mana yang cocok untuk pertumbuhan bakteri: aritmetika atau geometri?',
        bloom: 'C5',
        benar: '35%',
        pengecoh: 'Aritmetika',
      },
      {
        soal: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
        bloom: 'C3',
        benar: '52%',
        pengecoh: '100 (lupa suku pertama)',
      },
    ];

    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans flex flex-col md:flex-row">
        {renderAdminSidebar()}

        <main className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto w-full space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-[26px] font-bold tracking-tight text-[#0f172a]">
                Laporan
              </h1>
              <p className="text-xs text-[#64748b] mt-0.5">
                Capaian kelas per level Bloom, dari semua sesi yang sudah selesai.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setLaporanNotice(`Diekspor ke Excel (${lapKelas} · ${lapPeriode})`)
                }
                className="inline-flex items-center gap-1.5 bg-white hover:bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Ekspor Excel
              </button>
              <button
                type="button"
                onClick={() =>
                  setLaporanNotice(`Diekspor ke PDF (${lapKelas} · ${lapPeriode})`)
                }
                className="inline-flex items-center gap-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer"
              >
                Ekspor PDF
              </button>
            </div>
          </div>

          {laporanNotice && (
            <div className="bg-[#ecfdf5] border border-[#a7f3d0] text-[#065f46] text-xs font-semibold px-4 py-2.5 rounded-xl">
              {laporanNotice}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-[#64748b] mb-1">Kelas</label>
              <select
                value={lapKelas}
                onChange={(e) => setLapKelas(e.target.value)}
                className="h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
              >
                <option value="XI IPA 2">XI IPA 2</option>
                <option value="XI IPA 1">XI IPA 1</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-[#64748b] mb-1">Kuis</label>
              <select
                value={lapKuis}
                onChange={(e) => setLapKuis(e.target.value)}
                className="h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
              >
                <option value="Semua kuis">Semua kuis</option>
                <option value="Bab 3 · Barisan dan deret">Bab 3 · Barisan dan deret</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-[#64748b] mb-1">Periode</label>
              <select
                value={lapPeriode}
                onChange={(e) => setLapPeriode(e.target.value)}
                className="h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
              >
                <option value="November 2026">November 2026</option>
                <option value="Oktober 2026">Oktober 2026</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4">
              <div className="text-[11px] text-[#64748b]">Sesi dimainkan</div>
              <div className="text-2xl font-extrabold text-[#0f172a] my-1">12</div>
              <div className="text-[11px] text-[#64748b]">4 sesi per minggu</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4">
              <div className="text-[11px] text-[#64748b]">Rata-rata skor</div>
              <div className="text-2xl font-extrabold text-[#0f172a] my-1">71</div>
              <div className="text-[11px] text-[#059669] font-semibold">+6 dari Oktober</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4">
              <div className="text-[11px] text-[#64748b]">Partisipasi</div>
              <div className="text-2xl font-extrabold text-[#0f172a] my-1">94%</div>
              <div className="text-[11px] text-[#64748b]">30 dari 32 siswa aktif</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4">
              <div className="text-[11px] text-[#64748b]">Akurasi soal HOTS</div>
              <div className="text-2xl font-extrabold text-[#0f172a] my-1">44%</div>
              <div className="text-[11px] text-[#d97706] font-semibold">Di bawah target 60%</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <section className="lg:col-span-7 bg-white rounded-2xl border border-[#e2e8f0] p-5 space-y-4">
              <div>
                <h2 className="text-sm font-bold text-[#0f172a]">
                  Akurasi turun tajam mulai level C4
                </h2>
                <p className="text-[11px] text-[#64748b]">
                  Persentase jawaban benar per level Bloom, {lapKelas}, {lapPeriode}
                </p>
              </div>

              <div className="h-44 flex items-end justify-around gap-4 pt-6 px-2 border-b border-[#e2e8f0]">
                {bloomBars.map((b) => (
                  <div key={b.level} className="flex flex-col items-center flex-1 h-full justify-end">
                    <span className="text-[11px] font-bold text-[#0f172a] mb-1">{b.pct}%</span>
                    <div
                      style={{ height: `${b.pct}%` }}
                      className={`w-full max-w-[44px] rounded-t-lg ${b.cls}`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-around text-xs font-semibold text-[#475569]">
                {bloomBars.map((b) => (
                  <span key={b.level}>{b.level}</span>
                ))}
              </div>

              <p className="text-[11px] text-[#475569] bg-[#f8fafc] p-3 rounded-xl">
                <strong className="text-[#0f172a]">Saran:</strong> tambah 2–3 soal C4 per sesi, dan pakai Rebut Sawah supaya soal analisis dikerjakan berdiskusi.
              </p>
            </section>

            <section className="lg:col-span-5 bg-white rounded-2xl border border-[#e2e8f0] p-5 space-y-3.5">
              <h2 className="text-sm font-bold text-[#0f172a]">Siswa perlu perhatian</h2>
              {siswaPerluPerhatian.map((sp) => (
                <div key={sp.nama} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg text-[11px] font-bold flex items-center justify-center shrink-0 ${sp.codeCls}`}
                    >
                      {sp.code}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0f172a]">{sp.nama}</div>
                      <div className="text-[11px] text-[#64748b] leading-snug">{sp.catatan}</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#dc2626] shrink-0">{sp.skor}</span>
                </div>
              ))}
            </section>
          </div>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 space-y-3 overflow-x-auto">
            <h2 className="text-sm font-bold text-[#0f172a]">Soal paling sulit</h2>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#e2e8f0] text-[11px] text-[#64748b]">
                  <th className="py-2 pr-3 font-semibold">Soal</th>
                  <th className="py-2 pr-3 font-semibold">Bloom</th>
                  <th className="py-2 pr-3 font-semibold">Benar</th>
                  <th className="py-2 pr-3 font-semibold">Pengecoh terbanyak</th>
                  <th className="py-2 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {soalSulit.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-3 pr-3 font-medium text-[#0f172a]">{item.soal}</td>
                    <td className="py-3 pr-3">
                      <span className="px-2 py-0.5 rounded bg-[#ffedd5] text-[#c2410c] text-[10px] font-bold">
                        {item.bloom}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-bold text-[#dc2626]">{item.benar}</td>
                    <td className="py-3 pr-3 text-[#475569]">{item.pengecoh}</td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openTambahSoal(soalList[3] || null)}
                        className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
                      >
                        Tinjau soal
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      </div>
    );
  }

  // PENGATURAN
  if (screen === 'pengaturan') {
    const ToggleSwitch = ({ checked, onToggle }) => (
      <button
        type="button"
        onClick={onToggle}
        className={`w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
          checked ? 'bg-[#2563eb]' : 'bg-[#cbd5e1]'
        }`}
      >
        <span
          className={`block w-4 h-4 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    );

    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans flex flex-col md:flex-row">
        {renderAdminSidebar()}

        <main className="flex-1 p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-5">
          <h1 className="text-[26px] font-bold tracking-tight text-[#0f172a]">
            Pengaturan
          </h1>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
            <h2 className="text-sm font-bold text-[#0f172a]">Profil guru</h2>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#2dd4bf] text-slate-950 text-sm font-extrabold flex items-center justify-center">
                {userProfile.avatarCode}
              </div>
              <button
                type="button"
                onClick={() => setScreen('profil')}
                className="px-3 py-1.5 rounded-lg border border-[#cbd5e1] text-xs font-semibold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
              >
                Ganti foto
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Nama lengkap
                </label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#cbd5e1] px-3 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={userProfile.email}
                  onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#cbd5e1] px-3 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Mapel utama
                </label>
                <input
                  type="text"
                  value={userProfile.role}
                  onChange={(e) => setUserProfile({ ...userProfile, role: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#cbd5e1] px-3 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Sekolah
                </label>
                <input
                  type="text"
                  value={userProfile.school}
                  onChange={(e) => setUserProfile({ ...userProfile, school: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#cbd5e1] px-3 text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setScreen('dashboard');
                  setActiveNav('beranda');
                }}
                className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
              >
                Simpan profil
              </button>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0f172a]">Smartboard terhubung</h2>
              <button
                type="button"
                onClick={() => setScreen('login-smartboard')}
                className="bg-[#10b981] hover:bg-[#059669] text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Hubungkan smartboard
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl border border-[#e2e8f0]">
              <div className="flex items-center gap-3">
                <Monitor className="w-4 h-4 text-[#2563eb]" />
                <div>
                  <div className="text-xs font-bold text-[#0f172a]">Smartboard ruang XI IPA 2</div>
                  <div className="text-[11px] text-[#64748b]">
                    {prefGame.smartboardKelasAktif
                      ? 'Aktif sekarang · terhubung 07.31'
                      : 'Terputus'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPrefGame((p) => ({ ...p, smartboardKelasAktif: !p.smartboardKelasAktif }))
                }
                className="px-3 py-1 rounded-lg border border-[#cbd5e1] text-[11px] font-semibold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
              >
                {prefGame.smartboardKelasAktif ? 'Putuskan' : 'Hubungkan'}
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl border border-[#e2e8f0]">
              <div className="flex items-center gap-3">
                <Monitor className="w-4 h-4 text-[#64748b]" />
                <div>
                  <div className="text-xs font-bold text-[#0f172a]">Smartboard laboratorium</div>
                  <div className="text-[11px] text-[#64748b]">
                    {prefGame.smartboardLabAktif
                      ? 'Terakhir dipakai Jumat 28 Nov'
                      : 'Terputus'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPrefGame((p) => ({ ...p, smartboardLabAktif: !p.smartboardLabAktif }))
                }
                className="px-3 py-1 rounded-lg border border-[#cbd5e1] text-[11px] font-semibold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
              >
                {prefGame.smartboardLabAktif ? 'Putuskan' : 'Hubungkan'}
              </button>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
            <h2 className="text-sm font-bold text-[#0f172a]">Preferensi game</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Durasi default per soal
                </label>
                <select
                  value={prefGame.durasiDefault}
                  onChange={(e) => setPrefGame({ ...prefGame, durasiDefault: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                >
                  <option value="20 detik">20 detik</option>
                  <option value="30 detik">30 detik</option>
                  <option value="45 detik">45 detik</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Mode default
                </label>
                <select
                  value={prefGame.modeDefault}
                  onChange={(e) => setPrefGame({ ...prefGame, modeDefault: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                >
                  <option value="Latihan (semua main sampai akhir)">
                    Latihan (semua main sampai akhir)
                  </option>
                  <option value="Arena (eliminasi + revival)">Arena (eliminasi + revival)</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-[#f1f5f9] text-xs">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-[#0f172a]">Tampilkan pembahasan</div>
                  <div className="text-[11px] text-[#64748b]">
                    Pembahasan muncul di HP siswa setelah jawaban dibuka
                  </div>
                </div>
                <ToggleSwitch
                  checked={prefGame.tampilkanPembahasan}
                  onToggle={() =>
                    setPrefGame((p) => ({ ...p, tampilkanPembahasan: !p.tampilkanPembahasan }))
                  }
                />
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-[#0f172a]">Efek suara di smartboard</div>
                  <div className="text-[11px] text-[#64748b]">
                    Bunyi saat timer habis dan saat petak direbut
                  </div>
                </div>
                <ToggleSwitch
                  checked={prefGame.efekSuara}
                  onToggle={() => setPrefGame((p) => ({ ...p, efekSuara: !p.efekSuara }))}
                />
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-[#0f172a]">Acak urutan opsi jawaban</div>
                  <div className="text-[11px] text-[#64748b]">
                    Mengurangi siswa saling menyontek pilihan huruf
                  </div>
                </div>
                <ToggleSwitch
                  checked={prefGame.acakOpsi}
                  onToggle={() => setPrefGame((p) => ({ ...p, acakOpsi: !p.acakOpsi }))}
                />
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
            <h2 className="text-sm font-bold text-[#0f172a]">Keamanan dan notifikasi</h2>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#0f172a]">
                  Keluar otomatis di smartboard
                </div>
                <select
                  value={prefGame.keluarOtomatis}
                  onChange={(e) => setPrefGame({ ...prefGame, keluarOtomatis: e.target.value })}
                  className="mt-1 h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                >
                  <option value="30 menit tidak aktif">30 menit tidak aktif</option>
                  <option value="15 menit tidak aktif">15 menit tidak aktif</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => setScreen('login-smartboard')}
                className="px-3.5 py-2 rounded-lg border border-[#cbd5e1] text-xs font-semibold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
              >
                Ganti kata sandi
              </button>
            </div>

            <div className="divide-y divide-[#f1f5f9] text-xs">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-[#0f172a]">Pengingat sebelum sesi terjadwal</div>
                  <div className="text-[11px] text-[#64748b]">
                    Notifikasi 10 menit sebelum sesi dimulai
                  </div>
                </div>
                <ToggleSwitch
                  checked={prefGame.pengingatJadwal}
                  onToggle={() =>
                    setPrefGame((p) => ({ ...p, pengingatJadwal: !p.pengingatJadwal }))
                  }
                />
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-[#0f172a]">Ringkasan mingguan lewat email</div>
                  <div className="text-[11px] text-[#64748b]">
                    Rekap capaian kelas setiap Senin pagi
                  </div>
                </div>
                <ToggleSwitch
                  checked={prefGame.ringkasanEmail}
                  onToggle={() =>
                    setPrefGame((p) => ({ ...p, ringkasanEmail: !p.ringkasanEmail }))
                  }
                />
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[#0f172a]">Data dan privasi</h2>
              <p className="text-[11px] text-[#64748b]">
                Data siswa adalah data anak di bawah umur. Simpan seperlunya, sesuai UU Pelindungan Data Pribadi.
              </p>
            </div>

            <div className="py-2 flex items-center justify-between gap-4 text-xs">
              <div>
                <div className="font-semibold text-[#0f172a]">
                  Hapus data siswa di akhir tahun ajaran
                </div>
                <div className="text-[11px] text-[#64748b]">
                  Nama dan jawaban siswa dihapus; rekap kelas anonim tetap disimpan
                </div>
              </div>
              <ToggleSwitch
                checked={prefGame.hapusDataAkhirTahun}
                onToggle={() =>
                  setPrefGame((p) => ({
                    ...p,
                    hapusDataAkhirTahun: !p.hapusDataAkhirTahun,
                  }))
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveNav('laporan');
                  setScreen('laporan');
                }}
                className="px-3.5 py-2 rounded-lg border border-[#cbd5e1] text-xs font-semibold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
              >
                Ekspor data kelas
              </button>
              <button
                type="button"
                onClick={() => setScreen('dolan-loading')}
                className="px-3.5 py-2 rounded-lg bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-semibold cursor-pointer"
              >
                Hapus akun
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // MENU PENGGUNA / PROFIL
  if (screen === 'profil') {
    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans py-6 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-5">
          <button
            type="button"
            onClick={() => {
              setScreen('dashboard');
              setActiveNav('beranda');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563eb] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke beranda
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-[28px] font-bold tracking-tight text-[#0f172a]">
              Profil & akun pengguna
            </h1>
            <button
              type="button"
              onClick={() => setScreen('dolan-loading')}
              className="text-xs font-semibold bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-4 py-2 rounded-xl cursor-pointer"
            >
              Putar ulang loading DOLAN
            </button>
          </div>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col sm:flex-row items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-[#2dd4bf] text-slate-950 text-xl font-extrabold flex items-center justify-center shrink-0">
              {userProfile.avatarCode}
            </div>
            <div className="text-center sm:text-left space-y-1 flex-1">
              <div className="text-lg font-bold text-[#0f172a]">{userProfile.name}</div>
              <div className="text-xs font-medium text-[#2563eb]">{userProfile.role}</div>
              <div className="text-xs text-[#64748b]">{userProfile.school}</div>
            </div>
            <button
              type="button"
              onClick={() => setScreen('login-smartboard')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl border border-[#cbd5e1] text-[#0f172a] hover:bg-[#f8fafc] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Masuk / Ganti akun smartboard
            </button>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
            <h2 className="text-sm font-bold text-[#0f172a]">Pengaturan pengguna</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Nama lengkap
                </label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    const initials =
                      val
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((w) => w[0].toUpperCase())
                        .join('') || 'RZ';
                    setUserProfile({ ...userProfile, name: val, avatarCode: initials });
                  }}
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Peran / Mata pelajaran
                </label>
                <input
                  type="text"
                  value={userProfile.role}
                  onChange={(e) => setUserProfile({ ...userProfile, role: e.target.value })}
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Email pengguna
                </label>
                <input
                  type="email"
                  value={userProfile.email}
                  onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Kelas binaan aktif
                </label>
                <input
                  type="text"
                  value={userProfile.activeClass}
                  onChange={(e) =>
                    setUserProfile({ ...userProfile, activeClass: e.target.value })
                  }
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  setScreen('dashboard');
                  setActiveNav('beranda');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#3b28cc] hover:bg-[#3120b0] text-xs font-semibold text-white cursor-pointer"
              >
                Simpan profil
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // TAMBAH / EDIT SOAL
  if (screen === 'tambah-soal') {
    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans py-6 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-5">
          <button
            type="button"
            onClick={() => {
              setEditingSoalId(null);
              setScreen('bank-soal-list');
              setActiveNav('bank-soal');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563eb] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke bank soal
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-[28px] font-bold tracking-tight text-[#0f172a]">
              {editingSoalId !== null ? 'Edit soal' : 'Tambah soal'}
            </h1>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748b] bg-white border border-[#e2e8f0] px-3.5 py-2 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <Sparkles className="w-3.5 h-3.5 text-[#64748b]" />
              Generator AI · semester depan
            </span>
          </div>

          <form onSubmit={handleSimpanSoal} className="space-y-5">
            <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <h2 className="text-sm font-bold text-[#0f172a] mb-4">Identitas soal</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                    Mapel
                  </label>
                  <select
                    value={form.mapel}
                    onChange={(e) => setForm({ ...form, mapel: e.target.value })}
                    className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                  >
                    <option value="Matematika">Matematika</option>
                    <option value="Biologi">Biologi</option>
                    <option value="Sejarah">Sejarah</option>
                    <option value="Fisika">Fisika</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                    Bab
                  </label>
                  <select
                    value={form.bab}
                    onChange={(e) => setForm({ ...form, bab: e.target.value })}
                    className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                  >
                    <option value="Bab 3 · Barisan dan deret">Bab 3 · Barisan dan deret</option>
                    <option value="Bab 2 · Fungsi">Bab 2 · Fungsi</option>
                    <option value="Bab 1 · Eksponen dan logaritma">
                      Bab 1 · Eksponen dan logaritma
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                    Tipe soal
                  </label>
                  <select
                    value={form.tipeSoal}
                    onChange={(e) => setForm({ ...form, tipeSoal: e.target.value })}
                    className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                  >
                    <option value="Pilihan ganda">Pilihan ganda</option>
                    <option value="Benar/salah">Benar/salah</option>
                    <option value="Isian singkat">Isian singkat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                    Level Bloom
                  </label>
                  <select
                    value={form.levelBloom}
                    onChange={(e) =>
                      setForm({ ...form, levelBloom: e.target.value, bloomLabel: e.target.value })
                    }
                    className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                  >
                    <option value="C3">C3 · Menerapkan</option>
                    <option value="C1">C1 · Mengingat</option>
                    <option value="C2">C2 · Memahami</option>
                    <option value="C4">C4 · Menganalisis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                    Kesulitan
                  </label>
                  <select
                    value={form.kesulitan}
                    onChange={(e) => setForm({ ...form, kesulitan: e.target.value })}
                    className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                    Durasi (detik)
                  </label>
                  <input
                    type="number"
                    value={form.durasi}
                    onChange={(e) => setForm({ ...form, durasi: Number(e.target.value) || 30 })}
                    className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-5">
              <h2 className="text-sm font-bold text-[#0f172a]">Isi soal</h2>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Teks soal
                </label>
                <textarea
                  rows={3}
                  value={form.teksSoal}
                  onChange={(e) => setForm({ ...form, teksSoal: e.target.value })}
                  className="w-full rounded-xl border border-[#cbd5e1] bg-white p-3.5 text-xs leading-relaxed"
                />
              </div>

              <div className="space-y-2.5">
                <label className="block text-[11px] font-semibold text-[#334155]">
                  Opsi jawaban — pilih satu sebagai kunci
                </label>

                {['A', 'B', 'C', 'D'].map((huruf) => {
                  const aktif = form.kunciJawaban === huruf;
                  return (
                    <div key={huruf} className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, kunciJawaban: huruf })}
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 cursor-pointer ${
                          aktif ? 'border-[#3b28cc]' : 'border-[#94a3b8] bg-white'
                        }`}
                      >
                        {aktif && <span className="w-2 h-2 rounded-full bg-[#3b28cc]" />}
                      </button>

                      <span className="w-7 h-7 rounded-md bg-[#eef2ff] text-[#3730a3] text-xs font-bold flex items-center justify-center shrink-0">
                        {huruf}
                      </span>

                      <input
                        type="text"
                        value={form.opsi[huruf]}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            opsi: { ...form.opsi, [huruf]: e.target.value },
                          })
                        }
                        className="flex-1 h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                      />
                    </div>
                  );
                })}
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Pembahasan (tampil setelah jawaban dibuka)
                </label>
                <textarea
                  rows={2}
                  value={form.pembahasan}
                  onChange={(e) => setForm({ ...form, pembahasan: e.target.value })}
                  className="w-full rounded-xl border border-[#cbd5e1] bg-white p-3.5 text-xs"
                />
              </div>
            </section>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setEditingSoalId(null);
                  setScreen('bank-soal-list');
                  setActiveNav('bank-soal');
                }}
                className="px-5 py-2.5 rounded-xl bg-white border border-[#cbd5e1] text-xs font-semibold text-[#0f172a] hover:bg-[#f8fafc] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#3b28cc] hover:bg-[#3120b0] text-xs font-semibold text-white cursor-pointer"
              >
                Simpan soal
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // BUAT / EDIT SESI GAME
  if (screen === 'buat-sesi') {
    const templates = [
      {
        id: 'Speed Clash',
        title: 'Speed Clash',
        badge: 'MVP',
        badgeCls: 'bg-[#eef2ff] text-[#3730a3]',
        desc: 'Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.',
        meta: 'C1–C2 · individu',
      },
      {
        id: 'Territory Grid',
        title: 'Territory Grid',
        badge: 'Bonus',
        badgeCls: 'bg-[#dbeafe] text-[#1d4ed8]',
        desc: 'Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.',
        meta: 'C2–C3 · tim',
      },
      {
        id: 'Coin Wager',
        title: 'Coin Wager',
        badge: 'Semester depan',
        badgeCls: 'bg-[#f1f5f9] text-[#64748b]',
        desc: 'Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.',
        meta: 'C4–C5 · metakognisi',
      },
    ];

    return (
      <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans py-6 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-5">
          <button
            type="button"
            onClick={() => {
              setScreen('sesi-game-list');
              setActiveNav('sesi-game');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563eb] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke sesi game
          </button>

          <h1 className="text-[28px] font-bold tracking-tight text-[#0f172a]">
            Buat sesi game
          </h1>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <h2 className="text-sm font-bold text-[#0f172a] mb-4">1 · Pilih materi</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Kelas
                </label>
                <select
                  value={sesiConfig.kelas}
                  onChange={(e) => setSesiConfig({ ...sesiConfig, kelas: e.target.value })}
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                >
                  <option value="XI IPA 2">XI IPA 2</option>
                  <option value="XI IPA 1">XI IPA 1</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Bab
                </label>
                <select
                  value={sesiConfig.bab}
                  onChange={(e) => setSesiConfig({ ...sesiConfig, bab: e.target.value })}
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                >
                  <option value="Bab 3 · Barisan dan deret">Bab 3 · Barisan dan deret</option>
                  <option value="Bab 2 · Fungsi">Bab 2 · Fungsi</option>
                  <option value="Bab 1 · Eksponen dan logaritma">
                    Bab 1 · Eksponen dan logaritma
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1.5">
                  Jumlah soal
                </label>
                <input
                  type="number"
                  value={sesiConfig.jumlahSoal}
                  onChange={(e) =>
                    setSesiConfig({ ...sesiConfig, jumlahSoal: Number(e.target.value) || 10 })
                  }
                  className="w-full h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs"
                />
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <h2 className="text-sm font-bold text-[#0f172a] mb-4">
              2 · Pilih template game
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {templates.map((tpl) => {
                const selected = sesiConfig.template === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSesiConfig({ ...sesiConfig, template: tpl.id })}
                    className={`text-left rounded-xl border p-4 flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#3b28cc] ring-2 ring-[#3b28cc]/15 bg-white'
                        : 'border-[#e2e8f0] bg-white hover:border-[#cbd5e1]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-base font-bold text-[#0f172a] leading-snug">
                          {tpl.title}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${tpl.badgeCls}`}
                        >
                          {tpl.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">{tpl.desc}</p>
                    </div>
                    <div className="text-xs font-bold text-[#1e1b4b]">{tpl.meta}</div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3">
            <h2 className="text-sm font-bold text-[#0f172a]">3 · Mode permainan</h2>

            <div className="flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={() => setSesiConfig({ ...sesiConfig, mode: 'Latihan' })}
                className={`px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  sesiConfig.mode === 'Latihan'
                    ? 'bg-[#3b28cc] text-white'
                    : 'bg-white border border-[#cbd5e1] text-[#0f172a]'
                }`}
              >
                Latihan · semua siswa main sampai akhir
              </button>

              <button
                type="button"
                onClick={() => setSesiConfig({ ...sesiConfig, mode: 'Arena' })}
                className={`px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  sesiConfig.mode === 'Arena'
                    ? 'bg-[#3b28cc] text-white'
                    : 'bg-white border border-[#cbd5e1] text-[#0f172a]'
                }`}
              >
                Arena · eliminasi + revival
              </button>
            </div>
          </section>

          <section className="bg-[#0b1021] text-white rounded-2xl p-6 space-y-4">
            <div className="text-xs font-medium text-slate-200">
              Siap: {sesiConfig.template} · mode {sesiConfig.mode} · {sesiConfig.jumlahSoal} soal Bab 3
            </div>
            <button
              type="button"
              onClick={() => {
                const tplName =
                  sesiConfig.template === 'Territory Grid' ? 'Rebut Sawah' : sesiConfig.template;
                setSesiDaftar((prev) => [
                  {
                    id: Date.now(),
                    title: `Sesi ${sesiConfig.bab.split('·')[0].trim()}`,
                    sub: `${sesiConfig.bab} · mode ${sesiConfig.mode}`,
                    template: tplName,
                    tplCls:
                      tplName === 'Rebut Sawah'
                        ? 'bg-[#dcfce7] text-[#15803d]'
                        : 'bg-[#ffedd5] text-[#c2410c]',
                    kelas: sesiConfig.kelas,
                    jadwal: 'Hari ini, sekarang',
                    status: 'Berlangsung',
                    actionLabel: 'Buka di smartboard',
                    actionCls: 'bg-[#10b981] hover:bg-[#059669] text-white',
                    target:
                      sesiConfig.template === 'Territory Grid'
                        ? 'smartboard-territory'
                        : 'host-speed-clash',
                  },
                  ...prev,
                ]);
                setScreen(
                  sesiConfig.template === 'Territory Grid'
                    ? 'smartboard-territory'
                    : 'host-speed-clash'
                );
              }}
              className="bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold px-5 py-3 rounded-lg cursor-pointer"
            >
              Tampilkan di smartboard
            </button>
          </section>
        </div>
      </div>
    );
  }

  // LOGIN SMARTBOARD
  if (screen === 'login-smartboard') {
    return (
      <div className="min-h-screen bg-[#090d22] text-white font-sans flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-[#2563eb] text-white text-xs font-bold flex items-center justify-center">
              A
            </div>
            <span className="text-sm font-bold">ASALink Arena</span>
          </div>
          <div className="text-xs text-slate-400">Smartboard · [Nama Ruang Kelas]</div>
        </header>

        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 flex flex-col justify-center">
          <h1 className="text-2xl font-bold mb-6">Masuk sebagai guru</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#181e46] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5">
              <div className="w-32 h-32 bg-white rounded-xl p-2.5 text-[#090d22] flex flex-col items-center justify-center shrink-0">
                <QrCode className="w-20 h-20 stroke-[2.2]" />
              </div>

              <div className="space-y-2 text-xs">
                <div className="text-[#fb923c] font-semibold">Disarankan</div>
                <div className="text-base font-bold text-white">Pindai dari HP atau laptop</div>
                <p className="text-slate-300 leading-relaxed">
                  Buka dashboard guru, pilih <strong className="text-white">Hubungkan smartboard</strong>, lalu pindai kode ini. Kata sandi tidak perlu diketik di layar kelas.
                </p>
                <div className="pt-1 text-slate-300">
                  Atau masukkan kode{' '}
                  <span className="text-lg font-mono font-extrabold tracking-wider text-white ml-1">
                    K7Q-29D
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">Kode berganti setiap 60 detik.</div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setScreen('beranda-smartboard');
              }}
              className="bg-[#14193c] rounded-2xl p-6 space-y-4"
            >
              <h2 className="text-sm font-bold text-white">Masuk dengan akun</h2>

              <div>
                <label className="block text-[11px] text-slate-300 mb-1.5">Email guru</label>
                <input
                  type="email"
                  value={guruInfo.email}
                  onChange={(e) => setGuruInfo({ ...guruInfo, email: e.target.value })}
                  className="w-full h-10 rounded-lg bg-[#090d22] border border-white/15 px-3 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-300 mb-1.5">Kata sandi</label>
                <input
                  type="password"
                  defaultValue="12345678"
                  className="w-full h-10 rounded-lg bg-[#090d22] border border-white/15 px-3 text-xs text-white"
                />
              </div>

              <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={guruInfo.autoLogout}
                  onChange={(e) => setGuruInfo({ ...guruInfo, autoLogout: e.target.checked })}
                  className="accent-[#f97316]"
                />
                <span>Keluar otomatis setelah 30 menit tidak aktif</span>
              </label>

              <button
                type="submit"
                className="w-full h-10 rounded-lg bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold cursor-pointer"
              >
                Masuk
              </button>
            </form>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
            <button
              type="button"
              onClick={() => setScreen('dashboard')}
              className="hover:text-white underline cursor-pointer"
            >
              ← Kembali ke Beranda Guru
            </button>
            <button
              type="button"
              onClick={() => setScreen('beranda-smartboard')}
              className="hover:text-white underline cursor-pointer"
            >
              Lanjut ke Beranda Smartboard →
            </button>
          </div>
        </main>
      </div>
    );
  }

  // BERANDA SMARTBOARD
  if (screen === 'beranda-smartboard') {
    const sesiSiap = [
      {
        code: 'SC',
        codeCls: 'bg-[#ffedd5] text-[#ea580c]',
        title: 'Speed Clash',
        sub: 'Bab 3 · Barisan dan deret · 10 soal · mode Latihan',
        target: 'host-speed-clash',
      },
      {
        code: 'TG',
        codeCls: 'bg-[#dbeafe] text-[#1d4ed8]',
        title: 'Territory Grid · Rebut Sawah',
        sub: 'Bab 2 · Fungsi · 12 soal · mode Arena (tim)',
        target: 'smartboard-territory',
      },
      {
        code: 'PX',
        codeCls: 'bg-[#fef08a] text-[#854d0e]',
        title: 'Pixel Arena · Full Set',
        sub: 'Bab 3 · Barisan dan deret · mode Pertarungan Pixel',
        target: 'pixel-game-arena',
      },
    ];

    return (
      <div className="min-h-screen bg-[#090d22] text-white font-sans flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-[#2563eb] text-white text-xs font-bold flex items-center justify-center">
              A
            </div>
            <span className="text-sm font-bold">ASALink Arena</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-300">
              [{userProfile.name}] · {userProfile.activeClass}
            </span>
            <button
              type="button"
              onClick={() => setScreen('login-smartboard')}
              className="px-3 py-1 rounded-md border border-white/20 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </header>

        <main className="max-w-5xl w-full mx-auto px-6 py-8 space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Selamat datang, siap main?</h1>
            <p className="text-xs text-slate-400 mt-1">
              Sesi yang dibuat di dashboard guru muncul di sini.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-semibold text-slate-300">Sesi siap dimainkan</div>

              {sesiSiap.map((item, i) => (
                <div
                  key={i}
                  className="bg-[#151b40] rounded-xl p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${item.codeCls}`}
                    >
                      {item.code}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">{item.title}</div>
                      <div className="text-xs text-slate-400 truncate">{item.sub}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setScreen(item.target)}
                    className="bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold px-3.5 py-2 rounded-lg shrink-0 cursor-pointer"
                  >
                    Buka di layar
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="bg-[#151b40] rounded-xl p-5 space-y-3">
                <div className="text-[11px] text-slate-400">Kelas aktif</div>
                <div className="text-xl font-bold text-white">{sesiConfig.kelas}</div>
                <div className="text-xs text-slate-400">32 siswa terdaftar</div>
                <button
                  type="button"
                  onClick={() =>
                    setSesiConfig({
                      ...sesiConfig,
                      kelas: sesiConfig.kelas === 'XI IPA 2' ? 'XI IPA 1' : 'XI IPA 2',
                    })
                  }
                  className="w-full py-2 rounded-lg bg-[#232b5e] hover:bg-[#2d3775] text-xs font-semibold text-white cursor-pointer"
                >
                  Ganti kelas
                </button>
              </div>

              <div className="bg-[#151b40] rounded-xl p-5 space-y-3 text-xs">
                <div className="font-semibold text-slate-200">Riwayat sesi</div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Speed Clash · Bab 2</span>
                  <span className="text-[11px] text-slate-400">Kemarin</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Speed Clash · Bab 1</span>
                  <span className="text-[11px] text-slate-400">Senin</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Territory Grid · Bab 1</span>
                  <span className="text-[11px] text-slate-400">Minggu lalu</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // HOST VIEW SMARTBOARD (Speed Clash)
  if (screen === 'host-speed-clash') {
    const aktifSoal = soalList[soalIndex % soalList.length];
    const opsiStyle = [
      { key: 'A', cls: 'bg-[#93c5fd] text-[#1e3a8a]' },
      { key: 'B', cls: 'bg-[#fdba74] text-[#7c2d12]' },
      { key: 'C', cls: 'bg-[#6ee7b7] text-[#064e3b]' },
      { key: 'D', cls: 'bg-[#f9a8d4] text-[#831843]' },
    ];
    const peringkat = [
      { rank: 1, nama: 'Tim Komering', skor: 860 },
      { rank: 2, nama: 'Rara', skor: 820 },
      { rank: 3, nama: 'Dimas', skor: 790 },
      { rank: 4, nama: 'Salsa', skor: 760 },
      { rank: 5, nama: 'Fajar', skor: 700 },
    ];

    return (
      <div className="min-h-screen bg-[#090d22] text-white font-sans p-5 flex flex-col justify-between gap-4">
        <div className="max-w-6xl w-full mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setScreen('beranda-smartboard')}
                className="text-slate-400 hover:text-white underline cursor-pointer"
              >
                ← Beranda smartboard
              </button>
              <span className="font-semibold text-slate-200">
                ASALink Arena · Speed Clash · {aktifSoal.mapel} · Bab 3
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-400">Soal {soalIndex + 1} / 10</span>
              <span className="bg-[#181e46] px-2.5 py-1 rounded text-slate-200">
                Kode room{' '}
                <strong className="text-sm font-mono tracking-wider text-white ml-1">
                  482 913
                </strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-9 space-y-3">
              <div className="bg-[#141a42] rounded-2xl p-6 sm:p-8 min-h-[220px] flex flex-col justify-center">
                <p className="text-xl sm:text-2xl font-bold leading-snug text-white max-w-xl">
                  {aktifSoal.teksSoal}
                </p>
                {showJawaban && (
                  <p className="mt-4 text-xs text-emerald-300 font-semibold">
                    Jawaban benar: {aktifSoal.kunciJawaban} · {aktifSoal.pembahasan}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {opsiStyle.map((o) => (
                  <div
                    key={o.key}
                    className={`rounded-xl px-4 py-3.5 flex items-center gap-3 font-bold text-sm ${o.cls} ${
                      showJawaban && aktifSoal.kunciJawaban === o.key
                        ? 'ring-4 ring-white'
                        : ''
                    }`}
                  >
                    <span className="w-6 h-6 rounded bg-white/40 flex items-center justify-center text-xs font-extrabold">
                      {o.key}
                    </span>
                    <span>{aktifSoal.opsi[o.key]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="bg-[#141a42] rounded-2xl p-4 text-center">
                <div className="text-[11px] text-slate-400">Sisa waktu</div>
                <div className="text-4xl font-extrabold text-[#fb923c] my-1">{sisaWaktu}</div>
                <div className="text-[11px] text-slate-400">detik</div>
                <div className="text-[10px] text-slate-400 mt-2">
                  18 dari 32 siswa sudah menjawab
                </div>
              </div>

              <div className="bg-[#141a42] rounded-2xl p-4 space-y-2 text-xs">
                <div className="font-semibold text-slate-200 mb-1">Papan peringkat</div>
                {peringkat.map((p) => (
                  <div key={p.rank} className="flex items-center justify-between text-slate-300">
                    <span>
                      <span className="text-slate-500 mr-2">{p.rank}</span>
                      {p.nama}
                    </span>
                    <span className="font-bold text-white">{p.skor}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShowJawaban((prev) => !prev)}
                  className="bg-[#232b5e] hover:bg-[#2d3775] text-white text-[11px] font-semibold py-2.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Buka jawaban
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSoalIndex((prev) => prev + 1);
                    setShowJawaban(false);
                  }}
                  className="bg-[#f97316] hover:bg-[#ea580c] text-white text-[11px] font-bold py-2.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                >
                  Soal berikutnya
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // DASHBOARD BERANDA GURU
  const totalSoal = 20 + soalList.length;

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-[#0f172a] font-sans flex flex-col md:flex-row">
      {renderAdminSidebar()}

      <div className="flex-1 flex flex-col lg:flex-row gap-5 p-4 sm:p-6 max-w-[1440px] mx-auto w-full">
        <main className="flex-1 space-y-5 min-w-0">
          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-6 sm:p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden">
            <div className="space-y-4 max-w-xs z-10">
              <h1 className="text-[28px] sm:text-[32px] font-bold leading-[1.15] tracking-tight text-[#0f172a]">
                Ubah bab jadi arena kelas
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScreen('buat-sesi')}
                  className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  <span>Buat sesi game</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setScreen('pixel-game-arena')}
                  className="inline-flex items-center gap-1.5 bg-[#0f172a] hover:bg-[#1e293b] text-[#fde047] text-xs font-semibold px-3.5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>Menu Game Pixel</span>
                </button>
              </div>
            </div>

            <div className="shrink-0 pr-2">
              <div className="grid grid-cols-4 gap-2 -rotate-12 scale-95 sm:scale-100">
                {heroGridTiles.map((tile) => (
                  <div
                    key={tile.id}
                    className={`w-11 h-11 rounded-lg flex items-center justify-center font-bold text-sm ${tile.cls}`}
                  >
                    {tile.text === 'star' ? (
                      <Star className="w-4 h-4 fill-current" />
                    ) : (
                      tile.text
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#fff7ed] text-[#ea580c] flex items-center justify-center shrink-0 mt-0.5">
                <List className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0f172a]">Total soal</div>
                <div className="text-[11px] text-[#64748b] truncate">
                  Bab 3 · Barisan dan deret
                </div>
                <div className="h-1.5 w-full bg-[#f1f5f9] rounded-full overflow-hidden my-2.5">
                  <div className="h-full w-4/5 bg-[#f97316] rounded-full" />
                </div>
                <div className="text-xs font-semibold text-[#ea580c]">{totalSoal} soal</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#ecfdf5] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0f172a]">Sudah direview</div>
                <div className="text-[11px] text-[#64748b] truncate">
                  Siap dipakai di game
                </div>
                <div className="h-1.5 w-full bg-[#f1f5f9] rounded-full overflow-hidden my-2.5">
                  <div className="h-full w-3/4 bg-[#10b981] rounded-full" />
                </div>
                <div className="text-xs font-semibold text-[#059669]">
                  18 dari {totalSoal}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">
                <Star className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0f172a]">Soal HOTS</div>
                <div className="text-[11px] text-[#64748b] truncate">Level C4–C6</div>
                <div className="h-1.5 w-full bg-[#f1f5f9] rounded-full overflow-hidden my-2.5">
                  <div className="h-full w-1/4 bg-[#3b82f6] rounded-full" />
                </div>
                <div className="text-xs font-semibold text-[#2563eb]">25%</div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#ffedd5] text-[#ea580c] font-bold text-sm flex items-center justify-center shrink-0">
                SC
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-[#0f172a]">Speed Clash</div>
                <div className="text-xs text-[#64748b] mb-2">
                  Adu cepat menjawab benar. Cocok untuk pemanasan.
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('host-speed-clash')}
                  className="bg-[#10b981] hover:bg-[#059669] text-white text-[11px] font-semibold px-3.5 py-1 rounded-md cursor-pointer"
                >
                  Pakai
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#dbeafe] text-[#1d4ed8] font-bold text-sm flex items-center justify-center shrink-0">
                TG
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-[#0f172a]">Territory Grid</div>
                <div className="text-xs text-[#64748b] mb-2">
                  Tim merebut petak. Petak sulit bernilai lebih tinggi.
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('smartboard-territory')}
                  className="bg-[#10b981] hover:bg-[#059669] text-white text-[11px] font-semibold px-3.5 py-1 rounded-md cursor-pointer"
                >
                  Pakai
                </button>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0f172a]">Soal terbaru · Bab 3</h2>
              <button
                type="button"
                onClick={() => openTambahSoal(null)}
                className="text-xs font-semibold text-[#2563eb] hover:underline cursor-pointer"
              >
                + Tambah soal
              </button>
            </div>

            <div className="divide-y divide-[#f1f5f9]">
              {soalList.slice(0, 3).map((s) => (
                <div key={s.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="px-2 py-0.5 rounded bg-[#eff6ff] text-[#2563eb] text-[10px] font-bold shrink-0 mt-0.5">
                      {s.levelBloom}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#0f172a] truncate">
                        {s.teksSoal}
                      </div>
                      <div className="text-[11px] text-[#64748b]">{s.tipeSoal}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-[11px] text-[#64748b]">{s.durasi} dtk</span>
                    <button
                      type="button"
                      onClick={() => openTambahSoal(s)}
                      className="px-2.5 py-1 rounded border border-[#cbd5e1] text-[11px] font-medium text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-2.5">
            <h2 className="text-xs font-bold text-[#0f172a]">Impor terakhir</h2>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-[#eef2ff] text-[#3730a3] text-[10px] font-bold">
                  CSV
                </span>
                <span className="font-mono text-[11px] text-[#334155]">
                  bank_soal_bab3_barisan_deret.csv
                </span>
              </div>

              <div className="flex items-center gap-3 flex-1 max-w-xs">
                <div className="flex-1 space-y-1">
                  <div className="h-1.5 w-full bg-[#f1f5f9] rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-[#2563eb] rounded-full" />
                  </div>
                  <div className="text-[10px] text-[#64748b]">65% · 13 dari 20 soal</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('bank-soal');
                    setScreen('bank-soal-list');
                  }}
                  className="bg-[#dc2626] hover:bg-[#b91c1c] text-white text-[11px] font-semibold px-3 py-1 rounded-md cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </div>
          </section>
        </main>

        <aside className="w-full lg:w-64 space-y-4 shrink-0">
          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-[#0f172a]">Notifikasi</h2>
              <span className="text-xs text-[#94a3b8]">→</span>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#ecfdf5] text-[#059669] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0f172a]">Sesi selesai</div>
                <div className="text-[11px] text-[#64748b]">Speed Clash · XI IPA 2</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#fffbeb] text-[#d97706] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0f172a]">6 soal perlu review</div>
                <div className="text-[11px] text-[#64748b]">Hasil impor CSV Bab 3</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0">
                <Monitor className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0f172a]">
                  Smartboard terhubung
                </div>
                <div className="text-[11px] text-[#64748b]">Ruang XI IPA 2</div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-[#0f172a]">Tips hari ini</h2>
              <span className="text-xs text-[#94a3b8]">→</span>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#ffedd5] text-[#ea580c] flex items-center justify-center shrink-0">
                <Play className="w-4 h-4 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#0f172a] leading-snug">
                  Campur level Bloom
                </div>
                <p className="text-[11px] text-[#64748b] leading-relaxed mt-0.5">
                  Sisipkan 1 soal C4 tiap 3 soal C1–C2 supaya siswa tidak hanya adu cepat.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-[#0f172a]">Ajakan berbagi soal</h2>
              <span className="text-xs text-[#94a3b8]">→</span>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#eef2ff] text-[#2563eb] font-bold text-[11px] flex items-center justify-center shrink-0">
                GM
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-[#0f172a]">[Guru Matematika]</div>
                <div className="text-[11px] text-[#64748b] leading-snug mb-2">
                  Membagikan 30 soal Bab 2 Fungsi
                </div>
                <button
                  type="button"
                  onClick={() => openTambahSoal(null)}
                  className="bg-[#4f46e5] hover:bg-[#4338ca] text-white text-[11px] font-semibold px-3 py-1 rounded-md cursor-pointer"
                >
                  Terima
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#e0f2fe] text-[#0284c7] font-bold text-[11px] flex items-center justify-center shrink-0">
                GF
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-[#0f172a]">[Guru Fisika]</div>
                <div className="text-[11px] text-[#64748b] leading-snug mb-2">
                  Mengajak menyusun soal lintas mapel
                </div>
                <button
                  type="button"
                  onClick={() => openTambahSoal(null)}
                  className="bg-[#4f46e5] hover:bg-[#4338ca] text-white text-[11px] font-semibold px-3 py-1 rounded-md cursor-pointer"
                >
                  Terima
                </button>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}