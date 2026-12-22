/* カゲオクリ — walking people drawn the way Midnight Call draws its townsfolk:
   small hand-placed sprites (10 pixels wide, 22-26 tall, one sprite pixel per building pixel),
   flat greys, the head turned a little toward where they walk, a dark edge on the sides and top,
   and a two-pose stride. Every character here is an original design for this game. */
(function () {
  'use strict';
  var GR = W.GR, cache = {};
  var DARK = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5];

  // heads (7 rows) — facing right
  var HEAD = {
    bob:   ['...HHHH...', '..HHHHHH..', '.HHHHHHHH.', '.HHHFFEF..', '.HHHFFFF..', '.hHHFFF...', '..h.FF....'],
    pony:  ['...HHHH...', '.hHHHHHH..', 'hhHHHHHHH.', 'hh.HFFEF..', '.h.HFFFF..', '.h..FFF...', '....FF....'],
    twin:  ['...HHHH...', '..HHHHHH..', '.HHHHHHHH.', 'hHHHFFEF..', 'hh.HFFFF..', 'hh..FFF...', '.h..FF....'],
    messy: ['.H.H.HH...', '..HHHHHH..', '.HHHHHHHH.', '.HHHFFEF..', '..HHFFFF..', '...FFFF...', '....FF....'],
    slick: ['...HHHH...', '..HHHHHH..', '..HHHFFF..', '..HFGGEG..', '..HFFFFF..', '...FFFF...', '....FF....'],
    bun:   ['.hh.HHH...', '.hhHHHHH..', '..HHHFFF..', '..HFFFEF..', '..HFFFFF..', '...FFFF...', '....FF....'],
    part:  ['...HHHH...', '..HHHHHH..', '..HHHhHF..', '..HFFFFF..', '..HFFFEF..', '...FFFF...', '....FF....'],
    pencil:['...HHHH...', '..HHHHHH..', '.HHHHHHHH.', '.HHYFFEF..', '..YHFFFF..', '...FFFF...', '....FF....'],
    crop:  ['...HHHH...', '..HHHHHH..', '.HHHHHHHH.', '.hHHFFEF..', '..HHFFFF..', '...hFFF...', '....FF....'],
    bed:   ['..H.HHH.H.', '..HHHHHHH.', '.HHHHHHHH.', '..HHFFEF..', '..HHFFFF..', '...FFFF...', '....FF....'],
    gray:  ['..hhHHH...', '.hhHHHHH..', '..HHHFFF..', '..HFFFFF..', '..HfFFEF..', '...FfFF...', '....FF....'],
    cap:   ['...XXXX...', '..XXXXXX..', '..XXXXXXXX', '..HFFFEF..', '..HFFFFF..', '...FfFf...', '....FF....']
  };
  // bodies — the row where the legs begin is marked by 'hip'
  var BODY = {
    sailor: { rows: ['..CSSSSC..', '.CCSRRSCD.', '.CCCSSCCD.', '.CCCCCCCD.', '.CCCCCCCD.', '.NCCCCCCN.', '.NCCCCCCN.',
      '.KKKKKKKK.', '.KkKkKkKk.', '.KkKkKkKk.', '..FF..FF..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 10 },
    shirt: { rows: ['..CSSSSC..', '.CCCSSCCD.', '.CCCCCCCD.', '.CCCCCCCD.', '.CCCCCCCD.', '.NCCCCCCN.', '.NCCCCCCN.',
      '.LLLLLLLL.', '..LLLLLL..', '..LLL.LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 9 },
    suit: { rows: ['..CSTTSC..', '.CCCSTCCD.', '.CCCCTCCD.', '.CCCCTCCD.', '.CCCCCCCD.', '.CCCCCCCD.', '.NCCCCCCN.', '.NCCCCCCN.',
      '..CCCCCCD.', '..LLL.LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 9 },
    coat: { rows: ['..CSSSSC..', '.CCCSSCCD.', '.CCCCCRCD.', '.CCCCCCCD.', '.CCCCCCCD.', '.CCCCCCCD.', '.NCCCCCCN.', '.NCCCCCCN.',
      '.CCCCCCCD.', '.CCCCCCCD.', '.CCCCCCCD.', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 11 },
    jumper: { rows: ['..CSSSSC..', '.CCCCZCCD.', '.CCCCZCCD.', '.CCCCZCCD.', '.CCCCZCCD.', '.CCCCZCCD.', '.NCCCCCCN.', '.NCCCCCCN.',
      '..CCCCCCD.', '..LLL.LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '..BB..BB..', '..BB..BB..', '..BB..BB..', '.BBB..BBB.'], hip: 9 }
  };
  // a stout man's suit, a long overcoat, a boy's stand-up collar, a shirt with a strap and an armband
  BODY.stout = { rows: ['..CSTTSC..', '.CCCSTCCD.', 'CCCCCTCCCD', 'CCCCCTCCCD', 'CCCCCCCCCD', 'CCCCCCCCCD', 'NCCCCCCCCN', 'NCCCCCCCCN',
    '.CCCCCCCD.', '..LLLLLL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 10 };
  BODY.over = { rows: ['..CSTTSC..', '.CCSSTSCD.', '.CCCSTCCD.', '.CCCCCCCD.', '.CCCCDCCD.', '.CCCCDCCD.', '.NCCCDCCN.', '.NCCCDCCN.',
    '.CCCCDCCD.', '.CCCCDCCD.', '.CCCCDCCD.', '.CCCCDCCD.', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 12 };
  BODY.gaku = { rows: ['..CSCCSC..', '.CCCCZCCD.', '.CCCCZCCD.', '.CCCCZCCD.', '.CCCCZCCD.', '.CCCCZCCD.', '.NCCCCCCN.', '.NCCCCCCN.',
    '..LLLLLL..', '..LLL.LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 9 };
  BODY.press = { rows: ['..CSSSQC..', '.CCCSQCCD.', '.WWCQCCCD.', '.WWQCCCCD.', '.CQCCCCCD.', '.NQCCCCCN.', '.NQQCCCCN.',
    '.QqQLLLLL.', '..QQLLLL..', '..LLL.LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..LL..LL..', '..BB..BB..', '.BBB..BBB.'], hip: 9 };
  BODY.shawl = { rows: ['..CCCCCC..', '.CCCCCCCD.', '.CCCCCCCD.', '.DCCCCCCD.', '..DCCCCD..', '.NKKKKKKN.', '..KKKKKK..', '..KKKKKK..',
    '..KKKKKK..', '..KKKKKK..', '..KKKKKK..', '..kKKKKk..', '...WW.WW..', '..BBB.BBB.'], hip: 13 };
  // who wears what, and which grey each letter is (indices into the school's palette)
  var CAST = {
    nagi:     { head: 'bob', body: 'sailor', scarf: 1, pal: { H: 3, h: 2, F: 10, f: 9, E: 0, C: 4, D: 3, S: 10, R: 11, K: 4, k: 3, N: 10, L: 10, B: 2 } },
    kanae:    { head: 'pony', body: 'sailor', apron: 1, pal: { H: 5, h: 4, F: 10, f: 9, E: 0, C: 4, D: 3, S: 10, R: 3, K: 4, k: 3, N: 10, L: 10, B: 2, A: 9 } },
    haru:     { head: 'twin', body: 'sailor', small: 1, camera: 1, pal: { H: 6, h: 5, F: 10, f: 9, E: 0, C: 4, D: 3, S: 10, R: 7, K: 4, k: 3, N: 10, L: 2, B: 1 } },
    asahina:  { head: 'messy', body: 'shirt', pal: { H: 3, h: 2, F: 10, f: 9, E: 0, C: 10, D: 8, S: 11, N: 10, L: 3, B: 2 } },
    mashiba:  { head: 'slick', body: 'suit', pal: { H: 2, h: 1, F: 10, f: 9, E: 0, G: 1, C: 3, D: 2, S: 11, T: 1, N: 10, L: 3, B: 1 } },
    miyamori: { head: 'bun', body: 'coat', pal: { H: 4, h: 3, F: 10, f: 9, E: 0, C: 11, D: 9, S: 4, R: 6, N: 10, L: 7, B: 3 } },
    kurobe:   { head: 'cap', body: 'jumper', mop: 1, pal: { X: 7, H: 3, h: 2, F: 10, f: 8, E: 0, C: 6, D: 5, S: 7, Z: 4, N: 10, L: 5, B: 3 } },
    // episode 2
    takagi:   { head: 'crop', body: 'sailor', strap: 1, pal: { H: 4, h: 3, F: 10, f: 9, E: 0, C: 4, D: 3, S: 10, R: 7, K: 4, k: 3, N: 10, L: 2, B: 1 } },
    morita:   { head: 'pencil', body: 'press', pal: { H: 2, h: 1, F: 10, f: 9, E: 0, Y: 11, C: 9, D: 7, S: 11, N: 10, L: 4, B: 2, W: 11 } },
    okubo:    { head: 'part', body: 'stout', pal: { H: 1, h: 6, F: 10, f: 9, E: 0, C: 6, D: 5, S: 11, T: 2, N: 10, L: 5, B: 1 } },
    ishii:    { head: 'bed', body: 'over', pal: { H: 3, h: 2, F: 10, f: 9, E: 0, C: 7, D: 5, S: 10, T: 3, N: 10, L: 3, B: 1 } },
    mob1:     { head: 'bob', body: 'sailor', pal: { H: 5, h: 4, F: 10, f: 9, E: 0, C: 5, D: 4, S: 9, R: 7, K: 5, k: 4, N: 10, L: 9, B: 3 } },
    mob2:     { head: 'messy', body: 'gaku', pal: { H: 4, h: 3, F: 10, f: 9, E: 0, C: 3, D: 2, S: 9, Z: 8, N: 10, L: 3, B: 1 } },
    mob3:     { head: 'pony', body: 'sailor', pal: { H: 3, h: 2, F: 10, f: 9, E: 0, C: 5, D: 4, S: 9, R: 5, K: 5, k: 4, N: 10, L: 9, B: 3 } },
    mob4:     { head: 'crop', body: 'gaku', pal: { H: 2, h: 1, F: 10, f: 9, E: 0, C: 3, D: 2, S: 9, Z: 8, N: 10, L: 3, B: 1 } },
    // episode 3
    tatsuo:   { head: 'crop', body: 'jumper', towel: 1, pal: { H: 2, h: 1, F: 9, f: 8, E: 0, C: 4, D: 3, S: 11, Z: 7, N: 9, L: 6, B: 2 } },
    fumi:     { head: 'gray', body: 'shawl', pal: { H: 9, h: 8, F: 10, f: 8, E: 1, C: 8, D: 6, K: 5, k: 4, N: 10, W: 11, B: 3 } },
    aki:      { head: 'pony', body: 'sailor', scarf: 1, pal: { H: 3, h: 2, F: 10, f: 9, E: 0, C: 4, D: 3, S: 10, R: 11, K: 4, k: 3, N: 10, L: 10, B: 2 } }
  };
  function rowsFor(id) {
    var c = CAST[id], b = BODY[c.body], rows = HEAD[c.head].concat(b.rows), hip = 7 + b.hip;
    if (c.small) { rows.splice(9, 1); rows.splice(rows.length - 4, 1); hip -= 1; } // a size smaller
    if (c.scarf) { rows[7] = '..WWWWWW..'; rows[8] = 'wWWCRRSCD.'; rows[9] = 'w.CCSSCCD.'; rows[10] = 'w.CCCCCCD.'; }
    if (c.apron) for (var r = 9; r < hip; r++) rows[r] = rows[r].substr(0, 4) + 'AAA' + rows[r].substr(7);
    if (c.towel) { rows[7] = '..WWWWWC..'; rows[8] = '.CCWWZCCD.'; }
    if (c.strap) { rows[8] = '.CCSRQSCD.'; rows[9] = '.CCCQCCCD.'; rows[10] = '.CCQQQCCD.'; rows[11] = '.CCQqQCCD.'; }
    if (c.camera) { rows[10] = rows[10].substr(0, 5) + 'QQQ' + rows[10].substr(8); rows[11] = rows[11].substr(0, 5) + 'QqQ' + rows[11].substr(8); }
    return { rows: rows, hip: hip };
  }
  W.personH = function (a) { return CAST[a.id] ? rowsFor(a.id).rows.length : 24; };

  // frame 0/2: legs together, 1/3: mid-stride (the back leg in shade on 3)
  function build(a, frame, out) {
    var c = CAST[a.id], R = rowsFor(a.id), rows = R.rows, n = rows.length, MT = 6, MS = 5;
    var GW = 10 + MS * 2, GH = n + MT + 1, grid = new Int8Array(GW * GH).fill(-1);
    var pal = Object.assign({ Y: 11, Q: 2, q: 9, W: 11, w: 9, l: 2, A: 9, G: 1, Z: 4 }, c.pal);
    var stride = frame === 1 || frame === 3;
    function put(x, y, v) { if (x >= 0 && y >= 0 && x < GW && y < GH) grid[y * GW + x] = v; }
    for (var r = 0; r < n; r++) {
      var row = rows[r];
      for (var i = 0; i < row.length; i++) {
        var ch = row.charAt(i); if (ch === '.') continue;
        var x = i, v = pal[ch];
        if (v == null) continue;
        if (stride && r >= R.hip) {
          var t = (r - R.hip + 1) / (n - R.hip), back = i < 5;
          x += Math.round(t * 2.4) * (back ? -1 : 1);
          if ((frame === 3 && !back) || (frame === 1 && back)) v = Math.max(1, v - 2);
        }
        if (ch === 'E' && a.blink) v = pal.F;
        put(x + MS, r + MT, v);
      }
    }
    // mop: a pole from the front hand to the floor
    if (c.mop) { var hy = MT + 13; for (var y = hy - 4; y <= MT + n - 1; y++) put(MS + 9 + Math.round((y - hy + 4) * 0.25), y, 7); for (var xx = 0; xx < 4; xx++) put(MS + 9 + Math.round((MT + n - 1 - hy + 4) * 0.25) - 1 + xx, MT + n - 1, 9); }
    // umbrella outdoors (Haru)
    if (c.camera && out) { for (var uy = MT - 5; uy < MT; uy++) for (var ux = -1; ux <= 10; ux++) { var d = Math.abs(ux - 4.5) / 6.5, h = Math.round(4 * Math.sqrt(Math.max(0, 1 - d * d))); if (MT - uy <= h + 1 && uy >= MT - 5) put(MS + ux, uy, (ux + 20) % 3 === 0 ? 5 : 6); } for (y = MT; y < MT + 9; y++) if (grid[y * GW + MS + 9] < 0) put(MS + 9, y, 8); }
    // dark edge on the sides and top, like Midnight Call's sprites
    var edge = [];
    for (y = 0; y < GH; y++) for (x = 0; x < GW; x++) {
      if (grid[y * GW + x] >= 0) continue;
      var L = x > 0 && grid[y * GW + x - 1] >= 0, Rr = x < GW - 1 && grid[y * GW + x + 1] >= 0, D = y < GH - 1 && grid[(y + 1) * GW + x] >= 0;
      if (L || Rr || D) edge.push(y * GW + x);
    }
    edge.forEach(function (k) { grid[k] = 0; });
    return { grid: grid, w: GW, h: GH, ox: MS + 4, foot: MT + n - 1 };
  }

  // scale to screen pixels and add a thin light rim so people read against dark rooms
  function sprite(a, frame, dark, out, Z) {
    var key = a.id + '|' + frame + '|' + (dark ? 1 : 0) + '|' + (out ? 1 : 0) + '|' + Z + '|' + (a.blink ? 1 : 0);
    if (cache[key]) return cache[key];
    var bld = build(a, frame, out), w = bld.w, h = bld.h, g = bld.grid, PAD = 2;
    var cw = w * Z + PAD * 2, ch = h * Z + PAD * 2, mask = new Uint8Array(cw * ch);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (g[y * w + x] >= 0) for (var j = 0; j < Z; j++) for (var i = 0; i < Z; i++) mask[(y * Z + j + PAD) * cw + x * Z + i + PAD] = 1;
    var rimC = dark ? 4 : (a.id === 'nagi' ? 11 : 8), rim = [], cur = mask;
    for (var pass = 0; pass < PAD; pass++) {
      var nxt = new Uint8Array(cur);
      for (y = 0; y < ch; y++) for (x = 0; x < cw; x++) {
        var k = y * cw + x; if (cur[k]) continue;
        if ((x > 0 && cur[k - 1]) || (x < cw - 1 && cur[k + 1]) || (y > 0 && cur[k - cw]) || (y < ch - 1 && cur[k + cw])) { nxt[k] = 1; rim.push(k); }
      }
      cur = nxt;
    }
    function make(fc) {
      var c = document.createElement('canvas'); c.width = cw; c.height = ch;
      var x2 = c.getContext('2d');
      x2.fillStyle = GR[rimC];
      rim.forEach(function (k) { var xx = k % cw, yy = (k - xx) / cw; x2.fillRect(fc > 0 ? xx : cw - 1 - xx, yy, 1, 1); });
      for (var y = 0; y < h; y++) {
        var x = 0;
        while (x < w) {
          var v = g[y * w + x]; if (v < 0) { x++; continue; }
          var x1 = x; while (x1 + 1 < w && g[y * w + x1 + 1] === v) x1++;
          x2.fillStyle = GR[dark ? DARK[v] : v];
          var px = fc > 0 ? x * Z + PAD : cw - PAD - (x1 + 1) * Z;
          x2.fillRect(px, y * Z + PAD, (x1 - x + 1) * Z, Z);
          x = x1 + 1;
        }
      }
      return c;
    }
    cache[key] = { r: make(1), l: make(-1), axR: bld.ox * Z + PAD, axL: cw - PAD - (bld.ox + 1) * Z, foot: (bld.foot + 1) * Z + PAD };
    return cache[key];
  }

  W.drawPerson6 = function (g, a, CX, CY, S) {
    if (!CAST[a.id]) return false;
    var frame = a.moving ? Math.floor(a.dist / 3.2) % 4 : 0;
    a.blink = !a.moving && Math.floor((W.t + (a.idle || 0) * 3) * 6) % 37 === 0;
    var sp = sprite(a, frame, a.dark, a.area === 'out' && !a.noUmbrella, S);
    var right = (a.facing || 1) > 0;
    var x = (Math.round(a.x) - CX) * S - (right ? sp.axR : sp.axL), y = (Math.round(a.y) - CY + 1) * S - sp.foot;
    g.drawImage(right ? sp.r : sp.l, x, y);
    return true;
  };
  // the same sprite as plain rectangles: R(x, y, w, h, colour), feet centred at (x, y); flat: one colour (a silhouette)
  W.figure = function (R, id, x, y, z, flat) {
    var b = build({ id: id }, 0, false), n = b.grid, i, j; z = z || 1;
    for (j = 0; j < b.h; j++) for (i = 0; i < b.w; i++) { var v = n[j * b.w + i]; if (v < 0) continue; var x0 = Math.round(x + (i - b.ox) * z), y0 = Math.round(y + (j - b.foot) * z); R(x0, y0, Math.round(x + (i + 1 - b.ox) * z) - x0, Math.round(y + (j + 1 - b.foot) * z) - y0, flat || GR[v]); }
  };
  W.clearPeopleCache = function () { cache = {}; };
})();
