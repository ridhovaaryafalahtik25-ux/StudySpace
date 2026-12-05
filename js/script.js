/* StudySpace - script bersama untuk semua halaman */
const $ = id => document.getElementById(id);
const page = document.body.dataset.page;

/* ---------- Auth (demo, disimpan di browser) ---------- */
const isAuth = () => { try { return !!localStorage.getItem('ss_user'); } catch (e) { return false; } };
const setUser = v => { try { v ? localStorage.setItem('ss_user', v) : localStorage.removeItem('ss_user'); } catch (e) {} };
const getUser = () => { try { return localStorage.getItem('ss_user') || ''; } catch (e) { return ''; } };

// Belum login -> ke login. Sudah login -> jangan tampilkan login.
if (!isAuth() && page !== 'login') location.replace('login.html');
else if (isAuth() && page === 'login') location.replace('index.html');

if ($('userName')) $('userName').textContent = getUser() || 'Nama';

/* ---------- Masuk, Daftar, Lupa kata sandi (demo, disimpan di browser) ----------
   Akun disimpan di localStorage (key: ss_accounts). Ini simulasi front-end:
   kata sandi hanya di-hash sederhana dan TIDAK aman untuk produksi. */
const ACC_KEY = 'ss_accounts';
const hashPw = str => { let h = 5381; for (const ch of String(str)) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return h.toString(36); };
const getAccs = () => { try { const a = JSON.parse(localStorage.getItem(ACC_KEY)); return a && typeof a === 'object' && !Array.isArray(a) ? a : {}; } catch (e) { return {}; } };
const putAccs = a => { try { localStorage.setItem(ACC_KEY, JSON.stringify(a)); } catch (e) {} };
const setEmail = v => { try { v ? localStorage.setItem('ss_email', v) : localStorage.removeItem('ss_email'); } catch (e) {} };
const getEmail = () => { try { return localStorage.getItem('ss_email') || ''; } catch (e) { return ''; } };

if ($('loginForm')) {
  const forms = { masuk: $('loginForm'), daftar: $('registerForm'), lupa: $('resetForm') };
  const titles = { masuk: 'Masuk', daftar: 'Daftar', lupa: 'Atur ulang kata sandi' };
  const say = (form, text, ok) => { const m = form.querySelector('.form-msg'); m.textContent = text; m.classList.toggle('ok', !!ok); };
  const showMode = () => {
    const key = forms[location.hash.slice(1)] ? location.hash.slice(1) : 'masuk';
    Object.entries(forms).forEach(([k, f]) => { f.hidden = k !== key; });
    document.title = titles[key] + ' · StudySpace';
    const first = forms[key].querySelector('input');
    if (first && !(window.__keepMsg)) { Object.values(forms).forEach(f => say(f, '')); }
    window.__keepMsg = false;
    if (first) first.focus({ preventScroll: true });
  };
  window.addEventListener('hashchange', showMode);
  showMode();

  const normEmail = v => v.trim().toLowerCase();
  const enter = (email, name) => { setUser(name); setEmail(email); location.href = 'index.html'; };

  // Masuk
  forms.masuk.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, email = normEmail(f.email.value), acc = getAccs()[email];
    if (!acc) return say(f, 'Akun dengan email ini belum terdaftar. Silakan daftar dulu.');
    if (acc.pw !== hashPw(f.password.value)) return say(f, 'Kata sandi salah. Coba lagi atau atur ulang kata sandi.');
    enter(email, acc.name);
  });

  // Daftar
  forms.daftar.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, email = normEmail(f.email.value), name = f.name.value.trim().replace(/\s+/g, ' ').replace(/(^|\s)\S/g, ch => ch.toUpperCase());
    const accs = getAccs();
    if (!name) return say(f, 'Nama tidak boleh kosong.');
    if (accs[email]) return say(f, 'Email ini sudah terdaftar. Silakan masuk.');
    if (f.password.value.length < 6) return say(f, 'Kata sandi minimal 6 karakter.');
    if (f.password.value !== f.confirm.value) return say(f, 'Kata sandi dan pengulangannya tidak sama.');
    accs[email] = { name, pw: hashPw(f.password.value) };
    putAccs(accs);
    enter(email, name);
  });

  // Lupa kata sandi
  forms.lupa.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, email = normEmail(f.email.value), accs = getAccs();
    if (!accs[email]) return say(f, 'Email ini belum terdaftar.');
    if (f.password.value.length < 6) return say(f, 'Kata sandi minimal 6 karakter.');
    accs[email].pw = hashPw(f.password.value);
    putAccs(accs);
    f.reset();
    window.__keepMsg = true;
    location.hash = '#masuk';
    say(forms.masuk, 'Kata sandi berhasil diperbarui. Silakan masuk.', true);
  });

  // Tombol tampilkan/sembunyikan kata sandi (ikon mata di setiap kolom kata sandi)
  const setPwVisible = (btn, show) => {
    btn.parentElement.querySelector('input').type = show ? 'text' : 'password';
    btn.setAttribute('aria-pressed', show);
    btn.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
    // SVG tidak punya properti .hidden, jadi atribut hidden diatur langsung
    btn.querySelector('.i-show').toggleAttribute('hidden', show);
    btn.querySelector('.i-hide').toggleAttribute('hidden', !show);
  };
  document.querySelectorAll('.pw-toggle').forEach(btn =>
    btn.addEventListener('click', () => setPwVisible(btn, btn.getAttribute('aria-pressed') !== 'true')));
  // Saat pindah form (Masuk/Daftar/Lupa), kata sandi kembali tersamarkan.
  window.addEventListener('hashchange', () => document.querySelectorAll('.pw-toggle').forEach(b => setPwVisible(b, false)));

  // Masuk dengan akun sosial belum tersedia di versi demo
  document.querySelectorAll('[data-social]').forEach(btn => btn.addEventListener('click', () =>
    say(forms.masuk, 'Masuk dengan akun sosial belum tersedia. Gunakan email dan kata sandi.')));
}

/* ---------- Statistik & Study Streak ----------
   Satu objek JSON di localStorage (key: studyspace_stats), dipakai bersama
   oleh index.html, timer.html, dan planner.html. */
const STATS_KEY = 'studyspace_stats';
const DAILY_GOAL = 60; // target fokus harian (menit)
const DAYS_SHORT = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const DAYS_FULL = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dateKey = d => d.toLocaleDateString('en-CA'); // YYYY-MM-DD, zona waktu lokal
const todayKey = () => dateKey(new Date());
const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); };
const weekdayIdx = d => (d.getDay() + 6) % 7; // Senin = 0

const freshStats = () => ({
  streak: { current: 0, longest: 0, lastActiveDate: null },
  daily: { date: todayKey(), focusMinutes: 0, pomodoroSessions: 0, tasksCompleted: 0 },
  weeklyHistory: [],
  focusLog: {}, // menit fokus per tanggal { 'YYYY-MM-DD': menit }, untuk grafik mingguan
  recentActivities: []
});

// Ambil data + lakukan pengecekan reset (hari baru / streak terputus).
const loadStats = () => {
  const base = freshStats();
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(STATS_KEY)); } catch (e) {}
  const s = raw && typeof raw === 'object' ? {
    streak: { ...base.streak, ...raw.streak },
    daily: { ...base.daily, ...raw.daily },
    weeklyHistory: Array.isArray(raw.weeklyHistory) ? raw.weeklyHistory : [],
    focusLog: raw.focusLog && typeof raw.focusLog === 'object' && !Array.isArray(raw.focusLog) ? raw.focusLog : {},
    recentActivities: Array.isArray(raw.recentActivities) ? raw.recentActivities : []
  } : base;

  const today = todayKey(), last = s.streak.lastActiveDate;
  // Data lama (sebelum ada focusLog): salin menit hari itu supaya grafik tidak kosong.
  if (s.daily.date && s.daily.focusMinutes && s.focusLog[s.daily.date] === undefined) s.focusLog[s.daily.date] = s.daily.focusMinutes;
  if (s.daily.date !== today) s.daily = { date: today, focusMinutes: 0, pomodoroSessions: 0, tasksCompleted: 0 };
  if (last && last !== today && last !== yesterdayKey()) s.streak.current = 0; // terlewat >= 1 hari
  return s;
};
const saveStats = s => { try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch (e) {} };

// Catat aktivitas belajar: sesi Pomodoro selesai (minutes) atau jadwal dicentang (task).
const recordActivity = ({ minutes = 0, task = false, log = '' }) => {
  const s = loadStats(), today = todayKey();
  if (minutes) {
    s.daily.focusMinutes += minutes; s.daily.pomodoroSessions += 1;
    s.focusLog[today] = (s.focusLog[today] || 0) + minutes;
    // simpan maksimal 60 hari terakhir
    Object.keys(s.focusLog).sort().slice(0, -60).forEach(k => delete s.focusLog[k]);
  }
  if (task) s.daily.tasksCompleted += 1;

  if (s.streak.lastActiveDate !== today) {
    s.streak.current = s.streak.lastActiveDate === yesterdayKey() ? s.streak.current + 1 : 1;
    s.streak.lastActiveDate = today;
    if (!s.weeklyHistory.includes(today)) s.weeklyHistory.push(today);
    s.weeklyHistory = s.weeklyHistory.slice(-30);
    if (s.streak.current > s.streak.longest) s.streak.longest = s.streak.current;
  }
  if (log) {
    s.recentActivities.unshift({ text: log, ts: Date.now() });
    s.recentActivities = s.recentActivities.slice(0, 5);
  }
  saveStats(s);
};

const timeAgo = ts => {
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return 'Baru saja';
  if (m < 60) return m + ' menit lalu';
  if (m < 1440) return Math.floor(m / 60) + ' jam lalu';
  return Math.floor(m / 1440) + ' hari lalu';
};
const fmtMinutes = m => m >= 60 ? Math.floor(m / 60) + ' jam' + (m % 60 ? ' ' + (m % 60) + ' menit' : '') : m + ' Menit';

// Tampilkan ke index.html (elemen yang tidak ada dilewati).
const renderHome = () => {
  const s = loadStats();
  const activeToday = s.streak.lastActiveDate === todayKey();
  const waiting = !activeToday && s.streak.lastActiveDate === yesterdayKey();

  if ($('streakBadge')) {
    $('streakBadge').dataset.state = activeToday ? 'on' : 'off';
    $('streakCount').textContent = s.streak.current;
    $('streakNote').textContent = activeToday ? 'Streak aman, kamu sudah belajar hari ini!'
      : waiting ? 'Belajar hari ini untuk pertahankan streak!'
      : 'Mulai streak-mu dengan belajar hari ini.';
  }

  if ($('statFocus')) $('statFocus').textContent = fmtMinutes(s.daily.focusMinutes);
  if ($('statTasks')) {
    // Selesai hari ini + jadwal aktif di planner yang jatuh pada hari ini.
    let left = 0;
    try {
      const ev = JSON.parse(localStorage.getItem('ss_events'));
      if (Array.isArray(ev)) left = ev.filter(e => !e.done && e.day === weekdayIdx(new Date())).length;
    } catch (e) {}
    $('statTasks').textContent = s.daily.tasksCompleted + ' / ' + (s.daily.tasksCompleted + left) + ' Jadwal';
  }
  if ($('statBest')) $('statBest').textContent = s.streak.longest + ' Hari';
  if ($('statSessions')) $('statSessions').textContent = s.daily.pomodoroSessions + ' Sesi';

  // Ring progres target harian
  if ($('ringFill')) {
    const mins = s.daily.focusMinutes, pct = Math.min(100, Math.round(mins / DAILY_GOAL * 100));
    const C = 2 * Math.PI * 56; // keliling lingkaran (r = 56)
    $('ringFill').setAttribute('stroke-dasharray', (pct / 100 * C).toFixed(1) + ' ' + C.toFixed(1));
    $('ringFill').classList.toggle('done', pct >= 100);
    if ($('ringPct')) $('ringPct').textContent = pct + '%';
    if ($('ringSvg')) $('ringSvg').setAttribute('aria-label', 'Target harian tercapai ' + pct + ' persen, ' + mins + ' dari ' + DAILY_GOAL + ' menit');
    if ($('goalText')) $('goalText').textContent = mins + ' / ' + DAILY_GOAL + ' menit';
    if ($('goalNote')) $('goalNote').textContent = pct >= 100 ? 'Target hari ini tercapai!' : 'Sisa ' + (DAILY_GOAL - mins) + ' menit lagi';
  }

  // Grafik batang: menit fokus Senin–Minggu minggu ini
  if ($('focusChart')) {
    const now = new Date(), idx = weekdayIdx(now);
    const week = DAYS_SHORT.map((name, i) => {
      const d = new Date(now); d.setDate(now.getDate() - idx + i);
      return { name, full: DAYS_FULL[i], future: i > idx, today: i === idx, v: i > idx ? 0 : (s.focusLog[dateKey(d)] || 0) };
    });
    const total = week.reduce((a, d) => a + d.v, 0), max = Math.max(...week.map(d => d.v));
    const yMax = Math.ceil(Math.max(DAILY_GOAL, max) * 1.2 / 30) * 30; // ada ruang untuk label di atas batang
    const summary = 'Menit fokus per hari minggu ini. ' + week.map(d => d.full + ' ' + d.v).join(', ') + '. Target harian ' + DAILY_GOAL + ' menit.';

    $('focusChart').innerHTML =
      '<div class="bars" role="img" aria-label="' + summary + '">' +
        '<div class="bars-plot" aria-hidden="true">' +
          '<span class="goal-line" style="bottom:' + (DAILY_GOAL / yMax * 100).toFixed(1) + '%"></span>' +
          week.map(d => '<div class="bar-col">' + (d.future ? '' :
            d.v ? '<div class="bar' + (d.today ? ' today' : '') + '" style="height:' + (d.v / yMax * 100).toFixed(1) + '%"><span class="bar-val">' + d.v + '</span></div>'
                : '<div class="bar zero"></div>') + '</div>').join('') +
        '</div>' +
        '<div class="bars-days" aria-hidden="true">' + week.map(d => '<span' + (d.today ? ' class="today"' : '') + '>' + d.name + '</span>').join('') + '</div>' +
      '</div>' +
      '<div class="chart-legend" aria-hidden="true"><span><i class="sw sw-bar"></i>Menit fokus</span><span><i class="sw sw-goal"></i>Target ' + DAILY_GOAL + ' menit</span><span>Skala 0–' + yMax + ' menit</span></div>' +
      (total ? '' : '<p class="chart-empty">Belum ada sesi fokus minggu ini. Selesaikan satu sesi Pomodoro untuk mengisi grafik.</p>');
    if ($('chartTotal')) $('chartTotal').textContent = 'Total ' + fmtMinutes(total);
  }

  if ($('weekDots')) {
    const now = new Date(), idx = weekdayIdx(now);
    $('weekDots').innerHTML = DAYS_SHORT.map((name, i) => {
      const d = new Date(now); d.setDate(now.getDate() - idx + i);
      const on = s.weeklyHistory.includes(dateKey(d));
      return '<li class="wd' + (on ? ' on' : '') + (i === idx ? ' today' : '') + (i > idx ? ' future' : '') +
        '" aria-label="' + name + (on ? ': belajar' : ': belum belajar') + '"><span aria-hidden="true">' + (on ? '✓' : '') + '</span><small>' + name + '</small></li>';
    }).join('');
  }

  if ($('recentList')) {
    // Ikuti pengaturan Privasi "Tampilkan aktivitas terbaru" (key: ss_showActivity, '0' = nonaktif).
    let showActivity = true;
    try { showActivity = localStorage.getItem('ss_showActivity') !== '0'; } catch (e) {}
    $('recentList').innerHTML = !showActivity
      ? '<li class="recent-empty"><span>Aktivitas terbaru disembunyikan. Aktifkan lagi di <a href="pengaturan.html">Pengaturan</a>.</span></li>'
      : s.recentActivities.length
      ? s.recentActivities.map(a => '<li><span class="r-dot" aria-hidden="true"></span><span>' + escHtml(a.text) + ' · <time>' + timeAgo(a.ts) + '</time></span></li>').join('')
      : '<li class="recent-empty">Belum ada aktivitas.</li>';
  }
};
renderHome();
window.addEventListener('storage', renderHome); // sinkron jika timer/planner dibuka di tab lain

/* ---------- Timer ----------
   Status timer disimpan di localStorage (key: ss_timer) dalam bentuk waktu selesai
   (endAt), bukan hitungan mundur per detik. Dengan begitu sisa waktu tetap akurat
   walaupun pengguna pindah halaman, pindah tab browser, atau me-refresh halaman. */
const TIMER_KEY = 'ss_timer';
const loadTimer = () => { try { const t = JSON.parse(localStorage.getItem(TIMER_KEY)); return t && typeof t === 'object' ? t : null; } catch (e) { return null; } };
const saveTimer = t => { try { localStorage.setItem(TIMER_KEY, JSON.stringify(t)); } catch (e) {} };

// Selesaikan sesi yang waktunya sudah habis (dipakai di halaman Timer maupun halaman lain).
// Mengembalikan true jika sesi ini yang menyelesaikan, supaya tidak tercatat dua kali.
const finishTimer = endAt => {
  const t = loadTimer();
  if (!t || t.endAt !== endAt) return false; // sudah diselesaikan di tempat lain
  saveTimer({ mode: t.mode, durations: t.durations, endAt: null, remaining: null });
  // Hanya sesi fokus (Pomodoro) yang dihitung ke streak & statistik.
  const mins = t.durations && t.durations.pomodoro;
  if (t.mode === 'pomodoro' && mins) recordActivity({ minutes: mins, log: 'Menyelesaikan ' + mins + ' menit sesi fokus' });
  return true;
};

if ($('clock')) {
  const clock = $('clock'), startBtn = $('startBtn');
  const saved = loadTimer() || {};
  const durations = { pomodoro: 25, short: 5, long: 15 };
  if (saved.durations) Object.keys(durations).forEach(k => { if (saved.durations[k] > 0) durations[k] = saved.durations[k]; });
  let mode = durations[saved.mode] ? saved.mode : 'pomodoro';
  let endAt = saved.endAt || null; // waktu selesai (ms) saat timer berjalan
  let remaining = !endAt && saved.remaining > 0 ? saved.remaining : durations[mode] * 60; // sisa detik saat berhenti/jeda
  let ticking = null;

  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const draw = () => {
    clock.textContent = fmt(remaining);
    clock.style.setProperty('--p', (1 - remaining / (durations[mode] * 60)).toFixed(4));
    document.title = (endAt ? fmt(remaining) + ' · ' : '') + 'Timer · StudySpace';
  };
  const persist = () => saveTimer({ mode, durations, endAt, remaining: endAt ? null : remaining });
  const stop = () => { clearInterval(ticking); ticking = null; startBtn.textContent = 'Mulai'; };
  const reset = () => { stop(); endAt = null; remaining = durations[mode] * 60; draw(); persist(); };

  const complete = () => {
    const ended = endAt;
    stop(); endAt = null; remaining = 0; draw();
    if (finishTimer(ended)) alert('Waktu habis!');
    reset();
  };
  // Hitung sisa waktu dari jam sistem, jadi tidak terpengaruh tab yang diperlambat browser.
  const tick = () => {
    if (!endAt) return;
    remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    draw();
    if (remaining <= 0) complete();
  };
  const run = () => {
    startBtn.textContent = 'Jeda';
    clearInterval(ticking);
    ticking = setInterval(tick, 250);
    tick();
  };

  startBtn.onclick = () => {
    if (endAt) { // jeda
      remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      endAt = null; stop(); startBtn.textContent = 'Lanjut'; draw(); persist();
      return;
    }
    endAt = Date.now() + remaining * 1000;
    persist(); run();
  };
  $('resetBtn').onclick = reset;
  document.querySelectorAll('.mode').forEach(b => b.onclick = () => {
    mode = b.dataset.mode;
    document.querySelectorAll('.mode').forEach(x => x.setAttribute('aria-pressed', x === b));
    reset();
  });
  $('setBtn').onclick = () => {
    const open = $('settings').classList.toggle('open');
    $('setBtn').setAttribute('aria-expanded', open);
  };
  [['inPomodoro', 'pomodoro'], ['inShort', 'short'], ['inLong', 'long']].forEach(([id, key]) => {
    $(id).value = durations[key];
    $(id).onchange = e => {
      durations[key] = Math.max(1, +e.target.value || durations[key]);
      if (mode === key) reset(); else persist();
    };
  });
  // Saat kembali ke tab ini, langsung perbarui tampilan tanpa menunggu interval berikutnya.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

  // Pulihkan keadaan terakhir (berjalan, dijeda, atau baru).
  document.querySelectorAll('.mode').forEach(x => x.setAttribute('aria-pressed', x.dataset.mode === mode));
  draw();
  if (endAt) run();
  else if (remaining < durations[mode] * 60) startBtn.textContent = 'Lanjut';
} else {
  // Halaman lain: timer tetap "berjalan" di latar. Jika habis saat pengguna di halaman ini,
  // sesi tetap dicatat dan pengguna diberi tahu.
  const t = loadTimer();
  if (t && t.endAt) {
    const done = () => { if (finishTimer(t.endAt)) { renderHome(); alert('Waktu habis!'); } };
    const left = t.endAt - Date.now();
    if (left <= 0) done(); else setTimeout(done, left);
  }
}

/* ---------- Planner ---------- */
if ($('plannerGrid')) {
  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const hourH = 70, minStartHour = 8, minEndHour = 16;
  const KEY = 'ss_events';

  // Data contoh, dipakai hanya saat pertama kali (belum ada data tersimpan).
  const seed = [
    [0, 8, 10, 'Matematika', 'a'], [0, 10.3, 11.8, 'Latihan soal', 'a'],
    [1, 9.5, 13, 'Proyek kelompok', 'b'],
    [2, 12, 16, 'Belajar mandiri', 'a'],
    [3, 8, 10, 'Fisika', 'a'], [3, 10.3, 14, 'Praktikum', 'a'],
    [5, 8, 12, 'Les tambahan', 'b'], [5, 13.5, 16, 'Baca buku', 'b'],
    [6, 11, 13.5, 'Evaluasi mingguan', 'a']
  ].map((e, i) => ({ id: 's' + i, day: e[0], start: e[1], end: e[2], title: e[3], type: e[4], done: false, doneAt: null }));

  /* --- helpers --- */
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtTime = x => {
    let h = Math.floor(x), m = Math.round((x - h) * 60);
    if (m === 60) { h++; m = 0; }
    return pad(h) + ':' + pad(m);
  };
  const toDec = v => {
    if (!v) return NaN;
    const [h, m] = v.split(':').map(Number);
    return h + m / 60;
  };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmtStamp = ts => new Date(ts).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

  /* --- penyimpanan (localStorage) --- */
  const load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw === null) return seed.map(e => ({ ...e }));
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v : [];
    } catch (e) { return seed.map(e => ({ ...e })); }
  };
  let items = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} };

  /* --- jadwal bentrok ditaruh berdampingan --- */
  const layoutLanes = list => {
    const sorted = [...list].sort((a, b) => a.start - b.start || a.end - b.end);
    const out = [];
    let cluster = [], clusterEnd = -1, laneEnds = [];
    const flush = () => {
      const n = Math.max(...cluster.map(c => c.lane)) + 1;
      cluster.forEach(c => out.push({ e: c.e, lane: c.lane, n }));
      cluster = []; laneEnds = []; clusterEnd = -1;
    };
    sorted.forEach(e => {
      if (cluster.length && e.start >= clusterEnd) flush();
      let l = laneEnds.findIndex(end => end <= e.start);
      if (l === -1) { l = laneEnds.length; laneEnds.push(e.end); } else laneEnds[l] = e.end;
      cluster.push({ e, lane: l });
      clusterEnd = Math.max(clusterEnd, e.end);
    });
    if (cluster.length) flush();
    return out;
  };

  /* --- grid mingguan --- */
  const drawGrid = () => {
    const active = items.filter(e => !e.done);
    const startHour = Math.min(minStartHour, ...active.map(e => Math.floor(e.start)));
    const endHour = Math.max(minEndHour, ...active.map(e => Math.ceil(e.end)));
    const h = (endHour - startHour + 1) * hourH;

    let html = '<div><div class="day-head" style="background:none"></div><div class="times" style="height:' + h + 'px">';
    for (let t = startHour; t <= endHour; t++)
      html += '<span style="top:' + ((t - startHour) * hourH) + 'px">' + pad(t) + ':00</span>';
    html += '</div></div>';

    days.forEach((d, i) => {
      html += '<div class="day"><div class="day-head">' + d + '</div><div class="day-body" style="--h:' + h + 'px">';
      layoutLanes(active.filter(e => e.day === i)).forEach(({ e, lane, n }) => {
        const top = (e.start - startHour) * hourH;
        const height = Math.max(26, (e.end - e.start) * hourH - 4);
        const side = n > 1 ? ';left:calc(' + lane + '*100%/' + n + ');width:calc(100%/' + n + ' - 4px)' : '';
        const label = esc(e.title) + ' · ' + fmtTime(e.start) + '–' + fmtTime(e.end);
        html += '<div class="ev ' + (e.type === 'b' ? 'b' : 'a') + '" style="top:' + top + 'px;height:' + height + 'px' + side + '" title="' + label + '">' +
          esc(e.title) + '<small>' + fmtTime(e.start) + '–' + fmtTime(e.end) + '</small></div>';
      });
      html += '</div></div>';
    });
    $('plannerGrid').innerHTML = html;
  };

  /* --- daftar jadwal (to-do) & riwayat --- */
  const sortItems = (a, b) => a.day - b.day || a.start - b.start;
  const drawLists = () => {
    if (!$('planList')) return;
    const active = items.filter(e => !e.done).sort(sortItems);
    const done = items.filter(e => e.done).sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0));

    $('planList').innerHTML = active.length ? active.map(e =>
      '<li class="plan-item">' +
        '<input type="checkbox" data-done="' + e.id + '" id="chk-' + e.id + '" aria-label="Tandai selesai: ' + esc(e.title) + '">' +
        '<span class="dot ' + (e.type === 'b' ? 'b' : 'a') + '" aria-hidden="true"></span>' +
        '<label for="chk-' + e.id + '" class="pi-main"><b>' + esc(e.title) + '</b>' +
        '<small>' + days[e.day] + ' · ' + fmtTime(e.start) + '–' + fmtTime(e.end) + '</small></label>' +
        '<button type="button" class="pi-btn" data-del="' + e.id + '" aria-label="Hapus ' + esc(e.title) + '">×</button>' +
      '</li>').join('')
      : '<li class="plan-empty">Belum ada jadwal aktif. Tambahkan lewat form di atas.</li>';

    if ($('historyList')) {
      $('historyList').innerHTML = done.length ? done.map(e =>
        '<li class="plan-item is-done">' +
          '<span class="dot ' + (e.type === 'b' ? 'b' : 'a') + '" aria-hidden="true"></span>' +
          '<span class="pi-main"><b>' + esc(e.title) + '</b>' +
          '<small>' + days[e.day] + ' · ' + fmtTime(e.start) + '–' + fmtTime(e.end) + ' · selesai ' + fmtStamp(e.doneAt) + '</small></span>' +
          '<button type="button" class="pi-btn text" data-restore="' + e.id + '">Kembalikan</button>' +
          '<button type="button" class="pi-btn" data-del="' + e.id + '" aria-label="Hapus permanen ' + esc(e.title) + '">×</button>' +
        '</li>').join('')
        : '<li class="plan-empty">Riwayat masih kosong. Jadwal yang kamu centang selesai akan muncul di sini.</li>';
    }

    if ($('countPlan')) $('countPlan').textContent = active.length;
    if ($('countHistory')) $('countHistory').textContent = done.length;
    if ($('planProgress')) $('planProgress').textContent = done.length + ' dari ' + items.length + ' jadwal selesai';
  };

  const drawAll = () => { drawGrid(); drawLists(); };

  /* --- tab Jadwal / Riwayat --- */
  const showTab = which => {
    const hist = which === 'history';
    $('planList').hidden = hist;
    $('historyWrap').hidden = !hist;
    $('tabPlan').setAttribute('aria-pressed', !hist);
    $('tabHistory').setAttribute('aria-pressed', hist);
  };
  if ($('tabPlan') && $('tabHistory')) {
    $('tabPlan').onclick = () => showTab('plan');
    $('tabHistory').onclick = () => showTab('history');
  }

  /* --- form tambah jadwal --- */
  if ($('planForm')) {
    $('planForm').addEventListener('submit', e => {
      e.preventDefault();
      const msg = t => { $('planMsg').textContent = t; };
      const title = $('planTitle').value.trim();
      const start = toDec($('planStart').value), end = toDec($('planEnd').value);
      const day = +$('planDay').value;

      if (!title) return msg('Nama kegiatan tidak boleh kosong.');
      if (isNaN(start) || isNaN(end)) return msg('Isi jam mulai dan jam selesai.');
      if (end <= start) return msg('Jam selesai harus setelah jam mulai.');

      const clash = items.find(x => !x.done && x.day === day && x.start < end && x.end > start);
      items.push({ id: newId(), day, start, end, title, type: $('planType').value, done: false, doneAt: null });
      save();
      e.target.reset();
      drawAll();
      msg(clash ? 'Tersimpan. Perhatian: bentrok dengan "' + clash.title + '".' : 'Jadwal ditambahkan.');
    });
  }

  /* --- aksi di daftar: selesai, hapus, kembalikan --- */
  if ($('planList')) {
    $('planList').addEventListener('change', e => {
      const id = e.target.dataset.done;
      const it = id && items.find(x => x.id === id);
      if (!it) return;
      it.done = true; it.doneAt = Date.now();
      recordActivity({ task: true, log: 'Menyelesaikan jadwal: ' + it.title });
      save(); drawAll();
    });
  }
  const onListClick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.del) {
      const it = items.find(x => x.id === btn.dataset.del);
      if (it && confirm('Hapus "' + it.title + '"?')) {
        items = items.filter(x => x.id !== it.id);
        save(); drawAll();
      }
    } else if (btn.dataset.restore) {
      const it = items.find(x => x.id === btn.dataset.restore);
      if (it) { it.done = false; it.doneAt = null; save(); drawAll(); }
    }
  };
  if ($('planList')) $('planList').addEventListener('click', onListClick);
  if ($('historyList')) $('historyList').addEventListener('click', onListClick);

  if ($('clearHistory')) {
    $('clearHistory').onclick = () => {
      if (!items.some(x => x.done)) return;
      if (confirm('Hapus semua riwayat jadwal?')) {
        items = items.filter(x => !x.done);
        save(); drawAll();
      }
    };
  }

  drawAll();
}

/* ---------- Konten: Panduan Belajar & Artikel ----------
   Satu daftar dipakai bersama oleh panduan.html, sumber.html, dan artikel.html.
   kind 'panduan' = kartu di Panduan Belajar; kind 'sumber' = kartu Artikel di Sumber Belajar. */
const ARTICLES = [
  /* ===== Panduan Belajar ===== */
  {
    id: 'mulai-belajar', kind: 'panduan', tag: 'Panduan', img: 'guide-mulai', title: 'Mulai Belajar',
    summary: 'Bingung harus mulai dari mana? Tentukan tujuan kecil, siapkan tempat, lalu mulai dari sesi singkat.',
    lead: 'Bagian tersulit dari belajar sering kali adalah memulainya. Kabar baiknya, kamu tidak perlu menunggu waktu luang yang panjang atau suasana hati yang sempurna.',
    sections: [
      { h: 'Tentukan satu tujuan kecil', p: ['Alih-alih berniat “belajar Matematika”, tulis tujuan yang bisa selesai hari ini, misalnya “mengerjakan 5 soal turunan”. Tujuan yang jelas membuatmu tahu kapan sesi boleh berhenti.'] },
      { h: 'Siapkan tempat dan alat', ul: ['Pilih meja yang rapi dengan cahaya cukup.', 'Siapkan buku, alat tulis, dan air minum sebelum mulai.', 'Jauhkan ponsel atau aktifkan mode jangan ganggu.'] },
      { h: 'Mulai dari sesi pendek', p: ['Jika masih sulit mulai, janjikan pada dirimu hanya 10 menit. Setelah berjalan, biasanya lebih mudah untuk lanjut. Pakai Timer StudySpace supaya durasinya jelas.'] },
      { h: 'Tutup dengan catatan singkat', p: ['Akhiri sesi dengan menulis satu atau dua kalimat tentang apa yang sudah dipelajari dan apa yang akan dilanjutkan besok.'] }
    ],
    cta: { href: 'timer.html', label: 'Mulai Timer' }
  },
  {
    id: 'mengatur-waktu', kind: 'panduan', tag: 'Panduan', img: 'guide-waktu', title: 'Mengatur Waktu',
    summary: 'Susun prioritas, bagi hari ke dalam blok waktu, dan sisakan ruang cadangan agar jadwalmu realistis.',
    lead: 'Waktu belajar yang baik bukan soal berapa lama, melainkan seberapa terarah. Jadwal yang realistis lebih mudah dijalani daripada jadwal yang terlalu padat.',
    sections: [
      { h: 'Mulai dari prioritas', p: ['Tulis semua tugas, lalu urutkan berdasarkan tenggat dan tingkat kesulitan. Kerjakan yang paling penting dan paling berat saat energimu masih penuh.'] },
      { h: 'Gunakan blok waktu', p: ['Alokasikan blok 45 sampai 90 menit untuk satu mata pelajaran, lalu catat di Planner. Satu blok untuk satu fokus lebih efektif daripada berpindah-pindah.'] },
      { h: 'Sisakan ruang cadangan', p: ['Tugas sering memakan waktu lebih lama dari perkiraan. Jangan isi seluruh harimu; beri jeda agar jadwal tidak langsung berantakan kalau ada yang meleset.'] },
      { h: 'Atur ritme fokus dan istirahat', p: ['Teknik Pomodoro memecah belajar menjadi sesi 25 menit dengan istirahat 5 menit. Kamu bisa menyesuaikan durasinya di halaman Timer.'] }
    ],
    cta: { href: 'planner.html', label: 'Buka Planner' }
  },
  {
    id: 'membuat-catatan', kind: 'panduan', tag: 'Panduan', img: 'guide-catatan', title: 'Membuat Catatan',
    summary: 'Catat dengan kata-katamu sendiri dan tinjau ulang agar catatan benar-benar membantu saat belajar.',
    lead: 'Catatan yang bagus bukan salinan buku. Catatan yang bagus membantumu mengingat dan memahami materi saat dibaca kembali.',
    sections: [
      { h: 'Tulis dengan kata sendiri', p: ['Menyalin kata per kata mudah, tetapi tidak banyak melatih pemahaman. Merangkum dengan bahasamu sendiri memaksamu benar-benar mengerti isi materinya.'] },
      { h: 'Coba metode Cornell', p: ['Bagi halaman menjadi tiga bagian: kolom sempit di kiri untuk kata kunci atau pertanyaan, kolom lebar di kanan untuk catatan, dan ruang di bawah untuk ringkasan singkat.'] },
      { h: 'Tinjau dalam 24 jam', p: ['Baca ulang catatanmu keesokan harinya, lalu tutup dan coba ingat isinya. Tinjauan singkat seperti ini membantu mengurangi lupa.'] },
      { h: 'Rapikan secara berkala', p: ['Tandai bagian yang belum kamu pahami dan beri tanda tanya. Bagian itulah yang perlu dipelajari lagi, atau ditanyakan ke guru dan teman.'] }
    ],
    cta: { href: 'timer.html', label: 'Mulai sesi belajar' }
  },
  {
    id: 'persiapan-ujian', kind: 'panduan', tag: 'Panduan', img: 'guide-ujian', title: 'Persiapan Ujian',
    summary: 'Mulai lebih awal, perbanyak latihan soal, dan jaga kondisi tubuh supaya siap saat hari ujian tiba.',
    lead: 'Persiapan ujian yang baik dimulai jauh sebelum hari ujian. Dengan rencana yang jelas, kamu tidak perlu panik di malam sebelumnya.',
    sections: [
      { h: 'Mulai lebih awal dan bagi per topik', p: ['Buat daftar semua topik yang diujikan, lalu bagi ke beberapa hari atau minggu. Masukkan jadwalnya ke Planner agar tidak terlupa.'] },
      { h: 'Perbanyak latihan soal', p: ['Menguji diri sendiri terbukti lebih bermanfaat daripada hanya membaca ulang. Kerjakan soal tanpa melihat catatan, baru periksa jawabannya.'] },
      { h: 'Simulasikan kondisi ujian', p: ['Sesekali kerjakan soal dengan batas waktu seperti ujian sungguhan. Cara ini melatih ketepatan mengatur waktu dan mengurangi gugup.'] },
      { h: 'Jaga tubuh dan pikiran', ul: ['Tidur cukup, terutama beberapa malam terakhir.', 'Makan teratur dan minum air putih.', 'Sehari sebelum ujian, cukup tinjau ringan, jangan memaksakan materi baru.'] }
    ],
    cta: { href: 'planner.html', label: 'Susun jadwal ujian' }
  },
  {
    id: 'fokus-konsentrasi', kind: 'panduan', tag: 'Panduan', img: 'guide-fokus', title: 'Fokus dan Konsentrasi',
    summary: 'Kurangi gangguan, kerjakan satu hal sekali waktu, dan atur sesi belajar agar fokus lebih tahan lama.',
    lead: 'Fokus bisa dilatih. Kuncinya adalah mengurangi gangguan dan memberi otakmu satu tugas jelas untuk dikerjakan dalam satu waktu.',
    sections: [
      { h: 'Satu hal sekali waktu', p: ['Berpindah-pindah antar tugas membuat kita lebih lambat dan lebih mudah lelah. Selesaikan satu tugas, baru lanjut ke yang berikutnya.'] },
      { h: 'Singkirkan gangguan', ul: ['Matikan notifikasi yang tidak penting.', 'Taruh ponsel di tempat yang tidak terlihat.', 'Tutup tab dan aplikasi yang tidak kamu perlukan.'] },
      { h: 'Belajar dalam sesi, istirahat sungguhan', p: ['Gunakan Timer untuk sesi fokus yang singkat. Saat istirahat, berdiri, minum, atau tarik napas dalam. Hindari media sosial yang mudah memanjang.'] },
      { h: 'Rawat energimu', p: ['Tidur yang cukup, makan teratur, dan bergerak ringan membantu otak tetap siap berkonsentrasi.'] }
    ],
    cta: { href: 'timer.html', label: 'Mulai Timer' }
  },
  {
    id: 'menjaga-motivasi', kind: 'panduan', tag: 'Panduan', img: 'guide-motivasi', title: 'Menjaga Motivasi',
    summary: 'Pecah target besar, rayakan kemajuan kecil, dan maklumi hari yang buruk agar semangat tetap terjaga.',
    lead: 'Semangat belajar memang naik turun, dan itu wajar. Yang penting adalah punya cara untuk kembali ketika semangat sedang turun.',
    sections: [
      { h: 'Pecah target besar', p: ['Target besar terasa menakutkan. Pecah menjadi langkah kecil yang bisa diselesaikan dalam satu sesi, sehingga kamu sering merasakan kemajuan.'] },
      { h: 'Lihat kemajuanmu', p: ['Streak dan grafik fokus di Beranda StudySpace membantumu melihat seberapa jauh kamu sudah melangkah. Kemajuan yang terlihat memberi dorongan untuk lanjut.'] },
      { h: 'Beri hadiah kecil', p: ['Setelah menyelesaikan target, beri dirimu hadiah sederhana: camilan favorit, jalan sore, atau satu episode serial.'] },
      { h: 'Belajar bersama', p: ['Diskusi dengan teman atau menjelaskan materi kepada orang lain membuat belajar lebih menyenangkan, sekaligus menunjukkan bagian mana yang belum kamu kuasai.'] },
      { h: 'Maklumi hari yang buruk', p: ['Kalau ada hari yang terlewat, tidak apa-apa. Mulai lagi besok dengan sesi singkat. Streak bisa dibangun kembali.'] }
    ],
    cta: { href: 'index.html', label: 'Lihat progres di Beranda' }
  },

  /* ===== Artikel (Sumber Belajar) ===== */
  {
    id: 'active-recall', kind: 'sumber', tag: 'Teknik Belajar', img: 'artikel-recall', title: 'Active Recall: Menguji Ingatan, Bukan Sekadar Membaca Ulang',
    summary: 'Belajar dengan mengingat tanpa melihat catatan, teknik yang dinilai bermanfaat tinggi dalam tinjauan Dunlosky dkk. (2013).',
    lead: 'Membaca ulang terasa produktif karena materinya terasa akrab. Namun akrab belum tentu paham. Active recall membalik caranya: kamu menutup buku dan mencoba mengingat.',
    sections: [
      { h: 'Apa itu active recall?', p: ['Active recall adalah kebiasaan menarik informasi dari ingatan tanpa melihat sumbernya. Dalam penelitian, teknik ini dikenal juga sebagai practice testing atau retrieval practice.'] },
      { h: 'Mengapa efektif?', p: ['Tinjauan Dunlosky dkk. (2013) menilai practice testing bermanfaat tinggi karena efektif untuk berbagai usia dan jenis materi, sedangkan membaca ulang dan menandai teks dinilai kurang bermanfaat. Usaha untuk mengingat justru memperkuat ingatan, jadi terasa sedikit sulit itu wajar.'] },
      { h: 'Cara melakukannya', ul: ['Setelah membaca satu bagian, tutup buku lalu tulis semua yang kamu ingat.', 'Ubah judul dan subjudul menjadi pertanyaan, lalu jawab tanpa melihat catatan.', 'Buat kartu tanya-jawab (flashcard) untuk istilah dan rumus.', 'Kerjakan soal latihan sebelum membuka kunci jawaban.'] },
      { h: 'Setelah mencoba', p: ['Periksa jawabanmu, tandai bagian yang salah atau terlupa, lalu ulangi bagian itu. Bagian yang banyak terlupa bukan kegagalan, melainkan petunjuk apa yang perlu dipelajari lagi.'] }
    ],
    cta: { href: 'timer.html', label: 'Mulai sesi dengan Timer' }
  },
  {
    id: 'spaced-repetition', kind: 'sumber', tag: 'Teknik Belajar', img: 'artikel-spaced', title: 'Spaced Repetition: Mengulang di Waktu yang Tepat',
    summary: 'Sebarkan sesi belajar dalam beberapa hari agar ingatan bertahan lebih lama dibanding belajar sekaligus.',
    lead: 'Belajar semalam suntuk mungkin cukup untuk ujian besok, tetapi materinya cepat hilang. Spaced repetition mengatasinya dengan mengulang materi pada jarak waktu yang makin lebar.',
    sections: [
      { h: 'Kurva lupa', p: ['Hermann Ebbinghaus menemukan bahwa ingatan menurun cepat bila tidak diulang. Setiap kali materi diulang, penurunannya menjadi lebih lambat, sehingga kamu bisa menunggu lebih lama sebelum pengulangan berikutnya.'] },
      { h: 'Mengapa disebar, bukan dikebut?', p: ['Dalam tinjauan Dunlosky dkk. (2013), distributed practice atau belajar yang disebar masuk kelompok teknik dengan manfaat tinggi. Total waktu belajar boleh sama, tetapi hasilnya lebih awet bila dibagi ke beberapa hari.'] },
      { h: 'Contoh jadwal pengulangan', ul: ['Hari 1: pelajari materi baru.', 'Hari 2: ulangi singkat.', 'Hari 4 atau 5: ulangi lagi.', 'Sekitar 1 sampai 2 minggu kemudian: ulangi sekali lagi.'] },
      { h: 'Sesuaikan dengan jadwalmu', p: ['Contoh di atas hanyalah patokan. Hitung mundur dari tanggal ujianmu, lalu masukkan sesi pengulangan sebagai jadwal di Planner supaya tidak terlewat.'] }
    ],
    cta: { href: 'planner.html', label: 'Jadwalkan pengulangan' }
  },
  {
    id: 'teknik-pomodoro', kind: 'sumber', tag: 'Manajemen Waktu', img: 'artikel-pomodoro', title: 'Teknik Pomodoro dan Cara Menyesuaikannya',
    summary: 'Belajar dalam blok 25 menit dengan istirahat singkat. Kenali cara kerjanya dan sesuaikan dengan kebutuhanmu.',
    lead: 'Pomodoro adalah cara sederhana untuk memulai dan menjaga ritme belajar. Namun tidak ada satu pola yang cocok untuk semua orang.',
    sections: [
      { h: 'Cara kerjanya', p: ['Belajar fokus selama 25 menit, lalu istirahat 5 menit. Setelah empat sesi, ambil istirahat yang lebih panjang, sekitar 15 sampai 30 menit.'] },
      { h: 'Bukti ilmiahnya beragam', p: ['Hasil penelitian belum seragam. Sebuah studi pada mahasiswa menemukan istirahat terjadwal memberi manfaat pada suasana hati dan tampak lebih efisien dibanding istirahat yang diatur sendiri. Studi lain justru menemukan kelelahan naik dan motivasi turun lebih cepat, walaupun hasil akhirnya tidak berbeda.'] },
      { h: 'Sesuaikan dengan dirimu', ul: ['Tugas ringan atau hafalan: 25 menit fokus dan 5 menit istirahat sudah cukup.', 'Tugas yang butuh konsentrasi dalam: coba 45 sampai 50 menit fokus dan 10 menit istirahat.', 'Ubah durasi sesuai kebutuhan lewat tombol pengaturan di halaman Timer.'] },
      { h: 'Manfaatkan waktu istirahat', p: ['Berdiri, regangkan badan, minum air, atau tarik napas dalam. Hindari membuka media sosial karena istirahat 5 menit mudah berubah menjadi 30 menit.'] }
    ],
    cta: { href: 'timer.html', label: 'Coba Timer Pomodoro' }
  },
  {
    id: 'jadwal-mingguan', kind: 'sumber', tag: 'Perencanaan', img: 'artikel-jadwal', title: 'Menyusun Jadwal Belajar Mingguan yang Realistis',
    summary: 'Mulai dari kegiatan tetap, isi blok belajar di jam terbaikmu, lalu evaluasi setiap akhir pekan.',
    lead: 'Jadwal yang terlalu ambisius biasanya ditinggalkan di hari ketiga. Jadwal yang realistis justru lebih mudah dijalani dan terasa memuaskan saat dicentang.',
    sections: [
      { h: 'Mulai dari kegiatan tetap', p: ['Masukkan dulu hal yang tidak bisa digeser: jam sekolah atau kuliah, les, makan, dan tidur. Sisa waktu itulah ruang belajarmu.'] },
      { h: 'Isi blok belajar di jam terbaikmu', p: ['Kenali kapan kamu paling mudah fokus, pagi, sore, atau malam. Taruh materi tersulit di jam itu, dan pekerjaan ringan di waktu lain.'] },
      { h: 'Beri kategori warna', p: ['Planner StudySpace menyediakan kategori warna agar kamu bisa membedakan jenis kegiatan dengan sekali lihat, misalnya belajar utama dan kegiatan pendukung.'] },
      { h: 'Evaluasi tiap akhir pekan', p: ['Lihat jadwal mana yang selesai dan mana yang belum. Geser yang tertinggal, kurangi yang terlalu padat, lalu susun minggu berikutnya berdasarkan pengalaman itu.'] }
    ],
    cta: { href: 'planner.html', label: 'Buka Planner' }
  }
];
const articleById = id => ARTICLES.find(a => a.id === id);
const pageOf = a => 'artikel.html?id=' + a.id;

/* ---------- Panduan Belajar ---------- */
if ($('guideList')) {
  const guides = ARTICLES.filter(a => a.kind === 'panduan');
  const guideCard = a =>
    '<div class="guide"><img class="g-img" src="assets/images/' + a.img + '.svg" alt="" loading="lazy">' +
    '<h2>' + escHtml(a.title) + '</h2><p>' + escHtml(a.summary) + '</p>' +
    '<a class="more" href="' + pageOf(a) + '" aria-label="Baca panduan ' + escHtml(a.title) + '">Baca panduan →</a></div>';
  // Huruf besar/kecil dan spasi berlebih (awal, akhir, ganda) diabaikan saat mencari.
  const norm = s => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
  const renderGuides = (q = '') => {
    const key = norm(q);
    const list = key ? guides.filter(a => norm(a.title + ' ' + a.summary + ' ' + a.lead).includes(key)) : guides;
    $('guideList').innerHTML = list.length ? list.map(guideCard).join('')
      : '<p class="guide-empty" role="status">Panduan dengan kata kunci "' + escHtml(key) + '" tidak ditemukan.</p>';
  };
  renderGuides();

  // Pencarian: klik tombol kaca pembesar atau tekan Enter (keduanya memicu submit form).
  if ($('guideSearch')) {
    const input = $('guideSearch').querySelector('input');
    $('guideSearch').addEventListener('submit', e => { e.preventDefault(); renderGuides(input.value); });
    // Jika kolom dikosongkan, tampilkan lagi semua panduan.
    input.addEventListener('input', () => { if (!input.value.trim()) renderGuides(); });
  }
}

/* ---------- Halaman Artikel / Detail Panduan ---------- */
if ($('articleBody')) {
  const id = new URLSearchParams(location.search).get('id');
  const a = articleById(id);
  const back = a && a.kind === 'panduan'
    ? { href: 'panduan.html', label: '← Kembali ke panduan belajar' }
    : { href: 'sumber.html', label: '← Kembali ke sumber belajar' };
  $('backLink').href = back.href; $('backLink').textContent = back.label;
  // Tandai menu samping sesuai asal artikel
  document.querySelectorAll('.sidebar a').forEach(l => {
    if (l.getAttribute('href') === back.href) l.setAttribute('aria-current', 'page');
  });

  if (!a) {
    document.title = 'Artikel tidak ditemukan · StudySpace';
    $('articleBody').innerHTML = '<h1 class="a-title">Artikel tidak ditemukan</h1><p>Halaman yang kamu cari tidak tersedia. Silakan pilih dari daftar panduan atau sumber belajar.</p>';
  } else {
    document.title = a.title + ' · StudySpace';
    const body = a.sections.map(sec =>
      '<h2>' + escHtml(sec.h) + '</h2>' +
      (sec.p || []).map(t => '<p>' + escHtml(t) + '</p>').join('') +
      (sec.ul ? '<ul>' + sec.ul.map(t => '<li>' + escHtml(t) + '</li>').join('') + '</ul>' : '')).join('');
    const related = ARTICLES.filter(x => x.kind === a.kind && x.id !== a.id).slice(0, 3);
    $('articleBody').innerHTML =
      '<img class="a-hero" src="assets/images/' + a.img + '.svg" alt="">' +
      '<span class="a-tag">' + escHtml(a.tag) + '</span>' +
      '<h1 class="a-title">' + escHtml(a.title) + '</h1>' +
      '<p class="a-lead">' + escHtml(a.lead) + '</p>' + body +
      (a.cta ? '<a class="more a-cta" href="' + a.cta.href + '">' + escHtml(a.cta.label) + ' →</a>' : '') +
      '<div class="related"><h2>' + (a.kind === 'panduan' ? 'Panduan lainnya' : 'Artikel lainnya') + '</h2><div class="related-list">' +
      related.map(x => '<a href="' + pageOf(x) + '"><img src="assets/images/' + x.img + '.svg" alt="" loading="lazy"><span>' + escHtml(x.title) + '</span></a>').join('') +
      '</div></div>';
  }
}

/* ---------- Sumber belajar ---------- */
if ($('resGrid')) {
  const ext = [
    { t: 'Learning How to Learn', type: 'Kursus', img: 'sumber-kursus', src: 'Coursera · Barbara Oakley dan Terrence Sejnowski',
      d: 'Kursus daring tentang cara otak belajar: mode berpikir, memecah materi menjadi potongan kecil, dan menghindari ilusi paham.',
      url: 'https://www.coursera.org/learn/learning-how-to-learn' },
    { t: 'Learning How To Learn for Youth', type: 'Kursus', img: 'sumber-kursus', src: 'Coursera · Barbara Oakley',
      d: 'Versi untuk remaja yang membahas penyebab prokrastinasi, peran tidur dan olahraga bagi ingatan, serta belajar aktif.',
      url: 'https://www.coursera.org/learn/learning-how-to-learn-youth' },
    { t: 'Khan Academy Indonesia', type: 'Kursus', img: 'sumber-kursus', src: 'Khan Academy',
      d: 'Video pelajaran dan latihan soal berbagai mata pelajaran, tersedia dalam bahasa Indonesia.',
      url: 'https://id.khanacademy.org' },
    { t: 'Improving Students’ Learning With Effective Learning Techniques', type: 'Jurnal', img: 'sumber-jurnal', src: 'Dunlosky dkk., 2013 · Psychological Science in the Public Interest',
      d: 'Tinjauan terhadap 10 teknik belajar. Practice testing dan distributed practice dinilai paling bermanfaat.',
      url: 'https://doi.org/10.1177/1529100612453266' },
    { t: 'Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention', type: 'Jurnal', img: 'sumber-jurnal', src: 'Roediger dan Karpicke, 2006 · Psychological Science',
      d: 'Eksperimen yang menunjukkan bahwa menguji diri membantu ingatan jangka panjang lebih baik daripada membaca ulang.',
      url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x' }
  ];
  const resources = ARTICLES.filter(a => a.kind === 'sumber').map(a => ({
    t: a.title, type: 'Artikel', img: a.img, src: a.tag, d: a.summary, url: pageOf(a), internal: true
  })).concat(ext);

  const render = f => {
    $('resGrid').innerHTML = resources.filter(r => f === 'all' || r.type === f).map(r =>
      '<a class="res t-' + r.type + '" href="' + r.url + '"' + (r.internal ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' +
        '<img class="r-img" src="assets/images/' + r.img + '.svg" alt="" loading="lazy">' +
        '<span class="tag">' + r.type + '</span><h2>' + escHtml(r.t) + '</h2>' +
        '<small class="r-src">' + escHtml(r.src) + '</small><p>' + escHtml(r.d) + '</p>' +
        '<span class="go">' + (r.internal ? 'Baca artikel →' : 'Buka sumber ↗') + '</span></a>').join('');
  };
  document.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    document.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
    render(c.dataset.f);
  });
  render('all');
}

/* ---------- Pengaturan ---------- */
if ($('saveName')) {
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ss_' + k); return v === null ? d : v === '1'; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ss_' + k, v ? '1' : '0'); } catch (e) {} }
  };
  document.querySelectorAll('input[data-key]').forEach(i => {
    i.checked = store.get(i.dataset.key, i.checked);
    i.onchange = () => {
      store.set(i.dataset.key, i.checked);
      if (i.dataset.key === 'remind') onRemindToggle(i.checked);
    };
  });
  $('setName').value = getUser();
  $('saveName').onclick = () => {
    const v = $('setName').value.trim();
    if (!v) { $('saveMsg').textContent = 'Nama tidak boleh kosong.'; return; }
    setUser(v);
    const accs = getAccs(), em = getEmail();
    if (em && accs[em]) { accs[em].name = v; putAccs(accs); }
    $('saveMsg').textContent = 'Nama tersimpan.';
  };
  $('logoutBtn').onclick = () => { setUser(''); setEmail(''); location.href = 'login.html'; };
}

/* ---------- Pengingat jadwal ----------
   Jika "Pengingat jadwal belajar" aktif (key: ss_remind), setiap halaman memeriksa jadwal
   Planner hari ini dan memberi pengingat REMIND_BEFORE menit sebelum jadwal dimulai:
   lewat notifikasi browser (jika diizinkan) dan selalu lewat pesan di dalam halaman. */
const REMIND_BEFORE = 10; // menit
const REMINDED_KEY = 'ss_reminded'; // jadwal yang sudah diingatkan, agar tidak berulang
const remindOn = () => { try { return localStorage.getItem('ss_remind') !== '0'; } catch (e) { return true; } };
const canNotify = () => 'Notification' in window;

// Pesan pengingat di dalam halaman (tetap muncul walau notifikasi browser diblokir).
const showToast = text => {
  let box = $('remindToast');
  if (!box) {
    box = document.createElement('div');
    box.id = 'remindToast';
    box.className = 'toast';
    box.setAttribute('role', 'alert');
    document.body.appendChild(box);
  }
  box.innerHTML = '<span>' + escHtml(text) + '</span><a href="planner.html">Lihat jadwal</a>' +
    '<button type="button" aria-label="Tutup pengingat">×</button>';
  box.querySelector('button').onclick = () => { box.hidden = true; };
  box.hidden = false;
};

const sendReminder = (title, body) => {
  showToast(title + ': ' + body);
  if (canNotify() && Notification.permission === 'granted') {
    try {
      const n = new Notification(title, { body, icon: 'assets/images/favicon.svg' });
      n.onclick = () => { window.focus(); location.href = 'planner.html'; };
    } catch (e) {}
  }
};

const checkReminders = () => {
  if (!remindOn() || !isAuth()) return;
  let events = [], sent = {};
  try { const ev = JSON.parse(localStorage.getItem('ss_events')); if (Array.isArray(ev)) events = ev; } catch (e) {}
  try { const r = JSON.parse(localStorage.getItem(REMINDED_KEY)); if (r && typeof r === 'object') sent = r; } catch (e) {}
  const now = new Date(), today = todayKey(), nowMin = now.getHours() * 60 + now.getMinutes();
  Object.keys(sent).forEach(k => { if (!k.endsWith(today)) delete sent[k]; }); // buang catatan hari lain
  events.filter(e => !e.done && e.day === weekdayIdx(now)).forEach(e => {
    const startMin = Math.round(e.start * 60), left = startMin - nowMin, key = e.id + '@' + today;
    if (left > 0 && left <= REMIND_BEFORE && !sent[key]) {
      const hhmm = String(Math.floor(startMin / 60)).padStart(2, '0') + ':' + String(startMin % 60).padStart(2, '0');
      sendReminder('Pengingat jadwal', e.title + ' dimulai pukul ' + hhmm + ' (' + left + ' menit lagi).');
      sent[key] = Date.now();
    }
  });
  try { localStorage.setItem(REMINDED_KEY, JSON.stringify(sent)); } catch (e) {}
};

// Dipanggil saat toggle "Pengingat jadwal belajar" di Pengaturan diubah.
const onRemindToggle = on => {
  const msg = $('remindMsg');
  const say = t => { if (msg) msg.textContent = t; };
  if (!on) return say('Pengingat jadwal dinonaktifkan.');
  const info = 'Pengingat muncul ' + REMIND_BEFORE + ' menit sebelum jadwal di Planner dimulai.';
  if (!canNotify()) return say(info + ' Browser ini tidak mendukung notifikasi, jadi pengingat tampil di dalam halaman.');
  const done = perm => {
    if (perm === 'granted') {
      say('Pengingat jadwal aktif. ' + info);
      try { new Notification('Pengingat jadwal aktif', { body: info, icon: 'assets/images/favicon.svg' }); } catch (e) {}
    } else {
      say('Izin notifikasi browser tidak diberikan. ' + info + ' Pengingat tetap tampil di dalam halaman StudySpace.');
    }
    checkReminders();
  };
  if (Notification.permission === 'default') {
    const p = Notification.requestPermission(done); // browser lama memakai callback
    if (p && p.then) p.then(done);
  } else done(Notification.permission);
};

if (page !== 'login') {
  checkReminders();
  setInterval(checkReminders, 15000);
}
