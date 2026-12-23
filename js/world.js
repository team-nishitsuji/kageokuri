/* カゲオクリ — the school: one continuous cut-away building, people, movement, input. */
(function () {
  'use strict';
  var VW = 192, VH = 176, WH = 320;
  var GR = ['#060608', '#0d0d10', '#16161b', '#202027', '#2c2c34', '#3b3b44', '#4f4f59', '#666670', '#82828c', '#a2a2ab', '#c4c4cb', '#e4e4e9'];
  var PUR = ['#3d1460', '#5a1f8a', '#8e3bd6', '#b77cf0'];
  var SIL = '#09090b';
  function base(f) { return 300 - 80 * f; }

  var W = window.W = { VW: VW, VH: VH, GR: GR, PUR: PUR, base: base, t: 0, flashV: 0, state: {}, WW: 608 };

  // ------------------------------------------------------------------ map
  var MAIN = [
    { id: 'shokuin', f: 0, x0: 136, x1: 266, name: '職員室', doors: [150, 246] },
    { id: 'housou', f: 0, x0: 266, x1: 316, name: '放送室', doors: [304] },
    { id: 'hoken', f: 0, x0: 316, x1: 406, name: '保健室', doors: [332] },
    { id: 'souko', f: 0, x0: 406, x1: 516, name: '倉庫', doors: [424] },
    { id: 'anshitsu', f: 1, x0: 136, x1: 176, name: '暗室', doors: [146] },
    { id: 'iinkai', f: 1, x0: 176, x1: 246, name: '実行委員会室', doors: [230] },
    { id: 'r2b', f: 1, x0: 246, x1: 366, name: '2年B組', doors: [262, 350] },
    { id: 'r2c', f: 1, x0: 366, x1: 516, name: '2年C組', doors: [382, 500] },
    { id: 'bijutsu', f: 2, x0: 136, x1: 256, name: '美術室', doors: [150, 240] },
    { id: 'junbi', f: 2, x0: 256, x1: 316, name: '美術準備室', doors: [300] },
    { id: 'ongaku', f: 2, x0: 316, x1: 436, name: '音楽室', doors: [332, 420] },
    { id: 'r3a', f: 2, x0: 436, x1: 516, name: '3年A組', doors: [452] }
  ];
  // the old wooden schoolhouse behind the yard (episode 3)
  var OLD = [
    { id: 'kkyo', f: 0, x0: 772, x1: 852, name: '旧1年教室', corr: 'k0', doors: [786, 838] },
    { id: 'kmono', f: 0, x0: 852, x1: 916, name: '旧物置', corr: 'k0', doors: [900] },
    { id: 'kyomu', f: 0, x0: 916, x1: 1008, name: '旧用務員室', corr: 'k0', doors: [932] },
    { id: 'ktosho', f: 1, x0: 772, x1: 842, name: '旧図書室', corr: 'k1', doors: [786] },
    { id: 'konga', f: 1, x0: 842, x1: 932, name: '旧音楽室', corr: 'k1', doors: [856, 916] },
    { id: 'krika', f: 1, x0: 932, x1: 1008, name: '旧理科室', corr: 'k1', doors: [990] }
  ];
  var FLOORNAME = ['1F', '2F', '3F'];
  var ROOMS = [], ROOM = {}, AREAS = {}, PORTALS = [], f;
  // stairs as the player sees them: where the arrows stand and where she comes out
  var STAIRS = [];
  function build(o) {
    ROOMS.length = PORTALS.length = STAIRS.length = 0;
    [ROOM, AREAS].forEach(function (m) { Object.keys(m).forEach(function (k) { delete m[k]; }); });
    MAIN.concat(o.old ? OLD : []).forEach(function (r) { r = Object.assign({}, r); r.corr = r.corr || 'c' + r.f; r.lit = !r.corr.indexOf('c'); r.locked = false; ROOMS.push(r); ROOM[r.id] = r; });
    for (f = 0; f < 3; f++) AREAS['c' + f] = { id: 'c' + f, f: f, y: base(f) - 1, x0: 86, x1: 566, kind: 'corr', name: FLOORNAME[f] + ' 廊下' };
    AREAS.out = { id: 'out', f: 0, y: 299, x0: 10, x1: 74, kind: 'out', name: '中庭' };
    ROOMS.forEach(function (r) { AREAS[r.id] = { id: r.id, f: r.f, y: base(r.f) - 11, x0: r.x0 + 7, x1: r.x1 - 7, kind: 'room', room: r, name: (r.corr[0] === 'c' ? FLOORNAME[r.f] + ' ' : '') + r.name }; });
    ROOMS.forEach(function (r) { r.doors.forEach(function (d, i) { PORTALS.push({ id: r.id + ':d' + i, kind: 'door', room: r.id, a: r.corr, ax: d, b: r.id, bx: d, pts: [] }); }); });
    PORTALS.push({ id: 'inner:bijutsu', kind: 'inner', a: 'bijutsu', ax: 250, b: 'junbi', bx: 262, pts: [] });
    PORTALS.push({ id: 'inner:shokuin', kind: 'inner', a: 'shokuin', ax: 260, b: 'housou', bx: 272, pts: [] });
    PORTALS.push({ id: 'exit', kind: 'exit', a: 'out', ax: 74, b: 'c0', bx: 88, pts: [] });
    for (f = 0; f < 2; f++) {
      PORTALS.push({ id: 'W' + f, kind: 'stairs', stair: 'W', f: f, a: 'c' + f, ax: 128, b: 'c' + (f + 1), bx: 128, pts: [{ x: 92, y: base(f) - 41 }] });
      PORTALS.push({ id: 'E' + f, kind: 'stairs', stair: 'E', f: f, a: 'c' + f, ax: 524, b: 'c' + (f + 1), bx: 524, pts: [{ x: 560, y: base(f) - 41 }] });
    }
    STAIRS.push({ s: 'W', pre: 'c', n: 3, toX: 128, up: 104, dn: 114 }, { s: 'E', pre: 'c', n: 3, toX: 524, up: 548, dn: 538 });
    if (o.roof) {
      AREAS.roof = { id: 'roof', f: 3, y: 51, x0: 88, x1: 566, kind: 'roof', name: '屋上' };
      PORTALS.push({ id: 'E2', kind: 'stairs', stair: 'E', f: 2, a: 'c2', ax: 524, b: 'roof', bx: 535, pts: [{ x: 560, y: base(2) - 41 }, { x: 536, y: 62 }] });
      STAIRS[1].n = 4;
    }
    if (o.yard) {
      AREAS.yard = { id: 'yard', f: 0, y: 299, x0: 584, x1: 700, kind: 'out', name: '裏庭' };
      PORTALS.push({ id: 'exitE', kind: 'exit', a: 'yard', ax: 586, b: 'c0', bx: 562, pts: [] });
    }
    if (o.old) {
      for (f = 0; f < 2; f++) AREAS['k' + f] = { id: 'k' + f, f: f, y: base(f) - 1, x0: 722, x1: 1054, kind: 'corr', name: '旧校舎' + (f + 1) + '階 廊下' };
      PORTALS.push({ id: 'gate', kind: 'exit', a: 'yard', ax: 698, b: 'k0', bx: 724, pts: [] });
      PORTALS.push({ id: 'K0', kind: 'stairs', stair: 'K', f: 0, a: 'k0', ax: 764, b: 'k1', bx: 764, pts: [{ x: 728, y: 259 }] });
      PORTALS.push({ id: 'B0', kind: 'stairs', stair: 'B', f: 0, a: 'k0', ax: 1016, b: 'k1', bx: 1016, pts: [{ x: 1052, y: 259 }] });
      STAIRS.push({ s: 'K', pre: 'k', n: 2, toX: 764, up: 740, dn: 750 }, { s: 'B', pre: 'k', n: 2, toX: 1016, up: 1040, dn: 1030 });
    }
    PORTALS.forEach(function (p) {
      var pts = [{ x: p.ax, y: AREAS[p.a].y }].concat(p.pts, [{ x: p.bx, y: AREAS[p.b].y }]), L = 0;
      for (var i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      p.len = L + (p.kind === 'door' ? 4 : 0);
    });
    W.opt = o; W.WW = o.ww || 608;
  }
  W.useMap = function (o) { build(o || {}); };
  W.resetMap = function () { build({}); };
  W.ROOMS = ROOMS; W.ROOM = ROOM; W.AREAS = AREAS; W.PORTALS = PORTALS; W.STAIRS = STAIRS;
  build({});

  W.hooks = { step: null, portal: null, blocked: null, enter: null, spots: function () { return []; }, roomDraw: null };
  function portalOpen(p) {
    if (p.room && (!ROOM[p.room] || ROOM[p.room].locked)) return false;
    if (p.kind === 'inner' && (ROOM[p.a] && ROOM[p.a].locked || ROOM[p.b] && ROOM[p.b].locked)) return false;
    var h = W.hooks.portal; return h ? h(p) !== false : true;
  }
  W.portalOpen = portalOpen;

  // Dijkstra over portal endpoints
  function findPath(from, to) {
    if (from.area === to.area) return [{ x: to.x, y: AREAS[to.area].y, area: to.area }];
    var nodes = [{ area: from.area, x: from.x }], ps = PORTALS.filter(portalOpen);
    ps.forEach(function (p) { nodes.push({ area: p.a, x: p.ax, p: p, end: 'a' }); nodes.push({ area: p.b, x: p.bx, p: p, end: 'b' }); });
    nodes.push({ area: to.area, x: to.x }); var goal = nodes.length - 1, n = nodes.length;
    var dist = [], prev = [], done = [];
    for (var i = 0; i < n; i++) { dist[i] = Infinity; prev[i] = -1; }
    dist[0] = 0;
    for (;;) {
      var u = -1, best = Infinity;
      for (i = 0; i < n; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
      if (u < 0 || u === goal) break;
      done[u] = true;
      for (var v = 0; v < n; v++) {
        if (done[v]) continue; var c = Infinity, A = nodes[u], B = nodes[v];
        if (A.area === B.area) c = Math.abs(A.x - B.x);
        if (A.p && A.p === B.p && A.end !== B.end) c = A.p.len;
        if (dist[u] + c < dist[v]) { dist[v] = dist[u] + c; prev[v] = u; }
      }
    }
    if (dist[goal] === Infinity) return null;
    var chain = [], k = goal; while (k >= 0) { chain.unshift(k); k = prev[k]; }
    var out = [];
    for (i = 1; i < chain.length; i++) {
      var a = nodes[chain[i - 1]], b = nodes[chain[i]];
      if (a.p && a.p === b.p && a.end !== b.end) {
        // stairs and doors: one piece that is always walked to one of its two ends (see W.route)
        var mid = a.p.pts.slice(); if (a.end === 'b') mid.reverse();
        out = out.concat(segment([{ x: a.x, y: AREAS[a.area].y, area: a.area }].concat(mid, [{ x: b.x, y: AREAS[b.area].y, area: b.area }]), 1));
      } else out.push({ x: b.x, y: AREAS[b.area].y, area: b.area });
    }
    return out;
  }
  W.findPath = findPath;
  // the points of a flight of stairs (or a doorway) from number `from` on, each remembering the whole flight
  function segment(pts, from) { var o = []; for (var i = from; i < pts.length; i++) { var q = { x: pts[i].x, y: pts[i].y, seg: pts, i: i }; if (pts[i].area) q.area = pts[i].area; o.push(q); } return o; }
  // on the stairs or in a doorway there are only two ways: on to the end, or back to the start
  function ways(a) {
    var w = a.path[0]; if (!w || !w.seg) return null;
    var back = w.seg.map(function (q) { return { x: q.x, y: q.y, area: q.area }; }).reverse();
    return [segment(w.seg, w.i), segment(back, back.length - w.i)];
  }
  W.onStairs = function (a) { return !!(a.path[0] && a.path[0].seg); };
  // the way to a new place from wherever someone is, also in the middle of the stairs. Every new destination goes through here.
  W.route = function (a, area, x) {
    var ws = ways(a), best = null, bl = Infinity;
    if (!ws) return findPath({ area: a.area, x: a.x }, { area: area, x: x });
    ws.forEach(function (w) {
      var e = w[w.length - 1], r = findPath({ area: e.area, x: e.x }, { area: area, x: x }); if (!r) return;
      var p = w.concat(r), l = W.pathLength(a, p); if (l < bl) { bl = l; best = p; }
    });
    return best;
  };
  // give up the destination: stop on the floor at once, or walk off the stairs first
  W.halt = function (a) { var ws = ways(a); a.onArrive = null; a._keyWalk = false; a.path = ws ? (W.pathLength(a, ws[0]) <= W.pathLength(a, ws[1]) ? ws[0] : ws[1]) : []; };
  W.pathLength = function (a, p) { var L = 0, x = a.x, y = a.y; (p || []).forEach(function (w) { L += Math.hypot(w.x - x, w.y - y); x = w.x; y = w.y; }); return L; };

  // ------------------------------------------------------------------ actors
  // spec: leg, torso, w, girl, hair, acc[], name
  var actors = W.actors = {};
  W.addActor = function (id, spec) { actors[id] = { id: id, spec: spec, area: 'c0', x: 100, y: base(0) - 1, facing: 1, path: [], moving: false, dist: 0, visible: false, speed: 74, pose: null, idle: Math.random() * 6 }; return actors[id]; };
  W.place = function (id, area, x, facing) {
    var a = actors[id]; a.area = area; a.x = x; a.y = AREAS[area].y; a.path = []; a._keyWalk = false; a.moving = false; a.visible = true; a.pose = null;
    if (facing) a.facing = facing;
  };
  W.hide = function (id) { actors[id].visible = false; actors[id].path = []; };
  W.walk = function (id, area, x, opts) {
    var a = actors[id]; opts = opts || {};
    var p = W.route(a, area, x);
    return new Promise(function (resolve) {
      if (!p) { resolve(false); return; }
      if (W.instant && W.instant()) { W.place(id, area, x, x >= a.x ? 1 : -1); resolve(true); return; }   // a save being loaded
      a.path = p; a.moving = true; a.visible = true; a.run = !!opts.run; a.onArrive = function () { resolve(true); };
    });
  };

  // ------------------------------------------------------------------ camera
  var cam = W.cam = { x: 40, y: 140, follow: 'nagi', tx: null, ty: null };
  function camTarget() {
    var a = cam.follow && actors[cam.follow];
    var tx = cam.tx != null ? cam.tx : (a ? Math.round(a.x) - VW / 2 : cam.x), ty = cam.ty != null ? cam.ty : (a ? Math.round(a.y) - 112 : cam.y);
    return { x: Math.max(0, Math.min(W.WW - VW, tx)), y: Math.max(0, Math.min(WH - VH, ty)) };
  }
  W.snapCam = function () { var t = camTarget(); cam.x = t.x; cam.y = t.y; };
  W.lookAt = function (x, y) { cam.tx = x - VW / 2; cam.ty = y - 112; };
  W.follow = function (id) { cam.follow = id; cam.tx = cam.ty = null; };

  // ------------------------------------------------------------------ drawing
  var cv, cx;
  // the scene is drawn at 192x176 in three layers (building, front wall, overlay); people go between them at 2x
  var main, bgC, fgC, ovC, bg, fg, ov;
  function layer() { var c = document.createElement('canvas'); c.width = VW; c.height = VH; return c; }
  W.mount = function (canvas) {
    cv = canvas; main = cv.getContext('2d');
    bgC = layer(); fgC = layer(); ovC = layer(); bg = bgC.getContext('2d'); fg = fgC.getContext('2d'); ov = ovC.getContext('2d');
    cx = bg;
  };
  // the camera is snapped to whole pixels once per frame; everything (walls, people, name tags) uses the same snap
  var CX = 0, CY = 0;
  function R(x, y, w, h, c) { if (!c) return; cx.fillStyle = c; cx.fillRect(Math.round(x) - CX, Math.round(y) - CY, w, h); }
  W.R = R;
  // palette for a room: lit -> as is; dark -> crushed; lightning lifts the dark a little
  function pal(lit) {
    if (lit) return function (i) { return GR[i]; };
    var fl = W.flashV;
    return function (i) { var v = i < 4 ? 1 : i < 8 ? 2 : 3; if (fl) v = Math.min(11, v + (i < 4 ? 2 : 3)); return GR[v]; };
  }
  W.pal = pal;

  function rainStreaks(x, y, w, h, dense) {
    if (W.state.clear) return; // no rain
    var t = W.t, n = Math.floor(w * h / (dense ? 30 : 60));
    for (var i = 0; i < n; i++) {
      var sx = x + ((i * 37 + Math.floor(t * 23) * (i % 3 + 1)) % w), sy = y + ((i * 53 + Math.floor(t * 160)) % h);
      R(sx, sy, 1, Math.min(3, y + h - sy), W.flashV ? GR[11] : GR[4]);
    }
  }
  function win(x, y, w, h, P, lit) {
    R(x, y, w, h, lit ? GR[7] : P(6));
    R(x + 1, y + 1, w - 2, h - 2, W.flashV ? GR[10] : GR[{ day: 10, dusk: 7 }[W.state.sky] || 1]);
    if (W.state.sky === 'day' && lit) { R(x + 3, y + 5, 5, 1, GR[11]); for (var j = 0; j < 6; j++) R(x + 3 + j, y + 49 + j, w - 4, 1, GR[8]); } // a cloud, and the sun on the floor
    rainStreaks(x + 1, y + 1, w - 2, h - 2);
    R(x + Math.floor(w / 2), y + 1, 1, h - 2, lit ? GR[6] : P(5));
  }
  W.win = win;
  function lamp(x, y, lit) { R(x, y, 14, 2, lit ? GR[11] : GR[3]); if (lit) R(x - 2, y + 2, 18, 1, GR[7]); }

  // ---------- room furnishings
  function desk(x, y, P) { R(x, y - 8, 10, 2, P(8)); R(x + 1, y - 6, 1, 6, P(4)); R(x + 8, y - 6, 1, 6, P(4)); }
  function chair(x, y, P) { R(x, y - 5, 5, 1, P(7)); R(x + 4, y - 10, 1, 10, P(4)); R(x, y - 4, 1, 4, P(4)); }
  function board(x, y, w, h, P) { R(x, y, w, h, P(7)); R(x + 1, y + 1, w - 2, h - 2, P(2)); R(x + 1, y + h, w - 2, 1, P(8)); }
  function shelf(x, y, w, h, P) { R(x, y, w, h, P(3)); for (var i = y + 6; i < y + h; i += 7) R(x, i, w, 1, P(7)); }
  function bust(x, y, P) { R(x + 1, y - 7, 4, 4, P(10)); R(x, y - 3, 6, 3, P(9)); R(x + 2, y - 8, 2, 1, P(10)); }

  var DRAW = {
    shokuin: function (r, P, lit, B) {
      win(r.x0 + 10, B - 64, 18, 24, P, lit); win(r.x0 + 40, B - 64, 18, 24, P, lit);
      board(r.x0 + 72, B - 62, 44, 20, P); for (var i = 0; i < 4; i++) R(r.x0 + 76, B - 58 + i * 4, 18 + (i * 7) % 15, 1, P(9));
      R(r.x0 + 100, B - 58, 12, 10, P(4)); for (i = 0; i < 6; i++) R(r.x0 + 101 + (i % 3) * 4, B - 57 + Math.floor(i / 3) * 4, 2, 2, P(9)); // key box
      for (i = 0; i < 4; i++) { desk(r.x0 + 8 + i * 22, B - 12, P); desk(r.x0 + 19 + i * 22, B - 12, P); R(r.x0 + 12 + i * 22, B - 24, 12, 4, P(6)); }
      R(r.x0 + 98, B - 23, 6, 4, P(2)); R(r.x0 + 99, B - 24, 4, 1, P(4)); // black phone
      R(r.x0 + 116, B - 22, 7, 10, P(8)); R(r.x0 + 117, B - 25, 5, 3, P(9)); // humidifier
      if (W.state.humidSteam && lit) for (i = 0; i < 3; i++) R(r.x0 + 118 + ((W.t * 3 + i) | 0) % 3, B - 28 - i * 2, 1, 1, GR[9]);
    },
    housou: function (r, P, lit, B) {
      R(r.x0 + 6, B - 60, 30, 18, P(3)); for (var i = 0; i < 9; i++) R(r.x0 + 8 + i * 3, B - 56 + (i % 3) * 4, 1, 3, P(8));
      R(r.x0 + 8, B - 22, 26, 10, P(4)); R(r.x0 + 8, B - 23, 26, 1, P(8)); R(r.x0 + 30, B - 30, 1, 7, P(7)); R(r.x0 + 28, B - 32, 4, 3, P(9));
      R(r.x0 + 38, B - 66, 8, 4, W.state.onair ? GR[11] : P(4));
    },
    hoken: function (r, P, lit, B) {
      win(r.x0 + 8, B - 64, 18, 24, P, lit);
      R(r.x0 + 34, B - 22, 34, 6, P(9)); R(r.x0 + 34, B - 16, 2, 4, P(6)); R(r.x0 + 66, B - 16, 2, 4, P(6)); R(r.x0 + 34, B - 25, 8, 3, P(10));
      R(r.x0 + 32, B - 60, 1, 46, P(7)); R(r.x0 + 32, B - 60, 38, 1, P(7)); for (var i = 0; i < 4; i++) R(r.x0 + 70 - i * 3, B - 59, 1, 30, P(8));
      R(r.x0 + 74, B - 44, 12, 32, P(7)); R(r.x0 + 75, B - 43, 10, 14, P(2)); for (i = 0; i < 4; i++) R(r.x0 + 76 + i * 2, B - 40, 1, 4, P(9));
      R(r.x0 + 6, B - 18, 8, 6, P(6)); R(r.x0 + 8, B - 32, 4, 14, P(5));
    },
    souko: function (r, P, lit, B) {
      for (var i = 0; i < 5; i++) R(r.x0 + 6 + i * 9, B - 20 - (i % 2) * 6, 8, 8 + (i % 2) * 6, P(4 + (i % 2)));
      R(r.x0 + 52, B - 60, 2, 48, P(7)); R(r.x0 + 64, B - 60, 2, 48, P(7)); for (i = 0; i < 6; i++) R(r.x0 + 52, B - 56 + i * 8, 14, 1, P(7));
      R(r.x0 + 74, B - 46, 26, 30, P(3)); R(r.x0 + 76, B - 44, 22, 26, P(6)); // painted flat (castle)
      R(r.x0 + 80, B - 38, 4, 14, P(3)); R(r.x0 + 88, B - 42, 5, 18, P(3)); R(r.x0 + 89, B - 45, 3, 3, P(3));
      R(r.x0 + 8, B - 60, 30, 10, P(3)); R(r.x0 + 10, B - 58, 26, 6, P(8));
    },
    iinkai: function (r, P, lit, B) {
      win(r.x0 + 6, B - 64, 16, 24, P, lit);
      R(r.x0 + 28, B - 66, 36, 6, P(9)); for (var i = 0; i < 6; i++) R(r.x0 + 30 + i * 6, B - 64, 3, 2, P(4)); // banner
      R(r.x0 + 10, B - 22, 48, 2, P(8)); R(r.x0 + 12, B - 20, 1, 8, P(4)); R(r.x0 + 55, B - 20, 1, 8, P(4));
      for (i = 0; i < 4; i++) R(r.x0 + 14 + i * 9, B - 25 - (i % 2), 6, 3 + (i % 2), P(10));
      board(r.x0 + 30, B - 54, 30, 16, P);
    },
    anshitsu: function (r, P, lit, B) {
      var inside = W.state.darkroomUse;
      R(r.x0, B - 72, r.x1 - r.x0, 60, inside ? GR[2] : P(5));
      R(r.x0 + 4, B - 22, 30, 3, P(6)); for (var i = 0; i < 3; i++) R(r.x0 + 6 + i * 9, B - 23, 7, 1, P(8));
      R(r.x0 + 4, B - 56, 32, 1, P(7)); for (i = 0; i < 5; i++) R(r.x0 + 6 + i * 6, B - 55, 2, 12, P(4));
      R(r.x0 + 16, B - 70, 6, 3, inside ? GR[8] : P(3));
    },
    r2b: function (r, P, lit, B) {
      win(r.x0 + 8, B - 64, 18, 24, P, lit); win(r.x0 + 92, B - 64, 18, 24, P, lit);
      for (var i = 0; i < 3; i++) { R(r.x0 + 30 + i * 20, B - 58, 16, 20, P(8)); R(r.x0 + 32 + i * 20, B - 56, 12, 16, P(3 + i)); }
      R(r.x0 + 40, B - 50, 2, 6, P(9));
      R(r.x0 + 30, B - 36, 56, 24, P(3)); R(r.x0 + 32, B - 34, 52, 20, P(9)); // easel w/ covered canvas
      R(r.x0 + 34, B - 12, 2, 1, P(3)); R(r.x0 + 80, B - 12, 2, 1, P(3));
      for (i = 0; i < 6; i++) R(r.x0 + 34 + i * 8, B - 33 + (i % 2) * 2, 1, 16, P(10));
    },
    r2c: function (r, P, lit, B) {
      win(r.x0 + 120, B - 64, 18, 24, P, lit);
      for (var i = 0; i < 7; i++) R(r.x0 + 6 + i * 16, B - 70, 12, 40 + (i % 3) * 8, P(i % 2 ? 2 : 3));
      R(r.x0 + 40, B - 20, 30, 8, P(4)); R(r.x0 + 41, B - 19, 28, 1, P(6)); // coffin box
      // paper ghosts
      for (i = 0; i < 3; i++) { var gx = r.x0 + 20 + i * 38, gy = B - 50 + Math.sin(W.t * 1.3 + i) * 2; R(gx, gy, 6, 8, P(10)); R(gx + 1, gy + 8, 1, 2, P(10)); R(gx + 4, gy + 8, 1, 2, P(10)); R(gx + 1, gy + 2, 1, 1, P(2)); R(gx + 4, gy + 2, 1, 1, P(2)); }
    },
    bijutsu: function (r, P, lit, B) {
      // curtains over the windows (the shadow-play screen)
      R(r.x0 + 6, B - 68, 70, 40, P(8)); for (var i = 0; i < 10; i++) R(r.x0 + 8 + i * 7, B - 68, 1, 40, P(7));
      R(r.x0 + 4, B - 69, 74, 2, P(5));
      for (i = 0; i < 3; i++) { var ex = r.x0 + 82 + i * 11; R(ex, B - 34, 1, 22, P(6)); R(ex + 6, B - 34, 1, 22, P(6)); R(ex - 1, B - 36, 9, 10, P(9)); R(ex, B - 35, 7, 8, P(4 + i)); }
      shelf(r.x0 + 82, B - 66, 30, 22, P); bust(r.x0 + 86, B - 59, P); bust(r.x0 + 100, B - 59, P);
      // OHP on its table
      R(r.x0 + 34, B - 20, 16, 2, P(7)); R(r.x0 + 36, B - 18, 1, 6, P(4)); R(r.x0 + 47, B - 18, 1, 6, P(4));
      R(r.x0 + 37, B - 25, 10, 5, P(6)); R(r.x0 + 41, B - 34, 2, 9, P(5)); R(r.x0 + 38, B - 36, 7, 3, P(7));
      R(r.x0 + 54, B - 22, 12, 10, P(4)); R(r.x0 + 55, B - 23, 10, 1, P(7)); // prop box
      if (W.state.ohpOn) {
        // light cone + projected figure
        for (var k = 0; k < 14; k++) R(r.x0 + 38 - k * 2, B - 35 - k, 4 + k * 3, 1, 'rgba(196,196,203,0.10)');
        R(r.x0 + 10, B - 64, 44, 32, GR[10]);
        painterShadow(r.x0 + 30, B - 34, 1.6, GR[1]);
        R(r.x0 + 38, B - 36, 7, 3, GR[11]);
      }
    },
    junbi: function (r, P, lit, B) {
      shelf(r.x0 + 6, B - 66, 22, 54, P);
      bust(r.x0 + 8, B - 59, P); bust(r.x0 + 18, B - 52, P);
      if (!W.state.bustFallen) bust(r.x0 + 12, B - 45, P);
      R(r.x0 + 32, B - 22, 22, 2, P(8)); R(r.x0 + 33, B - 20, 1, 8, P(4)); R(r.x0 + 52, B - 20, 1, 8, P(4)); // desk
      R(r.x0 + 36, B - 26, 4, 4, P(10)); R(r.x0 + 36, B - 27, 4, 1, P(9)); // cup noodle
      R(r.x0 + 44, B - 24, 7, 2, P(9)); // sketchbook
      for (var i = 0; i < 4; i++) R(r.x0 + 32 + i * 3, B - 48 + i, 2, 24 - i, P(4 + (i % 2)));
      // before he is found: in a lightning flash, something pale can be made out on the floor
      if (!W.state.body && W.state.lyingUnseen && W.flashV && !lit) { R(r.x0 + 8, B - 17, 13, 5, GR[6]); R(r.x0 + 21, B - 16, 11, 4, GR[4]); }
      if (W.state.body) {
        var bx = r.x0 + 14, by = B - 12;
        // purple blood
        R(bx - 9, by - 1, 22, 3, PUR[1]); R(bx - 7, by - 2, 16, 1, PUR[2]); R(bx - 4, by + 2, 10, 1, PUR[0]); R(bx - 11, by, 3, 1, PUR[2]); R(bx + 14, by + 1, 4, 1, PUR[1]); R(bx - 6, by - 24, 1, 2, PUR[2]); R(bx - 3, by - 21, 1, 1, PUR[1]);
        lying(bx - 8, by - 7);
        if (W.state.bustFallen) { R(bx + 26, by - 4, 6, 3, GR[9]); R(bx + 27, by - 6, 4, 2, GR[10]); R(bx + 31, by - 3, 1, 1, PUR[2]); }
      }
    },
    ongaku: function (r, P, lit, B) {
      win(r.x0 + 90, B - 64, 18, 24, P, lit);
      for (var i = 0; i < 4; i++) { R(r.x0 + 8 + i * 18, B - 66, 10, 12, P(8)); R(r.x0 + 10 + i * 18, B - 64, 6, 7, P(3)); R(r.x0 + 11 + i * 18, B - 61, 4, 4, P(2)); }
      R(r.x0 + 12, B - 26, 36, 10, P(1)); R(r.x0 + 12, B - 27, 30, 1, P(4)); R(r.x0 + 14, B - 16, 2, 4, P(1)); R(r.x0 + 44, B - 16, 2, 4, P(1)); R(r.x0 + 40, B - 36, 10, 10, P(1));
      if (!W.state.standsTaken) for (i = 0; i < 2; i++) { R(r.x0 + 66 + i * 10, B - 26, 6, 3, P(7)); R(r.x0 + 68 + i * 10, B - 23, 1, 11, P(6)); }
      for (i = 0; i < 3; i++) chair(r.x0 + 92 + i * 7, B - 12, P);
    },
    r3a: function (r, P, lit, B) {
      win(r.x0 + 50, B - 64, 18, 24, P, lit);
      R(r.x0 + 4, B - 60, 40, 1, P(7)); for (var i = 0; i < 6; i++) R(r.x0 + 6 + i * 6, B - 59, 5, 26 + (i % 3) * 4, P(3 + (i % 2)));
    }
  };

  // Kiryu, face down on the floor: beret slipping off, painter's smock, paint-spattered sneakers
  var LYING = [
    '...HHHH......................',
    'XXHHHHHH..CCCCCCC............',
    'XXXHHHHFFCCCCCCCCCCLLLLLLL.BB',
    'XXXHHFFFfCCCCCCCCCCLLLLLLLBWB',
    'XXX.FEFF.CcccCCCCccllllllllBB',
    '.X.NNFF.CCCcc.ccc.lllllll.BWB'];
  var LPAL = { H: 5, F: 10, f: 9, E: 1, X: 7, C: 9, c: 7, L: 4, l: 3, B: 10, W: 6, N: 10 };
  // Takagi on the cardboard, face up, one arm hanging
  var GIRL = [
    '...HHHH......................',
    '.HHHHHFFF.CCSCCCC............',
    '.HHHHFFFFCCCSRCCCCKKKKK......',
    '.HHHHFEFFCCCCCCCCCKKKKKFFLLBB',
    '..HHHFFFF.CCCCCCCCKKKKKFFLLBB',
    '...........NN................',
    '...........N.................'];
  var GPAL = { H: 3, F: 10, f: 9, E: 6, C: 4, S: 10, R: 7, K: 5, L: 10, B: 2, N: 10 };
  function lyingAs(T, pal, x, y) {
    T.forEach(function (row, j) {
      for (var i = 0; i < row.length; i++) if (row.charAt(i) !== '.') { R(x + i - 1, y + j, 3, 1, GR[0]); R(x + i, y + j - 1, 1, 3, GR[0]); }
    });
    T.forEach(function (row, j) { for (var i = 0; i < row.length; i++) { var c = pal[row.charAt(i)]; if (c != null) R(x + i, y + j, 1, 1, GR[c]); } });
  }
  W.lyingAs = lyingAs; W.LIE = GIRL;
  function lying(x, y) { lyingAs(LYING, LPAL, x, y); }
  // the shadow-play "painter" figure: beret, palette held high
  function painterShadow(x, y, s, c) {
    function r(dx, dy, w, h) { R(x + Math.round(dx * s), y + Math.round(dy * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)), c); }
    r(-3, -8, 6, 8); r(-2, 0, 2, 0); r(-3, -14, 5, 6); r(-4, -16, 8, 2); r(-1, -17, 3, 1); r(2, -15, 1, 1);
    r(3, -8, 2, 1); r(4, -12, 1, 4); r(3, -14, 5, 2); r(-5, -7, 2, 5); r(-6, -3, 1, 2);
  }
  W.painterShadow = painterShadow;

  function drawStairs(sx, dir, f, P) {
    // sx: outer x of stairwell (80 or 572); dir: +1 west (inner is +), -1 east
    var B = base(f), top = B - 80;
    var x0 = dir > 0 ? sx : sx - 56;
    R(x0, top + 8, 56, 72, GR[3]);
    // back flight (landing -> next floor), front flight (floor -> landing)
    for (var i = 0; i < 9; i++) {
      var bx = dir > 0 ? 92 + i * 4 : 560 - i * 4 - 4; R(bx, B - 41 - i * 4.4 - 2, 4, 2, GR[5]); R(bx, B - 41 - i * 4.4, 4, 4.4 * i + 1 > 0 ? 2 : 0, GR[4]);
    }
    R(dir > 0 ? 84 : 552, B - 41, 16, 2, GR[6]);
    for (i = 0; i < 9; i++) { var fx = dir > 0 ? 128 - i * 4 - 4 : 524 + i * 4; R(fx, B - 4 - i * 4.4, 4, 2, GR[7]); R(fx, B - 2 - i * 4.4, 4, 2 + i * 4.4, GR[5]); }
    if (W.state.wetEast && dir < 0 && f === 0) for (i = 0; i < 5; i++) R(526 + i * 7, B - 3 - i * 6, 2, 1, (W.t * 4 + i) % 3 < 1 ? GR[11] : GR[8]);
    // handrail
    R(dir > 0 ? 96 : 552, B - 50, 1, 9, GR[7]);
  }

  function drawBuilding(P0) {
    var t = W.t, fl = W.flashV;
    // sky
    var sky = W.state.sky; cx.fillStyle = sky === 'day' ? GR[8] : sky === 'dusk' ? GR[4] : fl ? GR[5] : GR[1]; cx.fillRect(0, 0, VW, VH);
    if (sky === 'day') for (var cl = 0; cl < 9; cl++) { var kx = (cl * 173 + Math.floor(t * 2)) % 1160 - 40, ky = 10 + (cl * 53) % 190; R(kx, ky, 34, 3, GR[10]); R(kx + 6, ky - 3, 18, 3, GR[10]); R(kx + 4, ky + 3, 20, 1, GR[9]); }
    if (sky === 'dusk') { R(0, 150, W.WW, 90, GR[5]); R(0, 210, W.WW, 90, GR[6]); }
    rainStreaks(Math.max(0, cam.x - 4), Math.max(0, cam.y - 4), VW + 8, VH + 8, true);
    if (W.state.clear && !sky) for (var q = 0; q < 34; q++) R((q * 67) % 600, (q * 43) % 210, 1, 1, (q + Math.floor(t * 2)) % 9 ? GR[7] : GR[10]);
    // ground outside
    R(0, 300, W.WW, 20, GR[sky === 'day' ? 5 : 2]); R(0, 300, 80, 1, GR[sky === 'day' ? 8 : 4]);
    // puddles + lamp post in the courtyard
    if (!sky) { R(14, 302, 18, 1, fl ? GR[9] : GR[4]); R(44, 304, 22, 1, fl ? GR[9] : GR[4]); }
    R(28, 250, 2, 50, GR[3]); R(24, 248, 10, 3, GR[4]); R(26, 251, 6, 1, GR[sky === 'day' ? 8 : 11]);
    if (sky !== 'day') for (var k = 0; k < 10; k++) R(27 - k, 252 + k * 4.8, 4 + k * 2, 1, 'rgba(228,228,233,0.06)');
    // roof
    R(80, 52, 492, 8, GR[4]); R(80, 60, 492, 8, GR[2]); R(80, 44, 2, 8, GR[5]); for (var i = 84; i < 572; i += 6) R(i, 44, 1, 8, GR[4]); if (W.state.rail !== 'broken') R(80, 44, 492, 1, GR[5]); else { R(80, 44, 480, 1, GR[5]); R(560, 44, 12, 8, sky === 'day' ? GR[8] : GR[1]); for (i = 0; i < 9; i++) R(571 + (i >> 1), 46 + i, 2, 1, GR[9]); R(576, 55, 1, 12, GR[9]); R(579, 53, 1, 12, GR[9]); }
    if (W.opt.yard) drawYard(sky, fl);
    R(520, 24, 40, 28, GR[3]); R(530, 34, 10, 18, W.state.roofOpen ? GR[1] : GR[2]); R(534, 42, 2, 2, GR[6]); if (sky === 'day') { R(520, 24, 40, 1, GR[5]); R(520, 24, 1, 28, GR[4]); } // stair tower + door
    R(360, 30, 26, 14, GR[3]); R(364, 26, 18, 4, GR[3]); R(372, 44, 2, 8, GR[3]); // water tank
    for (var f = 2; f >= 0; f--) {
      var B = base(f);
      if (B + 10 < cam.y || B - 82 > cam.y + VH) continue;
      // slab under this floor and the one above it
      R(80, B, 492, 8, GR[2]); R(80, B, 492, 1, GR[4]);
      drawStairs(80, 1, f, P0); drawStairs(572, -1, f, P0);
      if (f === 2) { R(84, B - 80 + 10, 48, 4, GR[2]); if (!W.state.roofOpen) R(526, B - 70, 42, 4, GR[2]); }
      ROOMS.forEach(function (r) {
        if (r.f !== f || r.corr[0] !== 'c') return;
        var lit = r.lit, P = pal(lit), top = B - 72;
        var rw = r.x1 - r.x0, mid = r.x0 + rw / 2;
        R(r.x0, top, rw, 60, P(5));
        R(r.x0, B - 32, rw, 16, P(4)); R(r.x0, B - 32, rw, 1, P(6));
        // floor seen from above: back edge, boards converging toward the middle, bright front edge
        R(r.x0, B - 16, rw, 8, P(6)); R(r.x0, B - 16, rw, 1, P(3)); R(r.x0, B - 9, rw, 1, P(8));
        for (var bx = r.x0 + 5; bx < r.x1; bx += 10) { var tx = bx + (mid - bx) * 0.3; for (var j = 1; j < 7; j++) R(Math.round(bx + (tx - bx) * j / 7), B - 9 - j, 1, 1, P(5)); }
        // ceiling and side walls receding toward the back wall
        R(r.x0, top, rw, 3, P(4));
        for (var i = 0; i < 6; i++) { var h0 = top + i, h1 = B - 8 - Math.round(i * 1.4); R(r.x0 + i, h0, 1, h1 - h0, P(i < 5 ? 3 : 2)); R(r.x1 - 1 - i, h0, 1, h1 - h0, P(i < 5 ? 3 : 2)); }
        (DRAW[r.id] || function () { })(r, P, lit, B);
        if (W.hooks.roomDraw) W.hooks.roomDraw(r, P, lit, B);
        lamp(r.x0 + Math.floor(rw / 2) - 7, top + 3, lit);
        if (!lit) { cx.fillStyle = fl ? 'rgba(6,6,8,0.35)' : 'rgba(6,6,8,0.55)'; cx.fillRect(r.x0 - CX, top - CY, r.x1 - r.x0, 64); }
      });
      // west/east outer walls
      R(76, B - 80, 6, 88, GR[4]); R(570, B - 80, 6, 88, GR[4]);
      if (f === 0) { R(76, B - 30, 6, 30, GR[6]); R(77, B - 29, 4, 28, fl ? GR[10] : GR[sky === 'day' ? 8 : 2]); if (W.opt.yard) { R(570, B - 30, 6, 30, GR[6]); R(571, B - 29, 4, 28, GR[sky === 'day' ? 8 : 2]); } }
    }
    if (W.opt.old && W.drawOld) W.drawOld(cx, P0);
  }
  // the yard behind the school: incinerator, the heap of old cardboard, and the wall of the old wooden schoolhouse beyond
  function drawYard(sky, fl) {
    var d = sky === 'day', ST = W.state;
    // hills far off, a row of trees and the wire fence
    if (d || sky === 'dusk') { for (var h = 0; h < 34; h++) var hy = 246 - Math.round(Math.sin(h * 0.23) * 9 + Math.sin(h * 0.6) * 4); R(572 + h * 5, hy, 5, 300 - hy, GR[d ? 7 : 5]); }
    [[584, 26, 30], [606, 20, 24], [686, 24, 34]].forEach(function (t) { R(t[0] + t[1] / 2 - 1, 300 - t[2], 3, t[2], GR[d ? 4 : 2]); for (var k = 0; k < 5; k++) R(t[0] + (k % 2 ? 2 : 0), 300 - t[2] - 12 + k * 4, t[1] - (k % 2 ? 4 : 0), 5, GR[d ? (k < 2 ? 6 : 5) : 2]); });
    for (var q = 0; q < 14; q++) { R(576 + q * 10, 268, 1, 32, GR[d ? 6 : 3]); } R(576, 268, 136, 1, GR[d ? 6 : 3]); R(576, 280, 136, 1, GR[d ? 6 : 3]);
    R(576, 300, 140, 1, GR[d ? 8 : 4]);
    R(660, 262, 18, 38, GR[d ? 6 : 3]); R(660, 262, 18, 2, GR[d ? 8 : 5]); R(664, 276, 10, 9, GR[1]); R(666, 240, 5, 22, GR[d ? 5 : 3]); R(664, 238, 9, 3, GR[d ? 6 : 4]); // incinerator
    if (ST.smoke) for (var i = 0; i < 6; i++) R(666 + Math.sin(W.t + i) * 3 + i, 234 - i * 7, 5 + i, 3, 'rgba(162,162,171,0.35)');
    if (ST.boxes !== false && !W.opt.old) {
      [[592, 288, 20, 12, 8], [612, 290, 18, 10, 7], [597, 279, 18, 9, 7], [614, 281, 14, 9, 9], [596, 271, 34, 8, 8]].forEach(function (b) { R(b[0], b[1], b[2], b[3], GR[b[4]]); R(b[0], b[1], b[2], 1, GR[b[4] + 2]); R(b[0] + b[2] / 2, b[1] + 1, 1, b[3] - 1, GR[b[4] - 2]); });
      if (ST.sheet === 'on') { R(590, 268, 42, 5, GR[6]); R(588, 273, 46, 20, GR[5]); for (i = 0; i < 6; i++) R(592 + i * 8, 274, 1, 18, GR[4]); R(590, 268, 42, 1, GR[8]); R(588 + (Math.floor(W.t * 3) % 2), 291, 8, 3, GR[6]); }
      else if (ST.girlDown) lyingAs(GIRL, GPAL, 598, 265);
      if (ST.sheet === 'off') { R(632, 294, 20, 6, GR[5]); R(634, 292, 12, 2, GR[6]); }
    }
    // the old schoolhouse, seen from outside
    if (!W.opt.old) { R(712, 150, 60, 150, GR[d ? 5 : 2]); for (i = 0; i < 14; i++) R(712, 156 + i * 10, 60, 1, GR[d ? 4 : 1]); R(708, 144, 64, 6, GR[d ? 4 : 3]); R(724, 176, 18, 22, GR[d ? 3 : 1]); R(724, 184, 18, 2, GR[d ? 6 : 4]); R(724, 192, 18, 2, GR[d ? 6 : 4]); R(724, 262, 22, 38, GR[d ? 3 : 1]); R(724, 276, 22, 2, GR[d ? 7 : 5]); }
  }
  function drawFront() {
    for (var f = 2; f >= 0; f--) {
      var B = base(f);
      if (B + 10 < cam.y || B - 82 > cam.y + VH) continue;
      R(82, B - 8, 488, 8, GR[7]); R(82, B - 8, 488, 1, GR[9]); R(82, B - 1, 488, 1, GR[6]);
      // the cut-away front wall: a beam along the top and a pillar between rooms, in front of the rooms
      R(136, B - 72, 380, 2, GR[2]); R(136, B - 70, 380, 1, GR[4]);
      var edges = {}; ROOMS.forEach(function (r) { if (r.f === f && r.corr[0] === 'c') { edges[r.x0] = 1; edges[r.x1] = 1; } });
      Object.keys(edges).forEach(function (ex) { ex = +ex; R(ex - 2, B - 72, 4, 64, GR[2]); R(ex - 2, B - 72, 1, 64, GR[4]); R(ex - 2, B - 9, 4, 1, GR[5]); });
      ROOMS.forEach(function (r) {
        if (r.f !== f || r.corr[0] !== 'c') return;
        r.doors.forEach(function (d) {
          var c = r.locked ? GR[4] : GR[6];
          R(d - 6, B - 34, 1, 26, GR[3]); R(d + 6, B - 34, 1, 26, GR[3]); R(d - 6, B - 35, 13, 1, GR[3]);
          R(d + 7, B - 33, 7, 24, c); R(d + 8, B - 31, 5, 5, r.lit ? GR[8] : GR[3]);
          R(d - 3, B - 40, 7, 3, GR[10]);
        });
      });
    }
    if (W.opt.old && W.drawOldFront) W.drawOldFront(cx);
  }

  // ---------- people
  var HAIR = {
    short: function (r, hy) { r(-3, hy - 1, 7, 2); r(-3, hy, 2, 4); },
    bob: function (r, hy) { r(-3, hy - 1, 7, 2); r(-4, hy, 3, 6); r(3, hy, 1, 3); },
    pony: function (r, hy) { r(-3, hy - 1, 7, 2); r(-4, hy, 2, 3); r(-6, hy + 1, 2, 5); r(-5, hy + 1, 1, 2); },
    messy: function (r, hy) { r(-3, hy - 1, 7, 2); r(-2, hy - 2, 1, 1); r(1, hy - 3, 1, 2); r(3, hy - 2, 1, 1); r(-4, hy, 2, 3); },
    slick: function (r, hy) { r(-3, hy - 1, 7, 2); r(-3, hy, 1, 3); },
    cap: function (r, hy) { r(-3, hy - 2, 6, 3); r(3, hy - 1, 3, 1); },
    bun: function (r, hy) { r(-3, hy - 1, 7, 2); r(-6, hy - 1, 3, 3); r(-3, hy, 2, 3); },
    twin: function (r, hy) { r(-3, hy - 1, 7, 2); r(-6, hy + 1, 2, 4); r(4, hy + 1, 2, 4); r(-5, hy, 1, 1); r(4, hy, 1, 1); },
    beret: function (r, hy) { r(-4, hy - 2, 9, 2); r(-1, hy - 3, 2, 1); r(-3, hy, 1, 3); }
  };
  function drawPerson(a) {
    var s = a.spec, x = Math.round(a.x), y = Math.round(a.y), fc = a.facing || 1;
    var ph = a.moving ? [0, 1, 0, 2][Math.floor(a.dist / 4.5) % 4] : 0;
    var bob = ph ? 0 : (a.moving ? -1 : 0);
    var breathe = (!a.moving && Math.floor((W.t + a.idle) * 1.2) % 2) ? 1 : 0;
    var leg = s.leg, tor = s.torso, w = s.w || 6, hy = -leg - tor - 7 + bob + (s.stoop ? 1 : 0), hx = s.stoop ? 1 : 0;
    var dark = a.dark;
    // part colours (grey only). In a dark room everything sinks.
    var C = {
      skin: GR[10], hair: GR[1], eye: GR[1],
      top: GR[s.top != null ? s.top : 3], bottom: GR[s.bottom != null ? s.bottom : 2],
      leg: GR[s.legc != null ? s.legc : (s.girl ? 8 : (s.bottom != null ? s.bottom : 2))], shoe: GR[1]
    };
    if (dark) Object.keys(C).forEach(function (k) { C[k] = k === 'skin' ? GR[4] : GR[2]; });
    var rects = [];
    function r(dx, dy, ww, hh, part) { rects.push([dx, dy, ww, hh, part]); }
    // legs + shoes
    if (ph === 0) { r(-2, -leg, 2, leg - 1, 'leg'); r(1, -leg, 2, leg - 1, 'leg'); r(-2, -1, 2, 1, 'shoe'); r(1, -1, 3, 1, 'shoe'); }
    else if (ph === 1) { r(-3, -leg, 2, leg - 1, 'leg'); r(-4, -1, 2, 1, 'shoe'); r(2, -leg, 2, leg - 1, 'leg'); r(3, -1, 2, 1, 'shoe'); }
    else { r(-2, -leg, 2, leg - 1, 'leg'); r(-3, -1, 2, 1, 'shoe'); r(1, -leg, 2, leg - 1, 'leg'); r(2, -1, 2, 1, 'shoe'); }
    // body
    var ty = -leg - tor + bob;
    if (!s.girl) r(-Math.floor(w / 2), -leg - 1 + bob, w, 2, 'bottom');
    r(-Math.floor(w / 2), ty + breathe, w, tor - breathe, 'top');
    if (s.girl) r(-4, -leg - 3 + bob, 8, 4, 'bottom');
    if (s.coat) r(-Math.floor(w / 2) - 1, ty + 2, w + 2, tor + 2, 'top');
    // arms (sleeve + hand)
    var sw = a.moving ? (ph === 1 ? 1 : ph === 2 ? -1 : 0) : 0;
    r(Math.ceil(w / 2), ty + 1, 1, tor - 3, 'top'); r(Math.ceil(w / 2) + sw, ty + tor - 2, 1, 1, 'skin');
    r(-Math.floor(w / 2) - 1, ty + 1, 1, tor - 3, 'top'); r(-Math.floor(w / 2) - 1 - sw, ty + tor - 2, 1, 1, 'skin');
    // neck + face
    r(-1 + hx, hy + 6, 2, 1, 'skin'); r(-2 + hx, hy, 5, 6, 'skin'); r(-3 + hx, hy + 1, 7, 4, 'skin'); r(4 + hx, hy + 3, 1, 1, 'skin');
    HAIR[s.hair || 'short'](function (dx, dy, ww, hh) { r(dx + hx, dy, ww, hh, 'hair'); }, hy);
    r(2 + hx, hy + 2, 1, 1, 'eye');
    if (s.acc && s.acc.indexOf('mop') >= 0) { for (var i = 0; i < 6; i++) r(4 + i, ty + 2 + i * 3, 1, 3, 'prop'); r(8, -2, 5, 2, 'prop'); }
    if (s.acc && s.acc.indexOf('umbrella') >= 0 && a.area === 'out') { r(-8, hy - 6, 17, 2, 'prop'); r(-6, hy - 8, 13, 2, 'prop'); r(-3, hy - 9, 7, 1, 'prop'); r(1, hy - 6, 1, 8, 'prop'); }
    C.prop = dark ? GR[3] : GR[6];
    function put(list, colorOf, ox, oy) {
      list.forEach(function (q) {
        cx.fillStyle = colorOf(q);
        var dx = fc > 0 ? q[0] : -q[0] - q[2] + 1;
        cx.fillRect(x + dx + ox - CX, y + q[1] + oy - CY, q[2], q[3]);
      });
    }
    // bright outline so people read against any wall
    var rim = dark ? GR[5] : (a.highlight ? GR[11] : (a.id === 'nagi' ? GR[11] : GR[9]));
    var rimF = function () { return rim; };
    put(rects, rimF, -1, 0); put(rects, rimF, 1, 0); put(rects, rimF, 0, -1); put(rects, rimF, 0, 1);
    put(rects, function (q) { return C[q[4]]; }, 0, 0);
    // details on top
    var det = [];
    function d(dx, dy, ww, hh, c) { det.push([dx, dy, ww, hh, c]); }
    if (s.acc && s.acc.indexOf('scarf') >= 0) {
      var fl = a.moving ? (Math.floor(a.dist / 6) % 2) : 0, sc = dark ? GR[6] : GR[11];
      d(-3, ty - 1 + breathe, 7, 2, sc); d(-4 - fl, ty + 1 + breathe, 2, 4 - fl, sc); d(-6 - fl * 2, ty + 2 + breathe - fl, 2, 2, dark ? GR[5] : GR[10]);
    }
    if (s.collar && !dark) d(-1, ty + breathe, 3, 1, GR[11]);
    if (s.tie && !dark) { d(0, ty + 1 + breathe, 1, 3, GR[1]); d(-1, ty + breathe, 3, 1, GR[10]); }
    if (s.acc && s.acc.indexOf('glasses') >= 0) { d(1 + hx, hy + 2, 3, 1, GR[1]); d(2 + hx, hy + 2, 1, 1, (Math.floor(W.t * 2 + a.idle) % 5) ? GR[8] : GR[11]); }
    if (s.acc && s.acc.indexOf('camera') >= 0) { d(1, ty + 2, 3, 2, GR[1]); d(2, ty + 2, 1, 1, GR[11]); }
    if (s.acc && s.acc.indexOf('band') >= 0) d(Math.ceil(w / 2) + sw, ty + tor - 2, 1, 1, GR[11]);
    if (s.acc && s.acc.indexOf('cross') >= 0) d(-1, ty + 2, 2, 1, GR[5]);
    det.forEach(function (q) { cx.fillStyle = q[4]; var dx = fc > 0 ? q[0] : -q[0] - q[2] + 1; cx.fillRect(x + dx - CX, y + q[1] - CY, q[2], q[3]); });
  }
  W.drawPerson = drawPerson;

  function marker(x, y, c) { y += Math.floor(W.t * 3) % 2; R(x - 3, y - 4, 7, 2, GR[1]); R(x - 3, y - 3, 7, 1, c); R(x - 2, y - 2, 5, 1, c); R(x - 1, y - 1, 3, 1, c); R(x, y, 1, 1, c); R(x - 4, y - 4, 1, 2, GR[1]); R(x + 4, y - 4, 1, 2, GR[1]); }

  // ------------------------------------------------------------------ update + render
  W.update = function (dt) {
    W.t += dt;
    // lightning
    if (!W.nextBolt) W.nextBolt = W.t + 12 + Math.random() * 20;
    if (W.t > W.nextBolt && !W.state.clear) { W.bolt = W.t; W.nextBolt = W.t + 18 + Math.random() * 25; setTimeout(function () { if (window.SND) SND.play('thunder'); }, 500 + Math.random() * 900); }
    var bt = W.t - (W.bolt || -9); W.flashV = (bt < 0.08 || (bt > 0.16 && bt < 0.3)) ? 1 : 0;
    Object.keys(actors).forEach(function (id) {
      var a = actors[id];
      if (!a.path.length) { if (a.moving) { a.moving = false; } if (a.onArrive) { var cb = a.onArrive; a.onArrive = null; cb(); } return; }
      a.moving = true;
      var wp = a.path[0], dx = wp.x - a.x, dy = wp.y - a.y, dd = Math.hypot(dx, dy);
      var sp = a.speed * (a.run ? 1.7 : 1), st = sp * dt;
      if (Math.abs(dx) > 0.3) a.facing = dx > 0 ? 1 : -1;
      if (dd <= st) { a.x = wp.x; a.y = wp.y; if (wp.area) { var prev = a.area; a.area = wp.area; if (id === 'nagi' && prev !== a.area && W.onEnter) W.onEnter(a.area, prev); } a.path.shift(); a.dist += dd; }
      else { a.x += dx / dd * st; a.y += dy / dd * st; a.dist += st; }
      if (id === 'nagi') {
        var stepN = Math.floor(a.dist / 9); if (stepN !== a._st) { a._st = stepN; if (window.SND && !(W.hooks.step && W.hooks.step(a))) SND.play('step'); }
      } else if (a.spec.heel && a.visible) {
        var sn = Math.floor(a.dist / 9); if (sn !== a._st) { a._st = sn; var p = actors.nagi; if (p && Math.abs(p.y - a.y) < 100 && window.SND) SND.play('heel'); }
      }
    });
    var tg = camTarget(), k = Math.min(1, dt * 5);
    cam.x += (tg.x - cam.x) * k; cam.y += (tg.y - cam.y) * k;
    if (Math.abs(tg.x - cam.x) < 3) cam.x = tg.x; if (Math.abs(tg.y - cam.y) < 3) cam.y = tg.y;
  };

  W.render = function () {
    CX = Math.round(cam.x); CY = Math.round(cam.y);
    cx = bg; drawBuilding(pal(true));
    var S = cv.width / VW;
    main.imageSmoothingEnabled = false;
    main.drawImage(bgC, 0, 0, cv.width, cv.height);
    var list = Object.keys(actors).map(function (k) { return actors[k]; }).filter(function (a) { return a.visible; });
    function back(a) { var ar = AREAS[a.area]; return ar && ar.kind === 'room' && !(a.path.length && a.path[0] && !a.path[0].area); }
    list.forEach(function (a) { var ar = AREAS[a.area]; a.dark = !W.light && ar && ar.room && !ar.room.lit; });
    function person(a) {
      if (a.spec.lying) return;
      main.fillStyle = 'rgba(0,0,0,0.45)'; main.fillRect((Math.round(a.x) - CX) * S - 5 * S + S / 2, (Math.round(a.y) - CY) * S + S - 2, 10 * S, Math.max(2, S - 1));
      if (!(W.drawPerson6 && W.drawPerson6(main, a, CX, CY, S))) { cx = main; drawPerson(a); }
    }
    list.filter(back).sort(function (a, b) { return a.y - b.y; }).forEach(person);
    fg.clearRect(0, 0, VW, VH); cx = fg; drawFront();
    main.drawImage(fgC, 0, 0, cv.width, cv.height);
    list.filter(function (a) { return !back(a); }).sort(function (a, b) { return a.y - b.y; }).forEach(person);
    ov.clearRect(0, 0, VW, VH); cx = ov;
    // outdoor rain in front + window flash
    if (cam.x < 80) rainStreaks(Math.max(0, cam.x - 4), 230, Math.max(0, 80 - cam.x), 70, false);
    // markers
    if (W.markers) W.markers.forEach(function (m) { marker(m.x, m.y, m.c || GR[11]); });
    if (W.arrows) W.arrows.forEach(function (a) {
      var x = Math.round(a.x), y = Math.round(a.bottom - 6) - (Math.floor(W.t * 3) % 2) * a.dir, c = GR[11];
      R(x - 6, y - 6, 13, 12, 'rgba(6,6,8,0.75)');
      for (var i = 0; i < 5; i++) { var yy = a.dir > 0 ? y - 5 + i : y + 4 - i; R(x - i, yy, i * 2 + 1, 1, c); }
      var sy = a.dir > 0 ? y : y - 4; R(x - 1, sy, 3, 5, c);
    });
    if (W.talker && actors[W.talker] && actors[W.talker].visible) {
      var ta = actors[W.talker], by = Math.round(ta.y - (W.personH ? W.personH(ta) : ta.spec.leg + ta.spec.torso + 7) - 5 + (Math.floor(W.t * 3) % 2));
      marker(Math.round(ta.x), by + 2, GR[11]);
    }
    if (W.overlay) W.overlay(cx);
    if (W.light) W.light(cx);
    main.drawImage(ovC, 0, 0, cv.width, cv.height);
    if (W.pic && W.picLayer) main.drawImage(W.picLayer(W.pic), 0, 0, cv.width, cv.height);
    // a full picture that moves (kept until W.film is cleared)
    if (W.film) { ov.clearRect(0, 0, VW, VH); W.film(function (a, b, w, h, c) { ov.fillStyle = c; ov.fillRect(Math.round(a), Math.round(b), w, h); }); main.drawImage(ovC, 0, 0, cv.width, cv.height); }
    // a puzzle drawn live over the darkened school: W.picFn(R) in 192x176 picture pixels
    if (W.picFn) {
      ov.clearRect(0, 0, VW, VH); ov.fillStyle = 'rgba(6,6,8,0.88)'; ov.fillRect(0, 0, VW, VH);
      W.picFn(function (a, b, w, h, c) { ov.fillStyle = c; ov.fillRect(Math.round(a), Math.round(b), w, h); }, ov);
      main.drawImage(ovC, 0, 0, cv.width, cv.height);
    }
    cx = bg;
  };

  // world <-> screen
  W.toWorld = function (sx, sy) { return { x: sx + cam.x, y: sy + cam.y }; };
  W.toScreen = function (x, y) { return { x: x - cam.x, y: y - cam.y }; };

  // which walkable spot does a tap at world (x,y) mean?
  W.resolveTap = function (x, y) {
    if (x < 78 && y > 220 && y < 310) return { area: 'out', x: Math.max(10, Math.min(74, x)) };
    if (AREAS.yard && x > 577 && x < 708 && y > 200 && y < 310) return { area: 'yard', x: Math.max(AREAS.yard.x0, Math.min(AREAS.yard.x1, x)) };
    if (AREAS.roof && y < 58 && x > 80 && x < 576) return { area: 'roof', x: Math.max(AREAS.roof.x0, Math.min(AREAS.roof.x1, x)) };
    var f = -1, old = AREAS.k0 && x > 708;
    for (var i = 0; i < (old ? 2 : 3); i++) { var B = base(i); if (y >= B - 76 && y <= B + 6) f = i; }
    if (f < 0 || (!old && x > 577)) return null;
    var B2 = base(f), cid = (old ? 'k' : 'c') + f;
    if (y < B2 - 9) {
      for (i = 0; i < ROOMS.length; i++) {
        var r = ROOMS[i]; if (r.corr !== cid || x < r.x0 || x > r.x1) continue;
        var ar = AREAS[r.id];
        if (r.locked) return { area: cid, x: r.doors[0], locked: r };
        return { area: r.id, x: Math.max(ar.x0, Math.min(ar.x1, x)) };
      }
    }
    var c = AREAS[cid];
    if (!old && x < 84) return { area: cid, x: 128, stair: 'W' };
    if (!old && x > 568) return { area: cid, x: 524, stair: 'E' };
    return { area: c.id, x: Math.max(c.x0, Math.min(c.x1, x)) };
  };
  W.where = function (a) {
    a = a || actors.nagi; var ar = AREAS[a.area];
    if (a.path[0] && a.path[0].seg && a.path[0].seg.length > 2) return '階段';
    return ar ? ar.name : '';
  };
})();
