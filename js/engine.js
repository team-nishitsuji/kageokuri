/* カゲオクリ — game engine: input, dialogue, notebook, map, deduction, save. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('screen'); W.mount(cv);
  var G = window.G = { st: null, busy: 0, CHARS: {}, CLUES: {}, PEOPLE: {}, EP: null, spots: [] };

  G.guard = 260; // ms: a tap meant for the text must not land on a choice that has just appeared
  // show a close-up of a clue over the school (null: back to the school)
  G.pic = function (id) { W.pic = id || null; };

  G.newState = function () { return { chapter: null, clues: [], newClues: {}, clueText: {}, people: {}, timeline: [], flags: {}, seen: {}, trust: 5, hints: 3, mistakes: 0, time: '19:00', obj: '', sheets: {} }; };
  G.flag = function (k, v) { if (v === undefined) return !!G.st.flags[k]; G.st.flags[k] = v; };

  // ------------------------------------------------------------------ saves
  // A save holds the state at the last quiet moment (free walking, or the start of a chapter), what the player started
  // from there, and every line, choice and answer since. Loading plays those steps again at once, up to the very same line.
  // If a later version of the game has changed that part, the replay stops at the first difference and play goes on from there.
  var rec = null, rp = null, later = null, SLOTS = 3, snap = null, trigKey = null;
  function put(k, v) { return HIST.put(k, v); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  function autoKey(ep) { return 'kageokuri.' + ep + '.auto.v2'; }
  function slotKey(i) { return 'kageokuri.slot' + i + '.v1'; }
  function hash(s) { var x = 5381; s = String(s); for (var i = 0; i < s.length; i++) x = (x * 33 ^ s.charCodeAt(i)) >>> 0; return x.toString(36); }
  function snapshot() {
    var p = W.actors.nagi, l = p.path.length ? p.path[p.path.length - 1] : null;
    G.st.pos = l && l.area ? { area: l.area, x: Math.round(l.x) } : { area: p.area, x: Math.round(p.x) };
    G.st.hn = HIST.mark(); return JSON.stringify(G.st);
  }
  function pack() { return JSON.stringify({ v: 2, ep: G.ep, time: G.st.time, ch: G.st.chapter, title: (G.CHNAME || {})[G.st.chapter] || '', clues: G.st.clues.length, at: Date.now(), base: rec.base, trig: rec.trig, log: rec.log, sheets: G.st.sheets }); }
  function auto() { if (rec && !rp && G.ep) put(autoKey(G.ep), pack()); }
  function mark() { rec = { base: snapshot(), trig: null, log: [] }; HIST.flush(); auto(); }   // a quiet moment
  G.mark = mark;
  G.save = auto;
  function note(kind, key, v) { if (!rec) return; rec.log.push(v === undefined ? [kind, key] : [kind, key, v]); auto(); }
  function endReplay() { if (!rp) return; rp = null; if (window.SND) SND.hush = false; $('app').classList.remove('loading'); W.snapCam(); var f = later; later = null; if (f) f(); auto(); }
  function replay(kind, key) {
    if (!rp) return null;
    var e = rp.log[rp.i];
    if (!e || e[0] !== kind || e[1] !== key) { endReplay(); return null; }
    rp.i++; rec.log.push(e); if (rp.i >= rp.log.length) endReplay();
    return { v: e[2] };
  }
  G.replaying = function () { return !!rp; };
  W.instant = G.replaying;
  // ask the player something once: from the recording, or live (and then recorded)
  function act(kind, key, live) {
    var r = replay(kind, key); if (r) return Promise.resolve(r.v === undefined ? null : r.v);
    return live().then(function (v) { note(kind, key, v); return v; });
  }
  G.act = act; G.hash = hash;
  G.sheet = function (k) { var a = G.st.sheets = G.st.sheets || {}; return a[k] = a[k] || {}; };   // a half-filled answer, kept in the save
  // some people and the school were given names that are easier to read; notes inside older saves are brought up to date
  var RENAMED = [['真柴透', '村上健一'], ['真柴', '村上'], ['宮守', '三浦'], ['桐生', '山口'], ['朝比奈', '佐藤'], ['七瀬', '渡辺'], ['辰夫', '正男'], ['灯坂高校', '札幌第四高校']];
  function renamed(t) { return t && RENAMED.reduce(function (s, r) { return s.split(r[0]).join(r[1]); }, t); }
  function parseSave(t) { t = renamed(t); try { var s = JSON.parse(t || 'null'); return s && s.v === 2 && s.ep && s.base ? s : null; } catch (e) { return null; } }
  G.slot = function (i) { var s = parseSave(get(slotKey(i))); if (s) s.slot = i; return s; };
  // the record at a fork: the player's own, else the one that comes with the game (for an episode finished before the forks were made)
  G.forkRec = function (id) { var s = parseSave(HIST.kept(id)), b; if (!s) { s = parseSave(JSON.stringify((window.FORKREC || {})[id] || null)); if (s) { b = JSON.parse(s.base); b.flags.w = HIST.ways(); s.base = JSON.stringify(b); } } if (s) s.at = Date.now(); return s; };
  G.slots = function () { var a = []; for (var i = 1; i <= SLOTS; i++) a.push(G.slot(i)); return a; };
  G.writeSlot = function (i) {
    if (!rec || rp || !G.st || !G.ep) return false;
    if (G.exploring && !G.busy) mark();
    if (!put(slotKey(i), pack())) return false; HIST.toSlot(i, JSON.parse(rec.base).hn); return !!G.slot(i);
  };
  // the automatic save of an episode; an older version of the game kept only the plain state
  G.autoSave = function (ep) {
    var s = parseSave(get(autoKey(ep))); if (s) return s;
    try { var o = JSON.parse(renamed(get('kageokuri.' + ep + '.v1')) || 'null'); if (o && o.chapter) return { v: 2, ep: ep, time: o.time, ch: o.chapter, title: '', clues: o.clues.length, at: 0, base: JSON.stringify(o), trig: null, log: [] }; } catch (e) { }
    return null;
  };
  // another ending than the last one. fork: where the way parted; miss: what was passed by without a choice [question, seen, not seen]. The record goes back to the fork, so going on begins there
  G.badEnd = async function (id, fork, why, miss) {
    G.pic(null); if (miss) HIST.fork(fork, miss[0], 1, miss.slice(1)); var a = await HIST.ended(id, why), s = G.forkRec(fork); rec = null; if (s) put(autoKey(s.ep), JSON.stringify(s)); return { end: id, next: a === 'again' ? s : null };
  };
  G.clearSave = function (ep) { del(autoKey(ep || G.ep)); del('kageokuri.' + (ep || G.ep) + '.v1'); };
  var won = {};   // kept here too, for a browser that refuses to store anything
  G.cleared = function (ep) { return !!won[ep] || (get('kageokuri.cleared.v1') || '').split(' ').indexOf(ep) >= 0; };
  // an episode opens when the one before it is finished. Anyone who has already been in it keeps it open
  G.isOpen = function (i) {
    var id = G.EPS[i].id;
    return !i || G.cleared(G.EPS[i - 1].id) || G.cleared(id) || !!G.autoSave(id) || G.slots().some(function (s) { return s && s.ep === id; });
  };
  G.markCleared = function (ep) { if (!G.cleared(ep)) { won[ep] = 1; put('kageokuri.cleared.v1', ((get('kageokuri.cleared.v1') || '') + ' ' + ep).trim()); } };
  function saveOpts() { put('kageokuri.opts.v1', JSON.stringify({ s: G.speed, o: SND.isOn() ? 1 : 0 })); }
  // start again what was going on when the save was made
  function fire() {
    var t = rp.trig; rp.trig = null; rec = { base: rp.base, trig: t, log: [] };
    if (W.AREAS[t.area]) { W.place('nagi', t.area, t.x, t.f); W.snapCam(); }
    if (!rp.log.length) endReplay();
    var k = t.k.split(':');
    if (k[0] === 'use') { var id = t.k.slice(4), tg = G.targets().filter(function (x) { return x.id === id; })[0]; if (tg) begin(tg); }
    else if (k[0] === 'enter') G.enter(k[1], k[2]);
    else if (k[0] === 'deduce') G.runAction(G.EP.deduce, 'deduce');
    else if (k[0] === 'hint') G.runAction(G.useHint, 'hint');
    if (!G.busy && G.exploring) { endReplay(); mark(); }
  }
  // she has just stepped into another place
  G.enter = function (area, prev) {
    if (!W.hooks.enter) return;
    if (!G.busy && G.exploring && !rp) snap = snapshot();
    trigKey = 'enter:' + area + ':' + prev; try { W.hooks.enter(area, prev); } finally { trigKey = null; snap = null; }
  };
  W.onEnter = G.enter;

  HIST.setup({ key: 'kageokuri', ends: [{ id: 'good', name: 'グッドエンド', title: '「歌は、最後まで」' }, { id: 'bad1', name: 'バッドエンド1', title: '「途中で終わる歌」' }, { id: 'bad2', name: 'バッドエンド2', title: '「低い声のない歌」' }], done: function () { return G.cleared('ep3'); }, fmt: function (t) { return fmt(t); }, blocked: function () { return !!rp || !$('modal').classList.contains('hidden'); }, sound: function () { SND.init(); SND.play('page'); }, right: 106, top: 4, h: 28 });

  // ------------------------------------------------------------------ loop
  var last = performance.now(), labelT = 0, lastArea = null;
  function roomName(t) { var e = $('roomname'); e.textContent = t; e.classList.remove('show'); void e.offsetWidth; e.classList.add('show'); }
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.06, (now - last) / 1000); last = now;
    keyMove();
    W.update(dt);
    W.markers = G.busy ? [] : markerList();
    W.arrows = (G.busy || !G.exploring) ? [] : G.targets().filter(function (t) { return t.kind === 'stair'; });
    W.render();
    var pa = W.actors.nagi.area;
    if (pa !== lastArea) { var ar = W.AREAS[pa]; if (lastArea && ar && ar.kind === 'room' && G.exploring) roomName(ar.room.name); lastArea = pa; }
    updateLabels();
    if (now - labelT > 120) { labelT = now; updateAct(); drawMini(); $('hud-place').textContent = G.ep ? W.where() : ''; }
  }
  requestAnimationFrame(frame);

  // ------------------------------------------------------------------ HUD
  G.setTime = function (t) { G.st.time = t; $('hud-time').textContent = t; };
  G.objective = function (t) { G.st.obj = t; $('obj-text').textContent = t || ''; $('objective').classList.toggle('hidden', !t); if (t) { $('objective').classList.remove('pulse'); void $('objective').offsetWidth; $('objective').classList.add('pulse'); } };
  G.drawTrust = function () {
    var s = ''; for (var i = 0; i < 5; i++) s += '<i class="' + (i < G.st.trust ? 'on' : '') + '"></i>';
    $('hud-trust').innerHTML = s; $('hint-count').textContent = G.st.hints;
  };
  G.showTrust = function (v) { if (G.st) G.st.trustOn = !!v; $('hud-trust').classList.toggle('hidden', !v); };
  G.wait = function (ms) { if (rp) return Promise.resolve(); return new Promise(function (r) { setTimeout(r, ms); }); };
  G.flash = function (purple) { if (rp) return; var f = $('flash'); f.className = ''; void f.offsetWidth; f.className = 'go' + (purple ? ' purple' : ''); };
  G.shake = function () { if (rp) return; var s = $('stage'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); };
  G.toast = function (msg) { if (rp) return; var t = $('toast'); t.textContent = msg; t.classList.remove('hidden'); t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; clearTimeout(G._tt); G._tt = setTimeout(function () { t.classList.add('hidden'); }, 2400); };
  G.caption = async function (main, sub, ms) {
    if (G.ep && !(rp && rp.trig)) HIST.head((sub ? sub + '　' : '') + main.replace(/\n/g, '　'));
    if (rp) return;
    var c = $('caption'); c.innerHTML = (sub ? '<small>' + esc(sub) + '</small>' : '') + esc(main).replace(/\n/g, '<br>'); c.classList.remove('hidden');
    await G.wait(ms || 2200); c.classList.add('hidden');
  };
  G.tip = function (html, ms) { var t = $('tip'); t.innerHTML = html; t.classList.remove('hidden'); clearTimeout(G._tipT); if (ms) G._tipT = setTimeout(function () { t.classList.add('hidden'); }, ms); };
  G.hideTip = function () { $('tip').classList.add('hidden'); };

  // ------------------------------------------------------------------ minimap (always visible)
  var mini = $('mini'), mcx = mini.getContext('2d');
  function drawMini() {
    var w = mini.width, h = mini.height, sx = w / (W.WW - 8), fh = 10, gy = h - 5;
    mcx.fillStyle = '#0d0d10'; mcx.fillRect(0, 0, w, h);
    if (W.opt.old) W.ROOMS.forEach(function (r) { if (r.corr[0] !== 'k') return; mcx.fillStyle = r.locked ? '#202027' : r.lit ? '#4f4f59' : '#2c2c34'; mcx.fillRect(Math.round(r.x0 * sx) + 1, gy - (r.f + 1) * fh + 1, Math.round((r.x1 - r.x0) * sx) - 1, fh - 3); });
    for (var f = 0; f < 3; f++) {
      var y = gy - (f + 1) * fh;
      W.ROOMS.forEach(function (r) {
        if (r.f !== f || r.corr[0] !== 'c') return;
        mcx.fillStyle = r.locked ? '#202027' : r.lit ? '#4f4f59' : '#2c2c34';
        mcx.fillRect(Math.round(r.x0 * sx) + 1, y + 1, Math.round((r.x1 - r.x0) * sx) - 1, fh - 3);
      });
      mcx.fillStyle = '#82828c'; mcx.fillRect(Math.round(84 * sx), y + fh - 2, Math.round(484 * sx), 1);
      mcx.fillStyle = '#2c2c34'; mcx.fillRect(Math.round(80 * sx), y, Math.round(56 * sx), fh - 1); mcx.fillRect(Math.round(516 * sx), y, Math.round(56 * sx), fh - 1);
    }
    mcx.fillStyle = '#202027'; mcx.fillRect(0, gy - 1, Math.round(80 * sx), 2);
    if (W.opt.yard) mcx.fillRect(Math.round(574 * sx), gy - 1, Math.round(136 * sx), 2);
    if (W.opt.old) { mcx.fillStyle = '#82828c'; [0, 1].forEach(function (k) { mcx.fillRect(Math.round(716 * sx), gy - k * fh - 2, Math.round(344 * sx), 1); }); }
    // view window
    mcx.strokeStyle = '#666670'; mcx.lineWidth = 1;
    var vy0 = gy - (300 - W.cam.y) / 80 * fh, vh = W.VH / 80 * fh;
    mcx.strokeRect(Math.round(W.cam.x * sx) + 0.5, Math.round(vy0) + 0.5, Math.round(W.VW * sx), Math.round(vh));
    // people
    Object.keys(W.actors).forEach(function (id) {
      var a = W.actors[id]; if (!a.visible) return;
      var py = gy - (300 - a.y) / 80 * fh;
      if (id === 'nagi') { mcx.fillStyle = (Math.floor(W.t * 3) % 2) ? '#ffffff' : '#c4c4cb'; mcx.fillRect(Math.round(a.x * sx) - 1, Math.round(py) - 3, 3, 3); }
      else if (a.spec.lying) return;
      else { mcx.fillStyle = '#82828c'; mcx.fillRect(Math.round(a.x * sx), Math.round(py) - 2, 1, 2); }
    });
  }
  mini.addEventListener('click', function () { if (!G.busy && G.exploring) G.runAction(function () { return G.mapModal(); }); });

  // ------------------------------------------------------------------ targets (things you can tap)
  G.targets = function () {
    var out = [];
    (G.spots || []).forEach(function (s) {
      if (s.when && !s.when()) return;
      var ar = W.AREAS[s.area]; if (!ar) return;
      out.push({ id: s.id, kind: 'spot', area: s.area, x: s.x, bottom: s.y != null ? s.y : ar.y + 1, w: s.w || 10, h: s.h || 12, label: s.label, use: s.use, reach: s.reach, spot: s, fresh: !G.st.seen[s.id] && !s.noMark });
    });
    // stairs: an up and a down arrow at the foot of each open staircase on the heroine's floor
    var hp = W.actors.nagi, har = W.AREAS[hp.area];
    if (G.exploring && har && (har.kind === 'corr' || har.kind === 'roof')) {
      var hf = har.f, HB = W.base(hf);
      W.STAIRS.forEach(function (S) {
        if (har.kind === 'corr' && har.id[0] !== S.pre || har.kind === 'roof' && S.s !== 'E') return;
        [1, -1].forEach(function (dir) {
          var nf = hf + dir; if (nf < 0 || nf >= S.n) return;
          var portal = W.PORTALS.filter(function (pp) { return pp.id === S.s + Math.min(hf, nf); })[0];
          if (!portal || !W.portalOpen(portal)) return;
          var up = nf === 3, down = hf === 3;
          out.push({ id: 'stair:' + S.s + dir, kind: 'stair', area: har.id, x: down ? 546 : dir > 0 ? S.up : S.dn, bottom: down ? 60 : dir > 0 ? HB - 20 : HB + 9, w: 14, h: 13, reach: 30, dir: dir,
            label: (dir > 0 ? '▲ ' : '▼ ') + (up ? '屋上へ' : (nf + 1) + '階へ'), to: up ? 'roof' : S.pre + nf, toX: up ? 535 : S.toX });
        });
      });
    }
    Object.keys(W.actors).forEach(function (id) {
      var a = W.actors[id]; if (id === 'nagi' || !a.visible || !a.talk || a.moving) return;
      out.push({ id: 'npc:' + id, kind: 'npc', actor: a, area: a.area, x: a.x, bottom: a.y + 1, w: 11, h: (W.personH ? W.personH(a) : a.spec.leg + a.spec.torso + 7) + 2, label: G.CHARS[id] ? G.CHARS[id].short || G.CHARS[id].name : id, use: a.talk, fresh: !!a.fresh });
    });
    return out;
  };
  function markerList() {
    var p = W.actors.nagi, list = [];
    if (!G.exploring) return list;
    G.targets().forEach(function (t) { if (t.fresh) list.push({ x: Math.round(t.x), y: Math.round(t.bottom - t.h - 4), c: t.kind === 'npc' ? '#c4c4cb' : '#e4e4e9' }); });
    if (G.dest && performance.now() - G.dest.t < 600 && p.path.length) list.push({ x: G.dest.x, y: G.dest.y - 2, c: '#82828c' });
    return list;
  }
  function nearest() {
    var p = W.actors.nagi; if (p.path.length) return null;
    var best = null, bd = 1e9;
    G.targets().forEach(function (t) {
      if (t.area !== p.area) return;
      var d = Math.abs(t.x - p.x); if (d <= (t.reach || 22) && d < bd) { bd = d; best = t; }
    });
    return best;
  }
  var labelNodes = {};
  function updateLabels() {
    var box = $('labels'), keep = {};
    if (G.exploring && !G.busy) {
      var p = W.actors.nagi, pf = W.AREAS[p.area] ? W.AREAS[p.area].f : -1;
      G.targets().forEach(function (t) {
        var ar = W.AREAS[t.area]; if (!ar) return; if (t.kind !== 'npc' && (ar.f !== pf || Math.abs(t.x - p.x) > 80)) return;
        // same whole-pixel snapping as the canvas, so tags move with the people, not after them
        var s = { x: Math.round(t.x) - Math.round(W.cam.x), y: Math.round(t.bottom - t.h - (t.fresh ? 9 : 3)) - Math.round(W.cam.y) };
        if (s.x < 4 || s.x > W.VW - 4 || s.y < 4 || s.y > W.VH) return;
        keep[t.id] = 1;
        var n = labelNodes[t.id]; if (!n) { n = document.createElement('span'); n.className = 'lbl'; box.appendChild(n); labelNodes[t.id] = n; }
        var cls = 'lbl' + (t.kind === 'npc' ? ' npc' : '') + (t.fresh ? ' fresh' : ''), key = s.x + ',' + s.y;
        if (n.textContent !== t.label) n.textContent = t.label;
        if (n.className !== cls) n.className = cls;
        if (n._k !== key) { n._k = key; n.style.left = (s.x / W.VW * 100) + '%'; n.style.top = (s.y / W.VH * 100) + '%'; }
      });
    }
    Object.keys(labelNodes).forEach(function (k) { if (!keep[k]) { labelNodes[k].remove(); delete labelNodes[k]; } });
  }
  var actTarget = null, act2Target = null;
  function updateAct() {
    var b = $('act');
    if (!G.exploring || G.busy) return;
    actTarget = nearest(); act2Target = null;
    var b2 = $('act2');
    if (actTarget && actTarget.kind === 'stair') {
      var p = W.actors.nagi, st = G.targets().filter(function (t) { return t.kind === 'stair' && Math.abs(t.x - p.x) <= 30; }).sort(function (a, c) { return c.dir - a.dir; });
      actTarget = st[0]; act2Target = st[1] || null;
    }
    b2.classList.toggle('hidden', !act2Target);
    $('pad-up').classList.toggle('on', !!vertTarget(1)); $('pad-down').classList.toggle('on', !!vertTarget(-1));
    if (act2Target) b2.innerHTML = '<small>階段</small>' + esc(act2Target.label);
    if (actTarget) { b.disabled = false; b.innerHTML = '<small>' + (actTarget.kind === 'npc' ? '話す' : actTarget.kind === 'stair' ? '階段' : '調べる') + '</small>' + esc(actTarget.label); }
    else { b.disabled = true; b.innerHTML = '<small>移動</small>行きたい所をタップ'; }
  }
  $('act').addEventListener('click', function () { SND.init(); if (actTarget && !G.busy) G.interact(actTarget); });
  $('act2').addEventListener('click', function () { SND.init(); if (act2Target && !G.busy) G.interact(act2Target); });

  // ------------------------------------------------------------------ moving the heroine
  G.goTo = function (area, x, opts) {
    var p = W.actors.nagi, path = W.route(p, area, x);
    if (!path) return false;
    p._keyWalk = false; p.path = path; p.run = W.pathLength(p, path) > 110 || (opts && opts.run); p.onArrive = opts && opts.then || null;
    G.dest = { x: Math.round(x), y: W.AREAS[area].y + 1, t: performance.now() };
    return true;
  };
  G.interact = function (t) {
    var p = W.actors.nagi;
    if (t.kind === 'stair') { if (!G.goTo(t.to, t.toX)) G.toast(blockedMsg(t.to)); return; }
    var stand = t.x + (p.x <= t.x ? -1 : 1) * (t.kind === 'npc' ? 15 : (t.spot && t.spot.stand) || 9);
    var ar = W.AREAS[t.area];
    if (stand < ar.x0 || stand > ar.x1) stand = t.x - (stand - t.x);
    stand = Math.max(ar.x0, Math.min(ar.x1, stand));
    var go = function () { begin(t); };
    var gap = Math.abs(p.x - t.x);
    if (p.area === t.area && gap <= (t.reach || 22) && !(t.kind === 'npc' && gap < 12) && !p.path.length) { go(); return; }
    if (!G.goTo(t.area, stand, { then: go })) G.toast(blockedMsg(t.area));
  };
  function begin(t) {
    var p = W.actors.nagi; p.facing = t.x >= p.x ? 1 : -1;
    if (t.kind === 'npc') t.actor.facing = p.x >= t.actor.x ? 1 : -1;
    G.runAction(function () { G.st.seen[t.id] = true; if (t.actor) t.actor.fresh = false; return t.use(); }, 'use:' + t.id);
  }
  function blockedMsg(area) { return (W.hooks.blocked && W.hooks.blocked(area)) || 'そこへは行けない'; }
  G.runAction = async function (fn, key) {
    if (!fn) return;
    if (!G.busy && G.exploring && !rp) {
      var pn = W.actors.nagi; key = key || trigKey;
      rec = { base: snap || snapshot(), trig: key ? { k: key, area: pn.area, x: Math.round(pn.x), f: pn.facing } : null, log: [] }; auto();
    }
    G.busy++; setMode();
    try { await fn(); } catch (e) { if (e && e.over) throw e; console.error(e); }
    finally { G.busy--; W.talker = null; if (!G.busy) G.pic(null); setMode(); if (!G.busy && G.exploring) { endReplay(); mark(); } }
  };
  function setMode() {
    var talking = G.busy > 0 || !G.exploring;
    $('actbar').classList.toggle('hidden', talking); if (talking && releaseKeys) releaseKeys();
    $('dialog').classList.toggle('hidden', !talking);
    $('nav-deduce').classList.toggle('hidden', !(G.exploring && G.deduceReady && G.deduceReady()));
    $('note-new').classList.toggle('hidden', !Object.keys(G.st ? G.st.newClues : {}).length);
    // back to walking: make sure the school is in view again if the page was scrolled down for choices
    if (!talking && window.scrollY > 0 && window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  G.setMode = setMode;

  // ------------------------------------------------------------------ input: touch / mouse
  var down = null;
  // the picture can be cropped on short screens (object-fit: cover), so screen and canvas are matched here
  function fit() {
    var r = cv.getBoundingClientRect(), whole = $('stage').classList.contains('whole'), k = Math[whole ? 'min' : 'max'](r.width / W.VW, r.height / W.VH) || 1;
    if (whole) return { r: r, k: k, dx: (r.width - W.VW * k) / 2, dy: (r.height - W.VH * k) / 2 };   // a puzzle shows all of its picture
    return { r: r, k: k, dx: (r.width - W.VW * k) * 0.5, dy: (r.height - W.VH * k) * 0.58 };
  }
  G.fit = fit;
  function screenPoint(e) { var f = fit(); return { x: (e.clientX - f.r.left - f.dx) / f.k, y: (e.clientY - f.r.top - f.dy) / f.k }; }
  function stagePoint(e) { var q = screenPoint(e); return W.toWorld(q.x, q.y); }
  function hitTarget(pt) {
    var best = null, bd = 1e9;
    G.targets().forEach(function (t) {
      var x0 = t.x - t.w / 2 - 4, x1 = t.x + t.w / 2 + 4, y0 = t.bottom - t.h - 6, y1 = t.bottom + 3;
      if (pt.x >= x0 && pt.x <= x1 && pt.y >= y0 && pt.y <= y1) { var d = Math.abs(pt.x - t.x) + Math.abs(pt.y - (t.bottom - t.h / 2)) * 0.5; if (d < bd) { bd = d; best = t; } }
    });
    return best;
  }
  function walkTap(pt) {
    var res = W.resolveTap(pt.x, pt.y); if (!res) return;
    var ok = G.goTo(res.area, res.x, { then: res.locked ? function () { G.toast(res.locked.lockMsg || '鍵がかかっている'); } : null });
    if (!ok) G.toast(blockedMsg(res.area));
  }
  cv.addEventListener('pointerdown', function (e) {
    SND.init(); SND.ambient(!W.state.clear);
    if (G.tapPic) { var q = screenPoint(e); G.tapPic(q.x, q.y); return; }   // a puzzle drawn on the picture
    if (G.busy || !G.exploring) { advance(); return; }
    var pt = stagePoint(e), t = hitTarget(pt);
    down = { t: performance.now(), pt: pt, target: t, last: 0 };
    try { cv.setPointerCapture(e.pointerId); } catch (x) { }
    if (t) G.interact(t); else walkTap(pt);
  });
  cv.addEventListener('pointermove', function (e) {
    if (!down || down.target || G.busy || !G.exploring) return;
    var now = performance.now(); if (now - down.last < 90) return; down.last = now;
    walkTap(stagePoint(e));
  });
  function up() { down = null; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  // ------------------------------------------------------------------ input: keyboard
  var keys = {};
  function choicesOpen() { return !$('choices').classList.contains('hidden'); }
  document.addEventListener('keydown', function (e) {
    if (!$('modal').classList.contains('hidden')) { if (e.key === 'Escape') closeModal(null); return; }
    var k = e.key;
    if (k === ' ' || k === 'Enter') {
      e.preventDefault(); SND.init(); SND.ambient(!W.state.clear);
      if (G.busy || !G.exploring) { if (choicesOpen()) { var b = $('choices').querySelector('button.sel') || ($('choices').children.length === 1 && $('choices').querySelector('button')); if (b) b.click(); return; } advance(); return; }
      var n = nearest(); if (n) G.interact(n);
      return;
    }
    if (choicesOpen()) { // number keys pick, up and down move the frame
      var bs = [].slice.call($('choices').querySelectorAll('button')), at = bs.findIndex(function (x) { return x.classList.contains('sel'); });
      if (/^[1-9]$/.test(k) && bs[+k - 1]) bs[+k - 1].click();
      if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); if (at >= 0) bs[at].classList.remove('sel'); bs[k === 'ArrowDown' ? (at + 1) % bs.length : (Math.max(at, 0) - 1 + bs.length) % bs.length].classList.add('sel'); }
      return;
    }
    if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'a' || k === 'd') { e.preventDefault(); keys[k === 'a' ? 'ArrowLeft' : k === 'd' ? 'ArrowRight' : k] = true; }
    if ((k === 'ArrowUp' || k === 'ArrowDown' || k === 'w' || k === 's') && !G.busy && G.exploring) { e.preventDefault(); vertical(k === 'ArrowUp' || k === 'w' ? 1 : -1); }
    if (k === 'm' && !G.busy && G.exploring) G.runAction(function () { return G.mapModal(); });
    if (k === 'n' && !G.busy && G.exploring) G.runAction(function () { return G.notebook(); });
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key === 'a' ? 'ArrowLeft' : e.key === 'd' ? 'ArrowRight' : e.key;
    if (keys[k]) { keys[k] = false; var p = W.actors.nagi; if (!keys.ArrowLeft && !keys.ArrowRight && p._keyWalk) W.halt(p); }
  });
  // the arrow buttons on the screen do the same as the arrow keys. Held left/right keeps walking.
  function releaseKeys() { var on = keys.ArrowLeft || keys.ArrowRight; keys.ArrowLeft = keys.ArrowRight = false; if (on && W.actors.nagi && W.actors.nagi._keyWalk) W.halt(W.actors.nagi); }
  window.addEventListener('blur', releaseKeys);
  Array.prototype.forEach.call(document.querySelectorAll('#pad button'), function (b) {
    var d = b.getAttribute('data-dir'), side = d === 'left' ? 'ArrowLeft' : d === 'right' ? 'ArrowRight' : null;
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); SND.init(); SND.ambient(!W.state.clear); if (G.busy || !G.exploring) return;
      if (!side) { vertical(d === 'up' ? 1 : -1); return; }
      try { b.setPointerCapture(e.pointerId); } catch (x) { } keys.ArrowLeft = keys.ArrowRight = false; keys[side] = true;
    });
    if (side) ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { b.addEventListener(n, releaseKeys); });
  });
  function keyMove() {
    if (G.busy || !G.exploring) return;
    var dir = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0); if (!dir) return;
    var p = W.actors.nagi, ar = W.AREAS[p.area]; if (!ar) return;
    if (W.onStairs(p)) return;   // left and right have no meaning on the stairs; she walks them to the end
    var tx = Math.max(ar.x0, Math.min(ar.x1, p.x + dir * 14));
    if (Math.abs(tx - p.x) < 0.5) {
      W.halt(p);
      if (ar.kind === 'room' && G._wall !== ar.id) { G._wall = ar.id; G.toast('▼ で廊下へ出られます'); }   // a wall: say the way out, once a room
      return;
    }
    p.path = [{ x: tx, y: ar.y, area: ar.id }]; p.run = false; p._keyWalk = true; p.onArrive = null;
  }
  // up/down: go through the nearest door or stairs
  function vertTarget(dir) {
    var p = W.actors.nagi, best = null, ar0 = W.AREAS[p.area], bd = ar0 && ar0.kind === 'room' ? 1e9 : 18;   // inside a room, the door works from anywhere
    if (W.onStairs(p)) {   // on the stairs: up or down picks one of the two ends
      var s = p.path[0].seg, a = s[0], b = s[s.length - 1], e = (dir > 0) === (b.y < a.y) ? b : a;
      return [null, 0, e.area, e.x];
    }
    W.PORTALS.forEach(function (pt) {
      if (!W.portalOpen(pt)) return;
      var ends = [[pt.a, pt.ax, pt.b, pt.bx], [pt.b, pt.bx, pt.a, pt.ax]];
      ends.forEach(function (e) {
        if (e[0] !== p.area) return;
        var from = W.AREAS[e[0]], to = W.AREAS[e[2]];
        var goesUp = to.y < from.y - 0.5 || (pt.kind === 'exit' && (to.id === 'c0' || to.id === 'k0'));
        if (pt.kind === 'inner') return;
        if ((dir > 0) !== goesUp) return;
        var d = Math.abs(e[1] - p.x); if (pt.kind === 'stairs' && d > 17 && d < 50) d = 17 + d / 100;   // stairs answer from further off, but a door right here comes first
        if (d < bd) { bd = d; best = e; }
      });
    });
    return best;
  }
  function vertical(dir) {
    var p = W.actors.nagi, best = vertTarget(dir);
    if (best) { G.goTo(best[2], best[3]); return; }
    // nothing within reach: stay put and say where up/down works
    var ar = W.AREAS[p.area];
    if (ar && ar.kind === 'corr') G.toast('階段かドアの前で ↑↓');
    else if (ar && ar.kind === 'room' && dir < 0) G.toast('ここからは出られません');
  }

  // ------------------------------------------------------------------ dialogue
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  G.esc = esc;
  function fmt(s) { return esc(s).replace(/【(.*?)】/g, '<em>$1</em>').replace(/\{p\|(.*?)\}/g, '<span class="p">$1</span>').replace(/\n/g, '<br>'); }
  var tapResolver = null;
  function advance() { if (tapResolver) tapResolver(); }
  $('dialog').addEventListener('click', function () { SND.init(); advance(); });
  G.speed = 26;
  try { var o0 = JSON.parse(get('kageokuri.opts.v1') || 'null'); if (o0) { G.speed = o0.s || 26; if (!o0.o) SND.setOn(false); } } catch (e) { }
  // ---- lines read before. A line met for the first time stays for about half the time it takes to read it (whoever is
  // reading never waits, but tapping fast can't throw it away). A line read before, in any earlier play, can be skipped at once.
  var readIds = {}, early = 0;
  function openRead(ep) { readIds = {}; (get('kageokuri.read.' + ep + '.v1') || '').split(' ').forEach(function (k) { if (k) readIds[k] = 1; }); }
  G.isRead = function (id) { return !!readIds[id]; };
  function markRead(id) { if (readIds[id] || !G.ep) return; readIds[id] = 1; put('kageokuri.read.' + G.ep + '.v1', Object.keys(readIds).join(' ')); }
  function holdMs(t) { return Math.round(Math.max(400, Math.min(3600, t.replace(/[\s。、…・―「」『』（）？！?!〜～:]/g, '').length * 62))); }
  // how to read each name: beside the speaker the first time they talk in an episode, and always in the notebook
  G.YOMI = { nagi: 'ひの', mashiba: 'むらかみ けんいち', asahina: 'さとう', kanae: 'わたなべ', kurobe: 'くろべ', miyamori: 'みうら', haru: 'おがわ', kiryu: 'やまぐち かずお', takagi: 'たかぎ', morita: 'もりた', okubo: 'おおくぼ', ishii: 'いしい', tatsuo: 'もりた', aki: 'みずの', fumi: 'みずの' };
  function firstTalk(who, ch, opt) {
    var met = G.st.met = G.st.met || {}, y = G.YOMI[who]; if (!ch || !y || opt.label || met[who] || /（/.test(ch.name)) return '';
    met[who] = 1; return '（' + y.split(' ')[0] + '）';
  }
  G.say = function (who, text, opt) {
    opt = opt || {};
    var id = hash((who || '') + '|' + text), ch = who && G.CHARS[who], full = fmt(text), yomi = firstTalk(who, ch, opt);
    var kept = 0;
    function keepLine() { if (!G.ep) return; var nm = opt.label || (ch && who !== 'm' ? ch.name : ''); if (nm) HIST.line(nm, text); else if (who === 'm') HIST.inner(text); else HIST.narr(text); }
    function dress() {
      hideChoices(); $('dialog').classList.remove('hidden'); $('actbar').classList.add('hidden');
      $('dialog').className = who === 'm' ? 'mono' : !who ? 'narr' : '';
      $('speaker').textContent = opt.label || (who === 'm' ? '' : ch ? ch.name + yomi : '');
      showFace(opt.noface ? null : who);
      W.talker = (who && W.actors[who] && who !== 'nagi') ? who : null;
    }
    if (rp) {
      if (rp.trig) return Promise.resolve();
      keepLine(); kept = 1; later = function () { dress(); $('line').innerHTML = full; };
      if (replay('s', id)) return Promise.resolve();
    }
    if (!kept) keepLine(); dress();
    if (opt.sfx) SND.play(opt.sfx);
    if (opt.shake) G.shake();
    if (opt.flash) G.flash(opt.flash === 'purple');
    var plain = text.replace(/【|】|\{p\||\}/g, ''), line = $('line'), next = $('next');
    next.className = ''; next.textContent = '▼';
    return new Promise(function (resolve) {
      var n = 0, typed = false, timer = null, t0 = Date.now(), hold = G.isRead(id) || opt.instant ? 0 : holdMs(plain), queued = false;
      function left() { return hold - (Date.now() - t0); }
      function ready() { return typed && left() <= 0; }
      function arrow() { if (tapResolver !== tap || !ready()) return; next.textContent = '▼'; next.className = 'show'; if (queued) go(); }
      function finish() { if (typed) return; typed = true; clearInterval(timer); line.innerHTML = full; if (ready()) arrow(); else setTimeout(arrow, Math.max(0, left()) + 5); }
      function go() { tapResolver = null; next.className = ''; SND.play('tap'); markRead(id); note('s', id); resolve(); }
      function tap() {
        if (ready()) { go(); return; }
        if (!typed) { finish(); if (ready()) return; }
        else if (left() < 260) { queued = true; return; }   // a hair too early: go on by itself at the right moment
        // first reading: a thin line fills up until the text can go on
        if (next.className !== 'wait') { next.textContent = ''; next.className = 'wait'; next.style.setProperty('--hold', left() + 'ms'); }
        if (++early === 6) G.toast('はじめてのせりふは、▼が出ると進みます');
      }
      tapResolver = tap;
      if (opt.instant) finish();
      else {
        line.textContent = '';
        timer = setInterval(function () {
          n++; line.textContent = plain.slice(0, n);
          if (who && who !== 'm' && n % 2 === 0) SND.play(ch && ch.low ? 'low' : 'blip');
          if (n >= plain.length) finish();
        }, G.speed);
      }
    });
  };
  function showFace(who) { var face = $('face'); if (face) face.classList.toggle('hidden', !(who && W.portrait && W.portrait(face.getContext('2d'), who))); }
  G.n = function (t, o) { return G.say(null, t, o); };
  G.m = function (t, o) { return G.say('m', t, o); };
  function hideChoices() { $('stage').classList.remove('whole'); W.picFn = null; G.tapPic = null; if (G.picLabels) G.picLabels(null); $('choices').classList.add('hidden'); $('choices').innerHTML = ''; var pn = $('panel'); if (pn) pn.classList.remove('choosing'); $('app').classList.remove('tight'); $('stage').style.height = ''; $('stage').style.aspectRatio = ''; }
  // who: whose face stands beside the question (a question to ourselves has none)
  var PLAIN = /^(話を聞く|手がかりを見せる|やめる|やめておく|もどる|手帳から選ぶ|地図で示す|つきつける.*|ゆさぶる.*|次の証言.*|ひらめき.*)$/;   // buttons that are not part of the story
  G.choose = async function (opts, q, who) {
    var i = await ask0(opts, q, who), o = opts[i], t = o && (o.text || o);
    if (t && !(rp && rp.trig) && !PLAIN.test(t) && !/\bsub\b/.test(o.cls || '')) { if (q) HIST.narr(q); HIST.chose(t); }
    return i;
  };
  // a fork of the story: the ways part here, and the one not taken is remembered as not seen
  G.fork = async function (id, q, opts) {
    var s = HIST.seen(id), i = await act('c', hash(q + '|' + opts.join('|')), function () {
      SND.play('pick'); var p = chooseLive(opts.map(function (w, k) { return { text: w, cls: 'fork', tag: !s.length ? '' : s.indexOf(k) >= 0 ? '見た道' : 'まだ見ていない道' }; }), q);
      $('speaker').innerHTML = '<span class="forktag">分かれ道</span>'; return p;
    });
    HIST.fork(id, q, i, opts); G.st.flags.w = Object.assign({}, G.st.flags.w); G.st.flags.w[id] = i + 1; return i;
  };
  // the way taken at a fork, in this episode or an earlier one: 1, 2, or 0 when it is not known
  G.way = function (id) { return (G.st.flags.w || {})[id] || 0; };
  function ask0(opts, q, who) { return act('c', hash((q || '') + '|' + opts.map(function (o) { return o.text || o; }).join('|')), function () { return chooseLive(opts, q, who); }); }
  // a moment with no puzzle in it: the player only decides how Nagi behaves. opts: [[button, [who | 'm' | 'n', line, options], ...], ...]
  G.mood = async function (q, opts) {
    var i = await G.choose(opts.map(function (o) { return o[0]; }), q);
    for (var k = 1; k < opts[i].length; k++) { var l = opts[i][k]; if (l[0] === 'm') await G.m(l[1]); else if (l[0] === 'n') await G.n(l[1]); else await G.say(l[0], l[1], l[2]); }
    return i;
  };
  function chooseLive(opts, q, who) {
    var box = $('choices'); box.innerHTML = ''; box.classList.remove('hidden');
    $('dialog').classList.toggle('hidden', !q && !$('line').textContent);
    if (q) { showFace(who); $('dialog').className = 'narr'; $('speaker').textContent = ''; $('line').innerHTML = fmt(q); $('next').classList.remove('show'); $('dialog').classList.remove('hidden'); }
    var shownAt = performance.now();
    return new Promise(function (resolve) {
      opts.forEach(function (o, i) {
        if (typeof o === 'string') o = { text: o };
        if (o.hidden) return;
        var b = document.createElement('button'); b.innerHTML = esc(o.text) + (o.tag ? '<span class="tag">' + esc(o.tag) + '</span>' : '');
        if (o.cls) b.className = o.cls;
        if (o.locked) { b.classList.add('locked'); b.disabled = true; }
        b.addEventListener('click', function () { if (o.locked || performance.now() - shownAt < G.guard) return; SND.init(); SND.play('page'); hideChoices(); resolve(i); });
        box.appendChild(b);
      });
      // on short phone screens the last choices can fall below the screen edge: bring them into view
      $('panel').classList.add('choosing');
      showChoices();
    });
  }
  function showChoices() {
    var box = $('choices'), last = box.lastElementChild; if (!last || !last.getBoundingClientRect) return;
    var go = function () {
      var vh = window.innerHeight || document.documentElement.clientHeight; if (!vh || !last.isConnected) return;
      var over = function () { return last.getBoundingClientRect().bottom - (vh - 8); };
      if (over() <= 0) return;
      $('app').classList.add('tight');
      var o = over(); if (o <= 0) return;
      // still too tall: crop the picture (never below 130px), and scroll only for what is left
      var st = $('stage'), h = st.getBoundingClientRect().height, nh = Math.max(130, h - o);
      if (nh < h) { st.style.aspectRatio = 'auto'; st.style.height = nh + 'px'; }
      if (over() > 0) last.scrollIntoView({ block: 'end', behavior: 'smooth' });
    };
    if (window.requestAnimationFrame) requestAnimationFrame(go); else go();
  }
  G.showChoices = showChoices; G.hideChoices = hideChoices; G.fmt = fmt; G.showFace = showFace;

  // ------------------------------------------------------------------ clues, people, timeline
  G.has = function (id) { return G.st.clues.indexOf(id) >= 0; };
  G.clue = function (id, text) {
    var had = G.has(id);
    // already in the notebook with the same words: nothing new, so no sound and no notice
    if (had && (!text || G.st.clueText[id] === text)) return;
    if (text) G.st.clueText[id] = text;
    if (!had) G.st.clues.push(id);
    G.st.newClues[id] = true; SND.play('clue');
    G.toast((had ? '手帳を更新：' : '手帳に記録：') + G.CLUES[id].name); setMode(); G.save();
  };
  G.clueDesc = function (id) { return G.st.clueText[id] || G.CLUES[id].desc; };
  G.person = function (id, line) { var a = G.st.people[id] = G.st.people[id] || []; if (line && a.indexOf(line) < 0) a.push(line); };
  G.tl = function (t, text) { if (G.st.timeline.some(function (e) { return e.text === text; })) return; G.st.timeline.push({ t: t, text: text }); };

  // ------------------------------------------------------------------ modal
  var modalResolve = null;
  function openModal(title, tabs, build, foot, startTab) {
    $('modal-title').textContent = title; $('modal').classList.remove('hidden');
    var tb = $('modal-tabs'), cur = startTab || 0;
    function draw() {
      tb.innerHTML = '';
      (tabs || []).forEach(function (t, i) { var b = document.createElement('button'); b.textContent = t; if (i === cur) b.className = 'on'; b.onclick = function () { cur = i; draw(); }; tb.appendChild(b); });
      $('modal-body').innerHTML = ''; build($('modal-body'), cur); $('modal-body').scrollTop = 0;
    }
    draw(); $('modal-foot').innerHTML = ''; if (foot) foot($('modal-foot'));
  }
  function closeModal(v) { $('modal').classList.add('hidden'); var r = modalResolve; modalResolve = null; if (r) r(v === undefined ? null : v); }
  G.closeModal = closeModal;
  $('modal-close').addEventListener('click', function () { closeModal(null); });
  $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(null); });

  function card(html, cls) { var c = document.createElement('div'); c.className = 'card' + (cls ? ' ' + cls : ''); c.innerHTML = html; return c; }
  G.notebook = function (opts) {
    opts = opts || {};
    if (opts.mode === 'pick') return act('n', hash((opts.title || '') + '|' + (opts.prompt || '')), function () { return notebookLive(opts); }).then(function (id) { if (id && G.CLUES[id]) HIST.chose('手がかり「' + G.CLUES[id].name + '」'); return id; });
    return notebookLive(opts);
  };
  function notebookLive(opts) {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      var pick = opts.mode === 'pick';
      openModal(pick ? (opts.title || 'つきつける手がかりを選ぶ') : '手帳', pick ? (opts.only ? null : ['物と記憶', '証言']) : ['物と記憶', '証言', '人物', '時間表'], function (body, tab) {
        if (opts.prompt) body.appendChild(card('<p>' + fmt(opts.prompt) + '</p>', 'q'));
        if (tab <= 1) {
          var list = opts.only ? opts.only.filter(G.has) : G.st.clues.filter(function (id) { return (G.CLUES[id].cat === '証言') === (tab === 1); });
          if (!list.length) body.appendChild(card('<p class="dim">まだ何もない</p>'));
          list.forEach(function (id) {
            var cl = G.CLUES[id];
            var c = card('<h4><span>' + esc(cl.name) + (G.st.newClues[id] ? '<b class="new">NEW</b>' : '') + '</span><small>' + esc(cl.cat) + '</small></h4><p>' + fmt(G.clueDesc(id)) + '</p>', pick ? 'pick' : '');
            if (pick) c.addEventListener('click', function () { SND.play('page'); closeModal(id); });
            body.appendChild(c);
          });
        } else if (tab === 2) {
          Object.keys(G.PEOPLE).forEach(function (k) {
            if (!G.st.people[k]) return; var P = G.PEOPLE[k];
            body.appendChild(card('<h4><span>' + esc(P.name) + (G.YOMI[k] ? '<i class="yomi">' + G.YOMI[k] + '</i>' : '') + '</span><small>' + esc(P.role) + '</small></h4><p>' + fmt(P.desc) + (G.st.people[k].length ? '<br><span class="dim">・' + G.st.people[k].map(esc).join('<br>・') + '</span>' : '') + '</p>'));
          });
        } else {
          var tl = G.st.timeline.slice().sort(function (a, b) { return a.t < b.t ? -1 : a.t > b.t ? 1 : 0; });
          if (!tl.length) body.appendChild(card('<p class="dim">まだ何もない</p>'));
          var h = '<table class="tl">'; tl.forEach(function (e) { h += '<tr><th>' + esc(e.t) + '</th><td>' + fmt(e.text) + '</td></tr>'; }); h += '</table>';
          if (tl.length) body.appendChild(card(h));
        }
      }, pick ? function (f) { var b = document.createElement('button'); b.className = 'btn'; b.textContent = 'やめる'; b.onclick = function () { closeModal(null); }; f.appendChild(b); } : null);
      if (!pick) setTimeout(function () { G.st.newClues = {}; setMode(); }, 60);
    });
  }

  // big map: tap a room to walk there. mode 'pick' returns a choice id
  G.mapModal = function (opts) {
    opts = opts || {};
    if (opts.mode === 'pick') return act('m', hash(opts.prompt || opts.title || ''), function () { return mapLive(opts); });
    return mapLive(opts);
  };
  function mapLive(opts) {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      openModal(opts.title || '校舎の地図', null, function (body) {
        if (opts.prompt) body.appendChild(card('<p>' + fmt(opts.prompt) + '</p>', 'q'));
        var p = W.actors.nagi, pick = opts.mode === 'pick';
        function whoIn(area) { return Object.keys(W.actors).filter(function (id) { var a = W.actors[id]; return a.visible && a.area === area && id !== 'nagi' && !a.spec.lying && !a.spec.mob && G.CHARS[id]; }).map(function (id) { return G.CHARS[id].short || G.CHARS[id].name; }).join('・'); }
        // one building: x range, floors from the top
        function sheet(pre, X0, X1, floors, title) {
          var m = document.createElement('div'), span = X1 - X0; m.className = 'map';
          if (title) { var h = document.createElement('div'); h.className = 'maptitle'; h.textContent = title; body.appendChild(h); }
          floors.forEach(function (f) {
            var row = document.createElement('div'); row.className = 'floor' + (f === 3 ? ' roofrow' : '');
            row.innerHTML = '<span class="fl">' + (f === 3 ? 'R' : (f + 1) + 'F') + '</span>';
            function mk(label, x0, x1, cls, onpick, who, id) {
              var b = document.createElement('button'); b.className = 'cell ' + (cls || '');
              b.style.left = ((x0 - X0) / span * 100) + '%'; b.style.width = ((x1 - x0) / span * 100) + '%';
              b.innerHTML = '<span>' + esc(label) + '</span>' + (who ? '<i>' + esc(who) + '</i>' : '');
              if (opts.rooms) { b.disabled = opts.rooms.indexOf(id) < 0; b.onclick = function () { closeModal(id); }; }
              else if (onpick) b.onclick = onpick; else b.disabled = true;
              row.appendChild(b); return b;
            }
            function go(area, x, then) { return function () { closeModal(null); if (!G.goTo(area, x, then ? { then: then } : null)) G.toast(blockedMsg(area)); }; }
            if (f === 3) mk('屋上', 84, 572, 'out' + (p.area === 'roof' ? ' here' : ''), pick ? null : go('roof', 440), whoIn('roof'), 'roof');
            else {
              W.STAIRS.forEach(function (S) {
                if (S.pre !== pre) return; var c = S.toX, left = S.up < c;
                mk({ W: '西階段', E: '東階段', K: '階段', B: '裏階段' }[S.s], left ? c - 48 : c - 8, left ? c + 8 : c + 48, 'stairs' + (S.s === 'B' && !W.portalOpen(W.PORTALS.filter(function (q) { return q.id === 'B0'; })[0]) ? ' off' : ''), pick ? function () { closeModal(S.s); } : go(pre + f, c), '', S.s);
              });
              W.ROOMS.forEach(function (r) {
                if (r.f !== f || r.corr[0] !== pre) return;
                var ar = W.AREAS[r.id];
                mk(r.name, r.x0, r.x1, (r.locked ? 'locked ' : '') + (p.area === r.id ? 'here' : '') + (r.lit ? '' : ' dark'), pick ? null : r.locked ? go(r.corr, r.doors[0], function () { G.toast(r.lockMsg || '鍵がかかっている'); }) : go(r.id, Math.round((ar.x0 + ar.x1) / 2)), whoIn(r.id), r.id);
              });
              if (f === 0 && pre === 'k' && W.opt.only) mk('裏庭', 580, 708, 'out' + (p.area === 'yard' ? ' here' : ''), pick ? null : go('yard', 640), whoIn('yard'), 'yard');
              if (f === 0 && pre === 'c') {
                mk('中庭', 0, 76, 'out' + (p.area === 'out' ? ' here' : ''), pick ? null : go('out', 40), whoIn('out'), 'out');
                if (W.AREAS.yard) mk('裏庭', 580, 708, 'out' + (p.area === 'yard' ? ' here' : ''), pick ? null : go('yard', 640), whoIn('yard'), 'yard');
              }
            }
            var corr = W.AREAS[f === 3 ? 'roof' : pre + f];
            if (p.area === corr.id) { var dot = document.createElement('b'); dot.className = 'me'; dot.style.left = ((p.x - X0) / span * 100) + '%'; row.appendChild(dot); }
            m.appendChild(row);
          });
          body.appendChild(m);
        }
        var only = opts.only;
        if (W.opt.old && only !== 'c') sheet('k', W.opt.only ? 576 : 708, 1064, [1, 0], '旧校舎');
        if (only !== 'k' && !W.opt.only) sheet('c', 0, W.opt.yard ? 712 : 600, W.opt.roof ? [3, 2, 1, 0] : [2, 1, 0], W.opt.old ? '本校舎' : '');
        if (opts.mode !== 'pick') body.appendChild(card('<p class="dim">部屋をタップすると、そこまで歩きます。白い枠が今いる場所。</p>'));
      }, opts.mode === 'pick' ? function (f) { var b = document.createElement('button'); b.className = 'btn'; b.textContent = 'やめる'; b.onclick = function () { closeModal(null); }; f.appendChild(b); } : null);
    });
  }
  G.menu = function () {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      openModal('メニュー', null, function (body) {
        [{ t: '音：' + (SND.isOn() ? 'オン' : 'オフ'), f: function () { SND.setOn(!SND.isOn()); saveOpts(); closeModal(null); } },
        { t: '文字の速さ：' + (G.speed > 30 ? 'ゆっくり' : G.speed < 20 ? 'はやい' : 'ふつう'), f: function () { G.speed = G.speed > 30 ? 12 : G.speed < 20 ? 26 : 40; saveOpts(); closeModal(null); } },
        { t: 'これまでの文章を読み返す', f: function () { closeModal(null); HIST.open(); } },
        { t: 'セーブする', f: function () { closeModal(null); G.saveMenu(); } },
        { t: 'タイトルへ戻る（今の所から再開できます）', f: function () { closeModal(null); location.reload(); } },
        { t: 'このゲームについて', f: function () { G.about(); } }
        ].forEach(function (it) { var c = card('<h4><span>' + esc(it.t) + '</span></h4>', 'pick'); c.onclick = it.f; body.appendChild(c); });
        body.appendChild(card('<p>操作<br>・行きたい所をタップ：遠くても、別の階でも、そこまで歩きます<br>・押したまま指を動かす：その方へ歩き続けます<br>・人や物をタップ：近づいて話す／調べる<br>・キーボード：← → で歩く、↑ ↓ でドアや階段を通る、スペースで調べる・話す、M で地図、N で手帳<br><br>信用：推理を間違えると1つ減り、0になると推理のやり直し。<br>読まずに選んだ答えが違うと、2つ減る。推理をひとつ終えると、少し戻る。<br>ひらめき：困ったときのヒント。1話に3回。<br>セーブ：右上の「セーブ」で、好きな時に3つまで残せる。歩いているあいだと章の始めには、自動でも残る。どれもこの端末のこのブラウザの中だけに残り、サイトのデータを消すと消える。</p>'));
      });
    });
  };
  // ---- the save button: three places the player fills by hand, besides the automatic save
  function slotText(s) {
    var ep = epOf(s.ep), d = new Date(s.at), two = function (x) { return ('0' + x).slice(-2); };
    return { text: ep ? ep.no + '　' + ep.name : s.ep, tag: s.at ? (d.getMonth() + 1) + '/' + d.getDate() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) : '', desc: (s.title ? s.title + '　' : '') + s.time + '　手がかり' + s.clues };
  }
  G.slotText = slotText;
  G.saveMenu = function () {
    if (!rec || rp || !G.ep || !$('modal').classList.contains('hidden')) return;
    var arm = 0;
    openModal('セーブ', null, function (body) {
      body.appendChild(card('<p>いまの場面を、そのまま残します。タイトルの「セーブから再開」で、ここにもどれます。</p>'));
      G.slots().forEach(function (s, k) {
        var i = k + 1, t = s ? slotText(s) : null, c = card('', 'pick slotcard');
        function draw(ask) { c.innerHTML = '<h4><span>' + i + '．' + esc(t ? t.text : '（空き）') + '</span><small>' + esc(t ? t.tag : '') + '</small></h4><p>' + esc(ask ? 'もう一度タップすると、上書きします' : t ? t.desc : 'ここにセーブする') + '</p>'; c.classList.toggle('sel', !!ask); }
        draw(false); c._draw = draw;
        c.onclick = function () {
          if (s && arm !== i) { arm = i; Array.prototype.forEach.call(body.querySelectorAll('.slotcard'), function (o) { if (o !== c && o._draw) o._draw(false); }); draw(true); return; }
          var ok = G.writeSlot(i); closeModal(null); if (ok) SND.play('clue'); G.toast(ok ? 'セーブしました' : 'セーブできませんでした。ブラウザの設定で、保存が止められているようです');
        };
        body.appendChild(c);
      });
    });
  };
  $('save-btn').addEventListener('click', function () { SND.init(); G.saveMenu(); });
  // rights and credits; the name comes from js/meta.js
  G.copyright = function () { var m = window.KAGE_META || {}; return '© ' + (m.year || 2026) + ' ' + (m.author || '') + '. ' + (m.rights || 'All rights reserved.'); };
  (function () { var el = $('copyright'); if (el) el.textContent = G.copyright(); })();
  G.about = function () {
    openModal('このゲームについて', null, function (body) {
      body.appendChild(card('<h4><span>カゲオクリ ―札幌第四高校事件ノート―</span></h4><p>' + esc(G.copyright()) + '</p><p>このゲームの文章・絵・音・プログラムの無断転載、再配布、改変しての配布を禁止します。</p><p>ゲーム実況・配信・スクリーンショットの投稿は歓迎します。そのときは作品名を添えてください。</p><p>この物語はフィクションです。登場する人物・学校・団体・事件は、実在のものとは関係ありません。</p>'));
    });
  };
  $('menu-btn').addEventListener('click', function () { SND.init(); if ($('modal').classList.contains('hidden')) G.menu(); });

  // nav buttons
  Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
    b.addEventListener('click', function () {
      SND.init(); if (G.busy || !G.exploring) return;
      var t = b.getAttribute('data-nav'); W.halt(W.actors.nagi);
      if (t === 'note') G.runAction(function () { return G.notebook(); });
      if (t === 'map') G.runAction(function () { return G.mapModal(); });
      if (t === 'hint') G.runAction(G.useHint, 'hint');
      if (t === 'deduce') G.runAction(G.EP.deduce, 'deduce');
    });
  });

  // the talk menu every witness has: first the whole story once, then "ask again" or "show a clue"
  // shows: {clue id: what they say to it}, generic: what they say to anything else
  G.shows = {};
  G.talkMenu = function (meet, opt) {
    return function (id, talk, shows, generic) {
      G.shows[id] = shows || {};
      return async function () {
        meet(id);
        if (!G.flag('met_inv' + id)) { G.flag('met_inv' + id, true); await talk(); return; }
        for (;;) {
          var c = await G.choose(['話を聞く', '手がかりを見せる', 'やめる'], G.CHARS[id].name, id);
          if (c === 2) return;
          if (c === 0) { await talk(true); continue; }
          var pick = await G.notebook({ mode: 'pick', title: G.CHARS[id].name + 'に見せる' });
          if (!pick) continue;
          if (opt && opt.secret === pick) { await G.m(opt.line); continue; }
          if (shows && shows[pick]) { await shows[pick](); G.pic(null); }
          else await G.say(id, generic || '……それが、どうかしたの？');
        }
      };
    };
  };

  // ------------------------------------------------------------------ hints
  G.useHint = async function () {
    if (G.st.hints <= 0) { await G.m('……ひらめきは、もう使い切った。自分の頭で考えよう。'); return; }
    var h = G.hintFn ? G.hintFn() : null;
    if (!h) { await G.m('今は、ひらめきに頼るほどのことはなさそうだ。'); return; }
    var c = await G.choose(['ひらめきを使う（残り' + G.st.hints + '回）', 'やめておく'], '考えが行き詰まったら……');
    if (c) return;
    G.st.hints--; G.drawTrust(); SND.play('pick');
    await G.say(null, h, { label: 'ひらめき' });
  };

  // ------------------------------------------------------------------ explore loop
  var exploreResolve = null;
  G.explore = function () {
    G.exploring = true; setMode();
    var pr = new Promise(function (r) { exploreResolve = r; });
    if (rp && rp.trig) fire(); else { endReplay(); mark(); }
    return pr;
  };
  G.endExplore = function (v) { G.exploring = false; G.pic(null); W.halt(W.actors.nagi); setMode(); var r = exploreResolve; exploreResolve = null; if (r) r(v); };

  // ------------------------------------------------------------------ deduction
  function GameOver() { this.over = true; }
  G.damage = async function (who, line) {
    G.st.trust--; G.st.mistakes++; G.drawTrust();
    SND.play('wrong'); G.shake(); $('hud-trust').classList.remove('hit'); void $('hud-trust').offsetWidth; $('hud-trust').classList.add('hit');
    if (line) await G.say(who, line);
    if (G.st.trust <= 0) throw new GameOver();
  };
  // a wrong answer given faster than anyone could have read the clues is a wild guess: it costs one more, and Nagi says so
  async function miss(who, line, quick) {
    var wild = await act('q', '', function () { return Promise.resolve(quick ? 1 : 0); });
    if (wild && G.st.trust > 1) G.st.trust--;
    await G.damage(who, line);
    if (wild) await G.m('（……今のは、あてずっぽうだった。よけいに信用をなくしてしまう。手がかりを、ちゃんと読もう）');
  }
  G.miss = miss;
  function quickPick(t0, again) { return Date.now() - t0 < (again ? 1800 : 3000); }
  G.quickPick = quickPick;
  G.phase = async function (fn) {
    for (;;) {
      try { await fn(); if (G.st.trust < 5) { G.st.trust = Math.min(5, G.st.trust + 2); G.drawTrust(); G.toast('信用が少し戻った'); } return; } catch (e) {
        if (!e || !e.over) throw e;
        SND.play('sting'); await G.caption('信用を失った', 'TRY AGAIN', 1800);
        await G.m('……落ち着こう。もう一度、最初から考え直す。');
        G.st.trust = 5; G.drawTrust();
      }
    }
  };
  // spec.soft {id:line}: a near miss, answered without losing trust
  // one question. spec: {q, kind:'clue'|'choice'|'map', answer, options, hint, who, wrong, wrongFor:{id:line}}
  G.ask = async function (spec) {
    var tries = 0;
    for (;;) {
      var opts;
      if (spec.kind === 'choice') opts = spec.options.slice();
      else opts = [spec.kind === 'map' ? '地図で示す' : '手帳から選ぶ'];
      opts.push({ text: 'ひらめき（残り' + G.st.hints + '）', cls: 'sub' });
      var c = await G.choose(opts, spec.q);
      if (c === opts.length - 1) {
        if (G.st.hints <= 0) { await G.m('ひらめきは、もう残っていない。'); continue; }
        G.st.hints--; G.drawTrust(); SND.play('pick'); await G.say(null, spec.hint || '手帳をよく見直そう。', { label: 'ひらめき' }); continue;
      }
      var pick, t0 = Date.now();
      if (spec.kind === 'choice') pick = c;
      else if (spec.kind === 'map') { pick = await G.mapModal({ mode: 'pick', title: '地図で示す', prompt: spec.q }); if (pick == null) continue; }
      else { pick = await G.notebook({ mode: 'pick', prompt: spec.q, only: spec.pool }); if (pick == null) continue; }
      var ans = [].concat(spec.answer);
      if (ans.indexOf(pick) >= 0) { SND.play('right'); return pick; }
      if (spec.soft && spec.soft[pick]) { await G.say(spec.who || 'm', spec.soft[pick]); continue; }
      var line = (spec.wrongFor && spec.wrongFor[pick]) || spec.wrong || 'それでは説明がつかない。';
      await miss(spec.who || 'm', line, spec.kind !== 'choice' && quickPick(t0, tries++));
    }
  };
  // testimony: statements[{text, press, answer:[clue ids]}]
  G.testimony = async function (spec) {
    var i = 0, tries = 0;
    await G.caption(spec.title, '証言', 1500);
    for (;;) {
      var s = spec.statements[i];
      $('line').innerHTML = '';
      await G.say(spec.who, '「' + s.text + '」', { label: G.CHARS[spec.who].name + '　証言 ' + (i + 1) + '/' + spec.statements.length });
      var c = await G.choose([{ text: 'ゆさぶる（くわしく聞く）' }, { text: 'つきつける（手がかりを見せる）' }, { text: '次の証言 ▶', cls: 'sub' }, { text: 'ひらめき（残り' + G.st.hints + '）', cls: 'sub' }]);
      if (c === 0) { if (s.press) await s.press(); else await G.say(spec.who, '……それ以上、言うことはない。'); continue; }
      if (c === 2) { i = (i + 1) % spec.statements.length; continue; }
      if (c === 3) {
        if (G.st.hints <= 0) { await G.m('ひらめきは、もう残っていない。'); continue; }
        G.st.hints--; G.drawTrust(); SND.play('pick'); await G.say(null, spec.hint, { label: 'ひらめき' }); continue;
      }
      var t0 = Date.now(), pick = await G.notebook({ mode: 'pick', prompt: '「' + s.text + '」', only: spec.pool });
      if (pick == null) continue;
      if (s.answer && s.answer.indexOf(pick) >= 0) { SND.play('right'); G.flash(); G.shake(); return { i: i, clue: pick }; }
      if (spec.soft && spec.soft[pick] && (!spec.softAt || spec.softAt.indexOf(i) >= 0)) { await G.say(spec.who, spec.soft[pick]); continue; }
      await miss(spec.who, (spec.wrongFor && spec.wrongFor[pick]) || spec.wrong || 'それが何だと言うんだ？', quickPick(t0, tries++));
    }
  };
  G.GameOver = GameOver;

  // ------------------------------------------------------------------ episodes, title, main loop
  // each ep*.js calls G.episode(id, {no, name, ask}, load); load() sets up the cast, clues, spots and hooks and returns {CH, first, title}
  G.EPS = []; G.ep = null;
  function epOf(id) { return G.EPS.filter(function (e) { return e.id === id; })[0]; }
  G.episode = function (id, meta, load) { G.EPS.push({ id: id, no: meta.no, name: meta.name, load: load }); };
  G.loadEp = function (id) {
    Object.keys(W.actors).forEach(function (k) { delete W.actors[k]; });
    Object.keys(W.state).forEach(function (k) { delete W.state[k]; });
    Object.keys(W.hooks).forEach(function (k) { W.hooks[k] = null; });
    W.overlay = null; W.light = null; W.film = null; W.picFn = null; G.tapPic = null; W.resetMap(); G.deduceReady = null; G.hintFn = null; G.CHNAME = {}; G.shows = {}; G.pic(null); SND.tension(false);
    G.exploring = false; G.busy = 0; exploreResolve = null; rec = null; rp = null; later = null; lastArea = null;
    return epOf(id).run = epOf(id).load();
  };
  function hud(on) { HIST.show(on); ['save-btn', 'menu-btn'].forEach(function (k) { $(k).classList.toggle('hidden', !on); }); }
  async function title() {
    HIST.off(); G.ep = null; G.st = G.newState(); var R = G.loadEp(G.EPS[0].id); hud(false);
    ['actbar', 'objective', 'hud-trust', 'caption'].forEach(function (k) { $(k).classList.add('hidden'); }); G.hideTip(); hideChoices();
    $('hud-time').textContent = '';
    R.title(); W.follow(null); W.cam.x = 0; W.cam.y = 120;
    var pan = setInterval(function () { W.cam.tx = (W.cam.tx == null ? 0 : W.cam.tx) + 0.35; if (W.cam.tx > 420) W.cam.tx = 0; W.cam.ty = 120; }, 30);
    $('title').classList.remove('hidden');
    var LEAD = '雨の降る、文化祭前夜の校舎。<br><span class="dim">音が出ます。タップで進みます。</span>';
    function lead(t) { $('dialog').className = 'narr'; showFace(null); $('speaker').textContent = ''; $('line').innerHTML = t || LEAD; $('next').className = ''; }
    lead();
    // first visit in a browser: suggest adding the game to the home screen (once)
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone || window.Capacitor;
    if (!standalone && !get('kageokuri.homehint') && put('kageokuri.homehint', '1')) {
      await G.say(null, '【ホーム画面に追加】すると、全画面で遊べて、セーブも消えにくくなります。\niPhone：Safariの共有ボタン →「ホーム画面に追加」\nAndroid：Chromeのメニュー（︙）→「ホーム画面に追加」', { label: 'はじめに', instant: true });
      lead();
    }
    var out = null;
    while (!out) {
      var autos = G.EPS.map(function (e) { return G.autoSave(e.id); }), best = null, items = [];
      autos.forEach(function (s) { if (s && (!best || s.at > best.at)) best = s; });
      if (best) items.push({ text: 'つづきから', tag: epOf(best.ep).no + '　' + best.time, go: { save: best } });
      G.EPS.forEach(function (e, i) { 
        if (!G.isOpen(i)) items.push({ text: e.no + '　' + e.name, tag: G.EPS[i - 1].no + 'をクリアすると開く', locked: 1 });
        else items.push({ text: e.no + '　' + e.name, tag: G.cleared(e.id) ? 'クリア' : autos[i] ? '途中' : '', ep: i });
      });
      if (HIST.ends().length) items.push({ text: '見た結末', tag: HIST.ends().length + ' / 3', ends: 1, cls: 'sub' });
      if (G.slots().some(Boolean)) items.push({ text: 'セーブから再開', slots: 1, cls: 'sub' });
      var c = items[await chooseLive(items)];
      if (c.go) out = c.go;
      else if (c.ends) await HIST.showEnds();
      else if (c.slots) {
        lead('どのセーブから再開しますか？');
        var all = G.slots(), k = await chooseLive(all.map(function (s, i) { var t = s && slotText(s); return { text: (i + 1) + '．' + (t ? t.text : '（空き）'), tag: t ? s.time + '　' + t.tag : '' }; }).concat([{ text: 'もどる', cls: 'sub' }]));
        if (all[k]) out = { save: all[k] }; lead();
      } else {
        var e = G.EPS[c.ep];
        if (G.cleared(e.id)) out = await again(e, autos[c.ep], lead);
        else if (autos[c.ep]) {
          lead(e.no + '　' + e.name); var a = await chooseLive([{ text: 'つづきから', tag: autos[c.ep].time }, 'はじめから', { text: 'もどる', cls: 'sub' }]); lead();
          if (a === 0) out = { save: autos[c.ep] }; else if (a === 1) out = { ep: e.id };
        } else out = { ep: e.id };
      }
    }
    SND.init(); clearInterval(pan); $('title').classList.add('hidden'); W.cam.tx = W.cam.ty = null;
    return out;
  }
  // a finished episode: from the first line, from a fork, or only to read. Gives null for going back
  async function again(e, saved, lead) {
    for (;;) {
      lead(esc(e.no + '「' + e.name + '」') + (saved ? '<br><span class="dim">途中の記録があります。はじめから、または分かれ道から遊ぶと、書きかわります。</span>' : ''));
      var list = [], go = [];
      if (saved) { list.push({ text: 'つづきから', tag: saved.time }); go.push({ save: saved }); }
      list.push('はじめから'); go.push({ ep: e.id });
      (FORKS[e.id] || []).forEach(function (f) { if (!G.forkRec(f.id)) return; list.push({ text: '分かれ道から　' + f.name, cls: 'fork', tag: HIST.seen(f.id).length >= f.ways ? 'どちらの道も見た' : 'まだ見ていない道があります' }); go.push({ fork: f.id }); });
      if (HIST.has(e.id)) { list.push({ text: '前に読んだ文章を読み返す', cls: 'sub' }); go.push('read'); }
      list.push({ text: 'もどる', cls: 'sub' }); go.push(null);
      var a = go[await chooseLive(list)];
      if (a === 'read') { await new Promise(function (r) { HIST.onclose = r; if (!HIST.open(e.id)) r(); }); continue; }
      lead(); return a && a.fork ? { save: G.forkRec(a.fork) } : a;
    }
  }
  // the forks of each episode. Here and not in the episodes, because the title page needs them before an episode is loaded
  var FORKS = G.FORKS = {
    ep1: [{ id: 'kg1', ch: 'c5x', name: 'みんなを美術室に集める前', ways: 2 }],
    ep2: [{ id: 'kg2', ch: 'c5x', name: '屋上へ行く前', ways: 2 }],
    ep3: [{ id: 'kgB', ch: 'c5r', name: '階段を上がる前の、見回り', ways: 2 }, { id: 'kg3', ch: 'c5x', name: '旧物置を出て、2階へ上がる前', ways: 2 }, { id: 'kgA', ch: 'c6x', name: 'テープの続きを、聞く前', ways: 2 }]
  };
  // returns the first chapter to run
  function openEp(o) {
    var id = o.save ? o.save.ep : o.ep, R = G.loadEp(id); G.ep = id; openRead(id); hud(true); $('line').textContent = '';
    if (!o.save) { G.clearSave(id); HIST.begin(id); G.st = G.newState(); G.st.flags.w = HIST.ways(); G._resume = null; G.drawTrust(); G.showTrust(false); G.objective(''); return R.first; }
    var s = o.save, st = JSON.parse(s.base); HIST.resume(id, st.hn, s.slot); st.hn = HIST.mark(); s.base = JSON.stringify(st); G.st = Object.assign(G.newState(), st); if (s.sheets) G.st.sheets = s.sheets;
    if (st.trustOn === undefined) st.trustOn = ['c1', 'c2', 'c3'].indexOf(st.chapter) < 0 || st.mistakes > 0;
    G._resume = st.pos || null; G.drawTrust(); G.showTrust(st.trustOn); G.setTime(st.time); G.objective(st.obj);
    if (s.trig || s.log.length) { rp = { base: s.base, trig: s.trig, log: s.log, i: 0 }; SND.hush = true; $('app').classList.add('loading'); }
    return st.chapter;
  }
  G.run = async function (id, ch) {
    var R = epOf(id).run;
    while (ch) {
      G.st.chapter = ch; W.follow('nagi');
      // a saved chapter opening is played again from the state at its start
      if (rp) rec = { base: rp.base, trig: rp.trig, log: [] };
      else if (G._resume) rec = { base: JSON.stringify(G.st), trig: null, log: [] };
      else { HIST.head((G.CHNAME || {})[ch]); mark(); if (ch === R.first) { G.st.pos = null; rec.base = JSON.stringify(G.st); auto(); } }
      if (!rp || !rp.trig) (FORKS[id] || []).forEach(function (f) { if (f.ch === ch) HIST.keep(f.id, JSON.stringify({ v: 2, ep: id, time: G.st.time, ch: ch, title: (G.CHNAME || {})[ch] || '', clues: G.st.clues.length, at: 0, base: rec.base, trig: null, log: [], sheets: G.st.sheets })); });
      ch = await R.CH[ch](); G._resume = null; if (ch && ch.end) { HIST.off(); return ch; }
    }
    HIST.off(); G.markCleared(id); G.clearSave(id);
  };
  G.boot = async function () {
    var o = await title();
    for (;;) {
      var ch = openEp(o), id = G.ep; SND.ambient(!W.state.clear);
      var end = await G.run(id, ch); if (end) { G.busy = 1; rec = null; G.ep = null; o = end.next ? { save: end.next } : await title(); continue; }
      var i = G.EPS.indexOf(epOf(id)), nx = G.EPS[i + 1]; G.busy = 1; rec = null; G.ep = null;
      if (nx && await chooseLive([nx.no + '「' + nx.name + '」へ進む', { text: 'タイトルへ', cls: 'sub' }]) === 0) { o = G.autoSave(nx.id) ? { save: G.autoSave(nx.id) } : { ep: nx.id }; continue; }
      o = await title();
    }
  };
})();
