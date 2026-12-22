/* カゲオクリ — the old wooden schoolhouse (episode 3), standing on the same cut-away map beyond the yard,
   and the round light of the torch that shows only what is near. */
(function () {
  'use strict';
  var GR = W.GR, X0 = 712, X1 = 1064;
  function R(x, y, w, h, c) { W.R(x, y, w, h, c); }
  function planks(x, y, w, h, c, line, step) { R(x, y, w, h, c); for (var i = step; i < h; i += step) R(x, y + i, w, 1, line); }
  function oldWin(x, y, P, broken) {
    R(x, y, 20, 26, P(7)); R(x + 1, y + 1, 18, 24, GR[W.state.sky === 'day' ? 10 : 1]); R(x + 9, y + 1, 2, 24, P(6)); for (var i = 1; i < 4; i++) R(x + 1, y + 1 + i * 6, 18, 1, P(6));
    if (broken) { R(x + 12, y + 8, 5, 4, GR[4]); R(x + 13, y + 12, 2, 2, GR[4]); } else R(x + 3, y + 3, 2, 3, GR[5]);
  }
  function stairs(x0, dir, P) { // dir 1: goes up from the inside to the outside wall on the left
    var B = 300, i; planks(x0, 156, 56, 144, GR[3], GR[2], 6);
    for (i = 0; i < 9; i++) { var bx = dir > 0 ? 728 + i * 4 : 1052 - i * 4 - 4; R(bx, B - 43 - i * 4.4, 4, 3, GR[6]); }
    R(dir > 0 ? 720 : 1044, B - 41, 16, 3, GR[7]);
    for (i = 0; i < 9; i++) { var fx = dir > 0 ? 764 - i * 4 - 4 : 1016 + i * 4; R(fx, B - 4 - i * 4.4, 4, 3, GR[8]); R(fx, B - 1 - i * 4.4, 4, 1 + i * 4.4, GR[4]); }
    R(dir > 0 ? 732 : 1044, B - 52, 1, 11, GR[7]);
    if (dir < 0 && W.state.stepBroken) { R(1040, B - 58, 6, 5, GR[2]); R(1038, B - 56, 3, 2, GR[10]); R(1045, B - 60, 2, 3, GR[10]); R(1028, B - 8, 7, 2, GR[9]); }
  }
  var DRAW = {
    kkyo: function (r, P, B) { // class 1: a board with the last day's date, rows of small desks
      oldWin(r.x0 + 6, B - 62, P, 1); R(r.x0 + 32, B - 62, 40, 22, P(8)); R(r.x0 + 33, B - 61, 38, 20, P(2)); for (var i = 0; i < 4; i++) R(r.x0 + 37, B - 57 + i * 4, 10 + (i * 11) % 20, 1, P(8));
      for (i = 0; i < 4; i++) { R(r.x0 + 10 + i * 16, B - 20, 11, 2, P(8)); R(r.x0 + 11 + i * 16, B - 18, 1, 6, P(5)); R(r.x0 + 19 + i * 16, B - 18, 1, 6, P(5)); }
      R(r.x0 + 44, B - 22, 7, 2, P(10)); // a tape measure and plans
    },
    kmono: function (r, P, B) { // the store room: crates, and a floor that is not wood
      R(r.x0 + 6, B - 16, r.x1 - r.x0 - 12, 8, P(9)); R(r.x0 + 6, B - 16, r.x1 - r.x0 - 12, 1, P(7));
      for (var i = 0; i < 3; i++) R(r.x0 + 6 + i * 11, B - 28 - (i % 2) * 8, 10, 12 + (i % 2) * 8, P(4 + i % 2));
      R(r.x0 + 40, B - 60, 14, 2, P(7)); R(r.x0 + 42, B - 58, 2, 14, P(5));
      if (W.state.floorOpen) { R(r.x0 + 26, B - 14, 22, 5, GR[0]); R(r.x0 + 24, B - 15, 26, 1, GR[7]); R(r.x0 + 48, B - 20, 5, 6, P(8)); }
      if (W.state.flower) { R(r.x0 + 34, B - 19, 2, 4, GR[7]); R(r.x0 + 32, B - 22, 6, 3, GR[11]); R(r.x0 + 33, B - 23, 4, 1, GR[11]); }
    },
    kyomu: function (r, P, B) { // the caretaker's old room: tatami, a stove, a low bed
      oldWin(r.x0 + 64, B - 62, P, 0); R(r.x0 + 6, B - 16, 60, 8, P(8)); for (var i = 0; i < 4; i++) R(r.x0 + 6 + i * 15, B - 16, 1, 8, P(5));
      R(r.x0 + 10, B - 20, 34, 5, P(10)); R(r.x0 + 10, B - 22, 8, 3, P(11)); R(r.x0 + 72, B - 24, 10, 14, P(3)); R(r.x0 + 74, B - 20, 6, 4, r.lit ? GR[11] : P(2)); R(r.x0 + 76, B - 60, 2, 36, P(3));
      R(r.x0 + 30, B - 56, 20, 12, P(6)); for (i = 0; i < 8; i++) R(r.x0 + 32 + (i % 4) * 5, B - 54 + Math.floor(i / 4) * 5, 1, 3, P(10));
    },
    ktosho: function (r, P, B) {
      for (var k = 0; k < 2; k++) { R(r.x0 + 6 + k * 30, B - 64, 26, 52, P(3)); for (var i = 0; i < 5; i++) { R(r.x0 + 6 + k * 30, B - 55 + i * 10, 26, 1, P(7)); for (var j = 0; j < 6; j++) if ((i * 5 + j * 3 + k) % 4) R(r.x0 + 8 + k * 30 + j * 4, B - 62 + i * 10, 3, 7, P(4 + (i + j) % 4)); } }
    },
    konga: function (r, P, B) { // the music room: organ, a board with staves, and a patch of newer boards
      oldWin(r.x0 + 8, B - 62, P, 0); oldWin(r.x0 + 62, B - 62, P, 1);
      R(r.x0 + 32, B - 62, 26, 18, P(8)); R(r.x0 + 33, B - 61, 24, 16, P(2)); for (var i = 0; i < 5; i++) R(r.x0 + 34, B - 58 + i * 2, 22, 1, P(7));
      R(r.x0 + 8, B - 30, 22, 18, P(4)); R(r.x0 + 8, B - 31, 22, 2, P(7)); R(r.x0 + 10, B - 24, 18, 2, P(10)); for (i = 0; i < 6; i++) R(r.x0 + 12 + i * 3, B - 24, 1, 1, P(1));
      R(r.x0 + 32, B - 16, 22, 8, P(9)); for (i = 0; i < 4; i++) R(r.x0 + 37 + i * 5, B - 16, 1, 8, P(7)); R(r.x0 + 32, B - 16, 22, 1, P(10)); // the patch
      for (i = 0; i < 3; i++) { R(r.x0 + 60 + i * 9, B - 28, 6, 4, P(7)); R(r.x0 + 62 + i * 9, B - 24, 1, 12, P(6)); }
      R(r.x0 + 44, B - 23, 9, 5, P(3)); R(r.x0 + 45, B - 22, 2, 2, P(9)); R(r.x0 + 49, B - 22, 2, 2, P(9)); R(r.x0 + 43, B - 18, 11, 2, P(6)); // the tape recorder on a box
    },
    krika: function (r, P, B) {
      R(r.x0 + 8, B - 62, 34, 26, P(3)); for (var i = 0; i < 3; i++) { R(r.x0 + 8, B - 54 + i * 9, 34, 1, P(7)); for (var j = 0; j < 4; j++) R(r.x0 + 11 + j * 8, B - 59 + i * 9, 3, 5, P(6 + (i + j) % 3)); }
      R(r.x0 + 54, B - 58, 6, 6, P(10)); R(r.x0 + 55, B - 56, 1, 1, P(1)); R(r.x0 + 58, B - 56, 1, 1, P(1)); R(r.x0 + 56, B - 52, 2, 18, P(9)); for (i = 0; i < 4; i++) R(r.x0 + 53, B - 50 + i * 3, 8, 1, P(9)); R(r.x0 + 54, B - 34, 2, 18, P(9)); R(r.x0 + 58, B - 34, 2, 18, P(9));
      R(r.x0 + 8, B - 22, 38, 2, P(8)); R(r.x0 + 10, B - 20, 2, 8, P(5)); R(r.x0 + 42, B - 20, 2, 8, P(5));
    }
  };
  W.drawOld = function () {
    var i, P = W.pal(true);
    // roof with old tiles, and the outer walls
    for (i = 0; i < 22; i++) R(X0 - 10 + i * 4, 150 - i, X1 - X0 + 20 - i * 8, 1, GR[i % 3 === 2 ? 2 : 4]);
    R(X0 - 10, 150, X1 - X0 + 20, 4, GR[3]); R(X0, 154, X1 - X0, 146, GR[2]);
    for (var f = 1; f >= 0; f--) { var B = 300 - 80 * f; R(X0, B, X1 - X0, 8, GR[2]); R(X0, B, X1 - X0, 1, GR[5]); }
    stairs(712, 1); stairs(1008, -1);
    W.ROOMS.forEach(function (r) {
      if (r.corr[0] !== 'k') return; var B = 300 - 80 * r.f, top = B - (r.f ? 66 : 72), w = r.x1 - r.x0;
      planks(r.x0, top, w, B - 8 - top, P(4), P(3), 5); R(r.x0, B - 34, w, 2, P(6)); R(r.x0, B - 16, w, 8, P(6)); R(r.x0, B - 16, w, 1, P(3));
      for (i = r.x0 + 6; i < r.x1; i += 9) R(i, B - 15, 1, 7, P(5)); R(r.x0, top, w, 3, P(3)); R(r.x0, top, 4, B - 8 - top, P(3)); R(r.x1 - 4, top, 4, B - 8 - top, P(3));
      DRAW[r.id](r, P, B);
      if (r.lit) { R(r.x0 + w / 2 - 3, top + 3, 1, 6, P(3)); R(r.x0 + w / 2 - 6, top + 9, 8, 5, GR[11]); }
      if (W.hooks.roomDraw) W.hooks.roomDraw(r, P, r.lit, B);
    });
    R(X0 - 4, 154, 6, 154, GR[4]); R(X1 - 2, 154, 6, 154, GR[4]); R(X0 - 4, 270, 6, 30, GR[6]); R(X0 - 3, 271, 4, 28, GR[1]);
  };
  // twelve boards of the upper corridor, each with a voice of its own
  W.BOARDS = { x: 776, w: 20, notes: ['ファ', 'ド', 'レ', 'ファ', 'ミ', 'シ', 'レ', 'ファ', 'ミ', 'ド', 'シ', 'ミ'] };
  W.HZ = { 'ド': 262, 'レ': 294, 'ミ': 330, 'ファ': 349, 'ソ': 392, 'ラ': 440, 'シ': 494 };
  W.drawOldFront = function () {
    for (var f = 1; f >= 0; f--) {
      var B = 300 - 80 * f, i; R(X0 + 2, B - 8, X1 - X0 - 4, 8, GR[6]); R(X0 + 2, B - 8, X1 - X0 - 4, 1, GR[8]); R(X0 + 2, B - 1, X1 - X0 - 4, 1, GR[4]);
      for (i = 0; i <= 12; i++) R(776 + i * 20, B - 7, 1, 6, GR[4]); for (i = 0; i < 30; i++) R(X0 + 6 + (i * 47) % 340, B - 5 + i % 3, 5, 1, GR[5]);
      R(772, B - (f ? 66 : 72), 236, 3, GR[2]); R(772, B - (f ? 63 : 69), 236, 1, GR[5]);
      var ed = {}; W.ROOMS.forEach(function (r) { if (r.corr === 'k' + f) { ed[r.x0] = ed[r.x1] = 1; } });
      Object.keys(ed).forEach(function (x) { x = +x; R(x - 2, B - 72, 4, 64, GR[2]); R(x - 2, B - 72, 1, 64, GR[5]); });
      W.ROOMS.forEach(function (r) {
        if (r.corr !== 'k' + f) return;
        r.doors.forEach(function (d) { var c = r.locked ? GR[4] : GR[5]; R(d - 6, B - 34, 1, 26, GR[2]); R(d + 6, B - 34, 1, 26, GR[2]); R(d - 6, B - 35, 13, 1, GR[2]); R(d + 7, B - 33, 7, 24, c); for (i = 0; i < 4; i++) R(d + 8, B - 31 + i * 5, 5, 1, GR[3]); if (r.locked) { R(d + 8, B - 20, 4, 4, GR[10]); } R(d - 4, B - 41, 9, 4, GR[9]); });
      });
    }
  };

  // darkness over the old building, with holes: the torch, other people's lamps, rooms with a light on
  W.torch = function () {
    var CX = Math.round(W.cam.x), CY = Math.round(W.cam.y), holes = [], n = W.actors.nagi, a = W.state.dark == null ? 0.84 : W.state.dark;
    if (!a) return;
    function disc(x, y, r) { holes.push({ x: x, y: y, r: r }); }
    var ar = W.AREAS[n.area];
    if (n.visible) disc(n.x + n.facing * 12, n.y - 14, 34);
    Object.keys(W.actors).forEach(function (k) { var p = W.actors[k]; if (p.visible && p.lamp) disc(p.x + p.facing * 6, p.y - 14, 24); });
    var rooms = W.ROOMS.filter(function (r) { return r.corr[0] === 'k' && r.lit; });
    for (var y = 0; y < W.VH; y++) {
      var wy = y + CY, from = Math.max(0, X0 - 4 - CX), to = Math.min(W.VW, X1 + 4 - CX); if (from >= to || wy < 154 || wy > 308) continue;
      [[1, a * 0.55], [0.8, a * 0.6]].forEach(function (lv) { // two rings make a soft edge
        var cut = []; holes.forEach(function (h) { var dy = wy - h.y, r = h.r * lv[0]; if (Math.abs(dy) < r) { var w = Math.sqrt(r * r - dy * dy); cut.push([h.x - w - CX, h.x + w - CX]); } });
        rooms.forEach(function (r) { var B = 300 - 80 * r.f; if (wy > B - 74 && wy < B) cut.push([r.x0 - CX, r.x1 - CX]); });
        cut.sort(function (p, q) { return p[0] - q[0]; }); var x = from;
        cut.forEach(function (c) { var c0 = Math.round(c[0]), c1 = Math.round(c[1]); if (c1 <= x || c0 >= to) return; if (c0 > x) W.R(x + CX, wy, c0 - x, 1, 'rgba(6,6,8,' + lv[1] + ')'); x = Math.max(x, c1); });
        if (x < to) W.R(x + CX, wy, to - x, 1, 'rgba(6,6,8,' + lv[1] + ')');
      });
    }
  };
})();
