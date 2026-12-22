/* カゲオクリ — 32x32 talk portraits (bust, facing the player), drawn in the same manner as
   Midnight Call's: grey skin with one shade side, a dark ring around head and hair,
   two-pixel eyes with a glint, a nose shadow, a small mouth and the clothes below the neck.
   Each face is built from a few shapes so every character is an original design. */
(function () {
  'use strict';
  var N = 32, cache = {};
  // the same eleven greys as Midnight Call's portraits (lighter than the school's own palette)
  var PAL = ['#08080a', '#16161a', '#25252b', '#37373f', '#4d4d56', '#67676f', '#85858d', '#a6a6ad', '#c8c8cd', '#e6e6ea', '#fbfbfc'];

  var LOOKS = {
    nagi:     { hair: 'bob',   hc: 2, girl: 1, cloth: 'sailor', cc: 3, ribbon: 10, scarf: 1 },
    kanae:    { hair: 'pony',  hc: 3, girl: 1, cloth: 'sailor', cc: 3, ribbon: 2, apron: 1 },
    haru:     { hair: 'twin',  hc: 4, girl: 1, cloth: 'sailor', cc: 3, ribbon: 7, small: 1 },
    asahina:  { hair: 'messy', hc: 2, cloth: 'shirt', cc: 9 },
    mashiba:  { hair: 'slick', hc: 1, adult: 1, cloth: 'suit', cc: 2, glasses: 1 },
    miyamori: { hair: 'bun',   hc: 3, girl: 1, adult: 1, cloth: 'coat', cc: 10 },
    kurobe:   { hair: 'cap',   hc: 2, adult: 1, cloth: 'jumper', cc: 5, stubble: 1 },
    takagi:   { hair: 'crop',  hc: 3, girl: 1, cloth: 'sailor', cc: 3, ribbon: 7, strap: 1 },
    morita:   { hair: 'flat',  hc: 1, cloth: 'shirt', cc: 8, pencil: 1, strap: 1, pocket: 1 },
    okubo:    { hair: 'part',  hc: 1, adult: 1, wide: 1, cloth: 'suit', cc: 5, tache: 1 },
    ishii:    { hair: 'messy', hc: 2, adult: 1, cloth: 'trench', cc: 6 },
    tatsuo:   { hair: 'crop',  hc: 1, adult: 1, wide: 1, cloth: 'jumper', cc: 4, stubble: 1, towel: 1 },
    fumi:     { hair: 'bun',   hc: 8, girl: 1, adult: 1, cloth: 'shawl', cc: 7, old: 1 },
    aki:      { hair: 'pony',  hc: 3, girl: 1, cloth: 'sailor', cc: 3, ribbon: 10, scarf: 1 }
  };

  function make(L) {
    var g = new Int8Array(N * N).fill(-1), head = new Uint8Array(N * N);
    function set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < N && y < N) g[y * N + x] = c; }
    function mark(x, y) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < N && y < N) head[y * N + x] = 1; }
    function get(x, y) { return (x >= 0 && y >= 0 && x < N && y < N) ? g[y * N + x] : -1; }
    var cx = 15.5, cy = L.small ? 15 : 14, rx = L.wide ? 8.6 : L.adult ? 7.2 : 7.6, ry = L.adult ? 8.8 : 8.4;
    function inHead(x, y) { var nx = (x - cx) / rx, ny = (y - cy) / ry; var w = ny > 0.45 ? 1 - (ny - 0.45) * 0.55 : 1; return nx * nx + ny * ny <= 1 && Math.abs(nx) <= w; }

    // ---- shoulders and clothes
    var cc = L.cc, shade = Math.max(0, cc - 1), lit = Math.min(11, cc + 1);
    for (var y = 23; y < N; y++) {
      var hw = Math.min(14, 6 + (y - 23) * 1.5);
      for (var x = Math.ceil(cx - hw); x <= Math.floor(cx + hw); x++) {
        var c = cc;
        if (x > cx + hw * 0.45) c = shade; else if (x < cx - hw * 0.7) c = lit;
        if (y === N - 1) c = shade;
        set(x, y, c);
      }
    }
    // neck
    for (y = 20; y <= 24; y++) for (x = 13; x <= 18; x++) set(x, y, y === 20 || x >= 17 ? 7 : 8);
    var i, j;
    if (L.cloth === 'sailor') { // dark sailor top with a light collar line and ribbon
      for (i = 0; i < 6; i++) { set(10 - i, 24 + i, 10); set(21 + i, 24 + i, 10); set(10 - i, 25 + i, 9); set(21 + i, 25 + i, 9); }
      for (y = 24; y <= 26; y++) for (x = 12; x <= 19; x++) if (Math.abs(x - cx) < 27 - y) set(x, y, 8);
      for (x = 13; x <= 18; x++) set(x, 27, L.ribbon); set(14, 28, L.ribbon); set(17, 28, L.ribbon); set(15, 28, Math.max(0, L.ribbon - 1)); set(16, 28, Math.max(0, L.ribbon - 1));
    }
    if (L.cloth === 'shirt') { // white shirt, open collar
      for (y = 24; y <= 27; y++) { set(cx - (28 - y) * 0.9, y, 7); set(cx + (28 - y) * 0.9, y, 7); }
      for (y = 23; y <= 26; y++) for (x = 14; x <= 17; x++) if (Math.abs(x - cx) < 27 - y) set(x, y, 8);
      set(16, 29, 7); set(16, 31, 7);
    }
    if (L.cloth === 'suit') { // dark jacket, white shirt V and a tie
      for (y = 23; y <= 31; y++) for (x = 13; x <= 18; x++) if (Math.abs(x - cx) < 3.2 - (y - 23) * 0.32) set(x, y, 10);
      for (y = 24; y <= 31; y++) { set(15, y, 1); set(16, y, 1); } set(15, 24, 0); set(16, 24, 0);
      for (y = 23; y <= 30; y++) { set(cx - 3 - (y - 23) * 0.35, y, 4); set(cx + 3 + (y - 23) * 0.35, y, 3); }
    }
    if (L.cloth === 'coat') { // white coat over a dark top, with a badge
      for (y = 23; y <= 31; y++) for (x = 13; x <= 18; x++) if (Math.abs(x - cx) < 3 - (y - 23) * 0.3) set(x, y, 3);
      for (y = 24; y <= 31; y++) { set(cx - 3 - (y - 24) * 0.3, y, 8); set(cx + 3 + (y - 24) * 0.3, y, 8); }
      set(22, 27, 5); set(23, 27, 5); set(22, 28, 5); set(23, 28, 5); set(22, 26, 9);
    }
    if (L.cloth === 'jumper') { // work jumper, turned-down collar, zip
      for (y = 23; y <= 25; y++) { for (x = 9; x <= 13; x++) if (x - 9 < y - 22 + 1) set(x, y, 6); for (x = 18; x <= 22; x++) if (22 - x < y - 22 + 1) set(x, y, 6); }
      for (y = 25; y <= 31; y++) set(16, y, 3); set(16, 26, 8);
    }
    if (L.cloth === 'trench') { // a long coat with wide lapels over a shirt and a loose tie
      for (y = 23; y <= 31; y++) for (x = 12; x <= 19; x++) if (Math.abs(x - cx) < 3.6 - (y - 23) * 0.34) set(x, y, 9);
      for (y = 25; y <= 31; y++) { set(15, y, 3); set(16, y, 3); }
      for (y = 23; y <= 31; y++) { for (i = 0; i < 3; i++) { set(cx - 4 - i - (y - 23) * 0.2, y, i ? 7 : 4); set(cx + 4 + i + (y - 23) * 0.2, y, i ? 5 : 3); } }
    }
    if (L.cloth === 'shawl') { for (y = 23; y <= 31; y++) for (x = 4; x <= 27; x++) if (get(x, y) >= 0) set(x, y, (x + y) % 5 === 0 ? 5 : x > cx ? 6 : 7); for (y = 23; y <= 27; y++) for (x = 14; x <= 17; x++) if (Math.abs(x - cx) < 27 - y) set(x, y, 9); }
    if (L.strap) for (y = 23; y <= 31; y++) { set(9 + (y - 23) * 1.3, y, 1); set(10 + (y - 23) * 1.3, y, 2); }
    if (L.towel) { for (y = 22; y <= 25; y++) for (x = 8; x <= 23; x++) if (Math.abs(x - cx) <= 7.5 && (y < 24 || Math.abs(x - cx) > 3)) set(x, y, (x + y) % 4 ? 10 : 8); }
    if (L.pocket) { for (x = 20; x <= 24; x++) { set(x, 28, 5); set(x, 31, 6); } for (y = 28; y <= 31; y++) { set(20, y, 6); set(24, y, 6); } }
    if (L.apron) for (y = 25; y <= 31; y++) { set(11, y, 9); set(20, y, 8); }
    if (L.scarf) { // Nagi's white scarf
      for (y = 21; y <= 24; y++) for (x = 9; x <= 22; x++) if (Math.abs(x - cx) <= 6.5 - (y === 21 ? 1 : 0)) set(x, y, x > 18 ? 9 : 10);
      for (y = 25; y <= 30; y++) { set(10, y, 10); set(11, y, 9); } set(10, 31, 8); set(11, 31, 8);
      for (x = 10; x <= 21; x++) if ((x + 1) % 4 === 0) set(x, 23, 9);
    }

    // ---- head (skin) and ears
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) if (inHead(x, y)) { set(x, y, x >= 20 ? 7 : 8); mark(x, y); }
    [[cx - rx - 0.4, 1], [cx + rx + 0.4, -1]].forEach(function (e) { for (y = 14; y <= 17; y++) { set(e[0], y, e[1] > 0 ? 7 : 6); mark(e[0], y); } });

    // ---- face
    var ey = L.small ? 16 : 15, lx = 12, rxx = 18;
    if (L.adult) { // calmer, narrower eyes
      for (i = 0; i < 2; i++) { set(lx + i, ey, 0); set(rxx + i, ey, 0); set(lx + i, ey - 1, 6); set(rxx + i, ey - 1, 5); }
      set(lx + 1, ey + 1, 7); set(rxx + 1, ey + 1, 6);
    } else {
      for (i = 0; i < 2; i++) { set(lx + i, ey, 0); set(rxx + i, ey, 0); set(lx + i, ey + 1, 0); set(rxx + i, ey + 1, 0); }
      set(lx + 1, ey, 10); set(rxx + 1, ey, 9); // glint
      if (L.girl) { set(lx - 1, ey - 1, 1); set(lx, ey - 1, 1); set(lx + 1, ey - 1, 1); set(rxx, ey - 1, 1); set(rxx + 1, ey - 1, 1); set(rxx + 2, ey - 1, 1); }
    }
    var by = ey - (L.girl && !L.adult ? 3 : 2);
    for (i = 0; i < 3; i++) { set(lx - 1 + i, by, L.hc <= 2 ? 3 : 4); set(rxx + i - (i === 2 ? 0 : 0), by, L.hc <= 2 ? 3 : 4); }
    set(16, ey + 3, 7); set(17, ey + 3, 6);                         // nose
    set(15, ey + 5, 5); set(16, ey + 5, 5); set(14, ey + 5, 7); set(17, ey + 5, 6); // mouth
    if (L.girl && !L.adult) { set(11, ey + 3, 7); set(20, ey + 3, 6); }
    if (L.tache) for (x = 13; x <= 18; x++) { set(x, ey + 4, x === 15 || x === 16 ? 3 : 1); }
    if (L.old) { set(lx - 1, ey + 2, 6); set(lx, ey + 2, 6); set(rxx + 1, ey + 2, 5); set(rxx + 2, ey + 2, 5); set(12, ey + 4, 6); set(19, ey + 4, 5); }
    if (L.stubble) for (y = ey + 5; y <= ey + 7; y++) for (x = 12; x <= 19; x++) if (inHead(x, y) && (x + y) % 3 === 0 && get(x, y) >= 7) set(x, y, 6);
    if (L.glasses) {
      for (x = lx - 2; x <= lx + 3; x++) { set(x, ey - 2, 1); set(x, ey + 2, 1); } for (y = ey - 2; y <= ey + 2; y++) { set(lx - 2, y, 1); set(lx + 3, y, 1); }
      for (x = rxx - 2; x <= rxx + 3; x++) { set(x, ey - 2, 1); set(x, ey + 2, 1); } for (y = ey - 2; y <= ey + 2; y++) { set(rxx - 2, y, 1); set(rxx + 3, y, 1); }
      set(14, ey - 1, 1); set(15, ey - 1, 1); set(16, ey - 1, 1); set(17, ey - 1, 1);
      set(lx - 1, ey - 1, 10); set(rxx - 1, ey - 1, 10); set(lx, ey - 1, 9);
    }

    // ---- hair
    var hc = L.hc, hl = Math.min(11, hc + 2), hd = Math.max(0, hc - 1);
    function hair(x, y, c) { set(x, y, c == null ? hc : c); mark(x, y); }
    var top = cy - ry, hairLine = cy - ry * 0.32; // the forehead edge
    function capRows(extra) { // hair over the skull down to the hairline
      for (y = Math.floor(top - extra); y <= hairLine; y++) for (x = 0; x < N; x++) {
        var nx = (x - cx) / (rx + extra), ny = (y - cy) / (ry + extra);
        if (nx * nx + ny * ny <= 1) hair(x, y);
      }
    }
    function bangs(jag) {
      for (x = Math.ceil(cx - rx); x <= Math.floor(cx + rx); x++) {
        var d = Math.floor(hairLine) + 1 + ((x * 7) % 3 === 0 ? jag : 0) + (Math.abs(x - cx) > rx - 2 ? 2 : 0);
        for (y = Math.floor(hairLine); y <= d; y++) if (inHead(x, y)) hair(x, y);
      }
    }
    function sides(x0, x1, y1, c) { for (x = x0; x <= x1; x++) for (y = Math.floor(cy - 3); y <= y1; y++) hair(x, y, c); }
    function shine() { for (x = Math.round(cx - 4); x <= Math.round(cx - 1); x++) set(x, Math.round(top + 2), hl); set(Math.round(cx - 5), Math.round(top + 3), hl); }
    switch (L.hair) {
      case 'bob':
        capRows(1.2); bangs(1); sides(6, 9, 21); sides(22, 25, 21, hd); shine();
        for (x = 6; x <= 25; x++) if (x < 10 || x > 21) { hair(x, 22, x < 10 ? hd : Math.max(0, hd - 1)); }
        break;
      case 'crop': // a girl's short cut
        capRows(1.2); bangs(1); sides(7, 9, 18); sides(22, 24, 18, hd); hair(7, 19, hd); hair(8, 19); hair(23, 19, hd); shine();
        break;
      case 'flat': // short and neat, side parted
        capRows(1); bangs(0); sides(7, 8, 15); sides(23, 24, 15, hd); for (y = Math.round(top); y <= hairLine; y++) set(19, y, hl); shine();
        break;
      case 'part': // seven to three, oiled
        capRows(0.8); sides(7, 8, 15); sides(23, 24, 15, hd);
        for (y = Math.round(top); y <= hairLine; y++) { set(19, y, 6); } for (y = Math.round(top) + 1; y < hairLine; y++) { set(12, y, hl); set(15, y, hl); }
        break;
      case 'pony':
        for (y = 6; y <= 22; y++) for (x = 23; x <= 27; x++) if (Math.abs(x - 25) <= 2 - (y > 18 ? 1 : 0)) hair(x, y, hd);
        capRows(1.1); bangs(1); sides(7, 9, 17); sides(22, 24, 15, hd); shine(); set(24, 9, 9); set(25, 9, 9);
        break;
      case 'twin':
        for (y = 12; y <= 26; y++) { var tw = y < 15 ? 1 : (y > 23 ? 1 : 2); for (x = 5 - tw; x <= 5 + tw; x++) hair(x, y); for (x = 26 - tw; x <= 26 + tw; x++) hair(x, y, hd); }
        capRows(1.1); bangs(1); sides(7, 9, 16); sides(22, 24, 16, hd); shine();
        set(6, 12, 9); set(7, 12, 9); set(24, 12, 9); set(25, 12, 9);
        break;
      case 'slick':
        capRows(0.9); for (x = 8; x <= 9; x++) for (y = Math.floor(cy - 3); y <= cy + 1; y++) hair(x, y); for (x = 22; x <= 23; x++) for (y = Math.floor(cy - 3); y <= cy + 1; y++) hair(x, y, hd);
        for (y = Math.round(top); y <= hairLine; y++) set(12, y, hl); set(13, Math.round(top + 1), hl); set(17, Math.round(top + 1), hl); set(18, Math.round(top + 1), hl);
        break;
      case 'messy':
        capRows(1.2); bangs(2); sides(7, 8, 16); sides(23, 24, 16, hd);
        [[9, 3], [12, 2], [15, 3], [18, 2], [21, 3], [7, 5], [24, 5]].forEach(function (p) { hair(p[0], p[1] + 1); hair(p[0] + 1, p[1] + 1); hair(p[0], p[1]); });
        shine();
        break;
      case 'bun':
        for (y = 1; y <= 6; y++) for (x = 12; x <= 19; x++) if (Math.hypot(x - cx, y - 3.5) <= 3.3) hair(x, y, Math.hypot(x - cx + 1, y - 3) < 1.5 ? hl : hc);
        capRows(0.9); sides(8, 9, 15); sides(22, 23, 15, hd);
        for (y = Math.round(top); y <= hairLine; y++) set(Math.round(cx), y, hd);
        set(Math.round(cx) - 3, Math.round(top + 2), hl); set(Math.round(cx) - 4, Math.round(top + 3), hl);
        break;
      case 'cap':
        sides(8, 9, 16); sides(22, 23, 16, hd);
        for (y = Math.floor(top - 1); y <= hairLine + 1; y++) for (x = 0; x < N; x++) { var qx = (x - cx) / (rx + 1), qy = (y - cy) / (ry + 1); if (qx * qx + qy * qy <= 1) hair(x, y, x > 19 ? 4 : 5); }
        for (x = 6; x <= 25; x++) { hair(x, Math.round(hairLine + 2), 3); hair(x, Math.round(hairLine + 1), 4); }
        for (x = 13; x <= 18; x++) set(x, Math.round(top + 3), 7); // badge on the cap
        break;
    }

    if (L.pencil) { for (i = 0; i < 8; i++) { set(5 + i * 0.35, 17 - i, i < 2 ? 1 : 10); set(6 + i * 0.35, 17 - i, i < 2 ? 1 : 8); mark(5 + i * 0.35, 17 - i); mark(6 + i * 0.35, 17 - i); } }
    // ---- dark ring around head and hair, like Midnight Call's faces
    var ring = [];
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
      if (head[y * N + x]) continue;
      var nb = (x > 0 && head[y * N + x - 1]) || (x < N - 1 && head[y * N + x + 1]) || (y > 0 && head[(y - 1) * N + x]) || (y < N - 1 && head[(y + 1) * N + x]);
      if (nb && (g[y * N + x] < 0 || y < 21)) ring.push(y * N + x);
    }
    ring.forEach(function (k) { g[k] = 1; });
    return g;
  }

  // draw a character's portrait into a 32x32 canvas context; 'm' (Nagi thinking) uses Nagi's face
  W.portrait = function (ctx, id) {
    if (id === 'm') id = 'nagi';
    var L = LOOKS[id]; ctx.clearRect(0, 0, N, N);
    if (!L) return false;
    var g = cache[id] || (cache[id] = make(L));
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) { var v = g[y * N + x]; if (v < 0) continue; ctx.fillStyle = PAL[Math.min(10, v)]; ctx.fillRect(x, y, 1, 1); }
    return true;
  };
  W.hasPortrait = function (id) { return !!LOOKS[id === 'm' ? 'nagi' : id]; };
})();
