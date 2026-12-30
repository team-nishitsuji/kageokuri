/* カゲオクリ 第1話「影絵の時刻」 */
G.episode('ep1', { no: '第1話', name: '影絵の時刻' }, function () {
  'use strict';
  var A = W.actors, ST = W.state, ROOM = W.ROOM;
  var say = G.say, m = G.m, n = G.n;
  function F(k, v) { return G.flag(k, v); }
  function chap() { return G.st.chapter; }
  function inCh() { var l = [].slice.call(arguments); return function () { return l.indexOf(chap()) >= 0; }; }

  // ------------------------------------------------------------------ cast
  G.CHARS = {
    nagi: { name: '日野ナギ', short: 'ナギ' },
    mashiba: { name: '村上先生', short: '村上先生', low: true },
    asahina: { name: '佐藤先輩', short: '佐藤先輩', low: true },
    kanae: { name: '渡辺カナエ', short: '渡辺' },
    kurobe: { name: '黒部さん', short: '黒部さん', low: true },
    miyamori: { name: '三浦先生', short: '三浦先生' },
    haru: { name: '小川ハル', short: 'ハル' },
    police: { name: '電話の声', short: '警察' }
  };
  W.addActor('nagi', { leg: 6, torso: 8, w: 6, girl: 1, hair: 'bob', acc: ['scarf'], top: 2, bottom: 1, d2: { L: 18, T: 13, sw: 9, style: 'bob', top: 2, bottom: 3, collar: 1, ribbon: 11 } });
  W.addActor('mashiba', { leg: 8, torso: 9, w: 8, hair: 'slick', acc: ['glasses'], heel: true, top: 1, bottom: 1, tie: 1, d2: { adult: 1, L: 22, T: 16, sw: 11, style: 'slick', top: 1, bottom: 1, vneck: 1, tie: 1 } });
  W.addActor('asahina', { leg: 8, torso: 9, w: 5, hair: 'messy', acc: ['band'], top: 7, bottom: 3, d2: { L: 23, T: 15, sw: 10, style: 'messy', top: 10, bottom: 2, vneck: 1 } });
  W.addActor('kanae', { leg: 6, torso: 8, w: 6, girl: 1, hair: 'pony', top: 8, bottom: 2, collar: 1, d2: { L: 18, T: 13, sw: 9, style: 'pony', top: 2, bottom: 3, collar: 1, ribbon: 1, apron: 1 } });
  W.addActor('kurobe', { leg: 7, torso: 8, w: 7, hair: 'cap', acc: ['mop'], stoop: 1, top: 6, bottom: 4, d2: { adult: 1, L: 20, T: 15, sw: 10, style: 'cap', top: 6, bottom: 4, boots: 1 } });
  W.addActor('miyamori', { leg: 7, torso: 8, w: 6, girl: 1, hair: 'bun', coat: 1, acc: ['cross'], top: 11, bottom: 4, d2: { adult: 1, L: 20, T: 14, sw: 9, style: 'bun', top: 11, bottom: 4, coat: 1, cross: 1, sock: 8, vneck: 1 } });
  W.addActor('haru', { leg: 5, torso: 7, w: 5, girl: 1, hair: 'twin', acc: ['camera', 'umbrella'], top: 3, bottom: 2, collar: 1, d2: { L: 16, T: 12, sw: 8, style: 'twin', top: 2, bottom: 3, collar: 1, ribbon: 6, sock: 1 } });
  A.nagi.speed = 78;

  G.PEOPLE = {
    nagi: { name: '日野ナギ', role: '2年・文化祭実行委員', desc: '私。白いマフラーは、去年の冬に保健室でもらった物。' },
    kiryu: { name: '山口和夫', role: '美術教師・美術部顧問', desc: '45歳。いつもベレー帽。気難しいが、絵には誠実な人。' },
    mashiba: { name: '村上健一', role: '数学教師・学年主任', desc: '文化祭の担当教員で、実行委員の顧問。面倒見がいい。' },
    asahina: { name: '佐藤レン', role: '3年・演劇部部長', desc: '文化祭で影絵劇「影送りの王」を上演する。' },
    kanae: { name: '渡辺カナエ', role: '2年・美術部', desc: '私のクラスメイト。絵がうまい。今日は様子がおかしい。' },
    kurobe: { name: '黒部さん', role: '用務員', desc: '校舎の鍵と掃除の番人。口は悪いが親切。' },
    miyamori: { name: '三浦先生', role: '養護教諭', desc: '保健室の先生。白衣。' },
    haru: { name: '小川ハル', role: '1年・写真部', desc: 'ポラロイドを持ち歩く後輩。「夜の校舎」を撮っている。' }
  };

  G.CLUES = {
    m_1902: { name: '19時02分の美術室', cat: '記憶', desc: '音楽室へ行く途中、3階の美術室の前を通った。【明かりは消えていて、人の気配はなかった】。' },
    m_dark: { name: '真っ暗な準備室', cat: '記憶', desc: '19時24分、準備室の明かりは【消えていた】。電気は私がつけた。この部屋には【窓がない】から、外からはわからない。まだ誰にも話していない。' },
    c_bust: { name: '石膏像', cat: '物', desc: '山口先生の足元に転がっていた胸像。{p|紫の血}がついているのは顔ではなく、【台座の角】。' },
    c_shelf: { name: '棚の桟', cat: '物', desc: '棚板の手前に高さ3cmの【落下防止の桟】。ほこりに残った像の跡は、手前から10cmも奥。ひとりでに転がり落ちる場所ではない。' },
    c_noodle: { name: 'カップ麺', cat: '物', desc: '準備室の机の上。ふたにマジックで【18:40】。麺はのびきって冷たく、手つかず。' },
    c_sketch: { name: 'スケッチブック', cat: '物', desc: '一番上のページが破り取られている。下の紙に、鉛筆で書いた跡のへこみがある。' },
    c_photo: { name: 'ハルのポラロイド', cat: '物', desc: '19時08分と19時12分に中庭から撮った2枚。3階美術室の窓に、ベレー帽の男がパレットを掲げる影。2枚とも、指先まで【まったく同じ形】。' },
    c_cutout: { name: '影絵の「画家」', cat: '物', desc: '演劇部の影絵人形。ベレー帽にパレットを掲げた姿。人形の箱の【一番上】に入っていた。' },
    c_warm: { name: '温かいOHP', cat: '物', desc: '美術室の影絵用OHP。ランプの部分が【まだほんのり温かい】。' },
    c_timer: { name: 'コンセントタイマー', cat: '物', desc: '美術室の棚の裏。OHPのプラグが差してあった。5分きざみのピンのうち、【19:05〜19:15】のピンだけが押し下げてある。裏に「職員室」のシール。' },
    c_humid: { name: 'タイマーのない加湿器', cat: '物', desc: '職員室の加湿器。プラグが壁に【直接】差してある。床にはタイマーの形にほこりが抜けた跡。' },
    c_pencase: { name: '渡辺の筆箱', cat: '物', desc: '美術室の机の下に落ちていた。名前入り。中の絵筆の青い絵の具が、まだ少し湿っている。' },
    c_ledger: { name: '実行委員会の会計簿', cat: '物', desc: '「朱鷺印刷　文化祭ポスター【3000枚】　240,000円」。支払いの手続きをしたのは【村上先生】。' },
    t_kanae: { name: '渡辺の証言', cat: '証言', desc: '美術室で山口先生を待っていた。準備室から、カップ麺にお湯を注ぐ音とにおい。【そのすぐあと】、先生と【低い男の声】の言い争い。重い物が倒れる音がして、静かになった。しばらく動けず、西階段を駆け下りた。【時刻は覚えていない】。' },
    t_posters: { name: 'ポスターの枚数（渡辺）', cat: '証言', desc: '美術部に届いた文化祭ポスターは【300枚】だけ。山口先生は「数がおかしい」と調べていた。' },
    t_asahina: { name: '佐藤先輩の証言', cat: '証言', desc: '影絵の練習を終えて、OHPを消し、カーテンを閉めた。「画家」は上演から外したので【箱の一番下】へ。東階段で1階へ下り、そのあと指を切って保健室へ。' },
    t_miyamori: { name: '三浦先生の証言', cat: '証言', desc: '保健室の【来室簿】に「18:44　佐藤　切り傷」「18:50　退室」。そのあと、【7時のチャイムが鳴る前】に、お茶をもらいに職員室へ行くと【誰もいなかった】。加湿器はタイマーなしで差してあった。' },
    t_kurobe: { name: '黒部さんの証言', cat: '証言', desc: '日が暮れてから、ずっと東階段をモップがけ。バケツの水を三回替えた。通ったのは佐藤くんだけ。ほかの者には【西階段を使え】と言ってあった。' },
    t_haru: { name: 'ハルの証言', cat: '証言', desc: '西階段のとなりの暗室で現像していた。まず、上履きが駆け下りる音。そのあと【革靴】の音が、【下りて、上って、また下りた】。何時かは覚えていない。\n暗室の壁のメモ：18:45 現像／18:53 定着／18:58 水洗い。革靴が上ったのは定着のあいだ、二度目に下りたのは水洗いを始めたころ。' },
    t_mashiba: { name: '村上先生の証言', cat: '証言', desc: '18:30から19:20まで、【ずっと職員室】にいた。19:10の校内放送は自分がした。' }
  };

  // two clues gain a second line once someone has explained them
  var NOODLE2 = G.CLUES.c_noodle.desc + '\n山口先生は、ふたにお湯を入れた時刻を書き、【3分きっかり】に食べる人だった（渡辺）。';
  var CUTOUT2 = G.CLUES.c_cutout.desc + '\n佐藤先輩は、上演から外して【一番下】にしまったと言っている。';

  // ------------------------------------------------------------------ helpers
  function clampX(area, x) { var ar = W.AREAS[area]; return Math.max(ar.x0, Math.min(ar.x1, x)); }
  function stop() { W.halt(A.nagi); }
  // pause the walk for a short scene, then carry on to where the player was heading
  function interlude(fn) {
    var p = A.nagi, path = p.path, cb = p.onArrive; p.path = []; p.onArrive = null;
    G.runAction(async function () { await fn(); if (G.exploring && !p.path.length) { p.path = path; p.onArrive = cb; } });
  }
  function sign(id) {
    F('sign_' + id, true);
    var c = ['asahina', 'kanae', 'haru'].filter(function (k) { return F('sign_' + k); }).length;
    SND.play('pick'); G.toast('残留届にサイン（' + c + '/3）'); G.save();
    return c;
  }
  function signObjective() {
    var left = [], names = { asahina: '佐藤先輩（1F倉庫）', kanae: '渡辺（2F 2年B組）', haru: 'ハル（中庭）' };
    ['asahina', 'kanae', 'haru'].forEach(function (k) { if (!F('sign_' + k)) left.push(names[k]); });
    G.objective(left.length ? '残っている生徒からサインをもらう：' + left.join('、') : '3階の美術準備室にいる山口先生に、最終下校を伝える');
  }
  function shoe(id) {
    var s = { mashiba: '足元：革靴（歩くとコツコツ鳴る）', asahina: '足元：上履き', kanae: '足元：上履き', kurobe: '足元：長靴（ゴム）', miyamori: '足元：ナースサンダル（音がしない）', haru: '足元：校舎では上履き、外では長靴' }[id];
    G.person(id, s);
  }
  function meet(id) { G.person(id); shoe(id); }
  var menu = G.talkMenu(meet, { secret: 'm_dark', line: '……これは、まだ誰にも話さないでおこう。私だけが知っていることだ。' });

  // ------------------------------------------------------------------ gates
  function block3F() { return chap() === 'c1' && F('left3F') || chap() === 'c2' && !F('signsDone'); }
  W.hooks.portal = function (p) {
    if (p.stair === 'E') return false;
    if (p.id === 'W1' && block3F()) return false;
    if (p.kind === 'exit' && chap() === 'c1' && !F('delivered')) return false;
    return true;
  };
  W.hooks.blocked = function (area) {
    var ar = W.AREAS[area];
    if (ar && ar.f === 2 && block3F()) return chap() === 'c1' ? '先に譜面台を届けないと' : '先に生徒のサインを集めよう';
    if (area === 'out' && chap() === 'c1') return '外は大雨。今は用がない';
    return 'そこへは行けない';
  };
  W.hooks.roomDraw = function (r, P, lit, B) {
    if (r.id === 'bijutsu' && !G.has('c_pencase') && chap() !== 'c1') { W.R(206, B - 13, 5, 2, P(9)); W.R(207, B - 14, 3, 1, P(7)); }
    if (r.id === 'iinkai') { W.R(200, B - 24, 9, 2, P(10)); }
  };
  W.overlay = function () {
    if (A.kurobe.visible && A.kurobe.area === 'c0' && A.kurobe.x > 500) { W.R(552, 287, 7, 10, W.GR[9]); W.R(554, 289, 3, 1, W.GR[3]); W.R(554, 292, 3, 1, W.GR[3]); W.R(553, 297, 1, 2, W.GR[6]); W.R(557, 297, 1, 2, W.GR[6]); }
    if (ST.police) { var on = Math.floor(W.t * 4) % 2; W.R(0, 290, 78, 10, on ? 'rgba(228,228,233,0.18)' : 'rgba(0,0,0,0)'); }
  };

  // ------------------------------------------------------------------ spots
  var SP = [];
  function spot(o) { SP.push(o); }
  // c1 / c2
  spot({ id: 'stands', area: 'ongaku', x: 392, h: 16, label: '譜面台', when: function () { return chap() === 'c1' && !F('stands'); }, use: async function () {
    ST.standsTaken = true; F('stands', true); SND.play('pick'); G.setTime('19:03');
    await m('譜面台を2つ、借りていこう。');
    G.objective('譜面台を、1階の倉庫にいる佐藤先輩に届ける');
  } });
  spot({ id: 'piano', area: 'ongaku', x: 340, h: 18, label: 'ピアノ', when: inCh('c1', 'c4', 'c5'), use: async function () {
    await m('ふたは閉まっている。夜の音楽室のピアノって、どうしてこんなに大きく見えるんだろう。');
  } });
  spot({ id: 'portraits', area: 'ongaku', x: 350, y: 246, h: 14, w: 60, label: '肖像画', when: inCh('c1', 'c4', 'c5'), use: async function () {
    await m('作曲家の肖像画。暗い中だと、みんなこっちを見ている気がする。……見てない、見てない。');
  } });
  spot({ id: 'ghosts', area: 'r2c', x: 420, h: 30, label: 'お化け屋敷', when: function () { return true; }, use: async function () {
    await m('2年C組のお化け屋敷。紙の幽霊が、すきま風でゆらゆらしている。明日はここに行列ができる……はずだった。');
  } });
  spot({ id: 'banner', area: 'iinkai', x: 222, y: 220 - 58, h: 8, w: 30, label: '横断幕', when: inCh('c1', 'c2'), use: async function () {
    await m('「第31回 文化祭」。私が三日かけて塗った横断幕。明日は晴れてほしい。');
  } });
  spot({ id: 'mic', area: 'housou', x: 296, h: 14, label: '放送機材', when: function () { return chap() !== 'c1'; }, use: async function () {
    await m('職員室のとなりの放送室。マイクのスイッチを入れれば、校舎じゅうに声が届く。');
    if (chap() === 'c4' || chap() === 'c5') await m('19時10分の放送。あの声は、たしかに村上先生だった。');
  } });
  // c3 + scene
  spot({ id: 'phone', area: 'shokuin', x: 237, y: 280, h: 6, label: '黒電話', when: function () { return chap() === 'c3' && !F('called'); }, use: async function () {
    SND.play('dial'); await G.wait(800); SND.play('ring'); await G.wait(900);
    await say('police', 'はい、110番です。事件ですか、事故ですか。', { label: '電話の声' });
    await say('nagi', '札幌第四高校です。先生が……山口先生が、美術準備室で倒れて、血が……息をしていません。');
    await say('police', 'すぐ向かいます。ただ、この大雨で川の橋が通行止めでして……迂回して、40分ほどかかります。', { label: '電話の声' });
    await say('police', '現場には手を触れないように。救急も一緒に向かわせます。', { label: '電話の声' });
    G.setTime('19:27'); F('called', true); W.place('mashiba', 'c2', 322, -1);
    await m('受話器を置いても、指が離れなかった。電話の線の向こうにだけ、いつもの夜がある気がした。');
    await m('40分。……3階に戻ろう。');
    G.objective('3階の美術準備室に戻る');
  } });
  spot({ id: 'body', area: 'junbi', x: 274, h: 8, w: 24, label: '山口先生', when: function () { return ST.body; }, use: async function () {
    await m('山口先生。うつ伏せに倒れて、頭のまわりに{p|紫がかった血}が広がっている。');
    await m('いつものベレー帽が、少しずれていた。足元は、絵の具だらけのスニーカー。……手は、もう冷たい。');
    G.person('kiryu', '足元：絵の具だらけのスニーカー');
  } });
  spot({ id: 'bust', area: 'junbi', x: 299, h: 8, label: '石膏像', when: function () { return ST.body; }, use: async function () {
    G.pic('bust');
    await m('先生の足元に転がった石膏の胸像。……{p|血}は、像の顔じゃない。台座の角についている。');
    if (!G.has('c_bust')) G.clue('c_bust');
  } });
  spot({ id: 'shelf', area: 'junbi', x: 268, y: 280 - 160 + 20, h: 54, w: 20, label: '棚', when: function () { return ST.body; }, use: async function () {
    await m('石膏像が並ぶ棚。三段目だけ、ひとつ分あいている。');
    G.pic('shelf');
    await m('棚板の手前には、高さ3センチの落下防止の桟。ほこりに残った像の跡は、手前から10センチも奥だ。');
    await m('揺れもないのに、ここから像が転がり落ちる？ ……ありえない。');
    if (!G.has('c_shelf')) G.clue('c_shelf');
  } });
  spot({ id: 'noodle', area: 'junbi', x: 294, y: 140 - 21, h: 6, w: 6, label: 'カップ麺', when: function () { return ST.body; }, use: async function () {
    await m('机の上のカップ麺。ふたにマジックで「18:40」と書いてある。');
    await m('割り箸がふたの上に乗ったまま。麺はのびきって、すっかり冷たい。手をつけた跡はない。');
    if (!G.has('c_noodle')) { G.clue('c_noodle', F('noodleQuirk') ? NOODLE2 : null); G.tl('18:40', 'カップ麺にお湯（ふたの書き込み）'); }
  } });
  spot({ id: 'sketch', area: 'junbi', x: 304, y: 140 - 21, h: 5, w: 8, label: 'スケッチブック', when: function () { return ST.body; }, use: async function () {
    if (F('rubbed')) { G.pic('sketch'); await m('こすり出した文字。「18:45　M　印刷代　3000→300？」'); return; }
    await m('先生のスケッチブック。一番上のページが破り取られている。');
    await m('……下の紙に、鉛筆で強く書いた跡がへこんで残っている。');
    if (!G.has('c_sketch')) G.clue('c_sketch');
    var c = await G.choose(['鉛筆で、へこみをこすってみる', 'やめておく']);
    if (c) return;
    SND.play('page'); await G.wait(500); G.pic('sketch');
    await m('鉛筆の粉の中に、白く文字が浮かび上がった。');
    await n('「18:45　M　印刷代　3000→300？」', { label: 'こすり出した文字' });
    await m('18時45分に、「M」と、印刷代の話をする約束。……Mって、誰？');
    F('rubbed', true); G.clue('c_sketch', '一番上のページが破り取られていた。下の紙をこすり出すと「【18:45　M　印刷代　3000→300？】」。');
    G.tl('18:45', '山口先生が「M」と印刷代の件で会う約束（スケッチブック）');
  } });
  // c4/c5 investigation
  var inv = inCh('c4', 'c5');
  spot({ id: 'ohp', area: 'bijutsu', x: 178, h: 20, label: 'OHP', when: inv, use: async function () {
    await m('演劇部の影絵に使うOHP。ガラス台に光を当てて、上に置いた人形の影をスクリーンに映す機械だ。');
    await m('……ランプのあたりに手をかざすと、ほんのり温かい。');
    if (!G.has('c_warm')) { G.clue('c_warm'); }
    await m('電源コードが、床を這って棚の裏へ伸びている。');
    F('cord', true);
  } });
  spot({ id: 'timer', area: 'bijutsu', x: 232, y: 140 - 44, h: 26, w: 22, label: '棚の裏', when: function () { return inv() && F('cord'); }, use: async function () {
    if (G.has('c_timer')) { G.pic('timer'); await m('19時05分から19時15分。その10分だけ、OHPに電気が流れる仕掛けだ。'); return; }
    await m('棚の裏のコンセント。OHPのプラグは、壁じゃなく、白い箱に差さっていた。');
    G.pic('timer');
    await m('コンセントタイマー。ダイヤルのまわりに5分きざみのピン。19時05分から19時15分の所だけ、押し下げてある。');
    await m('裏返すと「職員室」のシール。……学校の備品だ。');
    G.clue('c_timer'); G.tl('19:05', 'OHPのタイマーが入る（19:15に切れる）');
  } });
  spot({ id: 'box', area: 'bijutsu', x: 196, h: 12, label: '人形の箱', when: inv, use: async function () {
    G.pic('cutout');
    await m('演劇部の影絵人形の箱。王さま、旅人、カラス……一番上に入っていたのは、ベレー帽にパレットを掲げた「画家」。');
    G.clue('c_cutout', G.has('t_asahina') ? CUTOUT2 : null);
    if (G.has('t_asahina')) await m('佐藤先輩は、「画家」は一番下にしまったと言っていた。……誰かが出して、戻した？');
  } });
  spot({ id: 'curtain', area: 'bijutsu', x: 175, y: 140 - 28, h: 40, w: 60, label: 'カーテン', when: inv, use: async function () {
    await m('窓をおおう白いカーテン。影絵のときはこれがスクリーンになる。外から見れば、影が窓に浮かんで見えるはずだ。');
  } });
  spot({ id: 'pencase', area: 'bijutsu', x: 208, h: 4, w: 8, label: '筆箱', when: function () { return inv() && !G.has('c_pencase'); }, use: async function () {
    await m('机の下に筆箱。「渡辺」と名前が書いてある。');
    await m('中の絵筆には青い絵の具。……まだ少し湿っている。ついさっきまで、ここで使っていた？');
    G.clue('c_pencase');
  } });
  spot({ id: 'humid', area: 'shokuin', x: 255, h: 14, label: '加湿器', when: inv, use: async function () {
    await m('職員室の加湿器。いつもはタイマーにつないで、夜は切れるようにしてあるはず……');
    await m('プラグが壁に直接差してある。床に、四角くほこりが抜けた跡。ここにあったタイマーが、なくなっている。');
    if (!G.has('c_humid')) G.clue('c_humid');
  } });
  spot({ id: 'mdesk', area: 'shokuin', x: 170, y: 280, h: 6, w: 16, label: '村上先生の机', when: inv, use: async function () {
    await m('村上先生の机。文化祭の書類が山になっている。……勝手には見られない。でも、会計簿の写しなら実行委員会室にある。');
  } });
  spot({ id: 'ledger', area: 'iinkai', x: 204, y: 220 - 21, h: 6, w: 10, label: '会計簿', when: inv, use: async function () {
    await m('実行委員会の会計簿。支出の欄を指でたどる。');
    await m('「朱鷺印刷　文化祭ポスター3000枚　240,000円」。支払い手続き、村上。');
    await m('3000枚？ 去年は300枚で、3万円もしなかったはずだ。');
    if (!G.has('c_ledger')) G.clue('c_ledger');
  } });
  spot({ id: 'painting', area: 'r2b', x: 304, h: 24, w: 30, label: '布をかけた絵', when: inv, use: async function () {
    await m('渡辺さんの絵。布がかかっていて見えない。今日、山口先生と、この絵のことでもめていたらしい。');
  } });
  G.spots = SP;

  // ------------------------------------------------------------------ area events
  W.hooks.enter = function (area, prev) {
    var c = chap();
    if (area === 'out' || prev === 'out') SND.level(area === 'out' ? 'out' : 'in');
    if (c === 'c1') {
      if (area === 'c2' && !F('saw1902')) {
        F('saw1902', true); G.setTime('19:02');
        interlude(async function () {
          A.nagi.facing = -1;
          await m('3階。……美術室も、となりの準備室も真っ暗だ。');
          await m('山口先生、もう帰ったのかな。');
          await m('見回り表に「19:02　3階、消灯」と書く。見た時刻を書くのは、実行委員の決まりだ。'); G.clue('m_1902'); G.tl('19:02', '美術室も準備室も真っ暗だった（ナギが見た）');
        });
      }
      if (area === 'c1' && prev !== 'c0' && F('stands') && !F('left3F')) {
        F('left3F', true); G.setTime('19:04');
      }
      if (area === 'c0' && F('left3F') && !F('haruOut')) {
        F('haruOut', true); ST.ohpOn = true; G.setTime('19:06');
        W.place('haru', 'out', 40, 1); ST.darkroomUse = false;
      }
    }
    if (c === 'c2' && area === 'junbi' && !F('found')) { F('found', true); stop(); G.runAction(discovery); }
    if (c === 'c3' && area === 'junbi' && F('called') && !F('backScene')) {
      F('backScene', true); stop();
      G.runAction(async function () {
        A.mashiba.facing = 1;
        await say('mashiba', '日野、電話は通じたか。……そうか、40分か。私は廊下で見張っている。誰も入れないから、安心しなさい。');
        await say('mashiba', 'かわいそうに。棚の像が落ちて、頭に当たったんだろう。……ひどい事故だ。');
        await m('事故？ ……本当に？');
        G.objective('準備室を調べる。本当に事故なのか？');
      });
    }
  };

  async function discovery() {
    A.nagi.facing = 1;
    await m('準備室も真っ暗だ。……先生？');
    await m('入り口の電気のスイッチ……あった。');
    SND.play('switch'); await G.wait(300);
    ROOM.junbi.lit = true; ST.body = true; ST.bustFallen = true; G.setTime('19:24');
    SND.play('sting'); G.flash('purple'); G.shake();
    await G.wait(700);
    await m('…………え？');
    SND.play('scream');
    await say('nagi', 'き……山口先生！？', { shake: true });
    G.clue('m_dark'); G.tl('19:24', '準備室は真っ暗。電気をつけると、山口先生が倒れていた（ナギ）');
    G.endExplore();
  }

  // ------------------------------------------------------------------ setups
  function allLit() { ST.standsTaken = F('stands'); W.ROOMS.forEach(function (r) { r.lit = true; r.locked = false; }); ROOM.r3a.locked = true; ROOM.r3a.lit = false; ROOM.r3a.lockMsg = '3年A組は演劇部の衣装置き場。鍵がかかっている。'; }
  function hideAll() { Object.keys(A).forEach(function (k) { if (k !== 'nagi') W.hide(k); A[k].talk = null; A[k].fresh = false; }); }
  var SETUP = {
    c1: function () {
      allLit(); ROOM.bijutsu.lit = false; ROOM.junbi.lit = false;
      ST.darkroomUse = !F('haruOut'); ST.ohpOn = F('haruOut'); ST.standsTaken = F('stands'); ST.wetEast = true; ST.body = false; ST.bustFallen = ST.lyingUnseen = true;
      hideAll();
      W.place('kanae', 'r2b', 300, -1); W.place('mashiba', 'shokuin', 196, 1); W.place('miyamori', 'hoken', 360, -1); W.place('kurobe', 'c0', 540, -1);
      W.place('asahina', 'souko', 470, -1);
      if (F('haruOut')) W.place('haru', 'out', 40, 1); else W.place('haru', 'anshitsu', 166, 1);
      A.kanae.talk = async function () { meet('kanae'); await say('kanae', '……ナギ。ごめん、今ちょっと話しかけないで。'); await m('渡辺さん、ずっと布をかけた絵の前に立っている。'); };
      A.miyamori.talk = async function () { meet('miyamori'); await say('miyamori', 'あら日野さん、遅くまでご苦労さま。……そのマフラー、まだ使ってくれてるのね。'); await say('miyamori', '佐藤くんがさっき、人形を切っていて指を切ったのよ。演劇部は刃物の扱いが雑ね。'); };
      A.kurobe.talk = async function () { meet('kurobe'); await say('kurobe', '東の階段はモップかけたばっかりだ。滑るから、西を使いな。'); };
      A.mashiba.talk = async function () { meet('mashiba'); await say('mashiba', '日野、まだ残っていたのか。実行委員はえらいな。19時半には下校だぞ。'); await m('村上先生が椅子を引くと、革靴がコツ、と鳴った。'); };
      A.haru.talk = async function () { meet('haru'); await say('haru', '先輩！ 今から中庭で「夜の校舎」を撮るんです。雨の校舎、最高ですよ！'); };
      A.asahina.talk = async function () {
        meet('asahina');
        if (!F('stands')) { await say('asahina', '譜面台、3階の音楽室な。頼んだぞ、日野。'); return; }
        await deliver();
      };
      A.asahina.fresh = F('stands');
      W.place('nagi', 'iinkai', 220, -1);
    },
    c2: function () {
      allLit(); ROOM.bijutsu.lit = false; ROOM.junbi.lit = false; ST.wetEast = true; ST.body = false; ST.bustFallen = ST.lyingUnseen = true; ST.darkroomUse = false;
      ST.ohpOn = !F('signsDone');
      hideAll();
      W.place('kanae', 'r2b', 300, -1); W.place('miyamori', 'hoken', 360, -1); W.place('kurobe', 'c0', 540, -1);
      W.place('asahina', 'souko', 470, -1);
      if (F('sign_haru')) { W.place('haru', 'shokuin', 214, -1); W.place('mashiba', 'shokuin', 196, 1); }
      else { W.place('haru', 'out', 40, 1); W.place('mashiba', 'shokuin', 196, 1); }
      A.asahina.talk = async function () { await say('asahina', 'サインはしたぞ。片付けたら帰るって。……山口先生？ さあ。俺は避けられてるからな。'); };
      A.kanae.fresh = !F('sign_kanae'); A.haru.fresh = !F('sign_haru');
      A.kanae.talk = async function () {
        meet('kanae');
        if (F('sign_kanae')) { await say('kanae', '……帰るよ。片付けたら。'); return; }
        await say('nagi', '渡辺さん、19時半で最終下校だって。残留届にサインお願い。');
        await say('kanae', '……うん。');
        await m('ペンを持つ渡辺さんの手が、少し震えている。');
        await say('nagi', '山口先生、まだ準備室かな。声かけないと。');
        await say('kanae', '知らない。……今日は、会ってないから。');
        G.setTime(F('sign_haru') ? '19:16' : '19:12');
        var c = sign('kanae'); G.tl('19:15', '渡辺は2年B組でサイン（このころ）'); after(c);
      };
      A.haru.talk = async function () {
        meet('haru');
        if (F('sign_haru')) { await say('haru', '村上先生、写真ほめてくれました！'); return; }
        await say('haru', 'ナギ先輩！ 見てください、これ！ 撮れちゃいました！', { sfx: 'shutter' });
        G.setTime('19:13'); G.pic('photo');
        await m('ハルが差し出したのは2枚のポラロイド。余白に「19:08」「19:12」と書いてある。');
        await m('3階の美術室の窓。白いカーテンに、ベレー帽の男がパレットを掲げた影が浮かんでいる。');
        await say('haru', '山口先生ですよね、このベレー帽！ 夜の美術室で絵を描く先生のシルエット……「夜の校舎」シリーズの傑作です！');
        G.pic(null);
        await m('見上げると、窓の影はまだそこにあった。写真と同じ格好で、絵を描いている。');
        await m('……さっき、19時02分に通ったときは、美術室は真っ暗だったのに。先生、あのあと戻ってきたのかな。');
        G.tl('19:08', '美術室の窓に、ベレー帽の男の影（ハルの写真）'); G.tl('19:12', '美術室の窓に、同じ影（ハルの写真）');
        await say('nagi', 'ハル、19時半で最終下校。残留届にサインして。');
        await say('haru', 'はーい。あっ、村上先生にも見せてこよう！ 写真部の顧問がいないから、いつも見てもらってるんです。今夜ここで撮ることも、夕方に話してあったし。');
        var c = sign('haru'); G.tl('19:14', 'ハルが職員室で村上先生に写真を見せる');
        W.walk('haru', 'shokuin', 214).then(function () { A.haru.facing = -1; });
        after(c);
      };
      A.mashiba.talk = async function () {
        meet('mashiba');
        if (F('sign_haru') && !F('mtalk2')) {
          F('mtalk2', true);
          await say('mashiba', '日野、ご苦労。小川の写真、見たか？ 19時12分か。山口先生も熱心だな。');
          await say('mashiba', 'サインが集まったら、山口先生にも最終下校だと伝えてくれ。どうせ準備室にこもってるんだろう。');
          await m('村上先生が立ち上がると、革靴がコツ、と鳴った。');
          return;
        }
        await say('mashiba', '19時半には下校だ。急げよ、日野。');
      };
      A.miyamori.talk = async function () { meet('miyamori'); await say('miyamori', '最終下校ね。私は戸締りがあるから、もう少しいるわ。'); };
      A.kurobe.talk = async function () { meet('kurobe'); await say('kurobe', '雨はやまんな。東は滑るぞ、西を使いな。'); };
    },
    c3: function () {
      ST.lyingUnseen = false;
      allLit(); ROOM.junbi.lit = true; ST.body = true; ST.bustFallen = true; ST.ohpOn = false; ST.wetEast = true;
      hideAll();
      if (F('called')) W.place('mashiba', 'c2', 322, -1); else W.place('mashiba', 'junbi', 304, -1);
      W.place('kurobe', 'c0', 96, 1);
      W.place('kanae', 'r2b', 300, -1); W.place('asahina', 'souko', 470, -1); W.place('miyamori', 'hoken', 360, -1);
      W.place('haru', 'anshitsu', 166, 1); ST.darkroomUse = true;
      A.mashiba.talk = async function () {
        if (!F('called')) { await say('mashiba', '日野、早く職員室の電話で110番を。私はここにいる。'); return; }
        if (!['c_bust', 'c_shelf', 'c_noodle'].every(G.has)) { await say('mashiba', '……事故だよ、日野。像が落ちたんだ。'); await m('本当に？ 像と、棚と、机の上。準備室をよく見てみよう。'); return; }
        await deduceA();
      };
      A.kurobe.talk = async function () { await say('kurobe', 'わしは昇降口で警察を待つ。……山口先生、気の毒にな。'); };
      ['kanae', 'asahina', 'miyamori', 'haru'].forEach(function (k) { A[k].talk = async function () { await m('今は、先生のことを伝えるより先に、やることがある。'); }; });
    },
    c4: function () { invSetup(); },
    c5: function () { invSetup(); }
  };

  async function deliver() {
    await say('asahina', 'おっ、譜面台！ 助かった、日野。ナレーションの台本を立てるのにちょうどいい。');
    await say('nagi', '影絵の練習、終わったんですか？');
    await say('asahina', 'ああ、暗くなってすぐ切り上げた。美術室のOHPもちゃんと消してきたぞ。');
    await say('asahina', '……「画家」の人形は結局お蔵入りだ。ベレー帽にパレット、山口先生にそっくりだって本人に怒られてさ。箱の一番下に封印した。');
    await m('佐藤先輩の指に、白いばんそうこう。');
    await say('asahina', 'ああこれ？ 人形を切ってて、カッターでな。思ったより血が出て、保健室に駆け込んだ。三浦先生に笑われたよ。');
    F('delivered', true); G.person('asahina', '影絵の練習のあと、OHPを消した（本人）'); G.person('asahina', '指を切って保健室へ（本人）');
    // the 19:10 broadcast
    stop();
    await W.walk('mashiba', 'housou', 290); A.mashiba.facing = 1; ST.onair = true;
    G.setTime('19:10'); SND.play('pinpon'); await G.wait(1400);
    W.lookAt(290, 280); await G.wait(500);
    await say('mashiba', '校内に残っている生徒に連絡します。最終下校は19時30分です。', { label: '校内放送（村上先生）' });
    await say('mashiba', '文化祭実行委員の日野は、残っている生徒の残留届にサインを集めて、職員室まで持ってくるように。以上。', { label: '校内放送（村上先生）' });
    SND.play('ponpin'); ST.onair = false; W.follow('nagi');
    G.tl('19:10', '村上先生の校内放送（放送室）');
    await say('asahina', 'ははっ、名指しだな。ほら、俺のサイン。');
    var c = sign('asahina');
    W.walk('mashiba', 'shokuin', 196);
    G.endExplore(c);
  }
  function after(c) {
    if (c >= 3 && !F('signsDone')) {
      F('signsDone', true); ST.ohpOn = false; G.setTime('19:20');
      G.runAction(async function () { await m('残っていた生徒は、これで3人ぜんぶ。残留届の一番下には「新聞部　18時30分、全員下校」。……もう誰もいないはずだ。');
        await m('あとは、美術部顧問の山口先生に声をかけないと。'); });
    }
    signObjective();
  }

  function invSetup() {
    allLit(); ROOM.junbi.lit = true; ST.body = true; ST.bustFallen = true; ST.ohpOn = false; ST.wetEast = true; ST.darkroomUse = true;
    hideAll();
    W.place('mashiba', 'shokuin', 196, 1); W.place('kurobe', 'c0', 96, 1);
    W.place('kanae', 'r2b', 300, -1); W.place('asahina', 'bijutsu', 169, 1); W.place('miyamori', 'hoken', 360, -1);
    W.place('haru', 'anshitsu', 166, 1);
    ['mashiba', 'kurobe', 'kanae', 'asahina', 'miyamori', 'haru'].forEach(function (k) { A[k].fresh = !F('met_inv' + k); });

    A.kanae.talk = menu('kanae', async function () {
      if (G.has('t_kanae')) { await say('kanae', '……あの、ドンって音。あれが、先生だったんだね。'); return; }
      await say('kanae', 'ナギ……先生、死んだって本当？');
      await say('nagi', '渡辺さん、今日はどこにいたの？');
      await say('kanae', '……ずっとここ、2年B組。美術室には行ってない。');
      await m('目を合わせてくれない。');
    }, {
      c_pencase: async function () {
        if (G.has('t_kanae')) { await say('kanae', 'それ、返して。……ありがと。'); return; }
        await say('nagi', 'これ、美術室の机の下にあった。絵の具、まだ乾いてないよ。');
        await say('kanae', '…………。');
        await say('kanae', 'ごめん。嘘ついた。……美術室で、先生を待ってた。絵のこと、もう一回話したくて。');
        await say('nagi', '何時ごろ？');
        await say('kanae', 'わからない。時計なんて、見てなかった。……でも、となりでポットのお湯を注ぐ音がして、ラーメンのにおいがしてきたの。先生、これから食べるんだなって。');
        await say('kanae', 'そしたら、すぐに声がした。先生と、低い男の人の声。言い争ってた。雨の音で、誰の声かはわからなかった。');
        await say('kanae', '……それから、ドンって、重い音がして。急に静かになって。怖くて、息もできなくて……気がついたら、西階段を走って下りてた。');
        await say('kanae', '言えなかった。今日、先生とけんかしてたから。疑われると思って……。');
        G.clue('t_kanae'); G.tl('18:40', 'このすぐあと、準備室で言い争う声と、重い物が倒れる音（渡辺。時刻は覚えていない）');
        await say('kanae', 'あと……先生、カップ麺のふたに、お湯を入れた時刻を書く人なの。3分きっかりに食べるって、いつも。');
        F('noodleQuirk', true); if (G.has('c_noodle')) G.clue('c_noodle', NOODLE2);
        await say('kanae', 'それと、先生、文化祭のポスターのことで怒ってた。美術部に届いたの、300枚だけなのに「数がおかしい、印刷所に聞く」って。');
        G.clue('t_posters');
        await G.mood('渡辺さんは、布をかけた絵を見つめている。', [
          ['「話してくれて、ありがとう」', ['kanae', '……ナギに嘘ついたの、いちばん、しんどかった。'], ['m', '渡辺さんの手から、やっと力が抜けた。']],
          ['「先生と、何てけんかしたの？」', ['kanae', '「もう、先生には見せません」って言ったの。……それが、最後になっちゃった。'], ['m', '私は、何も言えなかった。雨の音だけが、教室を埋めていた。']],
          ['黙って、筆箱を机に置く', ['kanae', '……青、乾いちゃったね。'], ['m', '渡辺さんは筆を一本ずつ、ゆっくり布でぬぐった。']]
        ]);
      },
      c_noodle: async function () { await say('kanae', 'この字、先生だ。お湯を入れた時刻だよ。3分きっかりに食べる人なのに……ひと口も、食べてないんだね。'); },
      c_photo: async function () { await say('kanae', 'これが先生……？ でもこれ、なんだか作り物みたい。'); },
      c_ledger: async function () { await say('kanae', '3000枚！？ 美術部に来たのは300枚だよ。'); if (!G.has('t_posters')) G.clue('t_posters'); }
    }, '……ごめん。わからない。');

    A.asahina.talk = menu('asahina', async function () {
      if (G.has('t_asahina')) { await say('asahina', '練習を終えて、東階段で下りて、指を切って保健室。「画家」は箱の一番下。何度聞かれても同じだ。……細かい時間？ 三浦先生のほうが、くわしいんじゃないか。'); return; }
      await say('asahina', '日野……先生のこと、聞いた。俺、OHPが気になって見に来たんだ。');
      await say('asahina', '練習を終えて、OHPを消して、カーテンを閉めた。……ここまでは、まちがいない。人形は箱へ。「画家」は外したから、一番下だ。');
      await say('asahina', 'それから東階段で1階に下りて、黒部さんに「滑るぞ」って怒られた。そのあと指を切って、保健室だ。何時かって？ 血が出てるときに、時計なんか見ないよ。');
      G.clue('t_asahina');
      if (G.has('c_cutout')) G.clue('c_cutout', CUTOUT2);
    }, {
      c_cutout: async function () { await say('asahina', '一番上に「画家」？ 俺は一番下に入れた。間違いない。誰かが出したんだ。'); G.clue('c_cutout', CUTOUT2); },
      c_photo: async function () { await say('asahina', 'おい、この影……ポーズが俺の「画家」とまったく同じだぞ。腕の角度まで。'); },
      c_warm: async function () { await say('asahina', '温かい？ ……おかしいな。消したのは、保健室に行くよりずっと前だぞ。とっくに冷えてるはずだ。'); },
      c_timer: async function () { await say('asahina', 'タイマー？ 演劇部のじゃない。俺たちはそんなもの使わない。'); }
    }, '……それと影絵に、何の関係が？');

    A.miyamori.talk = menu('miyamori', async function () {
      if (G.has('t_miyamori')) { await say('miyamori', '職員室には、誰もいなかった。7時のチャイムは、まだ鳴っていなかったわ。'); return; }
      await say('miyamori', '山口先生が……。信じられない。');
      await say('miyamori', '佐藤くんなら、来室簿に書いてあるわ。「18:44　佐藤　切り傷」。帰したのが「18:50」。……けがの子が来たら、必ず書くの。');
      await say('miyamori', 'そのあと、お茶をもらいに職員室へ行ったわ。何時……？ 来室簿を閉じて、手を洗って……7時のチャイムは、まだ鳴っていなかったと思う。');
      await say('miyamori', 'でも誰もいなかった。村上先生、お手洗いかしらって。……そういえば加湿器、タイマーなしで直接差してあったわね。');
      G.clue('t_miyamori'); G.tl('18:44', '佐藤が保健室で手当て（来室簿。18:50まで）'); G.tl('18:50', 'このあと、7時のチャイムより前、職員室は無人だった（三浦）');
    }, {
      c_humid: async function () { await say('miyamori', 'ええ、私が行ったときには、もう直挿しだった。タイマーは昼間はあったのよ。'); },
      c_timer: async function () { await say('miyamori', '「職員室」のシール……加湿器のタイマーね。どうして美術室に？'); }
    }, '……ごめんなさい、私にはわからないわ。');

    A.kurobe.talk = menu('kurobe', async function () {
      if (G.has('t_kurobe')) { await say('kurobe', '東階段を通ったのは佐藤くんだけ。わしの目の前だ、間違えようがない。'); return; }
      await say('kurobe', '日が暮れてからこっち、わしはずっと東階段だ。バケツの水を三回替えた。それで、だいたいわかるだろう。');
      await say('kurobe', '通ったのは、佐藤くんだけだ。滑るから、ほかの者には西を使えと言ってある。');
      G.clue('t_kurobe');
    }, {
      c_timer: async function () { await say('kurobe', '職員室の備品だな。日が暮れてから職員室に出入りするのは、先生方くらいのもんだ。'); }
    }, 'わしに聞かれてもなあ。');

    A.haru.talk = menu('haru', async function () {
      if (G.has('t_haru')) { await say('haru', '革靴の音でした。コツ、コツって。'); return; }
      await say('haru', '先輩……。私、何か役に立てますか？');
      await say('haru', '写真なら持ってます。余白に、撮った時刻も書いてあります。……先生の、最後の姿かもしれない。');
      G.pic('photo'); await m('窓の影は、2枚とも同じ形。……雨だけが、ちがう。'); G.pic(null);
      G.clue('c_photo');
      await say('haru', 'それと……中庭に出る前、私ここで現像してたんです。暗室のとなりは西階段で、真っ暗だと、足音がよく聞こえて。');
      await say('haru', '最初は、上履きのパタパタ。すごい勢いで下りていきました。……そのあと、革靴のコツコツが、ゆっくり下りていって。');
      await say('haru', '定着液につけてるあいだに、また革靴が上っていったんです。で、水で洗いはじめたころ、もう一回、下りてきて。同じ歩き方でした。');
      await say('nagi', 'それ、何時ごろだった？');
      await say('haru', 'ええと……ごめんなさい、時間までは。……あっ、でも、壁のメモがあります！ 現像は時間をまちがえると真っ黒になっちゃうから、いつも書くんです。');
      await m('暗室の壁に、鉛筆のメモ。「18:45　現像　18:53　定着　18:58　水洗い」。');
      await m('ハルの覚えている順番を、このメモに重ねれば……革靴の人が動いた時間が、見えてくる。');
      G.clue('t_haru'); G.tl('18:45', '暗室で現像を始める（ハルのメモ）。このあと、上履き、つづいて革靴が西階段を下りる'); G.tl('18:53', 'フィルムを定着（ハルのメモ）。このあいだに、革靴が西階段を上る'); G.tl('18:58', '水洗い（ハルのメモ）。このころ、革靴がまた下りる');
    }, {
      c_photo: async function () { G.pic('photo'); await say('haru', 'ふしぎなんです。4分あいだがあるのに、2枚とも指の先までぴったり同じ形。モデルさんみたいにじっとしてたのかな。'); },
      m_1902: async function () { await say('haru', '19時02分に真っ暗？ 私が撮ったときには、ちゃんと明るかったですよ。'); }
    }, 'うーん……私にはわからないです。');

    A.mashiba.talk = menu('mashiba', async function () {
      if (G.has('t_mashiba')) { await say('mashiba', '私はずっと職員室にいた。……日野、あとは警察に任せなさい。'); return; }
      await say('mashiba', '日野、調べているのか。……無理はするなよ。');
      await say('mashiba', '私は18時半から19時20分まで、ずっとこの職員室にいた。19時10分の放送は聞いたろう？');
      await say('mashiba', '小川の写真で、山口先生は19時12分まで生きていた。そのあと2階にひとりでいたのは……渡辺だ。');
      G.clue('t_mashiba');
    }, {
      c_photo: async function () { await say('mashiba', 'ああ、放送のあとに、小川が見せに来た。よく撮れていた。……それが先生の最後の姿だ。'); },
      c_pencase: async function () { await say('mashiba', '渡辺の筆箱か。やはり美術室にいたんだな。'); },
      c_humid: async function () { await say('mashiba', '加湿器？ ……気づかなかったな。'); }
    }, '……今それが関係あるのか、日野。');
    var r = G._resume || G.st.pos; G._resume = null;
    W.place('nagi', r && W.AREAS[r.area] ? r.area : 'junbi', r ? clampX(r.area, r.x) : 280);
  }

  // ------------------------------------------------------------------ deductions
  async function deduceA() {
    await G.caption('推理', '事故か、事件か', 1500);
    G.showTrust(true); G.drawTrust();
    await G.phase(async function () {
      await say('mashiba', '像が棚から落ちて、先生の頭に当たった。それ以外に何がある？');
      await G.ask({ q: '像が「ひとりでに落ちた」とは言えない。その根拠は？', kind: 'clue', answer: ['c_shelf'], pool: ['c_shelf', 'c_bust', 'c_noodle', 'c_sketch'], who: 'mashiba', hint: '像が置いてあった場所を思い出そう。転がり落ちる場所だった？',
        wrong: '日野、それは像が落ちなかった理由にはならないよ。' });
      await say('nagi', '棚の手前には落下防止の桟があります。像の跡は10センチも奥。ひとりでに落ちる場所じゃありません。');
      await say('mashiba', '……なら、誰かが動かしたときに、たまたま落ちたのかもしれん。');
      await G.ask({ q: '像は「落ちた」のではなく、どう使われた？ それを示す手がかりは？', kind: 'clue', answer: ['c_bust'], pool: ['c_bust', 'c_shelf', 'c_noodle', 'c_sketch'], who: 'mashiba', hint: '血がついていた場所に注目。',
        wrong: '……それで、何が言いたい？' });
      await say('nagi', '血がついているのは、台座の角だけ。それに像は、頭のそばじゃなくて足元に転がっていました。頭に落ちてきた像が、足元へ行くはずがない。');
      await say('nagi', '誰かが、像の台座で……先生を殴ったんです。', { flash: 'purple' });
    });
    SND.play('sting');
    await say('mashiba', '…………殺人、か。');
    await say('mashiba', 'だが日野。小川の写真を見たろう。19時12分、先生は美術室にいた。犯行はそれより後だ。');
    await say('mashiba', '19時12分から、君が見つけた19時24分まで、2階でひとりきりだったのは……渡辺だ。今日、先生と作品のことでもめていたそうだな。');
    await say('nagi', '渡辺さんが、そんなこと……！');
    await say('mashiba', '小川は私と職員室にいた。佐藤は1階で、黒部さんから見える所にいた。……ほかに誰がいる？');
    await m('違う。渡辺さんはそんな人じゃない。警察が来るまで40分。……私が、調べる。');
    await say('mashiba', '……好きにしなさい。ただし現場は荒らすなよ。私は職員室で警察を待つ。');
    G.endExplore();
  }

  function readyB() { return ['c_photo', 'c_cutout', 'c_timer', 'c_humid', 't_kanae', 'c_noodle'].every(G.has); }
  function readyF() { return ['t_haru', 't_kurobe', 't_miyamori', 'c_ledger'].every(G.has) && F('rubbed'); }
  G.deduceReady = function () { return chap() === 'c4' ? readyB() : chap() === 'c5' ? readyF() : false; };

  async function deduceB() {
    await G.caption('推理', '19時12分の影', 1500);
    await G.phase(async function () {
      await m('ハルの写真には、19時08分と19時12分の美術室に、山口先生の影。……本当に？');
      await G.ask({ q: '写真の影は、山口先生ではない。そう言える手がかりは？', kind: 'clue', answer: ['c_cutout'], pool: ['c_photo', 'c_cutout', 'm_1902', 'c_warm'], hint: '写真の影は、ベレー帽にパレット。2枚とも同じ形。それと同じ形のものが、美術室にあった。',
        soft: { c_photo: '2枚とも、指先まで同じ形。おかしいのはたしかだ。……じゃあ、この影の正体は何？ 同じ形のものを、どこかで見た。' },
        wrongFor: { m_1902: '19時02分に誰もいなくても、そのあと来たのかもしれない。影の正体を示すものは？' } });
      await m('写真の影は、影絵の人形「画家」。2枚が指先までぴったり同じなのは、人形だったから。');
      await G.ask({ q: '誰もいない美術室で、OHPを点けたものは？', kind: 'clue', answer: ['c_timer'], pool: ['c_warm', 'c_timer', 'c_cutout', 'c_pencase'], hint: 'OHPのコードはどこにつながっていた？',
        wrong: 'それでは、誰もいない部屋で明かりが点いた説明にならない。' });
      await m('19時05分から19時15分。タイマーが、10分だけ影絵を映した。……だからOHPがまだ温かかったんだ。');
      await G.ask({ q: '本当に山口先生が襲われたのは、何時ごろ？', kind: 'choice', options: ['18時40分ごろ', '18時45分ごろ', '19時12分ごろ'], answer: 1, hint: 'となりの美術室にいた渡辺さんは、お湯を注ぐ音のすぐあとに、言い争う声を聞いている。お湯を入れた時刻は？',
        wrongFor: { 0: '18時40分はお湯を入れた時刻。そのあと、まだ言い争う声がしていた。', 2: '19時12分の影は人形だった。それを根拠にはできない。' } });
      await m('ふたの時刻は18時40分。3分きっかりに食べる人が、ひと口も食べられなかった。渡辺さんの聞いた言い争いは、そのすぐあと。……18時45分ごろだ。');
      await m('タイマーの裏には「職員室」のシール。職員室の加湿器からは、タイマーがなくなっていた。……持ち出したのは、職員室に出入りできる人だ。');
      await G.ask({ q: 'この仕掛けで得をするのは、どんな人？', kind: 'choice', options: ['19時12分のあと、ひとりきりだった人', '18時45分には誰にも見られておらず、19時10分ごろには人に見られていた人', '影絵のOHPを使い慣れている人'], answer: 1,
        hint: '仕掛けは「先生は19時12分まで生きていた」と思わせるためのもの。そう思わせて、自分は何を手に入れる？',
        wrongFor: { 0: 'それは仕掛けのせいで疑われる人だ。……渡辺さんみたいに。', 2: '使い慣れていなくても、タイマーに差すだけでいい。' } });
    });
    SND.play('right'); G.flash();
    await m('犯人は、18時45分ごろ、準備室で先生を襲い、影絵とタイマーで「先生は19時12分まで生きていた」と見せかけた。');
    await m('そして19時10分ごろ、自分は人前にいた。……職員室のタイマーを持ち出せた人。');
    await m('まだ足りない。犯人がどこを通ったのか、なぜ先生を襲ったのか。証拠を集めよう。');
    G.endExplore('c5');
  }

  async function finale() {
    await m('……そろった。全員に、美術室に集まってもらおう。');
    G.endExplore('c6');
  }

  // ------------------------------------------------------------------ hints
  G.hintFn = function () {
    var c = chap();
    if (c === 'c1') return !F('stands') ? '3階の音楽室へ。西階段を上がろう。部屋をタップすれば自動で歩いていく。' : '1階の倉庫にいる佐藤先輩に話しかけよう。';
    if (c === 'c2') return F('signsDone') ? '3階の美術準備室へ。美術室のとなりの部屋だ。' : '小さい地図に人の位置が出ている。ハルは外の中庭、渡辺は2年B組。';
    if (c === 'c3') return !F('called') ? '1階の職員室にある黒電話を調べよう。' : !G.has('c_shelf') ? '準備室の「棚」を調べよう。' : !G.has('c_bust') ? '先生の足元の「石膏像」を調べよう。' : !G.has('c_noodle') ? '準備室の机の上も見ておこう。' : '廊下にいる村上先生に話しかけよう。';
    if (c === 'c4') {
      if (!G.has('c_photo')) return '2階の暗室にいるハルと話そう。写真を貸してもらえるかも。';
      if (!G.has('c_cutout')) return '美術室の「人形の箱」を調べよう。';
      if (!F('cord')) return '美術室のOHPを調べよう。コードはどこへ？';
      if (!G.has('c_timer')) return 'OHPのコードは棚の裏へ。美術室の「棚の裏」を調べよう。';
      if (!G.has('c_humid')) return 'タイマーには「職員室」のシール。職員室でなくなっているものは？ 加湿器を調べよう。';
      if (!G.has('c_pencase')) return '美術室の机の下に、何か落ちている。';
      if (!G.has('t_kanae')) return '渡辺さんに「渡辺の筆箱」を見せよう（話しかけて「手がかりを見せる」）。';
      if (!G.has('c_noodle')) return '準備室の机の上、カップ麺を見よう。';
      return '「推理する」ボタンで、19時12分の影の正体を考えよう。';
    }
    if (c === 'c5') {
      if (!G.has('t_haru')) return '暗室のハルに足音のことを聞こう。';
      if (!G.has('t_kurobe')) return '昇降口の黒部さんに話を聞こう。';
      if (!G.has('t_miyamori')) return '保健室の三浦先生に話を聞こう。';
      if (!F('rubbed')) return '準備室のスケッチブックを、鉛筆でこすってみよう。';
      if (!G.has('c_ledger')) return '2階の実行委員会室にある会計簿を見よう。';
      return '「推理する」ボタンで、全員を美術室に集めよう。';
    }
    return null;
  };

  // ------------------------------------------------------------------ the finale
  async function gather() {
    G.setTime('19:52');
    hideAll();
    var spots = { haru: 185, asahina: 199, kanae: 213, mashiba: 227, miyamori: 242 };
    W.place('nagi', 'bijutsu', 169, 1);
    W.place('kurobe', 'c2', 100, 1); W.walk('kurobe', 'c2', 262).then(function () { A.kurobe.facing = -1; });
    var from = { kanae: ['c2', 100], asahina: ['bijutsu', 180], miyamori: ['c2', 96], haru: ['c2', 104], mashiba: ['c2', 110] };
    Object.keys(spots).forEach(function (k) { W.place(k, from[k][0], from[k][1], 1); });
    W.lookAt(212, 120);
    var ps = Object.keys(spots).map(function (k) { return W.walk(k, 'bijutsu', spots[k]); });
    await Promise.all(ps);
    Object.keys(spots).forEach(function (k) { A[k].facing = -1; });
    A.nagi.facing = 1;
  }

  async function final() {
    await gather();
    await say('mashiba', '日野、全員を集めてどうするつもりだ。警察ももうすぐ来る。');
    await say('nagi', '山口先生を殺した人が、この中にいます。');
    await m('みんなの影が、カーテンに揺れている。……始めよう。');
    if (G.way('kg1') === 1) await m('渡辺さんは、約束どおり、まっすぐ前を向いて立っている。');
    if (G.way('kg1') === 2) await m('ハルと、目が合った。……小さく、うなずいてくれた。');
    await say('nagi', 'ハルの写真の影は、先生じゃありません。影絵の人形「画家」を、タイマーでOHPに映したものです。');
    await say('nagi', '先生が襲われたのは18時45分ごろ。そのあと犯人は、1階の職員室からタイマーを持ち出して、ここに仕掛けた。');
    await say('asahina', '1階と3階を往復したってことか。……どうやって？');
    await G.phase(async function () {
      await G.ask({ q: '犯人が1階と3階を行き来したのは、どの階段？', kind: 'map', answer: 'W', hint: '東階段には、ずっと誰かがいた。',
        wrongFor: { E: '東はわしがずっとモップをかけとった。佐藤くんのほかは誰も通っとらん。' }, who: 'kurobe' });
      await say('kurobe', 'ああ。東はわしが見とった。通ったのは佐藤くんだけだ。');
      await say('nagi', '西階段のとなりの暗室には、ずっとハルがいた。……ハル、聞こえた足音を話して。');
      await say('haru', 'はい……。下りて、上って、また下りました。全部、革靴の音です。同じ人の、同じ歩き方でした。');
      await G.ask({ q: 'この校舎の中で、革靴を履いているのは？', kind: 'choice', options: ['黒部さん', '三浦先生', '村上先生', '山口先生'], answer: 2,
        hint: '手帳の「人物」に、みんなの足元がメモしてある。',
        wrongFor: { 0: '黒部さんは長靴。それに、ずっと東階段にいた。', 1: '三浦先生はナースサンダル。音はほとんどしない。', 3: '山口先生は、絵の具だらけのスニーカー。それに18時45分には、もう……。' } });
    });
    SND.play('sting');
    await say('nagi', '村上先生。校舎の中で革靴を履いているのは、先生だけです。');
    await say('mashiba', '…………。');
    await say('mashiba', '日野。くだらない推理で人を疑うものじゃない。');
    // testimony rounds
    await G.phase(async function () {
      await G.testimony({ who: 'mashiba', title: '村上先生の反論', hint: '「ずっと職員室にいた」。でも、7時のチャイムの前に、職員室へ行った人がいる。', pool: ['t_miyamori', 't_kurobe', 't_haru', 'c_photo'],
        statements: [
          { text: '私は18時半から19時20分まで、職員室を一歩も出ていない。', answer: ['t_miyamori'] },
          { text: '19時10分の校内放送は私がした。君も聞いたはずだ。', press: async function () { await say('mashiba', '放送室は職員室のとなりだ。3階にいて放送はできない。'); await m('……それは本当だ。でも、19時10分のアリバイは、仕掛けのおかげで意味を持っただけ。'); } },
          { text: '放送のあとには、小川が職員室へ写真を見せに来た。小川に聞いてみるといい。', press: async function () { await say('haru', 'はい、先生、職員室にいました。……そのときは。'); } }
        ], soft: { t_haru: '足音？ 靴の音だけで、私だと言い切れるのか。……誰か、私がいない職員室を見たとでも？' }, softAt: [0], wrong: 'それで、私が職員室を出たことになるのか？' });
      await say('nagi', '三浦先生が、7時のチャイムの前に職員室へ行ったとき、誰もいなかった。加湿器のタイマーも、もうなかったんです。');
      await say('miyamori', 'ええ……たしかに、空っぽだったわ。');
      await say('mashiba', '……ああ、手洗いに立っていたんだろう。数分のことだ。');
      await G.testimony({ who: 'mashiba', title: '村上先生の反論（2）', hint: '「理由がない」？ 先生のスケッチブックに残っていた文字を思い出そう。', pool: ['c_sketch', 't_haru', 'c_humid', 't_kanae'],
        statements: [
          { text: 'タイマーなど、職員室にいれば誰でも持ち出せる。三浦先生だってな。', press: async function () { await say('miyamori', '私はナースサンダルです。コツコツなんて鳴りません。'); } },
          { text: '革靴の足音？ 雨音の中で、足音の聞き分けなどできるものか。', press: async function () { await say('haru', 'できます！ 上履きはパタパタ、革靴はコツコツ。全然ちがいます。'); } },
          { text: 'そもそも、私が山口先生を殺す理由がどこにある？', answer: ['c_sketch'] }
        ], wrongFor: { c_ledger: '会計簿？ 私が手続きをしたからなんだ。それと山口先生に何の関係がある？' }, wrong: 'それが動機だとでも？' });
      if (!F('rubbed')) { await m('……スケッチブックを、こすってからでないと。'); }
      G.pic('sketch');
      await say('nagi', '先生のスケッチブック。破られたページの下に、文字が残っていました。「18:45　M　印刷代　3000→300？」');
      G.pic(null);
      await say('mashiba', 'M？ 三浦先生も「M」だ。それだけで私だと？');
      await say('nagi', '三浦先生は、文化祭のお金にはさわれません。……会計簿に、名前があるのは。');
      await say('nagi', 'ポスター3000枚、24万円。でも美術部に届いたのは300枚だけ。支払いの手続きをしたのは、村上先生です。');
      await say('nagi', '山口先生はそれに気づいて、18時45分に、先生を準備室へ呼んだ。……先生は、約束より少し早く行ったんですね。カップ麺が、手つかずでした。');
      await say('mashiba', '…………。');
      await say('mashiba', '……日野。もうやめよう。');
      await G.testimony({ who: 'mashiba', title: '村上先生の最後の言葉', hint: '先生の言葉の中に、犯人しか知らないことがある。私が誰にも話していないことは？', pool: ['m_dark', 'm_1902', 'c_photo', 't_kanae'],
        statements: [
          { text: '君は、真っ暗な準備室で、ひとりで先生を見つけた。……怖かったろう。', answer: ['m_dark'] },
          { text: '私は君の味方だ。この学校の、生徒たちの味方だ。', press: async function () { await m('……ずっと、そう信じていた。'); } },
          { text: '警察が来るまで、もう誰も疑い合うのはやめよう。', press: async function () { await say('kanae', '……私を疑ったのは、先生じゃないですか。'); } }
        ], soft: { m_1902: '19時02分？ それは写真より前の話だろう。……それがどうした。' }, softAt: [0], wrong: '……日野、何が言いたい。' });
    });
    G.flash(); G.shake(); SND.play('sting');
    await say('nagi', '真っ暗な準備室。……どうして知っているんですか。');
    await say('nagi', '先生が駆けつけたとき、明かりはもうついていました。つけたのは私です。消えていたことは、まだ誰にも話していません。');
    await say('nagi', '準備室には窓がない。ずっと1階にいた先生に、中が暗かったなんて、わかるはずがないんです。');
    await say('nagi', '知っているのは、山口先生を襲って、明かりを消していった人だけです。');
    await G.wait(600);
    SND.tension(false);
    await say('mashiba', '…………そうか。それで、ばれたのか。');
    await say('mashiba', '母の施設の費用だった。いつか返すつもりで、印刷代を水増しした。……山口先生に、明日、校長に話すと言われた。');
    await say('mashiba', '殴るつもりなんてなかった。気がついたら、像が手の中にあった。');
    await say('mashiba', '佐藤たちの練習で見た「画家」が、頭に浮かんだ。今夜、小川が中庭で写真を撮ることも聞いていた。あれを窓に映せば、先生はまだ生きていることになる……。');
    await say('mashiba', '君が電話をしているあいだに、人形は箱へ戻した。タイマーも外すつもりだった。……だが、棚の裏に手を伸ばす前に、君の足音が聞こえた。');
    await say('mashiba', '日野。君を準備室へ行かせたのは、「19時12分より後に」見つけてほしかったからだ。……すまなかった。');
    await m('雨の音が、遠くで変わった。サイレンの音が混じっている。');
    ST.police = true; SND.play('siren'); G.setTime('20:08');
    await say('kurobe', '……来たな。わしが案内する。');
    W.walk('kurobe', 'c0', 96);
    await W.walk('mashiba', 'c0', 100);
    await m('コツ、コツ、と。西階段を下りていく革靴の音を、私は最後まで聞いていた。');
    W.hide('mashiba'); W.hide('kurobe');
  }

  async function epilogue() {
    ST.police = false; ST.clear = true; delete ST.sky; SND.ambient(false);
    hideAll();
    W.place('nagi', 'out', 50, -1); W.place('haru', 'out', 30, 1);
    A.haru.noUmbrella = true;
    W.follow('nagi'); W.snapCam();
    G.setTime('20:40');
    await G.caption('雨が、やんだ', '20:40', 1800);
    await say('haru', 'ナギ先輩。「影送り」って知ってます？');
    await say('haru', '晴れた日に、自分の影を10数えるあいだ見つめて、それから空を見上げるんです。そうすると、空に白い影が浮かぶ。');
    await say('nagi', '……知ってる。小さいころ、よくやった。');
    await say('haru', '村上先生の影、私たち、ずっと見つめさせられてたんですね。');
    await m('19時12分の窓の影。私たちは、それを山口先生だと信じて、目をそらせなかった。');
    await m('……空を見上げても、白い影は浮かばない。ただ、雨上がりの校舎が黒く立っているだけだ。');
    await say('haru', 'あっ……先輩、これ。ポラロイドと一緒に、フィルムでも撮ってたんです。さっき現像した、19時08分の1枚。');
    SND.play('sting'); G.pic('roof');
    await say('haru', '鍵がかかってるはずの屋上に……誰か、立ってませんか？');
    await m('屋上の手すりの前に、細い人影がひとつ。……片手を、上げている。');
    await m('私たちが窓の影を見つめていた、同じ時刻に。');
    G.pic(null);
    await G.caption('第1話　影絵の時刻　完', 'カゲオクリ', 2600);
    var s = G.st;
    await n('推理のまちがい：' + s.mistakes + '回　／　ひらめき：' + (3 - s.hints) + '回使用\n\n第2話「屋上の影」へ続く', { label: '記録' });
  }

  // ------------------------------------------------------------------ chapters
  var CH = {
    c1: async function () {
      SETUP.c1(); placeResume(); W.follow('nagi'); W.snapCam();
      if (!F('intro')) {
        G.setTime('19:01');
        await G.caption('1996年11月1日（金）　文化祭前夜\n札幌第四高校', '19:01', 2600);
        await m('明日は文化祭。実行委員の仕事は、まだ山ほどある。');
        await m('体育館の椅子ならべを終えて、委員会室に戻ったところ。この大雨で、先生も生徒も、ほとんど帰ってしまった。');
        await m('……雨、やまないな。');
        W.place('asahina', 'c1', 100, 1);
        await W.walk('asahina', 'iinkai', 202); A.asahina.facing = 1;
        meet('asahina');
        await say('asahina', '日野！ いた。悪い、頼みがある。');
        await say('asahina', '3階の音楽室から、譜面台を2つ借りてきてくれ。1階の倉庫に運んでほしいんだ。俺は道具の片付けで手が離せない。');
        await say('asahina', '階段は西を使えよ。東は黒部さんがモップかけてて、滑る。');
        await say('nagi', 'わかりました、先輩。');
        W.walk('asahina', 'souko', 470);
        F('intro', true);
        G.objective('3階の音楽室で、譜面台を2つ借りる');
        G.tip('<b>行きたい所をタップ</b>すると、別の階でも自動で歩きます。押したまま指を動かせば歩き続けます。<br><b>人や物をタップ</b>で話す・調べる。<b>下の矢印</b>でも歩けます。▲▼で階段やドアへ。キーボードなら ← → ↑ ↓ とスペース。', 9000);
      } else G.objective(F('stands') ? '譜面台を、1階の倉庫にいる佐藤先輩に届ける' : '3階の音楽室で、譜面台を2つ借りる');
      await G.explore();
      G.hideTip();
      return 'c2';
    },
    c2: async function () {
      SETUP.c2(); placeResume(); W.snapCam();
      signObjective();
      await G.explore();
      return 'c3';
    },
    c3: async function () {
      SETUP.c3(); placeResume();
      if (!F('c3intro')) {
        // the scream: people come running
        W.place('nagi', 'junbi', 286, -1); W.snapCam();
        W.place('mashiba', 'c0', 220, -1); W.lookAt(200, 200);
        SND.tension(true);
        await W.walk('mashiba', 'junbi', 304, { run: true }); A.mashiba.facing = -1; W.follow('nagi');
        await say('mashiba', '日野！ どうした！ ……山口先生！？');
        await m('村上先生が先生の首すじに指を当てる。しばらくして、ゆっくり首を振った。');
        await say('mashiba', '……だめだ。日野、1階の職員室の電話で110番を。私はここにいる。誰も入れないようにする。');
        F('c3intro', true); G.setTime('19:25');
        G.objective('1階の職員室の黒電話で、110番する');
      }
      SND.tension(true);
      await G.explore();
      return 'c4';
    },
    c4: async function () {
      SETUP.c4(); W.snapCam(); SND.tension(true);
      if (!F('c4intro')) { F('c4intro', true); G.setTime('19:35'); await m('警察が来るまで、あと30分あまり。「19時12分の影」を、確かめないと。'); }
      G.objective('「19時12分の影」の正体を調べる（美術室、職員室、みんなの話）');
      var r = await G.explore();
      return r || 'c5';
    },
    c5: async function () {
      SETUP.c5(); W.snapCam(); SND.tension(true);
      if (!F('c5intro')) {
        F('c5intro', true); G.setTime('19:44');
        await m('廊下の窓に、自分の顔が映っている。雨の音が、さっきより少しだけ遠い。');
        await G.mood('先生を殺した人が、この校舎の中にいる。足が、動かない。', [
          ['目を閉じて、10まで数える', ['m', '……いち、に、さん。小さいころから、こわいときは数える。10まで来ると、少しだけ、足もとが見えるようになる。']],
          ['マフラーに顔をうずめる', ['m', '毛糸と、かすかな消毒液のにおい。去年の冬、三浦先生が「寒そうだから」と巻いてくれた。……だいじょうぶ。歩ける。']],
          ['3階の窓を見上げる', ['m', '美術室の窓は、もう暗い。……ついさっきまで、あそこに先生がいると、みんなが信じていた。']]
        ]);
      }
      G.objective('犯人を示す証拠を集める：通った階段、足音、動機');
      if (readyF() && !F('c5full')) await m('……もう、材料はそろっている気がする。'); F('c5full', true);
      await G.explore();
      return 'c5x';
    },
    // a fork: who Nagi goes to before everyone is called together
    c5x: async function () {
      SETUP.c5(); SND.tension(false); G.objective(''); G.setTime('19:49'); W.place('nagi', 'c1', 178, 1); W.snapCam();
      await m('全員を、美術室に集める。……その前に、ひとりだけ、先に話しておきたい人がいる。');
      if (await G.fork('kg1', '集める前に、だれの所へ行こう。', ['疑われている、渡辺さんの所へ', '写真を撮った、ハルの所へ']) === 0) {
        W.place('nagi', 'r2b', 284, 1); A.kanae.facing = -1; W.snapCam();
      await m('2年B組。渡辺さんは、布をかけた絵の前に立っていた。');
      await say('nagi', '美術室に、来てほしいの。……みんなも、呼ぶ。');
      await say('kanae', '……みんな、私が犯人だと思ってるよね。');
      await say('nagi', '私は、思ってない。');
      await say('kanae', 'さっき、嘘ついたのに？');
      await say('nagi', '嘘だって、自分から言ってくれた。');
      await say('kanae', '…………。');
      SND.play('page');
      await m('渡辺さんが、布のはしを、少しだけ持ち上げた。');
      await m('夕方の美術室の絵だった。湯気の立つカップ麺と、窓のほうを向いた、ベレー帽の背中。');
      await say('kanae', '「線が多い。見えたものを、全部描くな」って言われた。……くやしくて、もう描かないって、言い返したの。');
      await say('kanae', '先生に言ったの、それが最後。');
      await m('なぐさめる言葉は、見つからなかった。だから、見たままを言った。');
      await say('nagi', '先生だって、すぐわかった。……私は、好きだよ。この背中。');
      await m('渡辺さんは、布を、ていねいにもどした。それから、そでで顔をふいた。');
      await say('kanae', 'これ、まだ途中だから。……行こう。私、ちゃんと、前を向いて立ってる。');
      } else {
        W.place('nagi', 'anshitsu', 148, 1); A.haru.facing = -1; W.snapCam();
      await m('暗室の赤い明かりの中で、ハルは、19時12分の写真をじっと見ていた。');
      await say('haru', '先輩。……もし、まちがってたら、どうなるんですか。');
      await say('nagi', 'その人を、傷つける。');
      await say('haru', 'じゃあ、合ってたら？');
      await m('合っていても、だれかが傷つく。……そう言いかけて、やめた。');
      await say('haru', '私、これが撮れたとき、すごくうれしかったんです。先生が、もう倒れてたのに。');
      await say('nagi', 'ハルの写真が2枚あったから、影がおかしいって、気づけたんだよ。');
      await say('haru', '……ほんとですか。');
      await say('nagi', 'うん。1枚だけだったら、私も信じてた。');
      SND.play('page');
      await m('ハルは、メモ用紙に何か書いて、小さくたたんで、私の手にのせた。');
      await m('「ナギ先輩　だいじょうぶ　19:50」。……見た時刻を書くのは、実行委員の決まりだ。ハルにも、うつったらしい。');
      await say('haru', 'こわくなったら、私を見てください。うなずきますから。');
      }
      return 'c6';
    },
    c6: async function () {
      SETUP.c5(); W.snapCam();
      SND.tension(true);
      G.objective('');
      await final();
      await epilogue();
      return null;
    }
  };
  function placeResume() { var r = G._resume; G._resume = null; if (r && W.AREAS[r.area]) { W.place('nagi', r.area, clampX(r.area, r.x)); W.snapCam(); } }
  G.EP = { deduce: async function () { if (chap() === 'c4') await deduceB(); else if (chap() === 'c5') await finale(); } };
  // the "deduce" button and gather for c3 are handled via talk; c4/c5 via the nav button

  G.CHNAME = { c1: '文化祭前夜', c2: '最終下校', c3: '事故か、事件か', c4: '影絵の時刻', c5: '影の主', c5x: '集まる前に', c6: '対決' };
  return {
    CH: CH, first: 'c1',
    title: function () {
      allLit(); ROOM.bijutsu.lit = false; ROOM.junbi.lit = false; ST.wetEast = true; hideAll();
      W.place('nagi', 'iinkai', 220, -1); W.place('kanae', 'r2b', 300, -1); W.place('mashiba', 'shokuin', 196, 1); W.place('kurobe', 'c0', 540, -1);
    }
  };
});
