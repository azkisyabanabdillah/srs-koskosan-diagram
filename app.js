/* KitaKos — aplikasi demo (tanpa server). Data contoh disimpan di localStorage browser. */
(function () {
  'use strict';

  var KEY = 'kitakos-demo-v1';
  var WA_NUMBER = '8888-7777-6666';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var ME_ROOM = 'B-07'; // penghuni yang sedang masuk di tampilan penghuni

  /* ---------- util ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var pd = function (s) { var p = s.slice(0, 10).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  var fd = function (s) { var d = pd(s); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); };
  var fdt = function (s) { var d = new Date(s); return fd(iso(d)) + ', ' + pad(d.getHours()) + '.' + pad(d.getMinutes()); };
  var addDays = function (d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; };
  var todayD = function () { var t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  var rp = function (n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); };
  var firstName = function (n) { return String(n || '').split(' ')[0]; };
  var monthName = function (key) { var p = key.split('-'); return MONTHS[+p[1] - 1] + ' ' + p[0]; };
  var floorOf = function (no) { var c = (no || 'A').charCodeAt(0) - 64; return c >= 1 && c <= 26 ? c : 1; };

  /* ---------- ikon ---------- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M4 21h16"/><path d="M14 12v.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    msg: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    snow: '<path d="M12 2v20M4.9 7l14.2 10M19.1 7 4.9 17"/>',
    wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/>',
    bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2"/>',
    desk: '<path d="M3 8h18M5 8v12M19 8v12M5 14h14"/>',
    wardrobe: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M9 12v.01M15 12v.01"/>',
    kitchen: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>'
  };
  var ic = function (n, s) {
    s = s || 18;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>';
  };

  /* ---------- data awal ---------- */
  function billMonth(payDay) {
    var t = todayD(), y = t.getFullYear(), m = t.getMonth();
    if (new Date(y, m, payDay) < t) { m++; if (m > 11) { m = 0; y++; } }
    return { y: y, m: m, key: y + '-' + pad(m + 1), due: iso(new Date(y, m, payDay)) };
  }

  function seed() {
    var t = todayD();
    var ago = function (n) { return iso(addDays(t, -n)); };
    var room = function (no, type, status, guest) {
      return { no: no, type: type, price: type === 'Deluxe' ? 1650000 : 1350000, payDay: 10, status: status, guest: guest || null };
    };
    var rooms = [
      room('A-01', 'Standard', 'occupied', { name: 'Rina Wulandari', phone: '0821 4455 9012', email: 'rina@email.com', start: '2026-03-01', end: '2027-02-28' }),
      room('A-04', 'Deluxe', 'occupied', { name: 'Dimas Pratama', phone: '0813 2298 7411', email: 'dimas@email.com', start: '2026-02-01', end: '2027-01-31' }),
      room('B-02', 'Deluxe', 'occupied', { name: 'Fajar Ramadhan', phone: '0877 1020 3344', email: 'fajar@email.com', start: '2026-08-01', end: '2027-07-31' }),
      room('B-07', 'Standard', 'occupied', { name: 'Nadia Putri', phone: '0812 7788 2201', email: 'nadia@email.com', start: '2026-01-01', end: '2026-12-31' }),
      room('C-01', 'Deluxe', 'booked', { name: 'Andi Saputra', phone: '0812 3456 7788', email: 'andi@email.com', date: ago(3) }),
      room('C-03', 'Standard', 'booked', { name: 'Rizky Fauzan', phone: '0856 3312 7800', email: 'rizky@email.com', date: ago(5) }),
      room('A-03', 'Deluxe', 'available'),
      room('A-06', 'Standard', 'available'),
      room('A-08', 'Standard', 'available'),
      room('B-05', 'Standard', 'available'),
      room('B-11', 'Deluxe', 'available'),
      room('C-05', 'Standard', 'available')
    ];
    var cur = billMonth(10);
    var now = new Date();
    var prev = new Date(now.getFullYear(), now.getMonth() - 1, 10);
    var curDue = new Date(now.getFullYear(), now.getMonth(), 10);
    var invoices = [
      { id: 'i1', roomNo: 'B-07', tenant: 'Nadia Putri', month: iso(prev).slice(0, 7), amount: 1350000, due: iso(prev), status: 'lunas',
        paidAt: new Date(prev.getFullYear(), prev.getMonth(), 9, 14, 20).toISOString(), verifiedAt: new Date(prev.getFullYear(), prev.getMonth(), 10, 9, 5).toISOString() },
      { id: 'i2', roomNo: 'A-04', tenant: 'Dimas Pratama', month: iso(curDue).slice(0, 7), amount: 1650000, due: iso(curDue), status: 'menunggu',
        paidAt: new Date(addDays(t, -2).setHours(10, 15, 0, 0)).toISOString(), verifiedAt: null },
      { id: 'i3', roomNo: 'B-07', tenant: 'Nadia Putri', month: cur.key, amount: 1350000, due: cur.due, status: 'terbit', paidAt: null, verifiedAt: null }
    ];
    var reports = [
      { id: 'r1', roomNo: 'B-07', tenant: 'Nadia Putri', text: 'Lampu lorong mati', date: ago(3) },
      { id: 'r2', roomNo: 'B-07', tenant: 'Nadia Putri', text: 'Keran netes', date: ago(1) },
      { id: 'r3', roomNo: 'A-04', tenant: 'Dimas Pratama', text: 'AC tidak dingin', date: ago(1) }
    ];
    return { rooms: rooms, invoices: invoices, reports: reports };
  }

  var S;
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && Array.isArray(d.rooms) && Array.isArray(d.invoices) && Array.isArray(d.reports)) return d;
      }
    } catch (e) { /* penyimpanan tidak tersedia */ }
    return seed();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
  var uid = function () { return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };

  var ui = { view: 'login', page: 'dashboard', open: {}, q: { penghuni: '', pemesanan: '' } };

  /* ---------- selektor data ---------- */
  var byNo = function (a, b) { return a.no.localeCompare(b.no, 'id', { numeric: true }); };
  var occ = function () { return S.rooms.filter(function (r) { return r.status === 'occupied'; }).sort(byNo); };
  var book = function () { return S.rooms.filter(function (r) { return r.status === 'booked'; }).sort(byNo); };
  var avail = function () { return S.rooms.filter(function (r) { return r.status === 'available'; }).sort(byNo); };
  var roomByNo = function (no) { return S.rooms.find(function (r) { return r.no === no; }); };
  var waiting = function () { return S.invoices.filter(function (i) { return i.status === 'menunggu'; }); };
  var me = function () { var r = roomByNo(ME_ROOM); return r && r.status === 'occupied' ? r : null; };
  var myInv = function () { var m = me(); return m ? S.invoices.filter(function (i) { return i.roomNo === m.no; }) : []; };
  var myRep = function () { var m = me(); return m ? S.reports.filter(function (r) { return r.roomNo === m.no; }) : []; };
  var facilities = function (r) {
    var f = [['AC', 'snow'], ['Wi-Fi', 'wifi'], ['Kamar mandi dalam', 'bath'], ['Meja belajar', 'desk'], ['Dapur', 'kitchen'], ['Lemari pakaian', 'wardrobe']];
    if (r.type === 'Deluxe') f.push(['Water heater', 'flame']);
    return f;
  };
  var payLabel = function (r) { return 'Setiap tanggal ' + r.payDay; };

  /* ---------- komponen ---------- */
  function head(eyebrow, title, sub, action) {
    return '<div class="head"><div><div class="eyebrow">' + esc(eyebrow) + '</div><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' + (action || '') + '</div>';
  }
  function kv(l, v, wide) { return '<div class="kv' + (wide ? ' wide' : '') + '"><small>' + esc(l) + '</small><b>' + v + '</b></div>'; }
  function row(o) {
    var open = ui.open[o.id];
    var meta = '';
    if (o.chip !== undefined) meta += '<div class="r-s">' + o.chip + '</div>';
    if (o.amount !== undefined) meta += '<div class="r-a">' + o.amount + '</div>';
    if (o.date !== undefined) meta += '<div class="r-d">' + o.date + '</div>';
    return '<div class="row' + (open ? ' open' : '') + '" data-id="' + esc(o.id) + '"><div class="row-main">' +
      '<span class="r-n">' + pad(o.n) + '</span>' +
      '<div class="r-t"><strong>' + o.title + '</strong><span>' + o.sub + '</span></div>' +
      '<div class="r-meta">' + meta + '</div>' +
      (o.detail ? '<button class="arrow" data-act="toggle" data-id="' + esc(o.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-label="Lihat rincian">' + ic('arrow', 18) + '</button>' : '') +
      '</div>' + (o.detail ? '<div class="r-detail"><div><div class="r-detail-in">' + o.detail + '</div></div></div>' : '') + '</div>';
  }
  function empty(icon, text) { return '<div class="empty">' + ic(icon, 28) + '<p>' + text + '</p></div>'; }
  function confirmBtn(label, act, data, cls) {
    return '<button class="btn ' + (cls || 'btn-danger') + '" data-act="' + act + '" ' + (data || '') + ' data-confirm="' + esc(label) + '">' + esc(label) + '</button>';
  }

  /* ---------- shell ---------- */
  function shell(content) {
    var admin = ui.view === 'admin';
    var nav = admin
      ? [['dashboard', 'home', 'Dashboard'], ['kamar', 'door', 'Kamar'], ['penghuni', 'users', 'Penghuni'], ['pemesanan', 'cal', 'Pemesanan'],
         ['tagihan', 'wallet', 'Tagihan', waiting().length], ['laporan', 'wrench', 'Laporan Kerusakan', S.reports.length]]
      : [['dashboard', 'home', 'Dashboard'], ['kamar', 'door', 'Kamar Saya'],
         ['tagihan', 'wallet', 'Tagihan', myInv().filter(function (i) { return i.status === 'terbit'; }).length], ['laporan', 'wrench', 'Laporan Kerusakan']];
    var items = nav.map(function (n) {
      return '<button class="nav-item' + (ui.page === n[0] ? ' on' : '') + '" data-act="nav" data-page="' + n[0] + '"' + (ui.page === n[0] ? ' aria-current="page"' : '') + '>' +
        ic(n[1], 20) + '<span>' + n[2] + '</span>' + (n[3] ? '<span class="badge">' + n[3] + '</span>' : '') + '</button>';
    }).join('');
    var m = me();
    var who = admin ? ['Pemilik', 'Admin', '<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P.building + '</svg>']
      : ['Penghuni', m ? m.guest.name : 'Penghuni', m ? m.guest.name.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase() : 'P'];
    var alerts = admin
      ? [[waiting().length, 'tagihan menunggu verifikasi'], [S.reports.length, 'laporan kerusakan aktif'], [book().length, 'pemesanan menunggu diproses']]
      : [[myInv().filter(function (i) { return i.status === 'terbit'; }).length, 'tagihan belum dibayar'], [myRep().length, 'laporan kerusakan diproses']];
    var alertsOn = alerts.filter(function (a) { return a[0] > 0; });
    var bell = alertsOn.length ? alertsOn.map(function (a) { return '<div class="p-line">' + ic('info', 18) + '<span><b>' + a[0] + '</b> ' + a[1] + '</span></div>'; }).join('')
      : '<div class="p-line">' + ic('check', 18) + '<span>Tidak ada pemberitahuan baru.</span></div>';
    return '<div class="app"><aside class="side">' +
      '<div class="brand">' + ic('door', 26) + '<span>KitaKos</span></div>' +
      '<div class="prop"><span class="prop-ic">' + ic('building', 20) + '</span><div><small>Properti aktif</small><b>KitaKos Cempaka</b></div></div>' +
      '<nav class="nav" aria-label="Menu utama"><div class="nav-label">MENU UTAMA</div>' + items + '</nav>' +
      '<div class="side-foot"><button class="nav-item out" data-act="logout" aria-label="Keluar">' + ic('out', 20) + '<span>Keluar</span></button></div>' +
      '</aside><div class="main"><header class="top">' +
      '<div class="dd"><button class="icon-btn" data-act="dd" aria-label="Pemberitahuan">' + ic('bell', 20) + (alertsOn.length ? '<i class="dot"></i>' : '') + '</button><div class="panel bell" hidden><div class="p-title">PEMBERITAHUAN</div>' + bell + '</div></div>' +
      '<div class="dd"><button class="who" data-act="dd" aria-label="Ganti tampilan"><span class="avatar">' + (admin ? who[2] : esc(who[2])) + '</span><span class="who-t"><small>' + who[0] + '</small><b>' + esc(who[1]) + '</b></span>' + ic('chev', 16) + '</button>' +
      '<div class="panel" hidden><div class="p-title">TAMPILAN</div>' +
      '<button class="p-item" data-act="view" data-v="penghuni">' + ic('users', 18) + 'Penghuni' + (!admin ? ic('check', 16) : '') + '</button>' +
      '<button class="p-item" data-act="view" data-v="admin">' + ic('building', 18) + 'Admin' + (admin ? ic('check', 16) : '') + '</button><hr>' +
      '<button class="p-item" data-act="reset">' + ic('clock', 18) + 'Reset data demo</button></div></div>' +
      '</header><main id="page">' + content + '</main></div></div>';
  }

  /* ---------- halaman: login ---------- */
  function loginView() {
    return '<div class="login"><form class="login-card" id="login-form" autocomplete="off">' +
      '<div class="logo">' + ic('door', 28) + 'KitaKos</div>' +
      '<h1>Masuk ke KitaKos</h1><p class="lead">Gunakan akun demo untuk membuka Dashboard.</p>' +
      '<div class="field"><label for="lg-id">ID pengguna</label><input class="input" id="lg-id" type="text"></div>' +
      '<div class="field"><label for="lg-pw">Kata sandi</label><input class="input" id="lg-pw" type="password"></div>' +
      '<button class="btn btn-primary btn-block" type="submit">Masuk</button>' +
      '<p class="note">Mode demo · Tidak menggunakan akun atau server.</p></form></div>';
  }

  /* ---------- admin: dashboard ---------- */
  function revenueChart() {
    var vals = [3.9, 4.2, 4.6, 4.8, 5.1, 5.4], W = 520, H = 210, pl = 36, pt = 24, pb = 28, max = 6;
    var ph = H - pt - pb, step = (W - pl - 8) / vals.length, bw = 44, now = new Date();
    var out = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pendapatan 6 bulan terakhir (data contoh)">';
    [0, 2, 4, 6].forEach(function (g) {
      var y = pt + ph * (1 - g / max);
      out += '<line x1="' + pl + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '" stroke="#E9E1D9" stroke-dasharray="' + (g ? '3 4' : '0') + '"/><text x="' + (pl - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + (g ? g + 'jt' : '0') + '</text>';
    });
    vals.forEach(function (v, i) {
      var d = new Date(now.getFullYear(), now.getMonth() - (vals.length - 1 - i), 1);
      var x = pl + i * step + (step - bw) / 2, y = pt + ph * (1 - v / max), last = i === vals.length - 1;
      out += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (pt + ph - y) + '" rx="8" fill="' + (last ? '#4E342A' : '#E2D3C7') + '"><title>' + MONTHS[d.getMonth()] + ': Rp ' + String(v).replace('.', ',') + ' juta</title></rect>' +
        '<text class="val" x="' + (x + bw / 2) + '" y="' + (y - 7) + '" text-anchor="middle">' + String(v).replace('.', ',') + 'jt</text>' +
        '<text x="' + (x + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + MON[d.getMonth()] + '</text>';
    });
    return out + '</svg>';
  }
  function donut(parts) {
    var total = parts.reduce(function (s, p) { return s + p.n; }, 0) || 1, R = 52, C = 2 * Math.PI * R, off = 0;
    var out = '<svg class="donut" viewBox="0 0 150 150" role="img" aria-label="Distribusi status kamar"><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="#F1E8E1" stroke-width="20"/>';
    parts.forEach(function (p) {
      if (!p.n) return;
      var len = p.n / total * C;
      out += '<circle cx="75" cy="75" r="' + R + '" fill="none" stroke="' + p.c + '" stroke-width="20" stroke-dasharray="' + Math.max(len - 2, 0.5) + ' ' + (C - Math.max(len - 2, 0.5)) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 75 75)"/>';
      off += len;
    });
    return out + '<text class="c" x="75" y="77" text-anchor="middle">' + S.rooms.length + '</text><text class="l" x="75" y="94" text-anchor="middle">kamar</text></svg>';
  }
  function adminDashboard() {
    var total = S.rooms.length, o = occ().length, b = book().length, a = avail();
    var pct = total ? Math.round(o / total * 100) : 0, w = waiting(), sum = w.reduce(function (s, i) { return s + i.amount; }, 0);
    var t = new Date(), vals = [5.1, 5.4], growth = ((vals[1] / vals[0] - 1) * 100).toFixed(1).replace('.', ',');
    var revTotal = [3.9, 4.2, 4.6, 4.8, 5.1, 5.4].reduce(function (s, v) { return s + v; }, 0);
    var stat = function (cls, icon, lbl, num, meta) {
      return '<div class="card stat"><span class="ico ' + cls + '">' + ic(icon, 22) + '</span><div><div class="lbl">' + lbl + '</div><div class="num">' + num + '</div><div class="meta">' + meta + '</div></div></div>';
    };
    return head((DAYS[t.getDay()] + ', ' + t.getDate() + ' ' + MONTHS[t.getMonth()] + ' ' + t.getFullYear()), 'Selamat datang di KitaKos', 'Berikut ringkasan aktivitas KitaKos hari ini.',
      '<button class="btn btn-primary" data-act="nav" data-page="kamar">' + ic('plus', 18) + 'Tambah kamar</button>') +
      '<div class="stats">' +
      stat('t1', 'building', 'Total Kamar', total, o + ' kamar terisi') +
      stat('t2', 'users', 'Tingkat Hunian', pct + '%', o + ' dari ' + total + ' kamar') +
      stat('t3', 'wallet', 'Tagihan Belum Lunas', w.length, rp(sum)) +
      stat('t4', 'wrench', 'Laporan Aktif', S.reports.length, S.reports.length ? 'perlu ditindaklanjuti' : 'semua selesai') + '</div>' +
      '<div class="grid-2"><section class="card"><h2>Pendapatan bulanan</h2><p class="sub">Performa pemasukan 6 bulan terakhir (data contoh)</p>' +
      '<div class="big">Rp ' + String(revTotal.toFixed(1)).replace('.', ',') + ' juta <span class="pill">&#8593; ' + growth + '% dari bulan lalu</span></div>' + revenueChart() + '</section>' +
      '<section class="card"><h2>Status kamar</h2><p class="sub">Distribusi ' + total + ' kamar</p><div class="donut-wrap">' +
      donut([{ n: o, c: '#4E342A' }, { n: b, c: '#C7A58F' }, { n: a.length, c: '#E9DDD3' }]) +
      '<div class="legend"><div><i style="background:#4E342A"></i>Terisi<b>' + o + '</b></div><div><i style="background:#C7A58F"></i>Dipesan<b>' + b + '</b></div><div><i style="background:#E9DDD3"></i>Tersedia<b>' + a.length + '</b></div></div></div></section></div>' +
      '<section class="card"><h2>Kamar tersedia</h2><p class="sub">' + a.length + ' kamar siap ditempati</p>' +
      (a.length ? '<div class="avail-list">' + a.map(function (r) {
        return '<button class="avail-item" data-act="nav" data-page="kamar"><span class="ico t1" style="width:38px;height:38px;border-radius:10px;display:grid;place-items:center">' + ic('door', 18) + '</span><span><b>' + esc(r.no) + '</b><small>' + r.type + ' · ' + rp(r.price) + '</small></span>' + ic('arrow', 16) + '</button>';
      }).join('') + '</div>' : empty('door', 'Tidak ada kamar kosong saat ini.')) + '</section>';
  }

  /* ---------- admin: kamar ---------- */
  function adminKamar() {
    var a = avail();
    return head('Properti', 'Kamar', 'Kamar yang masih tersedia dan siap ditempati.',
      '<button class="btn btn-primary" data-act="room-new">' + ic('plus', 18) + 'Tambah kamar</button>') +
      (a.length ? '<div class="rooms">' + a.map(function (r) {
        return '<article class="room"><div class="ph"><img src="images/ruangan.jpg" alt="Foto kamar ' + esc(r.no) + '" loading="lazy"><span class="tag">Tersedia</span></div>' +
          '<div class="bd"><span class="ty">' + r.type + '</span><h3>Kamar ' + esc(r.no) + '</h3><span class="fac">AC · Wi-Fi · Kamar mandi · Dapur</span>' +
          '<div class="ft"><span class="pr">' + rp(r.price) + '<small>/bulan</small></span><button class="go" data-act="room-open" data-no="' + esc(r.no) + '" aria-label="Buka detail kamar ' + esc(r.no) + '">' + ic('arrow', 18) + '</button></div></div></article>';
      }).join('') + '</div>' : '<div class="card">' + empty('door', 'Semua kamar sedang terisi atau dipesan.<br>Klik <b>Tambah kamar</b> untuk menambah unit baru.') + '</div>');
  }

  /* ---------- admin: penghuni & pemesanan ---------- */
  function penghuniRows() {
    var q = ui.q.penghuni.trim().toLowerCase();
    var list = occ().filter(function (r) { return !q || r.guest.name.toLowerCase().indexOf(q) > -1 || r.no.toLowerCase().indexOf(q) > -1; });
    return { n: list.length, html: list.length ? list.map(function (r, i) {
      return row({ id: 'p-' + r.no, n: i + 1, title: esc(r.guest.name), sub: 'Kamar ' + esc(r.no) + ' · ' + r.type,
        chip: '<span class="chip ok">Aktif</span>', date: fd(r.guest.end),
        detail: '<div class="kvs">' + kv('Nomor telepon', esc(r.guest.phone)) + kv('Email', esc(r.guest.email)) + kv('Harga kamar', rp(r.price)) +
          kv('Tanggal pembayaran', payLabel(r)) + kv('Mulai sewa', fd(r.guest.start)) + kv('Akhir sewa', fd(r.guest.end)) + '</div>' +
          '<div class="actions">' + confirmBtn('Hapus penghuni', 'guest-del', 'data-no="' + esc(r.no) + '"') + '</div>' });
    }).join('') : empty('users', q ? 'Tidak ada penghuni yang cocok.' : 'Belum ada penghuni.') };
  }
  function adminPenghuni() {
    var r = penghuniRows();
    return head('Penghuni', 'Penghuni', 'Daftar penghuni aktif KitaKos Cempaka.') +
      '<section class="card list l-pen"><div class="list-bar"><div class="search">' + ic('search', 18) + '<input class="input" data-q="penghuni" type="search" placeholder="Cari nama atau kamar penghuni..." value="' + esc(ui.q.penghuni) + '" aria-label="Cari penghuni"></div><span class="count" id="count">' + r.n + ' data</span></div><div id="list">' + r.html + '</div></section>';
  }
  function pemesananRows() {
    var q = ui.q.pemesanan.trim().toLowerCase();
    var list = book().filter(function (r) { return !q || r.guest.name.toLowerCase().indexOf(q) > -1 || r.no.toLowerCase().indexOf(q) > -1; });
    return { n: list.length, html: list.length ? list.map(function (r, i) {
      return row({ id: 'b-' + r.no, n: i + 1, title: esc(r.guest.name), sub: 'Kamar ' + esc(r.no) + ' · ' + r.type,
        chip: '<span class="chip warn">Menunggu</span>', date: fd(r.guest.date),
        detail: '<div class="kvs">' + kv('Nomor telepon', esc(r.guest.phone)) + kv('Email', esc(r.guest.email)) + kv('Harga kamar', rp(r.price)) + kv('Tanggal pembayaran', payLabel(r)) + '</div>' +
          '<div class="actions"><button class="btn btn-danger" data-act="book-cancel" data-no="' + esc(r.no) + '">Batalkan pesanan</button><button class="btn btn-primary" data-act="book-fill" data-no="' + esc(r.no) + '">Isi kamar</button></div>' });
    }).join('') : empty('cal', q ? 'Tidak ada pesanan yang cocok.' : 'Belum ada pesanan.') };
  }
  function adminPemesanan() {
    var r = pemesananRows();
    return head('Pemesanan', 'Pemesanan', 'Calon penghuni yang sudah memesan kamar.') +
      '<section class="card list l-book"><div class="list-bar"><div class="search">' + ic('search', 18) + '<input class="input" data-q="pemesanan" type="search" placeholder="Cari nama atau kamar pesanan..." value="' + esc(ui.q.pemesanan) + '" aria-label="Cari pesanan"></div><span class="count" id="count">' + r.n + ' data</span></div><div id="list">' + r.html + '</div></section>';
  }

  /* ---------- tagihan ---------- */
  function invRows(list, admin) {
    var shown = list.filter(function (i) { return i.status !== 'terbit'; }).sort(function (a, b) {
      if (a.status !== b.status) return a.status === 'menunggu' ? -1 : 1;
      return b.due.localeCompare(a.due);
    });
    if (!shown.length) return empty('wallet', admin ? 'Belum ada tagihan.' : 'Belum ada riwayat pembayaran.');
    return shown.map(function (i, k) {
      var r = roomByNo(i.roomNo), wait = i.status === 'menunggu';
      var detail = '<div class="kvs">' + kv('Penghuni', esc(i.tenant)) + kv('Kamar', 'Kamar ' + esc(i.roomNo)) + kv('Periode', monthName(i.month)) +
        kv('Nominal', rp(i.amount)) + kv('Tanggal dan jam bayar', i.paidAt ? fdt(i.paidAt) : '-') +
        kv('Diverifikasi pemilik', i.verifiedAt ? fdt(i.verifiedAt) : (admin ? 'Belum diverifikasi' : 'Menunggu pengecekan pemilik')) + '</div>';
      if (admin) {
        detail += '<div class="actions">' + (wait ? '<button class="btn btn-primary" data-act="inv-verify" data-id="' + esc(i.id) + '">' + ic('check', 16) + 'Verifikasi (Lunas)</button>' : confirmBtn('Hapus', 'inv-del', 'data-id="' + esc(i.id) + '"')) + '</div>';
      }
      return row({ id: 'v-' + i.id, n: k + 1, title: 'Kamar ' + esc(i.roomNo) + ' · ' + (r ? payLabel(r) : 'Setiap tanggal ' + pd(i.due).getDate()), sub: esc(i.tenant),
        chip: '<span class="chip ' + (wait ? 'warn' : 'ok') + '">' + (wait ? 'Menunggu verifikasi' : 'Lunas') + '</span>', amount: rp(i.amount), date: 'Tgl. ' + fd(i.due), detail: detail });
    }).join('');
  }
  function adminTagihan() {
    return head('Keuangan', 'Tagihan & pembayaran', 'Buat tagihan berdasarkan kamar dan tanggal pembayaran.',
      '<button class="btn btn-primary" data-act="inv-new">' + ic('plus', 18) + 'Buat tagihan</button>') +
      '<section class="card list l-inv">' + invRows(S.invoices, true) + '</section>';
  }

  /* ---------- laporan ---------- */
  function adminLaporan() {
    var list = S.reports.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
    return head('Pemeliharaan', 'Laporan kerusakan', 'Tindak lanjuti laporan fasilitas dari penghuni.') +
      '<section class="card list l-rep">' + (list.length ? list.map(function (r, i) {
        return row({ id: 'l-' + r.id, n: i + 1, title: 'Kamar ' + esc(r.roomNo), sub: esc(r.text), date: fd(r.date),
          detail: '<div class="kvs">' + kv('Pelapor', esc(r.tenant)) + kv('Kamar', 'Kamar ' + esc(r.roomNo)) + kv('Tanggal lapor', fd(r.date)) + kv('Masalah', esc(r.text), true) + '</div>' +
            '<div class="actions"><button class="btn btn-primary" data-act="rep-done" data-id="' + esc(r.id) + '">' + ic('check', 16) + 'Tandai selesai</button></div>' });
      }).join('') : empty('wrench', 'Tidak ada laporan aktif. Semua masalah sudah selesai.')) + '</section>';
  }

  /* ---------- penghuni: dashboard ---------- */
  function greet() { var h = new Date().getHours(); return h < 11 ? 'pagi' : h < 15 ? 'siang' : h < 18 ? 'sore' : 'malam'; }
  function noRoom() { return head('Kamar saya', 'Belum ada kamar', 'Akun ini belum menempati kamar.') + '<div class="card">' + empty('door', 'Kamar ' + ME_ROOM + ' sedang tidak dihuni.<br>Pindah ke tampilan <b>Admin</b> untuk mengisi kamar, atau pilih <b>Reset data demo</b>.') + '</div>'; }
  function tenantDashboard() {
    var m = me(); if (!m) return noRoom();
    var t = new Date(), invs = myInv(), open = invs.filter(function (i) { return i.status === 'terbit'; }).sort(function (a, b) { return a.due.localeCompare(b.due); })[0];
    var cur = open || invs.filter(function (i) { return i.status !== 'terbit'; }).sort(function (a, b) { return b.due.localeCompare(a.due); })[0];
    var billCard;
    if (open) {
      var isNow = open.month === iso(t).slice(0, 7);
      billCard = '<div class="bill"><div class="l"><span class="ico">' + ic('wallet', 24) + '</span><div><small>' + (isNow ? 'Tagihan bulan ini' : 'Tagihan ' + monthName(open.month)) + '</small><div class="amt">' + rp(open.amount) + '</div><div class="due">' + ic('clock', 14) + 'Jatuh tempo ' + fd(open.due) + '</div></div></div>' +
        '<button class="btn btn-primary" data-act="pay-open" data-id="' + esc(open.id) + '">Bayar sekarang ' + ic('arrow', 16) + '</button></div>';
    } else if (cur) {
      var ok = cur.status === 'lunas';
      billCard = '<div class="bill"><div class="l"><span class="ico">' + ic(ok ? 'check' : 'clock', 24) + '</span><div><small>Tagihan ' + monthName(cur.month) + '</small><div class="amt">' + rp(cur.amount) + '</div><div class="due">' + (ok ? 'Sudah dibayar' : 'Pembayaran dikirim ' + fdt(cur.paidAt)) + '</div></div></div>' +
        '<span class="chip ' + (ok ? 'ok' : 'warn') + '">' + (ok ? 'Lunas' : 'Menunggu verifikasi') + '</span></div>';
    } else {
      billCard = '<div class="bill"><div class="l"><span class="ico">' + ic('check', 24) + '</span><div><small>Tagihan</small><div class="amt">Tidak ada</div><div class="due">Belum ada tagihan untukmu.</div></div></div></div>';
    }
    var rep = myRep().sort(function (a, b) { return b.date.localeCompare(a.date); })[0];
    var status = rep
      ? '<div class="status-box"><span class="ico" style="background:var(--warn-bg);color:var(--warn)">' + ic('wrench', 20) + '</span><div><b>' + esc(rep.text) + '</b><span>Kamar ' + esc(rep.roomNo) + ' · ' + fd(rep.date) + '</span><div style="margin-top:8px"><span class="chip warn">Terkirim, menunggu ditangani</span></div></div></div>'
      : '<div class="status-box"><span class="ico" style="background:var(--ok-bg);color:var(--ok)">' + ic('check', 20) + '</span><div><b>Tidak ada laporan aktif</b><span>Semua laporanmu sudah selesai.</span></div></div>';
    return '<section class="hero"><div class="eyebrow">' + DAYS[t.getDay()] + ', ' + t.getDate() + ' ' + MONTHS[t.getMonth()] + ' ' + t.getFullYear() + '</div><h1>Selamat ' + greet() + ', ' + esc(firstName(m.guest.name)) + '</h1><p>Semua kebutuhan kosmu, dalam satu tempat.</p></section>' +
      '<div class="grid-2e"><section class="card">' + billCard + '</section>' +
      '<section class="card myroom"><div class="eyebrow">Kamar saya</div><div class="no">' + esc(m.no) + '</div><p class="sub">Tipe ' + m.type + ' · Lantai ' + floorOf(m.no) + '</p><div style="margin-top:12px"><span class="chip ok">Aktif sampai ' + fd(m.guest.end) + '</span></div></section></div>' +
      '<div class="grid-2e"><section class="card"><h2>Akses cepat</h2><p class="sub">Apa yang ingin kamu lakukan?</p><div class="quick">' +
      '<button class="qa" data-act="rep-new"><span class="ico">' + ic('wrench', 20) + '</span><b>Lapor kerusakan</b><span>Kami siap membantu</span></button>' +
      '<button class="qa" data-act="nav" data-page="kamar"><span class="ico">' + ic('door', 20) + '</span><b>Detail kamar</b><span>Lihat fasilitas kamar</span></button>' +
      '<a class="qa" href="https://wa.me/' + WA_NUMBER.replace(/-/g, '') + '" target="_blank" rel="noopener"><span class="ico">' + ic('msg', 20) + '</span><b>Hubungi pemilik</b><span>Lewat WhatsApp</span></a>' +
      '</div></section><section class="card"><h2>Status laporan</h2>' + status + '</section></div>';
  }

  /* ---------- penghuni: kamar saya ---------- */
  function tenantKamar() {
    var m = me(); if (!m) return noRoom();
    var s = pd(m.guest.start), e = pd(m.guest.end), t = todayD();
    var totalD = Math.max(1, Math.round((e - s) / 864e5)), left = Math.max(0, Math.round((e - t) / 864e5)), pct = Math.min(100, Math.max(0, Math.round((1 - left / totalD) * 100)));
    var months = Math.round(totalD / 30.4);
    var leftTxt = left === 0 ? 'Masa sewa berakhir hari ini' : 'sisa ' + (left >= 14 ? Math.floor(left / 7) + ' minggu ' + (left % 7 ? (left % 7) + ' hari' : '') : left + ' hari');
    var mine = myInv().filter(function (i) { return i.month === iso(t).slice(0, 7); })[0];
    var openBill = myInv().filter(function (i) { return i.status === 'terbit'; }).sort(function (a, b) { return a.due.localeCompare(b.due); })[0];
    var payNow = mine && mine.status === 'lunas' ? '<span class="chip ok">Tagihan bulan ini lunas</span>'
      : mine && mine.status === 'menunggu' ? '<span class="chip warn">Menunggu verifikasi</span>'
      : openBill ? '<span class="chip bad">Tagihan ' + monthName(openBill.month) + ' belum dibayar</span>'
      : '<span class="chip ok">Tidak ada tagihan tertunda</span>';
    var fac = facilities(m);
    var shots = [['ruangan.jpg', 'Ruangan'], ['dapur.jpg', 'Dapur'], ['kamar-mandi.svg', 'Kamar mandi']];
    return head('Kamar saya', 'Kamar ' + m.no, '') +
      '<section class="card"><div class="kamar-top"><button class="big-ph" data-act="photo" data-src="images/ruangan.jpg" data-cap="Ruangan · Kamar ' + esc(m.no) + '" aria-label="Perbesar foto"><img src="images/ruangan.jpg" alt="Foto kamar ' + esc(m.no) + '"></button>' +
      '<div><div class="eyebrow">Kamar saya</div><h2>Kamar ' + esc(m.no) + '</h2><p>Kamar nyaman di lantai ' + floorOf(m.no) + ' dengan pencahayaan alami dan fasilitas lengkap untuk kebutuhan harian.</p>' +
      '<div class="chips">' + fac.slice(0, 4).map(function (f) { return '<span class="c">' + ic(f[1], 14) + f[0] + '</span>'; }).join('') + '</div>' +
      '<div class="facts t"><div><small>Mulai sewa</small><b>' + fd(m.guest.start) + '</b></div><div><small>Masa sewa</small><b>' + months + ' bulan</b></div><div><small>Harga per bulan</small><b>' + rp(m.price) + '</b></div></div>' +
      '<div class="cta-row"><a class="btn btn-ghost" href="https://wa.me/' + WA_NUMBER.replace(/-/g, '') + '" target="_blank" rel="noopener">' + ic('msg', 16) + 'Hubungi pemilik</a><button class="btn btn-primary" data-act="rep-new">' + ic('wrench', 16) + 'Lapor kerusakan</button></div></div></div>' +
      '<div class="gallery" style="margin:22px 0 0">' + shots.map(function (x) { return '<button class="shot" data-act="photo" data-src="images/' + x[0] + '" data-cap="' + x[1] + ' · Kamar ' + esc(m.no) + '" aria-label="Perbesar foto ' + x[1] + '"><img src="images/' + x[0] + '" alt="' + x[1] + '"><span>' + x[1] + '</span></button>'; }).join('') + '</div></section>' +
      '<div class="sections"><section class="card"><h2>Masa sewa</h2><p class="sub">Berakhir ' + fd(m.guest.end) + ' · ' + leftTxt + '</p><div class="bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div><div class="mini">' + pct + '% masa sewa berjalan (mulai ' + fd(m.guest.start) + ')</div></section>' +
      '<section class="card"><h2>Info pembayaran</h2><p class="sub">Bayar ' + payLabel(m).toLowerCase() + ' · ' + rp(m.price) + '</p><div style="margin-top:14px">' + payNow + '</div><div class="mini">Pembayaran lewat nomor WhatsApp pemilik: <b>' + WA_NUMBER + '</b></div></section>' +
      '<section class="card"><h2>Fasilitas</h2><div class="fac-grid">' + fac.map(function (f) { return '<span class="c">' + ic(f[1], 18) + f[0] + '</span>'; }).join('') + '</div></section>' +
      '<section class="card"><h2>Aturan kos</h2><ul class="rules"><li>' + ic('check', 16) + 'Jam malam pukul 22.00. Pintu pagar dikunci setelahnya.</li><li>' + ic('check', 16) + 'Tamu hanya boleh berkunjung sampai pukul 21.00 dan melapor ke penjaga.</li><li>' + ic('check', 16) + 'Jaga kebersihan kamar, dapur, dan area bersama.</li><li>' + ic('check', 16) + 'Dilarang merokok di dalam kamar.</li></ul></section></div>';
  }

  /* ---------- penghuni: tagihan & laporan ---------- */
  function tenantTagihan() {
    var m = me(); if (!m) return noRoom();
    return head('Keuangan', 'Tagihan & pembayaran', 'Lihat tagihan dan riwayat pembayaranmu.') + '<section class="card list l-inv">' + invRows(myInv(), false) + '</section>';
  }
  function tenantLaporan() {
    var m = me(); if (!m) return noRoom();
    var list = myRep().sort(function (a, b) { return b.date.localeCompare(a.date); });
    return head('Pemeliharaan', 'Laporan kerusakan', 'Laporkan kendala dan pantau proses perbaikannya.',
      '<button class="btn btn-primary" data-act="rep-new">' + ic('plus', 18) + 'Buat laporan</button>') +
      '<section class="card list l-rep plain">' + (list.length ? list.map(function (r, i) {
        return row({ id: 'm-' + r.id, n: i + 1, title: 'Kamar ' + esc(r.roomNo), sub: esc(r.text), date: fd(r.date) });
      }).join('') : empty('check', 'Tidak ada laporan aktif.')) + '</section>';
  }

  /* ---------- render ---------- */
  function pageHtml() {
    if (ui.view === 'admin') {
      return ({ dashboard: adminDashboard, kamar: adminKamar, penghuni: adminPenghuni, pemesanan: adminPemesanan, tagihan: adminTagihan, laporan: adminLaporan }[ui.page] || adminDashboard)();
    }
    return ({ dashboard: tenantDashboard, kamar: tenantKamar, tagihan: tenantTagihan, laporan: tenantLaporan }[ui.page] || tenantDashboard)();
  }
  function render() {
    var app = $('#app');
    app.innerHTML = ui.view === 'login' ? loginView() : shell(pageHtml());
    document.title = 'KitaKos';
  }

  /* ---------- modal & toast ---------- */
  function openModal(html, cls) {
    $('#modal').innerHTML = '<div class="scrim" data-act="scrim"><div class="mcard ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div></div>';
    var f = $('#modal input:not([disabled]), #modal textarea, #modal select');
    if (f && !/lightbox/.test(cls || '')) setTimeout(function () { try { f.focus(); } catch (e) { /* abaikan */ } }, 30);
  }
  function closeModal() { $('#modal').innerHTML = ''; }
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2800);
  }
  var mhead = function (eyebrow, title) {
    return '<div class="mhead"><div>' + (eyebrow ? '<div class="eyebrow">' + eyebrow + '</div>' : '') + '<h2>' + title + '</h2></div><button class="close" data-act="close" aria-label="Tutup">' + ic('x', 18) + '</button></div>';
  };

  function modalAddRoom() {
    var days = ''; for (var d = 1; d <= 28; d++) days += '<option value="' + d + '">' + d + '</option>';
    openModal(mhead('KitaKos', 'Tambah kamar baru') +
      '<form id="f-room" novalidate><div class="form2"><div class="field"><label for="f-no">Nomor kamar</label><input class="input" id="f-no" placeholder="Contoh: C-04" autocomplete="off"></div>' +
      '<div class="field"><label for="f-type">Tipe kamar</label><select class="select" id="f-type"><option>Standard</option><option>Deluxe</option></select></div>' +
      '<div class="field"><label for="f-price">Harga per bulan</label><input class="input" id="f-price" inputmode="numeric" placeholder="1350000" autocomplete="off"></div>' +
      '<div class="field"><label for="f-day">Tanggal pembayaran</label><select class="select" id="f-day">' + days + '</select></div></div>' +
      '<div class="err" id="f-err"></div><div class="actions" style="margin-top:0"><button type="button" class="btn btn-ghost" data-act="close">Batal</button><button type="submit" class="btn btn-primary">Simpan kamar</button></div></form>', '');
  }

  function modalRoom(no) {
    var r = roomByNo(no); if (!r) return;
    openModal(mhead(r.type.toUpperCase(), 'Kamar ' + esc(r.no)) +
      '<div class="gallery"><button class="shot" data-act="photo" data-src="images/ruangan.jpg" data-cap="Ruangan"><img src="images/ruangan.jpg" alt="Ruangan"><span>Ruangan</span></button>' +
      '<button class="shot" data-act="photo" data-src="images/dapur.jpg" data-cap="Dapur"><img src="images/dapur.jpg" alt="Dapur"><span>Dapur</span></button>' +
      '<button class="shot" data-act="photo" data-src="images/kamar-mandi.svg" data-cap="Kamar mandi"><img src="images/kamar-mandi.svg" alt="Kamar mandi"><span>Kamar mandi</span></button></div>' +
      '<div class="facts"><div class="kv"><small>Tipe</small><b>' + r.type + '</b></div><div class="kv"><small>Harga</small><b>' + rp(r.price) + '/bulan</b></div><div class="kv"><small>Tanggal bayar</small><b>' + payLabel(r) + '</b></div></div>' +
      '<h3>Data calon penghuni</h3><p class="hint">Isi nama terlebih dahulu, lalu pilih tujuan kamar.</p>' +
      '<div class="form2"><div class="field full"><label for="g-name">Nama lengkap</label><input class="input" id="g-name" placeholder="Nama calon penghuni" autocomplete="off"></div>' +
      '<div class="field"><label for="g-phone">No. telepon</label><input class="input" id="g-phone" type="tel" placeholder="08xx xxxx xxxx" autocomplete="off"></div>' +
      '<div class="field"><label for="g-mail">Email</label><input class="input" id="g-mail" type="email" placeholder="nama@email.com" autocomplete="off"></div></div>' +
      '<div class="actions">' + confirmBtn('Hapus kamar', 'room-del', 'data-no="' + esc(r.no) + '"') +
      '<button class="btn btn-ghost" id="btn-book" data-act="room-book" data-no="' + esc(r.no) + '" disabled>Masukkan ke Pemesanan</button>' +
      '<button class="btn btn-primary" id="btn-occ" data-act="room-occ" data-no="' + esc(r.no) + '" disabled>Jadikan Penghuni</button></div>', 'lg');
  }

  function modalInvoice() {
    var o = occ();
    if (!o.length) { toast('Belum ada penghuni aktif untuk ditagih.'); return; }
    var t = new Date(), mo = '';
    for (var k = 0; k < 4; k++) { var d = new Date(t.getFullYear(), t.getMonth() + k, 1); var key = d.getFullYear() + '-' + pad(d.getMonth() + 1); mo += '<option value="' + key + '">' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + '</option>'; }
    openModal(mhead('Keuangan', 'Buat tagihan') +
      '<form id="f-inv" novalidate><div class="form2"><div class="field full"><label for="i-room">Penghuni</label><select class="select" id="i-room">' +
      o.map(function (r) { return '<option value="' + esc(r.no) + '">' + esc(r.guest.name) + ' · Kamar ' + esc(r.no) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="i-month">Bulan</label><select class="select" id="i-month">' + mo + '</select></div>' +
      '<div class="field"><label>Nominal dan jatuh tempo</label><div class="input" id="i-prev" style="background:var(--tint)"></div></div></div>' +
      '<p class="hint" style="margin-top:0">Nominal dan tanggal terisi otomatis dari data kamar. Tagihan muncul di Dashboard penghuni dengan tombol Bayar sekarang.</p>' +
      '<div class="err" id="i-err"></div><div class="actions" style="margin-top:0"><button type="button" class="btn btn-ghost" data-act="close">Batal</button><button type="submit" class="btn btn-primary">Buat tagihan</button></div></form>');
    invPreview();
  }
  function invPreview() {
    var r = roomByNo($('#i-room').value), key = $('#i-month').value.split('-');
    if (r) $('#i-prev').textContent = rp(r.price) + ' · ' + fd(iso(new Date(+key[0], +key[1] - 1, r.payDay)));
  }

  function modalPay(id) {
    var inv = S.invoices.find(function (i) { return i.id === id; }); if (!inv) return;
    openModal(mhead('Pembayaran', 'Bayar tagihan ' + monthName(inv.month)) +
      '<div class="pay-box"><div><small style="color:var(--ink-2)">Total yang dibayar</small><div class="pay-amt">' + rp(inv.amount) + '</div></div>' +
      '<div class="pay-num"><div><small style="color:var(--ink-2);display:block">Kirim ke nomor WhatsApp pemilik</small><b>' + WA_NUMBER + '</b></div><button class="btn btn-ghost" data-act="copy">' + ic('copy', 16) + 'Salin nomor</button></div></div>' +
      '<ol class="steps"><li>Kirim pembayaran ke nomor di atas.</li><li>Klik <b>Saya sudah bayar</b> di bawah.</li><li>Pemilik akan memeriksa dan menandai tagihan Lunas.</li></ol>' +
      '<div class="actions" style="margin-top:0"><button class="btn btn-ghost" data-act="close">Batal</button><button class="btn btn-primary" data-act="pay-done" data-id="' + esc(inv.id) + '">Saya sudah bayar</button></div>');
  }

  function modalReport() {
    var m = me(); if (!m) return;
    openModal(mhead('Pemeliharaan', 'Buat laporan') +
      '<form id="f-rep" novalidate><div class="field"><label for="r-room">Kamar</label><input class="input" id="r-room" value="Kamar ' + esc(m.no) + '" disabled></div>' +
      '<div class="field"><label for="r-text">Masalah yang kamu alami</label><textarea class="textarea" id="r-text" placeholder="Contoh: Keran kamar mandi netes sejak kemarin"></textarea></div>' +
      '<div class="err" id="r-err"></div><div class="actions" style="margin-top:0"><button type="button" class="btn btn-ghost" data-act="close">Batal</button><button type="submit" class="btn btn-primary">Kirim laporan</button></div></form>');
  }

  /* ---------- aksi ---------- */
  function guestFields() { return { name: $('#g-name').value.trim(), phone: $('#g-phone').value.trim(), email: $('#g-mail').value.trim() }; }
  function twelveMonths(d) { var e = new Date(d.getFullYear() + 1, d.getMonth(), d.getDate() - 1); return iso(e); }
  function removeGuest(r) {
    S.invoices = S.invoices.filter(function (i) { return i.roomNo !== r.no; });
    S.reports = S.reports.filter(function (x) { return x.roomNo !== r.no; });
    r.status = 'available'; r.guest = null;
  }

  var actions = {
    nav: function (el) { ui.page = el.dataset.page; render(); window.scrollTo(0, 0); },
    view: function (el) { ui.view = el.dataset.v; ui.page = 'dashboard'; render(); window.scrollTo(0, 0); },
    logout: function () { ui.view = 'login'; render(); },
    reset: function () { S = seed(); save(); ui.open = {}; render(); toast('Data demo dikembalikan ke awal.'); },
    toggle: function (el) {
      var id = el.dataset.id, rowEl = el.closest('.row'); ui.open[id] = !ui.open[id];
      rowEl.classList.toggle('open', !!ui.open[id]); el.setAttribute('aria-expanded', ui.open[id] ? 'true' : 'false');
    },
    dd: function (el) {
      var panel = el.parentNode.querySelector('.panel'), willOpen = panel.hidden;
      $$('.panel').forEach(function (p) { p.hidden = true; }); panel.hidden = !willOpen;
    },
    close: closeModal,
    scrim: function (el, e) { if (e.target === el) closeModal(); },
    photo: function (el) {
      openModal('<div class="lightbox">' + '<div class="mhead" style="margin:0 0 8px;justify-content:flex-end"><button class="close" data-act="close" aria-label="Tutup">' + ic('x', 18) + '</button></div><img src="' + esc(el.dataset.src) + '" alt="' + esc(el.dataset.cap) + '"><p>' + esc(el.dataset.cap) + '</p></div>', 'xl lightbox');
    },
    copy: function (el) {
      var done = function () { toast('Nomor disalin: ' + WA_NUMBER); };
      var fail = function () { toast('Salin manual nomor: ' + WA_NUMBER); };
      try { navigator.clipboard.writeText(WA_NUMBER).then(done, fail); } catch (e) { fail(); }
    },
    'room-new': modalAddRoom,
    'room-open': function (el) { modalRoom(el.dataset.no); },
    'room-del': function (el) {
      S.rooms = S.rooms.filter(function (r) { return r.no !== el.dataset.no; }); save(); closeModal(); render(); toast('Kamar ' + el.dataset.no + ' dihapus.');
    },
    'room-book': function (el) {
      var r = roomByNo(el.dataset.no), g = guestFields(); r.status = 'booked'; r.guest = { name: g.name, phone: g.phone, email: g.email, date: iso(todayD()) };
      save(); closeModal(); render(); toast('Kamar ' + r.no + ' dimasukkan ke Pemesanan.');
    },
    'room-occ': function (el) {
      var r = roomByNo(el.dataset.no), g = guestFields(), t = todayD(); r.status = 'occupied';
      r.guest = { name: g.name, phone: g.phone, email: g.email, start: iso(t), end: twelveMonths(t) };
      save(); closeModal(); render(); toast(g.name + ' sekarang menjadi penghuni Kamar ' + r.no + '.');
    },
    'book-cancel': function (el) {
      var r = roomByNo(el.dataset.no); r.status = 'available'; r.guest = null; save(); render(); toast('Pesanan dibatalkan. Kamar ' + r.no + ' kembali tersedia.');
    },
    'book-fill': function (el) {
      var r = roomByNo(el.dataset.no), t = todayD(); r.status = 'occupied'; r.guest.start = iso(t); r.guest.end = twelveMonths(t); delete r.guest.date;
      save(); render(); toast(r.guest.name + ' masuk ke daftar Penghuni.');
    },
    'guest-del': function (el) {
      var r = roomByNo(el.dataset.no), n = r.guest.name; removeGuest(r); save(); render(); toast(n + ' dihapus. Kamar ' + r.no + ' kembali tersedia.');
    },
    'inv-new': modalInvoice,
    'inv-verify': function (el) {
      var i = S.invoices.find(function (x) { return x.id === el.dataset.id; }); i.status = 'lunas'; i.verifiedAt = new Date().toISOString(); save(); render(); toast('Tagihan ' + i.tenant + ' sekarang Lunas.');
    },
    'inv-del': function (el) { S.invoices = S.invoices.filter(function (x) { return x.id !== el.dataset.id; }); save(); render(); toast('Tagihan dihapus.'); },
    'rep-done': function (el) { S.reports = S.reports.filter(function (x) { return x.id !== el.dataset.id; }); save(); render(); toast('Laporan selesai dan dihapus dari daftar.'); },
    'rep-new': modalReport,
    'pay-open': function (el) { modalPay(el.dataset.id); },
    'pay-done': function (el) {
      var i = S.invoices.find(function (x) { return x.id === el.dataset.id; }); i.status = 'menunggu'; i.paidAt = new Date().toISOString(); save(); closeModal(); render(); toast('Terima kasih. Pembayaran menunggu verifikasi pemilik.');
    }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!e.target.closest('.dd')) $$('.panel').forEach(function (p) { p.hidden = true; });
    if (!el) return;
    var act = el.dataset.act;
    if (act === 'scrim' && e.target !== el) return;
    if (el.dataset.confirm && !el.dataset.armed) {
      el.dataset.armed = '1'; el.classList.add('armed'); el.textContent = 'Yakin? Klik lagi';
      setTimeout(function () { if (el.isConnected) { delete el.dataset.armed; el.classList.remove('armed'); el.textContent = el.dataset.confirm; } }, 4000);
      return;
    }
    if (actions[act]) { if (el.tagName === 'A') return; actions[act](el, e); }
  });

  document.addEventListener('submit', function (e) {
    e.preventDefault();
    var id = e.target.getAttribute('id');
    if (id === 'login-form') { ui.view = 'penghuni'; ui.page = 'dashboard'; render(); return; }
    if (id === 'f-room') {
      var no = $('#f-no').value.trim().toUpperCase(), price = parseInt($('#f-price').value.replace(/\D/g, ''), 10), err = $('#f-err');
      if (!no) { err.textContent = 'Isi nomor kamar, misalnya C-04.'; return; }
      if (roomByNo(no)) { err.textContent = 'Nomor kamar ' + no + ' sudah ada.'; return; }
      if (!price || price < 100000) { err.textContent = 'Isi harga per bulan dengan angka, misalnya 1350000.'; return; }
      S.rooms.push({ no: no, type: $('#f-type').value, price: price, payDay: +$('#f-day').value, status: 'available', guest: null });
      save(); closeModal(); render(); toast('Kamar ' + no + ' ditambahkan.'); return;
    }
    if (id === 'f-inv') {
      var r = roomByNo($('#i-room').value), key = $('#i-month').value, k = key.split('-');
      var dup = S.invoices.some(function (i) { return i.roomNo === r.no && i.month === key; });
      if (dup) { $('#i-err').textContent = 'Tagihan ' + monthName(key) + ' untuk ' + r.guest.name + ' sudah ada.'; return; }
      S.invoices.push({ id: uid(), roomNo: r.no, tenant: r.guest.name, month: key, amount: r.price, due: iso(new Date(+k[0], +k[1] - 1, r.payDay)), status: 'terbit', paidAt: null, verifiedAt: null });
      save(); closeModal(); render(); toast('Tagihan ' + monthName(key) + ' dikirim ke ' + r.guest.name + '.'); return;
    }
    if (id === 'f-rep') {
      var m = me(), text = $('#r-text').value.trim();
      if (text.length < 5) { $('#r-err').textContent = 'Jelaskan masalahnya minimal beberapa kata.'; return; }
      S.reports.push({ id: uid(), roomNo: m.no, tenant: m.guest.name, text: text, date: iso(todayD()) });
      save(); closeModal(); ui.page = 'laporan'; render(); toast('Laporan terkirim ke pemilik.');
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.q) {
      ui.q[t.dataset.q] = t.value;
      var r = t.dataset.q === 'penghuni' ? penghuniRows() : pemesananRows();
      $('#list').innerHTML = r.html; $('#count').textContent = r.n + ' data'; return;
    }
    if (t.id === 'g-name' || t.id === 'g-phone' || t.id === 'g-mail') {
      var ok = $('#g-name').value.trim() && $('#g-phone').value.trim() && /.+@.+/.test($('#g-mail').value.trim());
      $('#btn-book').disabled = !ok; $('#btn-occ').disabled = !ok;
    }
    if (t.id === 'f-price') t.value = t.value.replace(/\D/g, '');
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'i-room' || e.target.id === 'i-month') invPreview();
    if (e.target.id === 'f-type') { var p = $('#f-price'); if (!p.value) p.placeholder = e.target.value === 'Deluxe' ? '1650000' : '1350000'; }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); $$('.panel').forEach(function (p) { p.hidden = true; }); } });

  S = load();
  render();
})();
