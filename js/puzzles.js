/* カゲオクリ — puzzles answered with more than one tap. The question stands in the text box, the thing to work on is
   drawn over the school picture (tap it there), and a short row of parts below holds the current answer.
   What is set so far lives in G.sheet(title), so a save keeps it. Every kind also tells the test bot how to answer. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, GR = W.GR, P = G.PUZZLES = {}, cur = null, labels = [];
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

  // words written on the picture: [{x, y, t, c}] in picture pixels, or null to clear
  G.picLabels = function (list) {
    labels.forEach(function (n) { n.remove(); }); labels = [];
    if (!list) return; var f = G.fit(), box = $('labels');
    list.forEach(function (l) { var n = el('span', 'plbl ' + (l.c || ''), G.esc(l.t)); n.style.left = (l.x * f.k + f.dx) + 'px'; n.style.top = (l.y * f.k + f.dy) + 'px'; box.appendChild(n); labels.push(n); });
  };

  function live(name, c, tries) {
    var K = P[name], S = G.sheet(c.title), box = $('choices'); if (!S.on) { K.init(c, S); S.on = 1; }
    G.hideChoices(); box.classList.remove('hidden'); $('panel').classList.add('choosing'); $('stage').classList.add('whole'); $('dialog').classList.remove('hidden');
    G.showFace(c.who); $('dialog').className = 'narr'; $('speaker').textContent = c.title; $('line').innerHTML = G.fmt(c.q); $('next').className = '';
    var t0 = Date.now(), at = performance.now(), puz = el('div', 'puz ' + name), row = el('div', 'puzrow'), go = el('button', 'go', c.go || 'これで決める');
    var note = el('button', 'sub', '手帳'), hint = el('button', 'sub', 'ひらめき ' + G.st.hints);
    box.appendChild(puz); row.appendChild(go); row.appendChild(note); if (c.hint) row.appendChild(hint); box.appendChild(row);
    return new Promise(function (resolve) {
      function draw() { puz.innerHTML = ''; K.build(c, S, puz, draw); go.disabled = !!(K.ready && !K.ready(c, S)); G.picLabels(K.labels ? K.labels(c, S) : c.labels); }
      cur = draw; W.picFn = function (R, x) { if (K.pic) K.pic(R, c, S, x); };
      G.tapPic = function (x, y) { if (performance.now() - at < 300 || !$('modal').classList.contains('hidden')) return; if (K.tap && K.tap(c, S, x, y) !== false) { SND.play('switch'); draw(); G.save(); } };
      draw(); G.showChoices(); setTimeout(function () { if (cur === draw) G.picLabels(K.labels ? K.labels(c, S) : c.labels); }, 60);
      function done(v) { cur = null; SND.play('page'); G.hideChoices(); resolve(v); }
      go.onclick = function () { if (performance.now() - at < 500 || go.disabled) return; done({ s: K.value(c, S), quick: Date.now() - t0 < (tries ? 1500 : 3000) ? 1 : 0 }); };
      hint.onclick = function () { if (performance.now() - at > 300) done({ h: 1 }); };
      note.onclick = function () { G.notebook(); };
    });
  }
  // c: {title, q, who, hint, wrong: line | fn(value), soft: fn(value) -> line, free: no trust is lost}
  G.puzzle = async function (name, c) {
    var K = P[name], tries = 0;
    for (;;) {
      var r = await G.act('p', G.hash(c.title), function () { return live(name, c, tries); });
      if (r.h) {
        if (G.st.hints <= 0) { await G.m('ひらめきは、もう残っていない。'); continue; }
        G.st.hints--; G.drawTrust(); SND.play('pick'); await G.say(null, c.hint, { label: 'ひらめき' }); continue;
      }
      if (K.ok(c, r.s)) { SND.play('right'); return r.s; }
      var soft = c.soft && c.soft(r.s); if (soft) { await G.say(c.whoSoft || 'm', soft); continue; }
      var w = (typeof c.wrong === 'function' ? c.wrong(r.s) : c.wrong) || 'それでは説明がつかない。';
      if (c.free) { SND.play('wrong'); await G.say(c.whoWrong || 'm', w); tries++; continue; }
      await G.miss(c.whoWrong || 'm', w, r.quick && tries < 9); tries++;
    }
  };
  function kind(name, K) {
    K.value = K.value || function (c, S) { return copy(S.v); };
    K.ok = K.ok || function (c, v) { return eq(v, K.right(c)); };
    K.init = K.init || function (c, S) { S.v = K.start(c); };
    K.same = function (S, want) { return eq(S.v, want); };
    K.set = K.set || function (c, S, want) { S.v = copy(want); };
    K.draw = function () { if (cur) cur(); };
    K.bad = K.bad || function (c) { var g = K.all(c), n; if (c.free) return K.right(c); for (n of g) if (!K.ok(c, n) && !(c.soft && c.soft(n))) return n; return K.right(c); };
    P[name] = K;
  }

  // ---- a time, set on a clock face.  c: {answer: '10:40', start: '10:00'}
  function mins(t) { var a = t.split(':'); return a[0] * 60 + +a[1]; }
  function hm(m) { return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
  G.hm = hm;
  function hand(R, a, len, w, c) { for (var i = -4; i < len; i++) R(96 + Math.cos(a) * i - w / 2, 88 + Math.sin(a) * i - w / 2, w, w, c); }
  kind('clock', {
    start: function (c) { return c.start || '10:00'; }, right: function (c) { return c.answer; },
    all: function* (c) { var a = mins(c.from || '9:00'), b = mins(c.to || '14:00'); for (var t = a; t <= b; t += 5) yield hm(t); },
    taps: function (c) { return 4; },
    labels: function () { return [{ x: 96, y: 34, t: '12' }, { x: 151, y: 88, t: '3' }, { x: 96, y: 142, t: '6' }, { x: 41, y: 88, t: '9' }]; },
    pic: function (R, c, S) {
      var i, a, m = mins(S.v), y;
      for (y = -70; y <= 70; y++) { var w = Math.floor(Math.sqrt(4900 - y * y)), w2 = Math.abs(y) < 66 ? Math.floor(Math.sqrt(4356 - y * y)) : 0; R(96 - w, 88 + y, w * 2 + 1, 1, GR[7]); if (w2) R(96 - w2, 88 + y, w2 * 2 + 1, 1, GR[11]); }
      for (i = 0; i < 60; i++) { a = i / 30 * Math.PI; if (i % 5) R(95.5 + Math.cos(a) * 62, 87.5 + Math.sin(a) * 62, 1, 1, GR[6]); else if (i % 15) R(95 + Math.cos(a) * 60, 87 + Math.sin(a) * 60, 3, 3, GR[4]); }
      hand(R, (m / 720 * 2 - 0.5) * Math.PI, 34, 5, GR[2]); hand(R, (m % 60 / 30 - 0.5) * Math.PI, 52, 3, GR[4]); R(93, 85, 7, 7, GR[1]);
    },
    tap: function (c, S, x, y) { if (Math.hypot(x - 96, y - 88) > 78) return false; var a = Math.atan2(y - 88, x - 96) / Math.PI * 30 + 15, m = Math.round(((a + 60) % 60) / 5) * 5 % 60; S.v = hm(Math.floor(mins(S.v) / 60) * 60 + m); },
    build: function (c, S, box, draw) {
      var r = el('div', 'clockrow');
      [['◀ 1時間', -60], ['− 5分', -5], null, ['＋ 5分', 5], ['1時間 ▶', 60]].forEach(function (b) {
        if (!b) { r.appendChild(el('b', '', S.v)); return; }
        var e = el('button', 'sub', b[0]); e.onclick = function () { SND.play('switch'); S.v = hm((mins(S.v) + b[1] + 720) % 1440 % 720 + (((mins(S.v) + b[1] + 1440) % 1440) >= 720 ? 720 : 0)); draw(); G.save(); }; r.appendChild(e);
      });
      box.appendChild(r);
    }
  });

  // ---- who goes where: choose a name below, then tap the place in the picture.
  // c: {items: [{id, name}], places: [{id, name, x, y, w, h}], answer: {item: place}, art: fn(R, S), base: draw the places as boxes}
  kind('assign', {
    start: function (c) { return {}; }, right: function (c) { return c.answer; },
    init: function (c, S) { S.v = {}; S.at = c.items[0].id; },
    ok: function (c, v) { return c.items.every(function (i) { return [].concat(c.answer[i.id]).indexOf(v[i.id]) >= 0; }); },
    all: function* (c) { // someone who knows nothing: change one name at a time and go by how many are said to be wrong
      var self = this, v = {}; c.items.forEach(function (it, i) { v[it.id] = c.places[c.single ? i % c.places.length : 0].id; });
      yield copy(v);
      for (var i = 0; i < c.items.length; i++) for (var j = 0; j < c.places.length; j++) {
        var t = copy(v), old = t[c.items[i].id], to = c.places[j].id; if (c.single) c.items.forEach(function (it) { if (t[it.id] === to) t[it.id] = old; }); t[c.items[i].id] = to; yield t;
        if ([].concat(c.answer[c.items[i].id]).indexOf(to) >= 0) { v = t; break; }
      }
    },
    wrongCount: function (c, v) { return c.items.filter(function (i) { return [].concat(c.answer[i.id]).indexOf(v[i.id]) < 0; }).length; },
    ready: function (c, S) { return c.items.every(function (i) { return S.v[i.id]; }); },
    taps: function (c) { return c.items.length * 2; },
    labels: function (c) { return c.places.map(function (p) { return { x: p.lx || p.x + p.w / 2, y: p.ly || p.y + 6, t: p.name, c: 'small' }; }).concat(c.labels || []); },
    pic: function (R, c, S) {
      if (c.art) c.art(R, S);
      if (c.base !== false) c.places.forEach(function (p) { R(p.x, p.y, p.w, p.h, GR[5]); R(p.x + 1, p.y + 1, p.w - 2, p.h - 2, GR[2]); });
      c.places.forEach(function (p) {
        var here = c.items.filter(function (i) { return S.v[i.id] === p.id; });
        here.forEach(function (i, n) { if (i.draw) i.draw(R, p.x + (p.w * (n + 1)) / (here.length + 1), p.y + p.h - 2, i.id === S.at); });
      });
    },
    tap: function (c, S, x, y) {
      var p = c.places.filter(function (p) { return x >= p.x - 2 && x <= p.x + p.w + 2 && y >= p.y - 2 && y <= p.y + p.h + 2; })[0]; if (!p) return false;
      S.v[S.at] = p.id; if (c.single) c.items.forEach(function (i) { if (i.id !== S.at && S.v[i.id] === p.id) delete S.v[i.id]; });
      var next = c.items.filter(function (i) { return !S.v[i.id]; })[0]; if (next) S.at = next.id;
    },
    build: function (c, S, box, draw) {
      var g = el('div', 'chips');
      c.items.forEach(function (i) {
        var p = c.places.filter(function (p) { return p.id === S.v[i.id]; })[0], b = el('button', 'chip' + (S.at === i.id ? ' on' : '') + (p ? '' : ' none'), '<span>' + G.esc(i.name) + '</span><small>' + G.esc(p ? p.name : '？') + '</small>');
        b.onclick = function () { SND.play('switch'); S.at = i.id; draw(); }; g.appendChild(b);
      });
      box.appendChild(g); box.appendChild(el('p', 'puztip', c.tip || '名前を選んで、上の絵の場所をタップ'));
    }
  });

  // ---- point at something in a picture.  c: {pic: id | fn(R), areas: [{id, x, y, w, h, name}], answer: [ids], n: how many, any: one of the answers is enough}
  kind('spot', {
    start: function () { return []; }, right: function (c) { return c.any ? [c.answer[0]] : c.answer.slice().sort(); },
    ok: function (c, v) { return c.any ? c.answer.indexOf(v[0]) >= 0 : eq(v.slice().sort(), c.answer.slice().sort()); },
    all: function* (c) { var n = c.n || 1, a = c.areas.map(function (x) { return x.id; }), i, j; if (n === 1) for (i = 0; i < a.length; i++) yield [a[i]]; else for (i = 0; i < a.length; i++) for (j = i + 1; j < a.length; j++) yield [a[i], a[j]].sort(); },
    ready: function (c, S) { return S.v.length === (c.n || 1); },
    pic: function (R, c, S) {
      if (typeof c.pic === 'function') c.pic(R, S); else W.PICS[c.pic](R);
      var on = Math.floor(W.t * 3) % 2;
      c.areas.forEach(function (a) {
        var sel = S.v.indexOf(a.id) >= 0; if (!sel) return; var col = on ? GR[11] : GR[0];
        R(a.x - 2, a.y - 2, a.w + 4, 1, col); R(a.x - 2, a.y + a.h + 1, a.w + 4, 1, col); R(a.x - 2, a.y - 2, 1, a.h + 4, col); R(a.x + a.w + 1, a.y - 2, 1, a.h + 4, col);
        col = on ? GR[0] : GR[11]; R(a.x - 3, a.y - 3, a.w + 6, 1, col); R(a.x - 3, a.y + a.h + 2, a.w + 6, 1, col); R(a.x - 3, a.y - 3, 1, a.h + 6, col); R(a.x + a.w + 2, a.y - 3, 1, a.h + 6, col);
      });
    },
    tap: function (c, S, x, y) {
      var best = null; c.areas.forEach(function (a) { var pad = 3; if (x >= a.x - pad && x <= a.x + a.w + pad && y >= a.y - pad && y <= a.y + a.h + pad && (!best || a.w * a.h < best.w * best.h)) best = a; });
      if (!best) return false; var i = S.v.indexOf(best.id), n = c.n || 1;
      if (n === 1) S.v = [best.id]; else if (i >= 0) S.v.splice(i, 1); else { S.v.push(best.id); if (S.v.length > n) S.v.shift(); }
    },
    labels: function (c, S) { return typeof c.labels === 'function' ? c.labels(S) : c.labels; },
    build: function (c, S, box) {
      var names = c.areas.filter(function (a) { return S.v.indexOf(a.id) >= 0; }).map(function (a) { return a.name; });
      box.appendChild(el('p', 'puztip', names.length ? '選んだ所：<b>' + names.map(G.esc).join('、') + '</b>' : c.tip || '上の絵の、気になる所をタップ'));
    }
  });

  // ---- one of a few pictures.  c: {pic: fn(R) or id, items: [{id, name, draw: fn(R) in 48x40}], answer: id}
  kind('cards', {
    start: function () { return null; }, right: function (c) { return c.answer; },
    all: function* (c) { for (var i = 0; i < c.items.length; i++) yield c.items[i].id; },
    ready: function (c, S) { return !!S.v; },
    pic: function (R, c, S) { if (typeof c.pic === 'function') c.pic(R, S); else W.PICS[c.pic](R); },
    tap: function () { return false; },
    build: function (c, S, box, draw) {
      var g = el('div', 'thumbs');
      c.items.forEach(function (i) {
        var b = el('button', S.v === i.id ? 'on' : ''), k = document.createElement('canvas'); k.width = i.w || 48; k.height = i.h || 40;
        var x = k.getContext('2d'); i.draw(function (a, y, w, h, col) { x.fillStyle = col; x.fillRect(Math.round(a), Math.round(y), w, h); }, x);
        b.appendChild(k); b.appendChild(el('span', '', G.esc(i.name))); b.onclick = function () { SND.play('switch'); S.v = i.id; draw(); G.save(); }; g.appendChild(b);
      });
      box.appendChild(g);
    }
  });

  // ---- strips of one torn picture: tap two to swap them.  c: {pic: fn(R) of the whole, x, y, w, h, n: strips, start: [order], key: answer order}
  kind('strips', {
    start: function (c) { return c.start.slice(); }, right: function (c) { return c.start.slice().sort(); },
    all: function* (c) { var a = c.start.slice().sort(); function* perm(l, r) { if (!r.length) { yield l; return; } for (var i = 0; i < r.length; i++) yield* perm(l.concat(r[i]), r.slice(0, i).concat(r.slice(i + 1))); } yield* perm([], a.slice().reverse()); },
    pic: function (R, c, S) {
      var sw = c.w / c.n, on = Math.floor(W.t * 3) % 2;
      S.v.forEach(function (k, i) {
        var tx = c.x + i * (sw + 3) - (c.n - 1) * 1.5, sx = c.x + k * sw;
        c.pic(function (x, y, w, h, col) { x = Math.round(x); y = Math.round(y); var x1 = Math.max(x, sx), x2 = Math.min(x + w, sx + sw); if (x2 > x1) R(x1 - sx + tx, y, x2 - x1, h, col); });
        if (S.sel === i && on) { R(tx, c.y - 3, sw, 1, GR[11]); R(tx, c.y + c.h + 2, sw, 1, GR[11]); }
      });
    },
    tap: function (c, S, x, y) {
      var sw = c.w / c.n + 3, i = Math.floor((x - c.x + (c.n - 1) * 1.5) / sw); if (i < 0 || i >= c.n || y < c.y - 8 || y > c.y + c.h + 8) return false;
      if (S.sel == null) S.sel = i; else { var t = S.v[i]; S.v[i] = S.v[S.sel]; S.v[S.sel] = t; S.sel = null; }
    },
    build: function (c, S, box) { box.appendChild(el('p', 'puztip', S.sel == null ? '2枚を続けてタップすると、入れかわる' : 'もう1枚をタップ')); }
  });

  // ---- footsteps on singing boards: rebuild the walk from the notes on a recording.
  // c: {seq: [notes], answer: [boards], notes: [note of each board], max: longest step, starts: [boards], marks: [{at, t}]}
  function bx(i) { return 12 + i * 14; }
  kind('route', {
    start: function () { return []; }, right: function (c) { return c.answer; },
    init: function (c, S) { S.v = []; S.k = []; },
    ready: function (c, S) { return S.v.length === c.seq.length; },
    all: function* (c) { // someone who listens to the notes but tries every way of stepping
      var self = c, out = []; (function rec(p) { if (p.length === self.seq.length) { out.push(p); return; } for (var i = 0; i < self.notes.length; i++) if (self.notes[i] === self.seq[p.length] && p.indexOf(i) < 0 && (!p.length || Math.abs(p[p.length - 1] - i) <= 4)) rec(p.concat(i)); })([]); for (var o of out) yield o;
    },
    taps: function () { return 14; },
    labels: function (c, S) { var l = c.marks.map(function (m) { return { x: bx(m.at) + 6.5, y: m.y || 46, t: m.t, c: 'small light' }; }); S.k.forEach(function (i) { l.push({ x: bx(i) + 6.5, y: 122, t: c.notes[i], c: 'small light' }); }); return l; },
    pic: function (R, c, S) {
      var i, on = Math.floor(W.t * 3) % 2; R(4, 30, 184, 84, GR[2]); R(4, 86, 184, 28, GR[4]); R(4, 86, 184, 1, GR[8]);
      for (i = 0; i < 12; i++) { var used = S.v.indexOf(i) >= 0; R(bx(i), 88, 13, 24, GR[used ? 10 : i % 2 ? 6 : 5]); R(bx(i) + 2, 91 + i % 3, 9, 1, GR[used ? 8 : 4]); R(bx(i) + 4, 104 - i % 4, 7, 1, GR[used ? 8 : 4]); if (S.last === i && on) R(bx(i), 113, 13, 2, GR[11]); }
      (c.doors || []).forEach(function (d) { R(bx(d) - 1, 54, 15, 32, GR[1]); R(bx(d), 55, 13, 31, GR[5]); R(bx(d) + 2, 58, 9, 1, GR[3]); R(bx(d) + 2, 66, 9, 1, GR[3]); });
      for (i = 0; i < 5; i++) { R(4, 86 - i * 6, 7 - i, 2, GR[7]); R(181 + i, 88 + i * 5, 7 - i, 2, GR[7]); }
      S.v.forEach(function (b, n) { var y = 100; R(bx(b) + 3, y - 4, 3, 7, GR[1]); R(bx(b) + 7, y - 1, 3, 7, GR[1]); if (n) { var a = bx(S.v[n - 1]) + 6, z = bx(b) + 6, k; for (k = 0; k <= 10; k++) R(a + (z - a) * k / 10, 82 - Math.sin(k / 10 * Math.PI) * 9, 2, 1, GR[10]); } });
    },
    tap: function (c, S, x, y) {
      var i = Math.floor((x - 12) / 14); if (i < 0 || i > 11 || y < 50 || y > 130) return false;
      SND.creak(W.HZ[c.notes[i]]); S.last = i; if (S.k.indexOf(i) < 0) S.k.push(i);
      if (S.v[S.v.length - 1] === i) S.v.pop(); else if (S.v.indexOf(i) < 0 && S.v.length < c.seq.length) S.v.push(i);
    },
    build: function (c, S, box, draw) {
      box.appendChild(el('p', 'puztip', '録音の音：' + c.seq.map(function (s, i) { return i < S.v.length ? '<b>' + s + '</b>' : s; }).join(' → ')));
      var r = el('div', 'clockrow'), a = el('button', 'sub', '録音を聞く'), b = el('button', 'sub', '一歩もどす');
      a.onclick = function () { c.seq.forEach(function (s, i) { SND.creak(W.HZ[s], i * 0.55); }); }; b.onclick = function () { S.v.pop(); draw(); };
      r.appendChild(a); r.appendChild(el('b', 'small', '歩いた板 ' + S.v.length + '/' + c.seq.length)); r.appendChild(b); box.appendChild(r);
    }
  });

  // ---- a doll to turn: on whose shoulder does the scarf hang, seen from the front and from behind?
  // c: {rows: [{id, name, back}], answer: {id: 'R'|'L'}, art: fn(R)}
  kind('doll', {
    init: function (c, S) { S.v = {}; S.at = c.rows[0].id; S.back = 0; S.side = 'R'; },
    right: function (c) { return c.answer; }, taps: function () { return 6; },
    ok: function (c, v) { return c.rows.every(function (r) { return v[r.id] === c.answer[r.id]; }); },
    ready: function (c, S) { return c.rows.every(function (r) { return S.v[r.id]; }); },
    all: function* (c) { for (var i = 0; i < 4; i++) { var v = {}; v[c.rows[0].id] = i & 1 ? 'L' : 'R'; v[c.rows[1].id] = i & 2 ? 'R' : 'L'; if (i === 0) v[c.rows[1].id] = 'R'; if (i === 2) v[c.rows[1].id] = 'L'; yield v; } },
    pic: function (R, c, S) { c.art(R, S); R(66, 24, 60, 122, GR[1]); R(67, 25, 58, 120, GR[5]); R(72, 134, 48, 4, GR[7]); W.ART.girl(R, 96, 52, !!S.back, S.side); },
    labels: function (c, S) { return c.labels.concat([{ x: 96, y: 32, t: S.back ? '人形（後ろ）' : '人形（前）', c: 'small light' }]); },
    tap: function (c, S, x, y) { if (x < 66 || x > 126) return false; S.back = S.back ? 0 : 1; },
    build: function (c, S, box, draw) {
      c.rows.forEach(function (r) {
        var g = el('div', 'clockrow'); g.appendChild(el('b', 'left', G.esc(r.name)));
        [['R', '右の肩'], ['L', '左の肩']].forEach(function (o) { var b = el('button', 'sub' + (S.v[r.id] === o[0] ? ' on' : ''), o[1]); b.onclick = function () { SND.play('switch'); S.v[r.id] = o[0]; S.side = o[0]; S.at = r.id; draw(); G.save(); }; g.appendChild(b); });
        box.appendChild(g);
      });
      var t = el('button', 'sub wide', '人形を回す'); t.onclick = function () { SND.play('page'); S.back = S.back ? 0 : 1; draw(); }; box.appendChild(t);
    }
  });

  // ---- a story with words missing.  c: {parts: ['text', {id, opts: []}, 'text' ...], answer: {id: word}, pic}
  kind('blank', {
    init: function (c, S) { S.v = {}; S.at = c.parts.filter(function (p) { return p.id; })[0].id; },
    right: function (c) { return c.answer; },
    ok: function (c, v) { return Object.keys(c.answer).every(function (k) { return v[k] === c.answer[k]; }); },
    wrongCount: function (c, v) { return Object.keys(c.answer).filter(function (k) { return v[k] !== c.answer[k]; }).length; },
    ready: function (c, S) { return Object.keys(c.answer).every(function (k) { return S.v[k]; }); },
    taps: function (c) { return Object.keys(c.answer).length * 2; },
    all: function* (c) {
      var v = {}, P2 = c.parts.filter(function (p) { return p.id; }); P2.forEach(function (p) { v[p.id] = p.opts[0]; }); yield copy(v);
      for (var i = 0; i < P2.length; i++) for (var j = 0; j < P2[i].opts.length; j++) { var t = copy(v); t[P2[i].id] = P2[i].opts[j]; yield t; if (t[P2[i].id] === c.answer[P2[i].id]) { v = t; break; } }
    },
    pic: function (R, c) { if (typeof c.pic === 'function') c.pic(R); else W.PICS[c.pic](R); },
    build: function (c, S, box, draw) {
      var p = el('p', 'story'), at = null;
      c.parts.forEach(function (q) { if (typeof q === 'string') { p.appendChild(document.createTextNode(q)); return; } if (q.id === S.at) at = q; var b = el('button', 'gap' + (q.id === S.at ? ' on' : '') + (S.v[q.id] ? '' : ' none'), G.esc(S.v[q.id] || '？')); b.onclick = function () { SND.play('switch'); S.at = q.id; draw(); }; p.appendChild(b); });
      box.appendChild(p); var g = el('div', 'opts');
      if (at) at.opts.forEach(function (o) { var b = el('button', 'sub' + (S.v[at.id] === o ? ' on' : ''), G.esc(o)); b.onclick = function () { SND.play('switch'); S.v[at.id] = o; var n = c.parts.filter(function (x) { return x.id && !S.v[x.id]; })[0]; if (n) S.at = n.id; draw(); G.save(); }; g.appendChild(b); });
      box.appendChild(g);
    }
  });
  G.kind = kind; G.puzEl = el;
})();
