/* カゲオクリ — close-up pictures of episode 3. */
(function () {
  'use strict';
  var GR = W.GR, PICS = W.PICS, text = W.ART.text, fig = W.ART.fig, T = {
    nisshi: '1g0008000010|3o7fg8u7v3h0|2c5fhui413vs|4658gkk41010|vtlfgkk413ns|00501vk7v3h0|fu5foui4101g|827foii413us|82488im412ec|fu0foug7v3q8|82088ig4123o',
    am: '60280|60280|603o0|903o0|903o0|f03o0|90380|gm39g|0601g',
    miyako: '00gg1000|vsfsvsfo|000gfo0g|00nsfo10|fo7s98vs|00fsfo10|00kkd810|vskkk410|004c7g70',
    kishi: '0g04010000|8i041vu7v0|fu04010020|007vovs0c0|fv0e0vs080|fu0m0h4fvg|8g1lgvs080|fv3uol4080|8g448ks080|gg0414a080|gg0417o1o0',
    teate: '00040000000000|1u24g001u00g00|eg151vs7b01gfu|0g040304hg1010|fu3vg208ggf010|0g00g408gg20vv|vv00g408gg5010|0g3vg40910cg10|0g00g20630o010|3g3vg1o0c1g01u|0000g000000000',
    hisa: '482fg00|4828hvu|487vhv2|v86oh92|486vhvu|e86qh98|d86i1v8|l87vo34|k9259v4|49258j2|4f29oc0',
    koko: '000800g0g000|00081sg0g090|fu0817u0g08g|000814g0g0go|007vp7ufvhgc|00081s40g3vu|000817u0g048|00081640g048|vv081t40g0c8|00081040g08g|000800s0g1jg',
    kyuu: '00440208a0404g|nu44050892fpvs|k24vgagvv3cgvs|k2f00i8483j1vu|k2493vm9v75g8i|nu4gg20dv7r8vu|k2fq3vsv93cgvs|k2da1vo9v338vs|k244108993cgvs|nu4b1vo99270co|k24gh089b2c1g6',
    kcho: '882m0817o|fu4a29140|hudt293vg|ua45293fg|bu7v3v3c0|vu7u083fo|tu7u48je8|p87u48jtg|uu2c7vh4g|00c340h68',
    kbutsu: '004g3v0|jukg2l0|i2ev3v0|i2ld7vg|jukl3v0|i26l3v0|i2t93v0|i2493v0|ju4h3vg|i246200',
    kokubo: '10102v0|101s2h0|10242h0|vu686v0|1048640|1g0o3vg|2g0k2e0|28162l0|446334g|o280240',
    kyama: '1000|107u|h242|h242|h242|h242|h242|h27u|vu42|g000',
    krika2: '000v1h040|juel7d3vo|i24l15208|i24v7h3vo|juel150h0|i24v3l0eg|i27v5hhvg|i2845f040|ju1v113vo|i20011000',
    kongaku: '000g08040|jufv6t3vo|i2243m208|i2240s3vo|jufv2tgh0|i27u480eg|i27u7vhvg|i2420s040|ju7u1b3vo|i24268g00',
    khen: '0020|ju2f|a0f9|3s29|r4fp|ak29|a859|dm5r|k0ao|ju08',
    kzumi: '08|fv|14|8o|3n|1u|92|9u|92|i2',
    _: ''
  };
  Object.keys(T).forEach(function (k) { W.ART.T[k] = T[k]; });

  // a girl with a scarf, from the front or from behind; the loose end hangs over her own right or left shoulder
  // scale 1: 40 wide, 80 tall; x = middle, y = top of the head
  function girl(R, x, y, back, side, flat) {
    function c(i) { return flat ? GR[flat[i]] : GR[i]; }
    var i, v = (side === 'R') !== back ? -1 : 1;   // her right is on our left when she faces us
    R(x - 9, y + 60, 7, 18, c(9)); R(x + 2, y + 60, 7, 18, c(9)); R(x - 10, y + 76, 8, 4, c(1)); R(x + 2, y + 76, 8, 4, c(1));
    R(x - 13, y + 26, 26, 26, c(3)); R(x - 18, y + 28, 6, 26, c(3)); R(x + 12, y + 28, 6, 26, c(2)); R(x - 17, y + 53, 4, 4, c(9)); R(x + 13, y + 53, 4, 4, c(9));
    R(x - 15, y + 50, 30, 14, c(4)); for (i = 0; i < 6; i++) R(x - 14 + i * 5, y + 51, 1, 12, c(2));
    R(x - 9, y, 18, 20, c(back ? 2 : 9)); R(x - 10, y - 3, 20, 9, c(2)); R(x - 11, y + 1, 4, 17, c(2)); R(x + 7, y + 1, 4, 17, c(2));
    if (back) { R(x - 11, y + 2, 22, 17, c(2)); R(x - 4, y + 2, 2, 14, c(4)); }
    else { R(x - 8, y + 5, 16, 2, c(2)); R(x - 5, y + 10, 2, 3, c(0)); R(x + 3, y + 10, 2, 3, c(0)); R(x - 2, y + 16, 4, 1, c(6)); }
    R(x - 10, y + 19, 20, 8, c(11)); R(x - 10, y + 23, 20, 1, c(9)); R(v < 0 ? x - 13 : x + 5, y + 25, 8, 27, c(11)); R(v < 0 ? x - 13 : x + 5, y + 25, 1, 27, c(9)); for (i = 0; i < 3; i++) R((v < 0 ? x - 12 : x + 6) + i * 3, y + 52, 1, 3, c(10));
  }
  W.ART.girl = girl;

  // the platform at 20:10, drawn from behind in quick pencil
  function platform(R, x0, w, y0, h) {
    var i; R(x0 - 2, y0 - 2, w + 4, h + 4, GR[0]); R(x0, y0, w, h, GR[10]); for (i = 0; i < 40; i++) R(x0 + (i * 47) % (w - 12), y0 + (i * 31) % (h - 4), 10, 1, GR[9]);
    R(x0, y0 + h - 26, w, 1, GR[4]); R(x0, y0 + h - 24, w, 1, GR[7]);
  }
  PICS.station = function (R) {
    platform(R, 20, 152, 20, 136); var i;
    R(96, 40, 76, 78, GR[8]); R(96, 40, 76, 2, GR[4]); R(96, 100, 76, 2, GR[4]); for (i = 0; i < 3; i++) { R(104 + i * 23, 52, 17, 20, GR[10]); R(104 + i * 23, 52, 17, 1, GR[4]); R(104 + i * 23, 52, 1, 20, GR[4]); R(120 + i * 23, 52, 1, 20, GR[4]); R(104 + i * 23, 71, 17, 1, GR[4]); }
    R(28, 28, 44, 17, GR[4]); R(29, 29, 42, 15, GR[10]); text(R, 'hisa', 33, 31, GR[2]);
    girl(R, 76, 60, true, 'L', [2, 3, 4, 6, 7, 6, 6, 7, 8, 9, 10, 11]);
    fig(R, '20:10', 136, 142, GR[3]); fig(R, '11/23', 104, 142, GR[3]);
  };
  // the corner of Nagi's scarf, with two letters in white thread
  PICS.scarf = function (R) {
    var x, y; R(18, 30, 156, 116, GR[1]);
    for (y = 0; y < 29; y++) for (x = 0; x < 38; x++) { var a = (x + y) % 2; R(20 + x * 4, 32 + y * 4 - (x % 2), 3, 3, GR[a ? 10 : 9]); R(20 + x * 4 + a, 32 + y * 4 + 2 - (x % 2), 2, 1, GR[8]); }
    R(20, 122, 152, 24, GR[1]); for (x = 0; x < 25; x++) R(22 + x * 6, 120, 2, 14 + (x * 7) % 9, GR[10]);
    R(96, 72, 62, 34, GR[9]); R(96, 72, 62, 1, GR[7]); R(96, 105, 62, 1, GR[7]); R(96, 72, 1, 34, GR[7]); R(157, 72, 1, 34, GR[7]); text(R, 'am', 104, 80, GR[6], 2); text(R, 'am', 103, 79, GR[11], 2);
  };
  PICS.diary = function (R) {
    var i; R(26, 18, 140, 140, GR[0]); R(27, 19, 138, 138, GR[9]); R(33, 19, 1, 138, GR[6]); for (i = 0; i < 11; i++) R(38, 48 + i * 10, 120, 1, GR[7]);
    text(R, 'nisshi', 60, 25, GR[1]); for (i = 0; i < 58; i++) if (i % 11 !== 7) R(40 + (i * 29) % 108, 41 + (i % 11) * 10, 3 + i % 6, 5, GR[i % 5 ? 5 : 4]);
  };
  PICS.memo = function (R) {
    var i; R(36, 34, 120, 104, GR[0]); R(37, 35, 118, 102, GR[11]); text(R, 'teate', 44, 41, GR[2]); R(44, 57, 104, 1, GR[6]); for (i = 0; i < 5; i++) R(44, 72 + i * 11, 104, 1, GR[8]);
    for (i = 0; i < 26; i++) R(46 + (i * 31) % 92, 64 + (i % 4) * 11, 4 + i % 4, 5, GR[5]); text(R, 'miyako', 92, 120, GR[1]);
  };
  // the back stairs: one step gone, white wood, and dust on the steps with the marks of soft shoes
  PICS.step = function (R) {
    var i; R(18, 20, 156, 136, GR[1]);
    for (i = 0; i < 6; i++) { var y = 34 + i * 20, x = 30 + i * 8; if (i === 2) { R(x, y, 34, 7, GR[7]); R(x + 88, y, 28, 7, GR[7]); for (var k = 0; k < 6; k++) { R(x + 34 + k * 2, y + k, 3, 2, GR[11]); R(x + 86 - k * 2, y + k, 3, 2, GR[11]); } R(x + 34, y + 8, 52, 12, GR[0]); continue; }
      R(x, y, 116, 7, GR[8]); R(x, y, 116, 1, GR[10]); R(x, y + 7, 116, 12, GR[4]); R(x + 4, y + 1, 108, 3, GR[9]);
      if (i !== 5) { R(x + 40, y + 1, 13, 4, GR[4]); R(x + 55, y + 2, 5, 3, GR[4]); } if (i === 0 || i === 1) { R(x + 74, y + 1, 14, 5, GR[3]); R(x + 90, y + 2, 6, 3, GR[3]); } }
  };
  // looking down at the floor of the music room
  PICS.patch = function (R) {
    var i, j; R(18, 24, 156, 128, GR[0]); for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) { R(20 + j * 51 + (i % 2) * 8, 26 + i * 14, 50, 13, GR[3 + (i + j) % 2]); R(20 + j * 51 + (i % 2) * 8, 26 + i * 14, 50, 1, GR[5]); } R(172, 24, 10, 128, GR[0]);
    R(66, 52, 62, 58, GR[0]); for (i = 0; i < 5; i++) { R(68, 54 + i * 11, 58, 10, GR[8]); R(68, 54 + i * 11, 58, 1, GR[10]); [71, 122].forEach(function (x) { R(x, 58 + i * 11, 2, 2, GR[3]); }); }
  };
  // the old key book: what was lent, to whom, and whether it came back
  PICS.kashi = function (R) {
    R(14, 26, 164, 122, GR[0]); R(15, 27, 162, 120, GR[9]); R(15, 27, 6, 120, GR[7]); R(92, 18, 2, 12, GR[7]); R(98, 18, 2, 12, GR[7]); text(R, 'kcho', 26, 33, GR[1]); text(R, 'khen', 146, 33, GR[4]); R(22, 48, 152, 1, GR[4]);
    [['11/16', 'krika2', 'kyama', 1], ['11/20', 'kongaku', 'kyama', 1], ['11/23', 'kbutsu', 'kokubo', 0]].forEach(function (r, i) { var y = 56 + i * 28; fig(R, r[0], 26, y + 3, GR[3]); text(R, r[1], 58, y, GR[2]); text(R, r[2], 108, y, GR[2]); if (r[3]) { R(147, y - 2, 15, 15, GR[7]); R(148, y - 1, 13, 13, GR[9]); text(R, 'kzumi', 149, y, GR[4]); } else R(144, y - 4, 24, 19, GR[11]); R(22, y + 19, 152, 1, GR[7]); });
  };
  // white flowers on the lid of an old well
  PICS.well = function (R) {
    var i; R(18, 24, 156, 128, GR[0]); for (i = 0; i < 46; i++) { var w = Math.sqrt(1 - Math.pow((i - 23) / 23, 2)) * 58; R(96 - w, 70 + i, w * 2, 1, GR[2]); if (i > 5 && i < 41) { var w2 = Math.sqrt(1 - Math.pow((i - 23) / 18, 2)) * 47; R(96 - w2, 70 + i, w2 * 2, 1, GR[i % 9 === 4 ? 2 : 4]); } }
    for (i = 0; i < 40; i++) R(96 - i * 0.9, 24 + i, i * 1.8, 1, 'rgba(228,228,233,0.05)');
    [[84, 84], [94, 88], [104, 83]].forEach(function (p, k) { for (i = 0; i < 22; i++) R(p[0] + i * 0.5, p[1] + 6 + i * 0.4, 2, 1, GR[6]); R(p[0] - 5, p[1] - 2, 11, 7, GR[10]); R(p[0] - 3, p[1] - 4, 7, 11, GR[10]); R(p[0] - 2, p[1] - 1, 5, 5, GR[11]); });
  };
  // the old building cut open, for pointing at a place (no names)
  W.OLDCUT = [['c1', 20, 44, 40, 34, '旧図書室'], ['c2', 62, 44, 52, 34, '旧音楽室'], ['c3', 116, 44, 50, 34, '旧理科室'], ['a1', 20, 84, 46, 34, '旧1年教室'], ['a2', 68, 84, 40, 34, '旧物置'], ['a3', 110, 84, 56, 34, '旧用務員室'], ['b1', 20, 124, 46, 18, '旧1年教室の床の下'], ['b2', 68, 124, 40, 18, '旧物置の床の下'], ['b3', 110, 124, 56, 18, '旧用務員室の床の下']]
    .map(function (a) { return { id: a[0], x: a[1], y: a[2], w: a[3], h: a[4], name: a[5] }; });
  PICS.cut = function (R) {
    var i; for (i = 0; i < 14; i++) R(12 + i * 3, 40 - i, 162 - i * 6, 1, GR[4]); R(16, 41, 154, 80, GR[5]); R(8, 121, 176, 26, GR[3]); for (i = 0; i < 40; i++) R(10 + (i * 37) % 172, 123 + (i * 13) % 22, 2, 1, GR[5]);
    W.OLDCUT.forEach(function (a) { R(a.x, a.y, a.w, a.h, GR[a.id[0] === 'b' ? 1 : 2]); });
    R(62, 74, 52, 4, GR[5]); R(82, 74, 14, 4, GR[10]); R(62, 78, 52, 1, GR[3]);                     // the patch upstairs
    R(68, 114, 40, 4, GR[8]); R(20, 114, 46, 4, GR[5]); R(110, 114, 56, 4, GR[5]);                   // concrete in the store room
    for (i = 0; i < 4; i++) R(24 + i * 9, 48, 7, 24, GR[4]); R(66, 60, 10, 14, GR[4]); for (i = 0; i < 3; i++) R(120 + i * 10, 52, 7, 9, GR[4]);
    for (i = 0; i < 3; i++) R(25 + i * 13, 104, 9, 10, GR[4]); R(72, 100, 8, 14, GR[4]); R(116, 108, 24, 6, GR[6]); R(82, 126, 12, 16, GR[0]); R(81, 126, 1, 16, GR[4]); R(94, 126, 1, 16, GR[4]);
  };
  // the night of 1976: a candle, four shadows on the wall
  PICS.night = function (R) {
    var i; R(12, 20, 168, 130, GR[1]); R(12, 20, 168, 92, GR[3]); for (i = 0; i < 10; i++) R(12, 26 + i * 9, 168, 1, GR[2]); R(12, 112, 168, 38, GR[4]); for (i = 0; i < 9; i++) R(20 + i * 20, 112, 1, 38, GR[2]);
    for (i = 0; i < 40; i++) R(96 - i * 1.7, 112 - i * 1.6, i * 3.4, 2, 'rgba(228,228,233,0.045)');
    [[40, 0], [74, 1], [112, 2], [146, 2]].forEach(function (p) { var h = p[1] < 2 ? 0 : 8; R(p[0] - 9, 62 - h, 18, 50 + h, GR[1]); R(p[0] - 6, 46 - h, 12, 17, GR[1]); if (p[1] === 1) { R(p[0] - 8, 62, 16, 5, GR[11]); R(p[0] - 10, 66, 5, 18, GR[11]); } });
    R(94, 116, 4, 9, GR[10]); R(95, 112, 2, 4, GR[11]); R(90, 125, 12, 2, GR[7]);
  };
  // shadow-sending: k 0 = five dark figures on pale ground, 1 = the sky, where they stay as white
  W.sendOff = function (R, k, people, glow) {
    var i, x; R(0, 0, 192, 176, GR[k ? 8 : 9]);
    if (!k) { R(0, 0, 192, 40, GR[10]); R(0, 40, 192, 1, GR[7]); for (i = 0; i < 40; i++) R((i * 53) % 190, 44 + (i * 29) % 130, 3, 1, GR[8]); }
    else for (i = 0; i < 4; i++) { R(14 + i * 47, 18 + (i * 37) % 30, 30, 3, GR[9]); R(20 + i * 47, 15 + (i * 37) % 30, 16, 3, GR[9]); }
    people.forEach(function (id, n) { x = 96 + (n - (people.length - 1) / 2) * (people.length > 5 ? 31 : 34); W.figure(R, id, x, k ? 124 : 150, people.length > 5 ? 2.6 : 3, k ? 'rgba(251,251,252,' + (glow || 0.5) + ')' : GR[0]); });
    if (!k) { R(95, 104, 3, 3, GR[11]); }
  };
})();
