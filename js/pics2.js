/* カゲオクリ — close-up pictures of episode 2. Texts are 1-bit glyphs made by tools/glyph.py. */
(function () {
  'use strict';
  var GR = W.GR, PICS = W.PICS, D32 = '0123456789abcdefghijklmnopqrstuv';
  var T = {
    takagi: '0g040|vv040|00040|7s7vo|7s0c0|000e0|vv0l0|jp14g|jp24o|i1440|g7040',
    kurobe: '00100|fu13o|fu7q8|8i2ig|fu2ig|0g7ug|vv3q8|vv2a8|8a2ao|993q0|h02a0',
    okubo: '1000000|100g0ns|100u0k4|vv1i0k4|10121ns|1g221gg|2g040vu|280a0ho|460p0ik|831ggsi|00608gg',
    kagi: '00000g81b02088|fu080uu25020vv|fu081aaeuh294k|80081tu22928jv|fv0fgnu7vhvo88|94081r87v128bv|fu080nu7v0203v|8g081qu4122484|fu081i87v224nv|og7vptu163vsh4|vv00000e1i050c',
    kashi: '2m040|4a040|tt24g|44i4g|fv3vg|fu24g|fu040|82448|fu448|2c7vo|s3408',
    kaeshi: '00100|hv13o|907q8|1u128|1i128|pa7q8|9a128|942i8|ab2qo|cg720|jv020',
    r1: '0000000080000g20g|fu0803s080gg9v2vo|fu080t0fvgggdi520|8008010080ggec67o|fv0fgvs1o0ggsm3fo|9408010280kgvdfig|fu081vu280ogdi2fo|8g080101o00gcdano|fu0801008010diak8|og7vo700g0308s27o|vv00000100409g248',
    r3: '000000g000|00081rs000|000vggk7vg|000ggnu0g0|001h0rs0g0|h12918g0g0|00060fu0g0|00060vu0g0|000c0og0g0|000g17ufvg|0010000000',
    gou: '08|ff|ik|fu|0i|fu|fv|9h|2h|cn|0g',
    gou2: 'fu|82|fu|00|vv|7u|82|02|1s',
    ryo: '000800g|4vhfsfu|7fha8vv|88ha8fu|nfha80g|foh98fv|4vh9gvv|4ohogfu|4vi9gfu|5l0acfu|48gc482',
    nichi: 'vs|g4|g4|g4|vs|g4|g4|g4|vs|g4',
    en: 'vu|gi|gi|gi|vu|g2|g2|g2|g2|g6',
    gogai: '000h0|fu110|821t0|fu150|00350|vv3b0|7u4pg|820hc|020h0|1s110|00210',
    gogai10: 'fo8g|88eg|foag|00ig|vstg|7o4o|884k|088g|1ogg',
    _: ''
  };
  function text(R, k, x, y, c, s) { s = s || 1; T[k].split('|').forEach(function (row, j) { for (var i = 0; i < row.length; i++) { var v = D32.indexOf(row.charAt(i)); for (var b = 0; b < 5; b++) if (v >> (4 - b) & 1) R(x + (i * 5 + b) * s, y + j * s, s, s, c); } }); }
  // hand-written figures; 'Z' is a seven with a bar through its stem
  var FIG = { 0: '.##.|#..#|#..#|#..#|#..#|#..#|.##.', 1: '.#..|##..|.#..|.#..|.#..|.#..|.#..', 2: '.##.|#..#|...#|..#.|.#..|#...|####', 3: '.##.|#..#|...#|.##.|...#|#..#|.##.', 4: '..#.|.##.|#.#.|#.#.|####|..#.|..#.', 5: '####|#...|###.|...#|...#|#..#|.##.', 6: '.##.|#...|#...|###.|#..#|#..#|.##.', 7: '#####|....#|...#.|...#.|..#..|..#..|..#..', 8: '.##.|#..#|#..#|.##.|#..#|#..#|.##.', 9: '.##.|#..#|#..#|.###|...#|...#|.##.', Z: '#####|....#|...#.|.####|..#..|..#..|..#..', ':': '.|.|#|.|#|.|.', '/': '..#|..#|.#.|.#.|.#.|#..|#..', '-': '...|...|...|###|...|...|...', ' ': '..|..|..|..|..|..|..', ',': '..|..|..|..|..|.#|#.' };
  function fig(R, s, x, y, c, z) { z = z || 1; s.split('').forEach(function (ch) { var g = FIG[ch].split('|'); g.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r.charAt(i) === '#') R(x + i * z, y + j * z, z, z, c); }); x += (g[0].length + 1) * z; }); return x; }
  function mirror(R, ax) { return function (x, y, w, h, c) { R(ax - x - w, y, w, h, c); }; }
  function frame(R, x, y, w, h) { R(x - 1, y - 1, w + 2, h + 2, GR[0]); R(x, y, w, h, GR[11]); R(x + 5, y + 5, w - 10, h - 10, GR[8]); }
  W.ART = { text: text, fig: fig, mirror: mirror, frame: frame, T: T };

  // a slanting shadow on the ground, k: how far it leans to the right for each row up
  function cast(R, x, y, len, k, w, c) { for (var i = 0; i < len; i++) R(x + i * k, y - i, w, 1, c); }

  // the three test prints: the same lamp post, its shadow leaning left, straight and right
  function sample(R, x, y, k, t) {
    frame(R, x, y, 52, 78); R(x + 5, y + 5, 42, 24, GR[9]); R(x + 5, y + 29, 42, 44, GR[8]); R(x + 5, y + 29, 42, 1, GR[6]);
    cast(R, x + 25, y + 66, 33, k, 3, GR[4]); R(x + 25, y + 16, 3, 51, GR[2]); R(x + 21, y + 12, 11, 5, GR[2]); R(x + 23, y + 17, 7, 1, GR[11]);
    R(x + 23, y + 66, 7, 2, GR[2]); fig(R, t, x + 14, y + 82, GR[10]);
  }
  PICS.shade = function (R) { sample(R, 10, 40, -0.45, '10:40'); sample(R, 70, 40, 0, '11:30'); sample(R, 130, 40, 0.45, '12:20'); };

  // Morita in the courtyard. As it really was: pencil at his right ear, pocket on his left chest, shadow to the right
  function boy(R, x, y) {
    cast(R, x + 4, y + 96, 58, 0.45, 10, GR[4]); cast(R, x + 14, y + 96, 58, 0.45, 9, GR[4]); for (var i = 58; i < 72; i++) R(x + 8 + i * 0.45, y + 96 - i, 9, 1, GR[4]);
    R(x + 1, y + 62, 10, 30, GR[3]); R(x + 13, y + 62, 10, 30, GR[3]); R(x, y + 92, 11, 5, GR[1]); R(x + 13, y + 92, 11, 5, GR[1]);           // legs
    R(x - 2, y + 26, 28, 38, GR[10]); R(x - 7, y + 28, 6, 30, GR[10]); R(x + 25, y + 28, 6, 30, GR[9]); R(x - 6, y + 58, 5, 6, GR[8]); R(x + 25, y + 58, 5, 6, GR[8]); // shirt, arms
    R(x - 2, y + 26, 1, 36, GR[7]); R(x + 25, y + 28, 1, 34, GR[6]); R(x + 11, y + 28, 1, 35, GR[7]); for (i = 0; i < 5; i++) R(x + 11, y + 32 + i * 7, 2, 2, GR[5]);
    R(x + 15, y + 34, 9, 10, GR[8]); R(x + 15, y + 34, 9, 1, GR[4]); R(x + 15, y + 34, 1, 10, GR[5]); R(x + 23, y + 34, 1, 10, GR[5]); R(x + 15, y + 43, 9, 1, GR[5]); R(x + 18, y + 30, 1, 6, GR[1]); // pocket and pen
    R(x + 8, y + 22, 8, 6, GR[8]); R(x + 3, y + 4, 18, 20, GR[10]); R(x + 2, y + 10, 20, 8, GR[10]);                                    // neck, face
    R(x + 2, y, 20, 8, GR[2]); R(x + 1, y + 3, 3, 10, GR[2]); R(x + 20, y + 3, 3, 10, GR[2]); R(x + 5, y + 7, 14, 2, GR[2]);
    R(x + 7, y + 12, 2, 3, GR[0]); R(x + 15, y + 12, 2, 3, GR[0]); R(x + 11, y + 16, 2, 1, GR[8]); R(x + 10, y + 19, 5, 1, GR[6]);
    for (i = 0; i < 9; i++) R(x - 3 + i * 0.5, y + 14 - i, 2, 1, i < 2 ? GR[1] : GR[11]);                                                // pencil
  }
  function yard(R) { // the wall and windows behind him, and part of the lamp post at the edge
    R(34, 14, 124, 148, GR[0]); R(35, 15, 122, 146, GR[11]); R(41, 21, 110, 134, GR[8]); R(41, 21, 110, 54, GR[7]); R(41, 74, 110, 1, GR[5]);
    for (var i = 0; i < 3; i++) { R(48 + i * 36, 28, 22, 26, GR[5]); R(49 + i * 36, 29, 9, 24, GR[9]); R(59 + i * 36, 29, 10, 24, GR[9]); }
    R(146, 21, 5, 100, GR[3]);
  }
  function photo(R) { yard(R); boy(R, 78, 40); }
  PICS.mtrue = photo;
  PICS.mphoto = function (R) { photo(mirror(R, 192)); };   // printed from the back of the negative

  // the broken railing
  PICS.rail = function (R) {
    var i; R(16, 26, 160, 124, GR[7]); R(16, 118, 160, 32, GR[5]); R(16, 118, 160, 2, GR[8]);
    for (i = 0; i < 6; i++) { R(24 + i * 14, 58, 4, 62, GR[9]); R(24 + i * 14, 58, 1, 62, GR[11]); } R(16, 54, 88, 6, GR[9]); R(16, 54, 88, 1, GR[11]);
    for (i = 0; i < 34; i++) R(18 + (i * 37) % 84, 54 + (i * 53) % 64 * (i % 3 ? 1 : 0.1), 2, 1 + i % 3, GR[4]);
    for (i = 0; i < 26; i++) { R(103 + i * 1.6, 56 + i * 1.7, 5, 5, GR[9]); if (i % 5 === 2) R(104 + i * 1.6, 58 + i * 1.7, 3, 3, GR[4]); }
    R(100, 50, 9, 14, GR[3]); R(102, 52, 5, 10, GR[1]); for (i = 0; i < 9; i++) R(97 + (i * 5) % 14, 48 + (i * 7) % 18, 2, 2, GR[2]);
    R(118, 112, 8, 8, GR[3]); R(134, 112, 8, 8, GR[3]); R(120, 110, 3, 3, GR[2]); R(136, 109, 3, 4, GR[2]);
    for (i = 0; i < 16; i++) R(112 + (i * 11) % 44, 121 + (i * 7) % 22, 2, 1, GR[3]);
  };

  // the key book of the staff room
  var ROWS = [['11/1', 'takagi', '1Z:50', '18:2Z'], ['11/5', 'kurobe', '8:17', '8:47'], ['11/9', 'kurobe', '15:07', '15:37'], ['11/12', 'okubo', '14:10', '14:27'], ['11/16', 'takagi', '10:20', '10:4Z'], ['11/16', 'kurobe', '12:57', '-']];
  ROWS[0][2] = '17:50';
  PICS.keylog = function (R) {
    R(8, 6, 176, 134, GR[0]); R(9, 7, 174, 132, GR[10]); R(9, 7, 6, 132, GR[9]); text(R, 'kagi', 20, 10, GR[2]);
    text(R, 'kashi', 96, 10, GR[4]); text(R, 'kaeshi', 146, 10, GR[4]); R(16, 23, 164, 1, GR[4]);
    ROWS.forEach(function (r, i) { var y = 27 + i * 19; fig(R, r[0], 18, y + 4, GR[3]); text(R, r[1], 48, y + 1, GR[2]); fig(R, r[2], 82, y, GR[1], 2); fig(R, r[3], 136, y, GR[1], 2); R(16, y + 16, 164, 1, GR[7]); });
  };
  // the areas a player can point at: every time with a seven in it
  W.KEYROWS = []; ROWS.forEach(function (r, i) { [2, 3].forEach(function (k) { if (/[7Z]/.test(r[k])) W.KEYROWS.push({ id: i + 'ab'.charAt(k - 2), x: k === 2 ? 81 : 135, y: 26 + i * 19, w: 48, h: 15, name: r[0].replace('/', '月') + '日の「' + r[k].replace('Z', '7') + '」' }); }); });
  PICS.draft = function (R) {
    R(26, 30, 140, 112, GR[0]); R(27, 31, 138, 110, GR[11]); for (var i = 0; i < 10; i++) R(34, 68 + i * 7, i % 4 === 3 ? 70 : 122, 1, GR[8]);
    for (i = 0; i < 46; i++) R(36 + (i * 29) % 112, 63 + (i % 10) * 7, 2 + i % 5, 3, GR[6]);
    text(R, 'gogai', 36, 38, GR[1], 2); text(R, 'gou', 92, 42, GR[2]); fig(R, '4Z', 108, 40, GR[1], 2); text(R, 'gou2', 130, 42, GR[2]);
  };
  // key book above, the draft's number below: for comparing the hands
  PICS.hands = function (R) { PICS.keylog(R); R(38, 143, 116, 27, GR[0]); R(39, 144, 114, 25, GR[11]); text(R, 'gogai', 44, 150, GR[2]); text(R, 'gou', 74, 150, GR[2]); fig(R, '4Z', 90, 149, GR[1], 2); text(R, 'gou2', 113, 150, GR[2]); };

  // what the incinerator left of a receipt, in four strips
  PICS.receipt = function (R) {
    R(16, 54, 160, 74, GR[10]); R(16, 54, 160, 2, GR[11]);
    text(R, 'ryo', 78, 58, GR[2]); R(24, 74, 144, 1, GR[6]); text(R, 'r1', 24, 79, GR[1]); fig(R, '850,000', 112, 80, GR[1], 1); text(R, 'en', 152, 79, GR[1]); R(24, 94, 144, 1, GR[6]);
    text(R, 'r3', 100, 99, GR[2]); R(152, 98, 14, 14, GR[7]); R(154, 100, 10, 10, GR[10]); R(156, 102, 6, 6, GR[7]);
    for (var i = 0; i < 160; i += 2) { var h = 3 + (i * 7) % 11 + (i > 130 ? 5 : 0) + (i < 100 ? 6 : 0); R(16 + i, 128 - h, 2, h, GR[2]); R(16 + i, 127 - h, 2, 1, GR[5]); }
  };

  // the enlarger in the darkroom, with the negative still in its carrier
  PICS.nega = function (R) {
    var i; R(20, 22, 152, 132, GR[2]); R(20, 132, 152, 22, GR[4]); R(20, 132, 152, 1, GR[7]); R(44, 34, 7, 98, GR[6]); R(44, 34, 2, 98, GR[8]);
    R(52, 40, 34, 24, GR[6]); R(56, 34, 26, 7, GR[5]); R(58, 64, 22, 10, GR[4]); R(63, 74, 12, 8, GR[5]); R(50, 60, 40, 5, GR[8]);
    for (i = 0; i < 40; i++) R(68 - i * 0.55, 84 + i * 1.2, i * 1.1, 1, 'rgba(228,228,233,0.10)');
    // the strip, seen close: notches and frame numbers read backwards
    R(98, 48, 68, 60, GR[0]); R(100, 50, 64, 56, GR[3]); for (i = 0; i < 8; i++) { R(102 + i * 8, 52, 4, 4, GR[9]); R(102 + i * 8, 100, 4, 4, GR[9]); }
    var m = mirror(R, 264); R(108, 59, 48, 38, GR[6]); fig(m, '12', 110, 60, GR[10]); W.figure(m, 'morita', 134, 95, 1, GR[10]); for (i = 0; i < 18; i++) m(134 + i * 0.5, 95 - i, 4, 1, GR[9]);
  };
  // the last frame of Takagi's film: the railing before it broke, and a shadow on the floor
  function shadowBoy(R, x, y, c) { // lying on the floor towards us: feet above, head below
    var i; R(x + 2, y, 6, 22, c); R(x + 12, y, 6, 22, c); R(x, y + 20, 20, 30, c); R(x + 6, y + 50, 8, 5, c); R(x + 2, y + 54, 16, 16, c); R(x + 4, y + 70, 12, 3, c);
    for (i = 0; i < 22; i++) R(x + 19 + i * 0.7, y + 45 - i, 5, 2, c);                       // an arm held out
    R(x - 9, y + 20, 11, 9, c); for (i = 0; i < 20; i++) R(x - 3 + i * 0.9, y + 27 + i, 2, 1, c); R(x - 5, y + 24, 5, 3, c); // the camera at his hip
    for (i = 0; i < 12; i++) R(x - 1 + i * 0.1, y + 53 + i, 2, 1, c);                       // the pencil
  }
  PICS.last = function (R) {
    var i; R(20, 20, 152, 136, GR[0]); R(21, 21, 150, 134, GR[11]); R(27, 27, 138, 122, GR[9]); R(27, 27, 138, 22, GR[10]);
    R(27, 60, 138, 89, GR[7]); R(27, 60, 138, 2, GR[5]); for (i = 0; i < 6; i++) R(27, 74 + i * 14, 138, 1, GR[6]);
    for (i = 0; i < 20; i++) R(29 + i * 7, 38, 2, 23, GR[5]); R(27, 36, 138, 3, GR[5]); for (i = 0; i < 24; i++) R(30 + (i * 31) % 130, 38 + (i * 17) % 20, 2, 2, GR[3]);
    shadowBoy(R, 88, 64, GR[2]); for (i = 0; i < 9; i++) R(27 + (i * 37) % 130, 140 + i % 8, 6, 1, GR[10]);
  };
  // four people's shadows on a floor, for telling them apart (48x40)
  W.shadowOf = function (id) { return function (R) { R(0, 0, 48, 40, GR[8]); W.figure(R, id, 23, 36, 1.4, GR[1]); }; };

  // Kiryu's painting 'The Choir': four singers in the old music room, one of them in a white scarf
  PICS.choir = function (R) {
    var i, x; R(12, 24, 168, 124, GR[1]); R(14, 26, 164, 120, GR[6]); R(20, 32, 152, 108, GR[4]); R(20, 32, 152, 60, GR[5]);
    for (i = 0; i < 3; i++) { R(30 + i * 52, 38, 26, 34, GR[7]); R(31 + i * 52, 39, 11, 32, GR[10]); R(43 + i * 52, 39, 12, 32, GR[10]); }
    R(20, 116, 152, 24, GR[3]); for (i = 0; i < 9; i++) R(20, 118 + i * 3, 152, 1, GR[i % 2 ? 4 : 2]);
    [[40, 8, 0], [74, 4, 1], [110, 2, 2], [144, 3, 2]].forEach(function (p, k) {
      x = p[0]; var girl = p[2] < 2, h = girl ? 0 : -6;
      R(x - 9, 78 + h, 18, 34 - h, GR[girl ? 2 : 1]); if (girl) R(x - 11, 100, 22, 14, GR[3]); R(x - 6, 112, 4, 14, girl ? GR[9] : GR[1]); R(x + 2, 112, 4, 14, girl ? GR[9] : GR[1]);
      R(x - 6, 60 + h, 12, 15, GR[9]); R(x - 7, 56 + h, 14, 7, GR[p[1] > 7 ? 4 : 1]); if (girl) { R(x - 8, 58, 3, 14, GR[k ? 1 : 4]); R(x + 5, 58, 3, 14, GR[k ? 1 : 4]); }
      R(x - 4, 66 + h, 2, 1, GR[1]); R(x + 2, 66 + h, 2, 1, GR[1]); R(x - 1, 70 + h, 3, 3, GR[2]); // singing
      R(x - 8, 88 + h, 16, 9, GR[10]); R(x, 88 + h, 1, 9, GR[7]);
      if (k === 1) { R(x - 8, 74, 16, 5, GR[11]); R(x - 9, 78, 5, 20, GR[11]); R(x - 9, 78, 1, 20, GR[9]); R(x - 8, 76, 16, 1, GR[9]); }
    });
  };
})();
