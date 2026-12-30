/* カゲオクリ 第2話「屋上の影」 */
G.episode('ep2', { no: '第2話', name: '屋上の影' }, function () {
  'use strict';
  W.useMap({ roof: 1, yard: 1, ww: 720 });
  var A = W.actors, ST = W.state, ROOM = W.ROOM, GR = W.GR;
  var say = G.say, m = G.m, n = G.n;
  function F(k, v) { return G.flag(k, v); }
  function chap() { return G.st.chapter; }
  function inCh() { var l = [].slice.call(arguments); return function () { return l.indexOf(chap()) >= 0; }; }
  function all(l) { return l.every(G.has); }

  // ------------------------------------------------------------------ cast
  G.CHARS = {
    nagi: { name: '日野ナギ', short: 'ナギ' }, haru: { name: '小川ハル', short: 'ハル' }, kanae: { name: '渡辺カナエ', short: '渡辺' },
    asahina: { name: '佐藤先輩', short: '佐藤先輩', low: true }, kurobe: { name: '黒部さん', short: '黒部さん', low: true }, miyamori: { name: '三浦先生', short: '三浦先生' },
    morita: { name: '森田ケイ', short: '森田' }, okubo: { name: '大久保さん', short: '大久保さん', low: true }, ishii: { name: '石井刑事', short: '石井さん', low: true }, takagi: { name: '高木ミサ', short: '高木先輩' },
    mob1: { name: '2年の女子', short: 'お客さん' }, mob2: { name: 'お化け役の生徒', short: 'お化け役' }, mob3: { name: '1年の女子', short: 'お客さん' }, mob4: { name: '3年の男子', short: 'お客さん', low: true }
  };
  [['nagi', 6, 8], ['haru', 5, 7], ['kanae', 6, 8], ['asahina', 8, 9], ['kurobe', 7, 8], ['miyamori', 7, 8], ['morita', 7, 9], ['okubo', 6, 9], ['ishii', 7, 10], ['takagi', 6, 8], ['mob1', 6, 8], ['mob2', 7, 9], ['mob3', 6, 8], ['mob4', 7, 9]]
    .forEach(function (a) { W.addActor(a[0], { leg: a[1], torso: a[2], mob: a[0].indexOf('mob') === 0 }).noUmbrella = true; });
  A.nagi.speed = 78;

  G.PEOPLE = {
    nagi: { name: '日野ナギ', role: '2年・文化祭実行委員', desc: '私。二週間前の事件を解いてから、みんなに少しだけ頼られるようになった。' },
    haru: { name: '小川ハル', role: '1年・写真部', desc: '写真展の係。あの夜、屋上の人影を撮った。' },
    takagi: { name: '高木ミサ', role: '3年・新聞部部長', desc: '山口先生と一緒に、学校のお金のことを調べていた。' },
    morita: { name: '森田ケイ', role: '2年・新聞部副部長', desc: '耳にえんぴつ、肩にカメラ、「新聞部」の腕章。' },
    kanae: { name: '渡辺カナエ', role: '2年・美術部', desc: 'クラスメイト。中庭で、美術部の似顔絵の店を出している。' },
    asahina: { name: '佐藤レン', role: '3年・演劇部部長', desc: '音楽室で影絵劇「影送りの王」を上演中。' },
    okubo: { name: '大久保さん', role: '事務長', desc: '学校のお金と建物の係。この学校に30年いる。' },
    ishii: { name: '石井刑事', role: '刑事・この学校の卒業生', desc: '26歳。山口先生の教え子。' },
    kurobe: { name: '黒部さん', role: '用務員', desc: '鍵と掃除の番人。' },
    miyamori: { name: '三浦先生', role: '養護教諭', desc: '保健室の先生。' }
  };

  G.CLUES = {
    c_lock: { name: '屋上の扉の鍵', cat: '物', desc: '高木先輩が見つかったあと、黒部さんが見に行くと【鍵がかかっていた】。屋上の側には鍵穴がなく、かけられるのは【階段の側から】だけ。' },
    c_rail: { name: 'さびた手すり', cat: '物', desc: '折れた所まで、中が真っ赤に【さびている】。新しい部品も、塗り直した跡もない。' },
    c_boxes: { name: '段ボールの山', cat: '物', desc: '延期になった文化祭の、二週間前のゴミ。折れた手すりの真下にあり、高木先輩を受け止めた。' },
    c_sheet: { name: 'ブルーシート', cat: '物', desc: '高木先輩にかぶせてあった。四すみに【石の重し】。風で飛んできた物ではない。' },
    t_body: { name: '三浦先生の見立て', cat: '証言', desc: '体がひどく冷えていて、落ちてから【1時間半以上】たっている。スカートのポケットには生徒手帳だけで、【屋上の鍵はなかった】。' },
    t_okubo: { name: '大久保さんの話', cat: '証言', desc: '「勝手に入って落ちた事故」。屋上の手すりは【5月に直したばかり】だと言う。' },
    c_prog: { name: 'プログラム', cat: '物', desc: '影絵劇「影送りの王」　音楽室\n第1回　【10時25分】開演\n第2回　13時30分開演' },
    c_tape: { name: '影絵劇の音のテープ', cat: '物', desc: '開演の鐘と同時に回す。\n0分　開演の鐘\n4分　風の音\n【10分　雷（1回）】\n22分　カラスの声' },
    t_late: { name: '佐藤先輩の話', cat: '証言', desc: '第1回は、お客さんがなかなか入らず、予定より【5分おくれて】始めた。10時半から11時まで、舞台のそでにいた。' },
    t_twice: { name: 'お客さんの話', cat: '証言', desc: '第1回の影絵劇で、雷が【2回】鳴った。1回目のすぐあとに、もっと大きな、お腹にひびく音が「窓の外から」した。' },
    t_dark: { name: 'お化け役の生徒の話', cat: '証言', desc: '10時40分ごろ、【2年C組】のブレーカーが落ちた。用務員さんがはしごに登って直し、写真部の【ツインテールの子】が懐中電灯で照らしてくれた。' },
    t_haru: { name: 'ハルの話', cat: '証言', desc: '午前中は【写真展】の受付にずっと座っていた、と思う。' },
    t_kurobe: { name: '黒部さんの話', cat: '証言', desc: '午前中は呼ばれっぱなしで、どこに何時にいたか覚えていない。「電気を1か所、直した」。' },
    t_miya: { name: '三浦先生の話', cat: '証言', desc: '子どもたちが「雷だ」と騒いだとき、【保健室】で転んだ子の手当てをしていた。' },
    c_mphoto: { name: '森田の写真', cat: '物', desc: '森田くんが「10時40分に、中庭の店の人に撮ってもらった」という写真。影は写真の【左】へのびている。' },
    c_shade: { name: '影の見本', cat: '物', desc: 'ハルが中庭の外灯で作った見本。いつも同じ所から、北を向いて撮る。\n10時40分　影は左へ\n【11時30分　まっすぐ（太陽が一番高い）】\n12時20分　影は右へ' },
    c_receipt: { name: '焼け残りの領収書', cat: '物', desc: '焼却炉の灰の中にあった。「屋上手すり修繕　850,000円　【…タ建工】」。' },
    c_ash: { name: '大久保さんの袖', cat: '物', desc: 'グレーの背広の袖口に、白い【灰】がついている。' },
    t_smoke: { name: '煙の話（三浦先生）', cat: '証言', desc: '午前の手当てが一段落したころ、保健室の窓から、裏庭の焼却炉の煙が見えた。' },
    t_roof: { name: '黒部さんの告白', cat: '証言', desc: '11月1日の夜、【最終下校の放送（19時10分）よりあと】に、屋上に閉じこめられていた高木先輩を助けた。先輩は「記事になるまで黙っていて」と頼んだ。' },
    c_key: { name: '屋上の鍵の貸出簿', cat: '物', desc: '1日の貸出は高木 17:50、返却は【18:27】。16日の貸出は高木 10:20、返却は【10:47】。どちらも、高木先輩が鍵を返せたはずのない時刻。' },
    c_draft: { name: '号外の原稿', cat: '物', desc: '森田くんが手で書いた「号外　第47号」。【7のまん中に横棒】を引くくせがある。' },
    t_kanae: { name: '渡辺の話', cat: '証言', desc: '森田くんの写真を撮ったのは私。ただし私の店番は、当番表で【12時15分から】。写真はそのあと。何時何分かは覚えていない。森田くんは自分で腕章を外し、「外灯の柱は入れないで」と頼んだ。' },
    c_nega: { name: '裏向きのネガ', cat: '物', desc: '暗室の引き伸ばし機に、森田くんの写真のネガが【裏向き】のまま残っていた。焼いたのは12時半ごろ。' },
    c_last: { name: '最後の1枚', cat: '物', desc: '高木先輩のカメラに残っていた。折れる前の手すりと、屋上の床にのびた【誰かの影】。' }
  };

  // ------------------------------------------------------------------ helpers
  function clampX(area, x) { var ar = W.AREAS[area]; return Math.max(ar.x0, Math.min(ar.x1, x)); }
  function stop() { W.halt(A.nagi); }
  function interlude(fn) {
    var p = A.nagi, path = p.path, cb = p.onArrive; p.path = []; p.onArrive = null;
    G.runAction(async function () { await fn(); if (G.exploring && !p.path.length) { p.path = path; p.onArrive = cb; } });
  }
  function meet(id) { G.person(id); }
  var menu = G.talkMenu(meet);
  function placeResume() { var r = G._resume; G._resume = null; if (r && W.AREAS[r.area]) { W.place('nagi', r.area, clampX(r.area, r.x)); W.snapCam(); } }
  function mob(id, area, x, f, line) {
    W.place(id, area, x, f); A[id].talk = async function () { await line(); };
  }

  // ------------------------------------------------------------------ gates
  W.hooks.portal = function (p) { if (p.id === 'E2' && !F('roofKey')) return false; return true; };
  W.hooks.blocked = function (area) { return area === 'roof' ? '屋上の扉には鍵がかかっている' : 'そこへは行けない'; };
  function lockUp() {
    W.ROOMS.forEach(function (r) { r.lit = true; r.locked = false; });
    ['bijutsu', 'junbi'].forEach(function (k) { ROOM[k].locked = true; ROOM[k].lit = false; ROOM[k].lockMsg = 'あの日から、閉まったまま。扉の前に花が置いてある。'; });
    ROOM.r3a.locked = true; ROOM.r3a.lit = false; ROOM.r3a.lockMsg = '3年A組は演劇部の衣装置き場。鍵がかかっている。';
  }

  // ------------------------------------------------------------------ the school dressed up for the festival
  function flags(x0, x1, y) { for (var x = x0, i = 0; x < x1; x += 7, i++) { var d = i % 4 === 1 || i % 4 === 2 ? 1 : 0; W.R(x, y + d, 7, 1, GR[6]); W.R(x + 1, y + 1 + d, 5, 1, GR[[11, 7, 9][i % 3]]); W.R(x + 2, y + 2 + d, 3, 1, GR[[11, 7, 9][i % 3]]); W.R(x + 3, y + 3 + d, 1, 1, GR[[11, 7, 9][i % 3]]); } }
  function pframe(x, y, w, h, P, k) { W.R(x, y, w, h, P(10)); W.R(x + 1, y + 1, w - 2, h - 2, P(2 + k % 4)); W.R(x + 2 + k % 3, y + 3, 3, h - 5, P(7 - k % 3)); }
  W.hooks.roomDraw = function (r, P, lit, B) {
    var i, R = W.R;
    if (r.id === 'iinkai') { // Haru's photographs
      R(r.x0 + 26, B - 68, 40, 44, P(5)); R(r.x0 + 8, B - 26, 52, 6, P(5));
      for (i = 0; i < 8; i++) pframe(r.x0 + 27 + (i % 4) * 9, B - 60 + Math.floor(i / 4) * 14, 8, 11, P, i);
      R(r.x0 + 8, B - 22, 24, 2, P(9)); R(r.x0 + 9, B - 20, 22, 8, P(4)); R(r.x0 + 12, B - 25, 8, 3, P(11));
    }
    if (r.id === 'r2b') { // Kiryu's last pictures; the big one in the middle
      R(r.x0 + 28, B - 60, 62, 48, P(5)); R(r.x0 + 28, B - 32, 62, 16, P(4)); R(r.x0 + 34, B - 62, 48, 32, P(7)); R(r.x0 + 36, B - 60, 44, 28, P(4));
      for (i = 0; i < 4; i++) { R(r.x0 + 41 + i * 10, B - 52, 4, 4, P(10)); R(r.x0 + 40 + i * 10, B - 48, 6, 14, P(2)); } R(r.x0 + 50, B - 48, 6, 2, P(11)); R(r.x0 + 50, B - 46, 2, 6, P(11));
      pframe(r.x0 + 92, B - 40, 12, 16, P, 1); R(r.x0 + 48, B - 20, 20, 2, P(9)); R(r.x0 + 50, B - 18, 16, 6, P(4)); R(r.x0 + 55, B - 26, 4, 6, P(8)); R(r.x0 + 53, B - 30, 8, 5, P(11));
    }
    if (r.id === 'ongaku') { // the shadow play: screen, lamp, benches
      R(r.x0 + 6, B - 68, 46, 42, P(4)); R(r.x0 + 8, B - 66, 42, 38, P(10));
      W.painterShadow(r.x0 + 22, B - 32, 1.2, P(2)); R(r.x0 + 34, B - 48, 10, 16, P(4)); R(r.x0 + 36, B - 53, 6, 5, P(4)); R(r.x0 + 36, B - 56, 1, 3, P(4)); R(r.x0 + 39, B - 56, 1, 3, P(4)); R(r.x0 + 41, B - 56, 1, 3, P(4));
      R(r.x0 + 108, B - 24, 9, 5, P(3)); R(r.x0 + 109, B - 23, 2, 2, P(9)); R(r.x0 + 113, B - 23, 2, 2, P(9)); R(r.x0 + 107, B - 19, 11, 7, P(5));
    }
    if (r.id === 'anshitsu' && ST.develop) { R(r.x0 + 5, B - 72, 30, 58, GR[3]); }
    if (lit) flags(r.x0 + 4, r.x1 - 6, B - 69);
  };
  function yardStall() { // the art club's stall in the courtyard, and the newspaper desk
    var R = W.R, y = 299;
    R(16, y - 34, 26, 3, GR[9]); R(16, y - 31, 26, 4, GR[5]); for (var i = 0; i < 7; i++) R(16 + i * 4, y - 27, 2, 2, GR[9]); R(17, y - 25, 1, 25, GR[5]); R(40, y - 25, 1, 25, GR[5]);
    R(18, y - 12, 22, 2, GR[9]); R(19, y - 10, 20, 9, GR[5]); R(22, y - 21, 7, 9, GR[11]); R(24, y - 19, 3, 5, GR[5]);
    R(54, y - 11, 16, 2, GR[8]); R(55, y - 9, 1, 9, GR[4]); R(68, y - 9, 1, 9, GR[4]); R(58, y - 13, 7, 2, GR[11]);
  }
  W.overlay = function () {
    if (ST.stall) yardStall();
    if (ST.police) { var on = Math.floor(W.t * 4) % 2; W.R(576, 270, 140, 30, on ? 'rgba(228,228,233,0.10)' : 'rgba(0,0,0,0)'); }
  };

  // ------------------------------------------------------------------ setups
  function hideAll() { Object.keys(A).forEach(function (k) { if (k !== 'nagi') W.hide(k); A[k].talk = null; A[k].fresh = false; }); }
  function day() { lockUp(); hideAll(); ST.clear = true; ST.sky = 'day'; ST.stall = true; ST.sheet = 'off'; ST.rail = 'broken'; ST.roofOpen = F('roofKey'); ST.girlDown = false; ST.wetEast = false; }
  // the crowd: a word each, and nobody stands in the way
  function crowd() {
    var c = chap();
    mob('mob3', 'c1', 330, -1, async function () { await say('mob3', c === 'c1' ? '「屋上の幽霊」の写真、見た？ 実行委員会室。夜中に見ると、手を振り返してくるんだって！' : '新聞部の部長さん、だいじょうぶかな……。'); });
    mob('mob4', 'c0', 300, 1, async function () { await say('mob4', c === 'c1' ? '二週間も待たされたけど、こんなに晴れるなら、延期も悪くないな。' : '救急車が来てたけど……文化祭、続けていいのかな。先生は、15時までって。'); });
  }
  var SETUP = {
    c1: function () {
      day(); crowd(); ST.sheet = 'on'; ST.rail = 'broken';
      W.place('haru', 'iinkai', 208, -1); W.place('kanae', 'out', 29, 1); W.place('asahina', 'ongaku', 372, -1); W.place('ishii', 'r2b', 318, -1);
      mob('mob1', 'c2', 440, -1, async function () { await say('mob1', '影絵劇、すごくよかった！ 王さまの影がだんだん小さくなって、最後にぽつんと消えるの。'); });
      mob('mob2', 'r2c', 440, 1, async function () { await say('mob2', 'うらめしや〜。……あ、日野か。委員はタダで入っていいよ。'); });
      A.haru.talk = haruPhotos;
      A.kanae.talk = async function () {
        meet('kanae');
        if (F('d_out')) { await say('kanae', '似顔絵、あとで描いてあげる。マフラーは、ちゃんと白のまま残すから。'); return; }
        await say('kanae', '日野さん！ 見て、美術部の似顔絵の店。朝からけっこうお客さんが来てるの。');
        await say('kanae', '私はさっき交代したばかり。山口先生がいたら、「線が多い」って怒られそうな絵ばっかり描いてる。');
        if (G.way('kg1') === 1) await say('kanae', 'あのとき見せた絵ね、仕上げたの。……線は、減らさなかった。先生の背中だけは。');
        await m('渡辺さんが笑うのを、二週間ぶりに見た。');
        await deliver('d_out');
      };
      A.asahina.talk = async function () {
        meet('asahina');
        if (F('d_ong')) { await say('asahina', '13時半の回も、見に来いよ。王さまの声は俺だ。'); return; }
        await say('asahina', '日野か。助かる、午後の回のプログラムが足りなくてな。');
        await say('asahina', '朝の回は満員だったよ。……「画家」の人形は、もう使っていない。箱の一番下に、しまってある。');
        await m('音楽室のスクリーンに、王さまとカラスの影が揺れている。今日の影は、だれもだまさない影だ。');
        await deliver('d_ong');
      };
      A.ishii.talk = async function () {
        if (F('metIshii')) { await say('ishii', '……もう少し、見ていくよ。', { label: 'コートの男の人' }); return; }
        F('metIshii', true);
        await m('長いコートの男の人が、花を持って、山口先生の絵の前に立っている。');
        await say('ishii', '……ああ、すまない。じゃまだったかな。ここの卒業生でね。先生に、絵を教わったんだ。', { label: 'コートの男の人' });
        await say('ishii', '君、そのマフラー……。', { label: 'コートの男の人' });
        await say('nagi', 'え？');
        await say('ishii', 'いや。いい色だと思ってね。', { label: 'コートの男の人' });
      };
      ['haru', 'kanae', 'asahina', 'ishii'].forEach(function (k) { A[k].fresh = !G.st.seen['npc:' + k]; });
    },
    c2: function () {
      day(); crowd(); ST.police = !F('ambul');
      W.place('miyamori', 'yard', 640, -1); W.place('okubo', 'yard', 684, -1); W.place('ishii', 'yard', 654, 1); W.place('haru', 'yard', 588, 1); W.place('kurobe', 'c2', 500, 1);
      A.miyamori.talk = menu('miyamori', async function () {
        await say('miyamori', '高木さんは、今、救急車で運ばれたわ。……だいじょうぶ、息はしっかりしてる。');
        await say('miyamori', 'でも、体がひどく冷えていたの。落ちてから、1時間半以上はたってる。ずっとシートの下にいたのね。');
        await say('nagi', '持ち物は、何かありましたか。');
        await say('miyamori', 'ポケットには生徒手帳だけ。鍵のような物は、なかったわ。……首に、ひもでこすれた跡があったのが気になるけど。');
        await m('高木先輩は、いつも首からカメラを下げていた。……カメラが、ない。');
        G.clue('t_body');
      }, { c_sheet: async function () { await say('miyamori', '寒さよけのつもりなら、顔まで隠さないわ。……誰かが、見えないようにしたのよ。'); } });
      A.okubo.talk = menu('okubo', async function () {
        await say('okubo', '事務長の大久保です。……まったく、困ったことになった。');
        await say('okubo', '屋上は立ち入り禁止だ。生徒が勝手に入って、勝手に落ちた。それだけの話です。');
        await say('nagi', '手すりが、折れていました。');
        await say('okubo', '手すりは5月に直したばかりだ。よほど無茶な寄りかかり方をしたんでしょう。');
        G.clue('t_okubo');
      }, { c_rail: async function () { await say('okubo', '……古い所が残っていたのかもしれん。業者に聞いておく。'); await m('さっきは「直したばかり」と言っていたのに。'); } }, 'そんなことより、お客さんを裏庭に入れないでくれたまえ。');
      A.ishii.talk = menu('ishii', async function () {
        await say('ishii', '驚かせてすまない。警察の石井だ。今日は休みで、山口先生に花を供えに来ただけなんだが……。');
        await say('ishii', '山口先生は、担任だった。手紙をやり取りしていてね。最後の手紙に、君のことが書いてあったよ。');
        await say('ishii', '署には知らせた。だが、文化祭の人ごみの中だ。応援が来るまで、俺ひとりで見るしかない。');
      }, { c_lock: async function () { await say('ishii', '鍵か。……続けてくれ。俺も同じことを考えていた。'); } }, 'なるほど。気づいたことがあったら、なんでも言ってくれ。');
      A.haru.talk = menu('haru', async function () {
        await say('haru', '……先輩。私、まだ手がふるえてて。');
        await say('haru', '高木先輩、今朝いちばんに写真展に来たんです。屋上の写真の前で、ずっと立ってて……「これ、いい写真だね」って。');
        await say('haru', 'そのあと、「決めた。もう一度撮る」って、出ていっちゃったんです。');
        G.tl('9:30', '高木先輩が写真展で「屋上の幽霊」の写真を見る（ハル）');
      });
      A.kurobe.talk = kurobeRoof;
      ['miyamori', 'okubo', 'ishii', 'haru', 'kurobe'].forEach(function (k) { A[k].fresh = !F('met_inv' + k); }); if (F('roofKey')) A.kurobe.fresh = false;
    },
    c3: function () {
      day(); crowd();
      W.place('haru', 'iinkai', 208, -1); W.place('asahina', 'ongaku', 372, -1); W.place('kurobe', 'c0', 440, -1); W.place('miyamori', 'hoken', 352, -1); W.place('morita', 'out', 60, -1); W.place('okubo', 'shokuin', 206, -1);
      mob('mob1', 'c2', 430, -1, async function () {
        await say('mob1', '私、10時の……じゃない、朝の回の影絵劇を見たの。雷のところ、すごかったなあ。2回も鳴って。');
        if (G.has('t_twice')) return;
        await say('nagi', '2回？');
        await say('mob1', 'うん。1回目がゴロゴロ……って鳴って、すぐあとに、ドスン！って。お腹にひびくようなやつ。');
        await say('mob1', '音がね、窓の外から聞こえたの。演劇部って、すごいよね。');
        G.clue('t_twice');
      });
      A.mob1.fresh = !G.has('t_twice');
      mob('mob2', 'r2c', 440, 1, async function () {
        await say('mob2', 'うらめし……って気分じゃないよな。悪い。');
        if (!F('t1040')) { await say('mob2', '朝は大変だったんだぜ。途中でブレーカーが落ちて、本物の真っ暗。お客さん、泣いてたよ。'); return; }
        await say('nagi', '10時40分ごろのことを、覚えてる？');
        await say('mob2', '覚えてるも何も、上で雷みたいな音がして、そのすぐあとだよ。ブレーカーが落ちて、真っ暗になったのは。');
        await say('mob2', '用務員さんがはしごで直してくれてさ。写真部の、ほら、ツインテールの子。あの子が懐中電灯で照らしてくれて助かった。');
        G.clue('t_dark');
      });
      A.asahina.talk = menu('asahina', async function () {
        if (F('t1040') && !F('as1040')) {
          F('as1040', true); await say('asahina', '10時40分？ 舞台の真っ最中だ。王さまの声をやりながら、そでで人形を動かしてた。客が全員、証人だよ。');
          G.clue('t_late'); return;
        }
        await say('asahina', '高木が落ちたって……。あいつ、文化祭の号外を出すんだって、張り切ってたのに。');
        await say('nagi', '朝の回で、変わったことはありませんでしたか。');
        await say('asahina', '変わったことねえ。客がなかなか入らなくて、5分おくれで始めたくらいかな。始まってしまえば、テープに合わせて進むだけだ。');
        await say('asahina', '開演の鐘から最後のカラスまで、音は全部1本のテープに入ってる。そこのデッキだ。見ていいぞ。');
        G.clue('t_late');
      }, {
        t_twice: async function () { await say('asahina', '雷が2回？ いや、1回だ。テープに2回目なんて入ってない。……客席でも、そんな話をしてたな。'); },
        c_tape: async function () { await say('asahina', 'ああ、時間はストップウォッチで測って書いた。1秒もくるわないぞ。鐘が鳴った時から数えて、だ。'); }
      });
      A.kurobe.talk = menu('kurobe', async function () {
        await say('kurobe', '屋上の鍵はな、ちゃんと職員室の箱に戻っとったんだ。だから、誰もおらんと思っとった。');
        if (F('t1040')) {
          await say('nagi', '10時40分ごろは、どこにいましたか。');
          await say('kurobe', 'さあてな。今日は朝から呼ばれっぱなしだ。水が出ない、椅子が足りん、電気が消えた。……時計なんぞ、見とらんよ。');
          G.clue('t_kurobe');
        }
      }, { t_dark: async function () { await say('kurobe', 'おう、それだ！ お化け屋敷のブレーカーな。はしごの下で、ハルくんが照らしてくれたわい。'); } });
      A.miyamori.talk = menu('miyamori', async function () {
        await say('miyamori', '高木さんのご家族には、連絡がついたわ。私も、少ししたら病院へ行くつもり。');
        if (F('t1040')) {
          await say('miyamori', '10時40分？ ……時計は見ていないわ。でも、あの「雷」のときなら覚えてる。ここで、転んだ子のひざを消毒してたの。');
          await say('miyamori', '子どもたちが「雷だ！」って騒いでね。こんなに晴れているのに、おかしいわねって、みんなで窓を見たのよ。');
          G.clue('t_miya');
        }
      });
      A.haru.talk = menu('haru', async function () {
        if (F('t1040')) { await say('haru', '10時40分ですか。私は……ずっとここです。受付に座ってました。……たぶん。今日、人が多くて、もう頭がぐるぐるで。'); G.clue('t_haru'); return; }
        await say('haru', '私にできること、ありますか。影の写真なら、時刻がわかるんです。ほら、そこの見本。外灯の影の向きで。');
        await sampleTalk();
      }, {
        t_dark: async function () { await say('haru', 'あっ……そうだ！ 私、懐中電灯を持って走ったんでした。お化け屋敷。10分くらい、はしごの下にいました！'); G.clue('t_haru', 'はじめは「ずっと写真展にいた」と言っていたが、思い出した。10時40分ごろは【2年C組】で、黒部さんの手もとを懐中電灯で照らしていた。'); },
        c_mphoto: async function () { if (F('sampled')) await say('haru', '何度見ても、10時40分の影です。……影は、うそをつかないはずなんです。'); else await checkPhoto(); }
      });
      A.morita.talk = menu('morita', moritaTalk, { t_twice: async function () { await say('morita', '……へえ。雷が2回。号外に使わせてもらおうかな。'); await m('森田くんは、手帳に何か書こうとして、えんぴつを落とした。'); } }, 'メモしておくよ。……それで、部長の具合は？');
      A.okubo.talk = menu('okubo', async function () {
        if (F('t1040')) {
          await say('nagi', '10時40分ごろは、どちらにいらっしゃいましたか。');
          await say('okubo', 'なぜ、生徒にそんなことを話さなきゃならんのだ。私は忙しい。');
          await m('大久保さんは、目を合わせなかった。'); F('okuboNo', true);
          return;
        }
        await say('okubo', '警察のまねごとは、やめなさい。あれは事故だ。');
      }, {}, '知らんね。仕事のじゃまだ。');
      ['mob1', 'asahina', 'kurobe', 'miyamori', 'haru', 'morita', 'okubo'].forEach(function (k) { if (k !== 'mob1') A[k].fresh = !F('met_inv' + k); });
      if (F('t1040')) freshAt1040();
    },
    c4: function () {
      day(); crowd();
      W.place('haru', 'iinkai', 208, -1); W.place('asahina', 'ongaku', 372, -1); W.place('kurobe', 'c0', 440, -1); W.place('miyamori', 'hoken', 352, -1); W.place('morita', 'out', 60, -1); W.place('okubo', 'shokuin', 206, -1);
      mob('mob1', 'c2', 430, -1, async function () { await say('mob1', '雷の2回目、効果音じゃなかったの……？ じゃあ、あの音……。'); });
      mob('mob2', 'r2c', 440, 1, async function () { await say('mob2', 'お化け屋敷は休憩中。こっちがぞっとする話ばっかりだ。'); });
      A.miyamori.talk = menu('miyamori', async function () {
        await say('miyamori', '大久保さんを疑っているの？ ……そうねえ。');
        await say('miyamori', 'そういえば、手当てが一段落して窓を開けたら、煙が見えたわ。裏庭の焼却炉。文化祭の日にゴミを燃やすなんて、めずらしいと思ったの。');
        G.clue('t_smoke'); G.tl('11:00', '裏庭の焼却炉から煙（三浦先生。時刻は、はっきりしない）');
      }, { c_ash: async function () { await say('miyamori', '灰ね。……焼却炉のふたは重いから、袖をまくらないと、そうなるわ。'); }, c_receipt: async function () { await say('miyamori', '屋上の手すりの修理？ ……見たことないわ。保健室の上だもの、工事をすれば音でわかるはずよ。'); } });
      A.okubo.talk = menu('okubo', async function () {
        if (!G.has('c_ash')) { await say('okubo', '……まだ何か？'); await m('大久保さんが、書類の束をひっくり返した。……背広の袖口が、白い。ほこりじゃない。灰だ。'); G.clue('c_ash'); return; }
        await say('okubo', '私は今日、ずっと職員室だ。裏庭になど、行っていない。');
      }, { c_ash: async function () { await say('okubo', 'なっ……チョークの粉だ。'); await m('事務長さんが、チョークを使うだろうか。'); }, t_smoke: async function () { await say('okubo', '用務員が焼いたんだろう。'); } }, '知らん。');
      A.kurobe.talk = menu('kurobe', async function () { await say('kurobe', '焼却炉？ わしは使っとらん。今日は火気厳禁の日だ。燃やしたやつがおるなら、教えてくれ。'); });
      A.haru.talk = menu('haru', async function () { await say('haru', '森田先輩の写真、影は合ってました。だから、森田先輩じゃない……ですよね。'); });
      A.asahina.talk = menu('asahina', async function () { await say('asahina', '大久保さん？ あの人、この学校に30年いるんだと。旧校舎がまだ使われてたころからだ。'); });
      A.morita.talk = menu('morita', async function () { await say('morita', '大久保さんがあやしいって？ ……そうだよ。僕も、ずっとそう思ってたんだ。'); await m('森田くんは、少し早口になった。'); }, {}, '号外に書くよ。');
      ['miyamori', 'okubo', 'kurobe', 'haru', 'asahina', 'morita'].forEach(function (k) { A[k].fresh = !F('met4' + k); });
    },
    c5: function () {
      day(); crowd(); ST.develop = true;
      W.place('haru', 'anshitsu', 160, -1); W.place('kurobe', 'c2', 500, 1); W.place('kanae', 'r2b', 306, 1); W.place('asahina', 'ongaku', 372, -1); W.place('ishii', 'shokuin', 196, 1); W.place('morita', 'out', 64, -1);
      mob('mob1', 'c2', 430, -1, async function () { await say('mob1', '午後の回も見ちゃった。今度は雷、1回だけだったよ。'); });
      mob('mob2', 'r2c', 440, 1, async function () { await say('mob2', 'もうすぐ片づけか。二週間待って、半日だったな。'); });
      A.kurobe.talk = menu('kurobe', kurobeTells, { c_key: async function () { await say('kurobe', '18時27分だあ？ ばか言え。わしが扉を開けたのは、最終下校の放送が鳴った、もっとあとだぞ。'); } });
      A.kanae.talk = menu('kanae', kanaeTells, { c_mphoto: kanaeTells});
      A.haru.talk = menu('haru', async function () {
        if (!F('waitFilm')) {
          F('waitFilm', true);
          await m('赤い灯りの下で、ハルが小さなタンクを、ゆっくりひっくり返している。');
          await say('haru', '高木先輩のフィルムです。急いで失敗したら、もう二度と見られないから。……待つしか、ないんです。');
          await G.mood('水の落ちる音だけが、聞こえている。', [
            ['となりで、一緒に待つ', ['haru', '……先輩。暗室って、こわくないんです。何も見えないと、みんな同じだから。'], ['m', 'しばらくのあいだ、私たちは、赤い水面だけを見ていた。']],
            ['「幽霊の写真、撮ったこと後悔してる？」', ['haru', '……してません。撮ってなかったら、あの夜、先輩があそこにいたこと、だれも知らないままでした。'], ['haru', 'でも、撮るだけじゃ、だめだったんですね。']],
            ['タンクを支えるのを手伝う', ['haru', 'ゆっくり、です。赤ちゃんを寝かせるみたいに。'], ['m', 'タンクは、思ったより温かかった。']]
          ]);
        }
        await say('haru', 'もう少しです。現像できたら、すぐに走って持っていきますから。');
        if (F('flip') && !G.has('c_nega')) await say('haru', '森田先輩のネガですか？ 引き伸ばし機は、先輩が使ったあと、まだ誰もさわってません。');
      }, {});
      A.asahina.talk = menu('asahina', async function () { await say('asahina', '1日の夜？ 俺は練習のあと、東の階段で下りた。……そういえば、上からどんどんって音がしてたな。雨が扉をたたいてるんだと思った。'); await m('雨じゃ、なかったのかもしれない。'); F('asRoof', true); });
      A.ishii.talk = menu('ishii', async function () {
        await say('ishii', '大久保は、奥の部屋で書類を書かせている。……さっきは助かった。');
        await say('ishii', '朝の影絵劇が始まるころから、俺はここの、ついたての向こうの応接で、お茶を飲んでいた。途中で、鍵の箱がカチャッと鳴ったよ。誰かが鍵を返しに来たんだ。');
        await say('nagi', '顔は、見ましたか。');
        await say('ishii', 'いや、ついたてで見えなかった。足音も軽かったし、生徒だろうと思っただけだ。……刑事失格だな。');
        F('ishiiBox', true);
      }, { c_key: async function () { await say('ishii', '10時47分。……そうか。俺が聞いた、あの音だ。'); } });
      A.morita.talk = menu('morita', async function () { await say('morita', '部長のカメラ、見つかったんだって？ ……中の写真、もう見た？'); await m('森田くんの指が、耳のえんぴつを何度もさわっている。'); }, { c_key: async function () { await say('morita', '……へえ。部長、鍵を返してたんだ。'); } }, '……今、いそがしいんだ。');
      ['kurobe', 'kanae', 'haru', 'asahina', 'ishii', 'morita'].forEach(function (k) { A[k].fresh = !F('met5' + k); });
    }
  };
  // witnesses start anew with each chapter: their first talk is the chapter's own
  function newTalks(c) { ['kurobe', 'kanae', 'haru', 'asahina', 'ishii', 'morita', 'miyamori', 'okubo'].forEach(function (k) { delete G.st.flags['met_inv' + k]; }); F('talks' + c, true); }
  function freshAt1040() { [['asahina', 'as1040'], ['kurobe', 't_kurobe'], ['miyamori', 't_miya'], ['haru', 't_haru'], ['okubo', 'okuboNo'], ['morita', 'c_mphoto'], ['mob2', 't_dark']].forEach(function (a) { A[a[0]].fresh = !(F(a[1]) || G.has(a[1])); }); }

  // ------------------------------------------------------------------ chapter 1
  async function deliver(k) {
    F(k, true); SND.play('pick');
    var c = ['d_ong', 'd_out', 'd_r2b'].filter(function (x) { return F(x); }).length; G.toast('プログラムを配った（' + c + '/3）'); G.setTime(['12:33', '12:36', '12:40', '12:44'][c]);
    goal1();
  }
  function goal1() {
    var L = [['d_ong', '3階の音楽室'], ['d_r2b', '2階の2年B組'], ['d_out', '1階の中庭']].filter(function (a) { return !F(a[0]); }).map(function (a) { return a[1]; });
    G.objective(!F('photos') ? '2階の実行委員会室で、ハルの写真展を見る' : L.length ? '午後のプログラムを配る：' + L.join('、') : '実行委員会室のハルと、ゴミを裏庭へ出しに行く');
    if (!L.length) A.haru.fresh = true;
  }
  async function haruPhotos() {
    meet('haru');
    if (!F('photos')) {
      await say('haru', 'ナギ先輩！ 見てください。「屋上の幽霊」、すごい人気なんですよ。');
      G.pic('roof');
      await m('あの夜の、19時08分の写真。雨の屋上に、細い人影がひとつ。片手を上げている。');
      await say('haru', '……でも私、幽霊だと思えなくて。');
      await say('nagi', 'どうして？');
      await say('haru', 'だって、手を振ってるみたいじゃないですか。私に。');
      var c = await G.choose(['「うん。手を振ってるね」', '「雨で、ぶれただけかも」'], 'ハルに、なんて言おう。', 'haru');
      F('wave', c === 0);
      if (c === 0) await say('haru', 'ですよね。……誰だったんだろう。返事、してあげたかったな。');
      else await say('haru', 'そう、ですよね。雨、すごかったし。……でも、なんだか気になるんです。');
      G.pic(null);
      await say('haru', 'あ、午後のプログラム、預かってます。音楽室と、2年B組と、中庭。先輩が配ってくれるんですよね。');
      F('photos', true); goal1();
      return;
    }
    if (!['d_ong', 'd_out', 'd_r2b'].every(function (k) { return F(k); })) { await say('haru', '配り終わったら、一緒にゴミ出しに行きましょう。写真のパネルを作ったら、くずが山もりで。'); return; }
    await say('haru', 'おかえりなさい！ じゃあ、行きましょう。……あ、でも暗室のゴミは、あとで。今、使用中なんです。');
    F('trash', true); G.endExplore();
  }
  async function trashScene() {
    G.setTime('12:46');
    W.place('nagi', 'c1', 196, -1); W.place('haru', 'c1', 212, -1); W.follow('nagi'); W.snapCam();
    SND.play('door'); W.place('morita', 'c1', 150, 1);
    await m('暗室の「使用中」の札が裏返って、男子がひとり出てきた。左の腕に、腕章を通しながら。');
    meet('morita');
    await say('morita', 'やあ、日野さん。暗室、借りてたよ。号外に使う写真を焼いてたんだ。');
    await say('haru', '森田先輩、高木先輩はどうしたんですか？ 朝から見てないんですけど。');
    await say('morita', '……部長？ さあ。取材で、あちこち飛び回ってるんじゃないかな。');
    await m('新聞部の副部長、森田ケイくん。耳にはさんだえんぴつが、トレードマーク。');
    await Promise.all([W.walk('morita', 'c0', 128, { run: true }), G.wait(900)]); W.hide('morita');
    await Promise.all([W.walk('nagi', 'yard', 640, { run: true }), W.walk('haru', 'yard', 660, { run: true })]);
    G.setTime('12:50'); A.nagi.facing = -1; A.haru.facing = -1;
    await say('haru', 'わあ、まだあったんですね、二週間前の段ボール。延期になって、だれも片づけなかったんだ。');
    await m('校舎の裏は、しんとしている。表のにぎわいが、うそみたいだ。');
    SND.play('wind'); await G.wait(700);
    await n('風が吹いて、ブルーシートのはしがめくれた。');
    await say('haru', '先輩。……靴が、見えます。');
    SND.play('sting'); G.shake(); await G.wait(500);
    await W.walk('nagi', 'yard', 630); ST.sheet = 'off'; ST.girlDown = true; SND.play('slide'); await G.wait(700);
    await say('nagi', '高木先輩！', { shake: true });
    await m('新聞部の部長、高木ミサ先輩。目を閉じたまま動かない。……でも、手首が、あたたかい。');
    await say('nagi', '生きてる。ハル、三浦先生を呼んで。走って！');
    await say('haru', 'は、はい！');
    await m('見上げると、屋上の手すりが折れて、ぶら下がっていた。');
    W.lookAt(560, 90); await G.wait(1800);
    W.follow('nagi');
  }

  // ------------------------------------------------------------------ chapter 2
  async function kurobeRoof() {
    meet('kurobe');
    if (F('roofKey')) { await say('kurobe', '端には寄るなよ。手すりは、もうあてにならん。'); return; }
    await say('kurobe', 'ナギくんか。……シートの下から見つかったと聞いて、すぐ屋上へ上がったんだ。鍵が、かかっとった。');
    await say('nagi', '鍵が？');
    await say('kurobe', 'ああ。だから職員室へ取りに行った。鍵は、ちゃんと箱に戻っとったよ。');
    await say('nagi', '屋上から、鍵はかけられますか。');
    await say('kurobe', 'いや。外側には鍵穴がない。かけるのも開けるのも、階段の側からだけだ。');
    G.clue('c_lock');
    F('roofKey', true); ST.roofOpen = true; SND.play('door');
    await say('kurobe', '今、開ける。石井さんも、見ていいと言っとる。……気をつけてな。');
    G.objective('屋上と裏庭を調べる。本当に、ただの事故なのか？');
  }

  // ------------------------------------------------------------------ chapter 3
  async function sampleTalk() {
    G.pic('shade');
    await say('haru', '写真展のために、晴れた日に、中庭の外灯を同じ所から撮ったんです。カメラは北向き。');
    await say('haru', 'この町で太陽がいちばん高いのは、11時半ごろ。そのとき、影はまっすぐ奥へのびます。その前は左へ、あとは右へかたむくんです。');
    G.clue('c_shade');
  }
  async function moritaTalk() {
    if (!F('t1040')) {
      await say('morita', '部長が、屋上から……。うそだろ。だって、鍵は……いや、なんでもない。');
      await say('nagi', '最後に会ったのは、いつ？');
      await say('morita', '朝の、9時半ごろかな。写真展を見て、怒ったみたいに出ていったよ。');
      return;
    }
    await say('nagi', '森田くん。10時40分ごろは、どこにいた？');
    await say('morita', '10時40分？ それなら、ここだよ。中庭で取材をしてた。……証拠もある。');
    G.pic('mphoto');
    await say('morita', 'ちょうどそのころ、店の人に撮ってもらった写真だ。「お祭りの中庭と記者」ってね。号外のすみに、のせるつもりだった。');
    await m('中庭の壁の前に、森田くんがまっすぐ立っている。足もとから、影がのびている。');
    await say('morita', '影を見れば、時間がわかるんだろ。写真展に見本があった。小川さんに、比べてもらえばいい。');
    G.clue('c_mphoto');
    G.objective('森田の写真を、写真展の「影の見本」と比べる');
  }
  async function checkPhoto() {
    if (!G.has('c_shade')) await sampleTalk();
    await say('nagi', 'ハル。この写真、何時に撮ったものか、わかる？');
    G.pic(null);
    await G.puzzle('cards', {
      title: '影の時刻', q: '森田くんの写真の影は、見本のどれと同じ向き？', answer: 's1', pic: 'mphoto', hint: '影が写真の左へのびているか、右へのびているか。足もとから、影の先を目で追ってみよう。',
      items: [['s1', '10:40', -0.45], ['s2', '11:30', 0], ['s3', '12:20', 0.45]].map(function (a) { return { id: a[0], name: a[1], draw: function (R) { R(0, 0, 48, 40, GR[8]); R(0, 0, 48, 13, GR[9]); for (var i = 0; i < 20; i++) R(23 + i * a[2] * 1.3, 35 - i, 3, 1, GR[4]); R(23, 6, 3, 30, GR[2]); R(20, 3, 9, 4, GR[2]); } }; }),
      wrong: '影のかたむきが、ちがう。もう一度、足もとから見てみよう。'
    });
    F('sampled', true); SND.play('right');
    await say('haru', '左にかたむいて、この角度……。10時40分の見本と、ぴったり同じです。');
    await say('haru', '太陽の影は、だれにも動かせません。森田先輩は、10時40分に、中庭にいたんだと思います。');
    await m('影は、うそをつかない。……今度の影は、本物だ。');
    G.tl('10:40', '森田が中庭にいる写真（影の向きが合う）');
    goal3();
  }
  var WIT = ['t_late', 't_miya', 't_dark', 't_kurobe', 't_haru'];
  function goal3() {
    if (!F('t1040')) { G.objective('高木先輩が落ちた時刻を突き止める。3階の影絵劇で、何か音がしたらしい'); return; }
    var left = []; if (!F('as1040')) left.push('佐藤先輩'); if (!G.has('t_kurobe')) left.push('黒部さん'); if (!G.has('t_miya')) left.push('三浦先生'); if (!G.has('t_haru')) left.push('ハル'); if (!G.has('c_mphoto')) left.push('森田'); if (!F('okuboNo')) left.push('大久保さん');
    G.objective(left.length ? '10時40分にどこにいたかを聞く：' + left.join('、') : !F('sampled') ? '森田の写真を、写真展の「影の見本」と比べる' : !G.has('t_dark') ? '話だけでは足りない。10時40分ごろを見ていた生徒を探す' : '10時40分の居場所を、地図にまとめる（推理する）');
  }
  function ready3() { return !F('t1040') ? all(['c_prog', 'c_tape', 't_late', 't_twice']) : all(['t_miya', 't_dark', 't_kurobe', 't_haru', 'c_mphoto']) && F('sampled') && F('okuboNo') && F('as1040'); }
  async function deduce3() {
    if (!F('t1040')) {
      await m('雷は1回のはずなのに、お客さんは2回聞いた。2回目は、窓の外から。……それが、高木先輩の落ちた音だ。');
      await G.phase(async function () {
        await G.puzzle('clock', {
          title: '落ちた時刻', q: '高木先輩が落ちたのは、何時何分ごろ？ 時計の針を合わせる。', start: '10:00', answer: '10:40', from: '10:00', to: '11:30',
          hint: 'プログラムの開演時刻、おくれた分、テープの雷までの分。3つを足してみよう。',
          soft: function (v) { return { '10:35': 'プログラムの10時25分に、テープの10分。……でも、朝の回は時間どおりに始まったんだっけ？', '10:30': '10時半は、朝の回が本当に始まった時刻だ。雷は、そこからテープの何分めだろう。', '10:25': 'それは、プログラムに書いてある開演時刻だ。' }[v]; },
          wrong: 'その時刻だと、話が合わない。プログラム、佐藤先輩の話、テープを、順番に見直そう。'
        });
      });
      F('t1040', true); G.tl('10:40', '影絵劇の雷が鳴り、高木先輩が屋上から落ちる');
      await say('nagi', '10時25分の開演が、5分おくれて10時半。雷は、その10分あと。……10時40分だ。');
      await m('10時40分。みんながこの校舎で笑っていた、ちょうどそのとき。');
      await m('屋上にいたもうひとりは、だれ？ 10時40分の居場所を、みんなに聞いてみよう。');
      newTalks('1040'); freshAt1040(); goal3();
      return;
    }
    await m('みんなの話を、地図にまとめてみよう。本人の話だけじゃなく、見た人の話も合わせて。');
    var pl = [['ongaku', '音楽室', 92, 12, 66, 36], ['iinkai', '写真展', 38, 50, 46, 36], ['r2b', '2年B組', 86, 50, 40, 36], ['r2c', '2年C組', 128, 50, 54, 36], ['out', '中庭', 4, 88, 32, 36], ['shokuin', '職員室', 38, 88, 52, 36], ['hoken', '保健室', 92, 88, 44, 36], ['souko', '倉庫', 138, 88, 44, 36], ['unk', '居場所がわからない', 48, 130, 96, 36]];
    await G.phase(async function () {
      await G.puzzle('assign', {
        title: '10時40分の地図', q: '10時40分、だれがどこにいた？', hint: 'ハルと黒部さんは、自分ではよく覚えていない。ふたりを見ていた生徒がいる。',
        items: ['asahina', 'haru', 'kurobe', 'miyamori', 'morita', 'okubo'].map(function (k) { return { id: k, name: G.CHARS[k].short, draw: function (R, x, y, on) { if (on && Math.floor(W.t * 3) % 2) R(x - 7, y + 1, 14, 1, GR[11]); W.figure(R, k, x, y, 1); } }; }),
        places: pl.map(function (a) { return { id: a[0], name: a[1], x: a[2], y: a[3], w: a[4], h: a[5] }; }),
        answer: { asahina: 'ongaku', haru: 'r2c', kurobe: 'r2c', miyamori: 'hoken', morita: 'out', okubo: 'unk' },
        soft: function (v) {
          if (v.haru === 'iinkai') return 'ハルは「ずっと写真展にいた、たぶん」と言っていた。……でも、別の場所でハルを見た人がいる。';
          if (v.okubo !== 'unk') return '大久保さんは、どこにいたか答えなかった。勝手に決めつけるのは、よくない。';
          if (v.kurobe === 'unk') return '黒部さんは覚えていなかったけれど、黒部さんを見た人がいるはずだ。';
        },
        wrong: function (v) { var c = G.PUZZLES.assign.wrongCount(this, v); return 'どこかがちがう。' + c + '人の居場所が、手帳の話と合わない。'; }
      });
    });
    await say('nagi', 'ハルと黒部さんは、お化け屋敷。三浦先生は保健室。佐藤先輩は舞台。森田くんは中庭で写真に写っていた。');
    await say('nagi', '10時40分の居場所を言えないのは、ひとりだけ。');
    await m('大久保さん。……手すりは「直したばかり」だと言った人だ。');
    F('map1040', true); G.endExplore();
  }

  // ------------------------------------------------------------------ chapter 4
  function goal4() {
    G.objective(all(['c_receipt', 'c_ash', 't_smoke']) ? '証拠はそろった。大久保さんと話す（推理する）' : '大久保さんが何をしたのか調べる：裏庭の焼却炉、職員室、保健室');
  }
  async function receipt() {
    if (G.has('c_receipt')) { G.pic('receipt'); await m('「屋上手すり修繕　850,000円」。工事をした店の名前は、焼けて「…タ建工」しか読めない。'); return; }
    await m('焼却炉のふたは、まだほんのりあたたかい。灰の中に、焼け残った紙が4枚。');
    await m('もとは、1枚の紙だったみたいだ。つなげたら、読めるかもしれない。');
    await G.puzzle('strips', { title: '焼け残った紙', q: '4枚の切れはしを、もとの順番にならべる。', pic: W.PICS.receipt, x: 16, y: 54, w: 160, h: 74, n: 4, start: [2, 0, 3, 1], free: true, wrong: 'まだ、字がつながらない。上の横の線と、文字の切れ目を見てみよう。', hint: '一番上の「領収書」の字が、まん中でつながる。左はしの紙は、「屋上」で始まる。' });
    SND.play('page'); G.pic('receipt');
    await n('「領収書　屋上手すり修繕　850,000円　…タ建工」', { label: 'つながった紙' });
    await say('nagi', '85万円……。でも、手すりはさびたままだった。');
    await m('お金は払ったことになっているのに、工事はしていない。……山口先生が見つけた、ポスターの代金と同じだ。');
    G.clue('c_receipt'); goal4();
  }
  async function deduce4() {
    G.setTime('13:58'); W.place('ishii', 'shokuin', 236, -1); W.place('nagi', 'shokuin', 224, -1); W.place('miyamori', 'shokuin', 246, -1); W.snapCam();
    A.okubo.facing = 1; SND.tension(true);
    await say('ishii', '日野さん。……話を、聞かせてもらおうか。大久保さんも、いいですね。');
    await say('okubo', '何度も言わせないでくれ。私は今日、ずっとここにいた。');
    await G.phase(async function () {
      await G.testimony({
        who: 'okubo', title: '大久保さんの言い分', hint: '大久保さんの背広を、よく見てみよう。そして、焼却炉に残っていた物は？', pool: ['c_ash', 'c_receipt', 't_smoke', 'c_sheet'],
        statements: [
          { text: '今日は、裏庭には一歩も行っていない。', answer: ['c_ash'], press: async function () { await say('okubo', '職員室で書類をまとめていた。それが私の仕事だ。'); await m('そう言いながら、袖口を手で払っている。'); } },
          { text: '高木くんのことは、君たちが見つけるまで知らなかった。', press: async function () { await say('okubo', '知っていれば、とっくに救急車を呼んでいる。'); await say('miyamori', '……本当に？'); } }
        ],
        soft: { t_smoke: '煙？ 用務員がゴミを焼いたんだろう。私が焼いたという証拠がどこにある。', c_receipt: 'そんな紙が焼却炉にあったとして、だれが入れたかはわからんだろう。' }, softAt: [0],
        wrong: 'それが、私と何の関係がある。'
      });
      await say('nagi', 'では、その袖の灰は、どこでついたんですか。黒部さんは、今日は焼却炉を使っていません。');
      await say('okubo', '……っ。わかった、わかった。ゴミを少し焼いただけだ。');
      await G.testimony({
        who: 'okubo', title: '大久保さんの言い分（2）', hint: '焼いた物が、本当にただのゴミだったかどうか。', pool: ['c_rail', 'c_receipt', 't_okubo', 't_smoke'],
        statements: [
          { text: '11時すぎに、焼却炉で古い書類を焼いた。それは認める。', press: async function () { await say('miyamori', '私が見た煙ね。'); } },
          { text: '焼いたのは、ただのゴミだ。やましい物など、何もない。', answer: ['c_receipt'], press: async function () { await say('okubo', '学校には、いらない紙が山ほどあるんだよ。'); } },
          { text: '高木くんには、気づかなかった。', press: async function () { await say('ishii', '焼却炉から段ボールの山まで、歩いて10歩だ。……気づかなかった？'); } }
        ],
        soft: { c_rail: '手すりがさびていた？ だから何だ。それと、焼いた紙に何の関係がある。' }, softAt: [1], wrong: '話をそらさないでもらいたい。'
      });
    });
    G.pic('receipt');
    await say('nagi', '「屋上手すり修繕　850,000円」。直していない手すりの、領収書です。');
    G.pic(null);
    await say('ishii', '工事をしたことにして、金だけを抜いた。……高木さんは、それを記事にするつもりだった。');
    await say('okubo', '…………。');
    await say('okubo', '……死んでいると、思ったんだ。', { shake: true });
    await say('okubo', '紙を焼きに行ったら、段ボールの上に、あの子がいた。声をかけても動かん。上を見たら、手すりが折れている。……私が、直していない手すりが。');
    await say('miyamori', '息は、ありました。11時に呼んでくれていたら、2時間早く、病院へ行けたのに。');
    var c = await G.choose(['「なぜ、助けを呼ばなかったんですか」', '「カメラを、返してください」'], '何を聞く？');
    if (c === 0) {
      await say('okubo', '手すりのことが知れたら、終わりだと……。シートをかけて、考える時間がほしかった。考えて、考えて……2時間、何もできなかった。');
      await say('okubo', '……二度目なんだ。こんなことは。');
      await say('nagi', '二度目？'); await m('大久保さんは、それきり、その話をしなかった。');
      await say('okubo', 'カメラは、そこの引き出しだ。写っていたらと思うと、こわくて……。中は、見ていない。');
    } else {
      await say('okubo', '……そこの引き出しだ。手すりを撮っていたと思ったら、こわくなって。中は、見ていない。本当だ。');
      await say('okubo', 'シートをかけたのも、私だ。考える時間がほしかった。……それだけなんだ。');
      await say('okubo', '……二度目だというのに。私は、また。');
      await say('nagi', '二度目？'); await m('大久保さんは、口を閉じて、もう何も言わなかった。');
    }
    await say('ishii', '屋上で、高木さんと争ったのも、あなたですか。');
    await say('okubo', 'ちがう！ それは、ちがう。あのとき私は、ここであんたにお茶を出していたじゃないか！ 上で雷みたいな音がして、あんた、湯のみを置いただろう！');
    await say('ishii', '……雷、だと？');
    await say('nagi', '10時40分の音です。高木先輩が、落ちたときの。');
    await say('ishii', '……本当だ。覚えている。晴れているのに妙だなと、この人と顔を見合わせた。山口先生の思い出話を、していたんだ。……くそ。俺が、この人のアリバイだ。');
    SND.tension(false);
    await m('見て、シートをかけて、立ち去った人。……でも、屋上にいたもうひとりは、別にいる。');
    G.tl('11:05', '大久保さんが高木先輩を見つけ、シートをかけて隠す'); F('okuboDone', true);
    await say('ishii', 'カメラにはフィルムが残っている。小川さんに頼めるか。署に送るより、ずっと早い。');
    G.endExplore();
  }

  // ------------------------------------------------------------------ chapter 5
  async function kurobeTells(again) {
    if (again) { await say('kurobe', '扉を開けたら、ずぶぬれの高木くんが立っとった。……もっと早く、言うべきだった。'); return; }
    await say('kurobe', '……ナギくん。わしは、黙っとったことがある。');
    await say('kurobe', '山口先生が亡くなった、あの晩だ。最終下校の放送が鳴って、モップを片づけて、屋上の戸じまりを見に上がった。そしたら扉の向こうで、だれかがたたいとる。');
    await say('kurobe', '開けたら、ずぶぬれの高木くんだ。唇が真っ青でな。……何時だったかは、覚えとらん。わしも、頭がまっしろだった。');
    await m('最終下校の放送は、19時10分。……それより、あと。');
    await m('19時08分。ハルの写真の、手を上げた人影。……あれは。');
    await say('nagi', 'どうして、言ってくれなかったんですか。');
    await say('kurobe', '「記事になるまで、黙っていて」と頼まれた。……いや、言い訳だな。先生があんなことになって、わしは、言いそびれたんだ。');
    await say('nagi', '先輩は、だれに閉じこめられたって？');
    await say('kurobe', '言わんかったよ。「風で閉まったのかも」ってな。……だが、風で鍵はかからん。');
    G.clue('t_roof'); G.tl('19:08', '【11月1日】屋上の高木先輩が、中庭のハルに手を振る'); G.tl('19:10', '【11月1日】最終下校の放送。このあと、黒部さんが高木先輩を助け出す');
    goal5();
  }
  async function keybook() {
    G.pic('keylog');
    await m('職員室の、屋上の鍵の貸出簿。11月1日。高木先輩が17時50分に借りて……返したのは、18時27分？');
    if (G.has('t_roof')) await m('おかしい。先輩は、19時10分の放送よりあとまで、屋上に閉じこめられていたのに。');
    await m('今日もだ。10時20分に借りて、返したのは10時47分。落ちたのは、10時40分なのに。');
    G.clue('c_key');
    if (F('ishiiBox')) await m('石井さんが聞いた、鍵の箱の音。……返しに来たのは、高木先輩じゃない。');
    goal5();
  }
  async function kanaeTells(again) {
    if (again === true) { await say('kanae', '当番表だと、私の店番は12時15分から。写真は、そのあと。……何分かまでは、ごめん。'); return; }
    if (G.has('t_kanae')) { await say('kanae', 'うん、この写真。……でも、なんだか変。どこが変なのかな。'); return; }
    await say('kanae', 'さっきまで、体育館へ絵を運んでたの。高木先輩のこと、今、聞いて……。');
    await say('nagi', '渡辺さん。森田くんのこの写真、撮ったのはだれか知ってる？');
    G.pic('mphoto');
    await say('kanae', 'あ、これ、私が撮ったやつだ。店番をしてたら、「記念に1枚」って頼まれて。');
    await say('nagi', '……店番は、何時から？');
    await say('kanae', '当番表だと、12時15分から。交代したの、日野さんにも言ったよね。朝は、別の子の番だった。');
    await say('kanae', '森田くん、やけに細かくてね。自分で腕章を外して、「外灯の柱は入れないで、まっすぐ正面から」って。……交代して、何人めのお客さんだったかな。まだ、いすも温まってないころ。');
    G.pic(null);
    await m('お昼の、12時15分よりあと？ でも、影は10時40分の向きだった。……どういうこと？');
    G.clue('t_kanae'); goal5();
  }
  function goal5() {
    if (F('flip') && !G.has('c_nega')) { G.objective('写真を焼いた暗室で、証拠を探す'); return; }
    var l = []; if (!G.has('t_roof')) l.push('3階の黒部さん'); if (!G.has('t_kanae')) l.push('2年B組の渡辺'); if (!G.has('c_key')) l.push('職員室の鍵の貸出簿'); if (!G.has('c_draft')) l.push('中庭の新聞部の机');
    G.objective(l.length ? 'もうひとりを探す：' + l.join('、') : !F('flip') ? '森田の写真を、もう一度よく見る（推理する）' : !F('hands') ? '鍵の貸出簿の字を、くらべる（推理する）' : '石井さんに知らせて、屋上へ');
  }
  function ready5() { return !F('flip') && G.has('t_kanae') ? true : F('flip') && !F('hands') && all(['c_key', 'c_draft', 't_roof']) && G.has('c_nega'); }
  async function deduce5() {
    if (!F('flip')) {
      await m('撮ったのは、お昼すぎ。でも、影は10時40分の向き。……写真の中に、おかしな所があるはずだ。');
      await G.phase(async function () {
        await G.puzzle('spot', {
          title: '写真のおかしな所', q: 'この写真の中で、あるはずのない場所にある物は？ タップして示す。', pic: 'mphoto', any: true, answer: ['pocket', 'pencil'],
          areas: [{ id: 'pocket', x: 88, y: 72, w: 12, h: 13, name: '胸のポケット' }, { id: 'pencil', x: 104, y: 44, w: 9, h: 12, name: '耳のえんぴつ' }, { id: 'lamp', x: 41, y: 21, w: 7, h: 100, name: '外灯の柱' }, { id: 'arm', x: 109, y: 68, w: 8, h: 30, name: '袖' }, { id: 'armL', x: 82, y: 68, w: 6, h: 30, name: '袖' }, { id: 'shadow', x: 54, y: 78, w: 27, h: 56, name: '影' }, { id: 'win', x: 48, y: 28, w: 96, h: 14, name: '校舎の窓' }, { id: 'shoe', x: 88, y: 128, w: 26, h: 9, name: '靴' }],
          hint: '森田くん本人を思い出そう。シャツのポケットは、どちらの胸についていた？',
          soft: function (v) { return { shadow: '影の向きは、見本とぴったり同じ。……だから困っている。影じゃなくて、森田くん自身を見てみよう。', lamp: '外灯の柱が、はしで切れている。渡辺さんに「入れないで」と頼んだ所だ。たしかに変だけど、これだけでは時刻はわからない。', arm: '腕章がない。自分で外したと、渡辺さんが言っていた。……どうして、字の書いてある物を外したんだろう。', armL: '腕章がない。自分で外したと、渡辺さんが言っていた。……どうして、字の書いてある物を外したんだろう。' }[v[0]]; },
          wrong: 'そこは、おかしくない。森田くんの身につけている物を、ひとつずつ見てみよう。'
        });
      });
      G.pic('mphoto'); await say('nagi', '制服のシャツのポケットは、左の胸にある。でも、この写真の森田くんは、右の胸にポケットがある。');
      await say('nagi', 'えんぴつも、いつもと反対の耳だ。……この写真は、裏返しに焼かれてる。');
      await G.wait(400); SND.play('flip'); G.flash(); G.pic('mtrue'); await G.wait(900);
      await m('ネガを裏向きにして焼けば、右と左が入れかわる。腕章を外したのは、字が裏返しになるからだ。');
      await m('もとに戻すと……影が、反対を向いた。');
      await G.phase(async function () {
        await G.puzzle('clock', {
          title: '本当の時刻', q: '写真をもとに戻した。この影は、本当は何時何分の影？', start: '11:30', answer: '12:20', from: '11:00', to: '13:30',
          hint: '影は11時半にまっすぐになり、その前と後ろで、左右がさかさまになる。10時40分は、11時半の何分前？',
          soft: function (v) { return { '10:40': 'それは、裏返しの写真にだまされていたときの答えだ。', '12:15': '12時15分は、渡辺さんの店番が始まった時刻。写真を撮ったのは、そのあとだ。影から、もっとはっきり決められるはず。', '11:30': '11時半なら、影はまっすぐ奥へのびる。この影は、右へかたむいている。' }[v]; },
          wrong: '影の見本を思い出そう。11時半をまん中にして、10時40分と、ちょうど反対がわになる時刻は？'
        });
      });
      F('flip', true);
      G.pic('mtrue'); await say('nagi', '10時40分は、11時半の50分前。反対がわは、50分あと。……12時20分。渡辺さんが店番をしていた時刻だ。');
      G.pic(null);
      await m('10時40分に、森田くんは中庭にいなかった。太陽の影が、はじめは犯人の味方をしていたんだ。');
      G.tl('12:20', '渡辺が中庭で森田の写真を撮る（本当の時刻）');
      await m('写真が裏返しだという証拠がほしい。焼いた所……12時半すぎ、暗室は「使用中」だった。');
      goal5(); return;
    }
    await m('鍵を返したのは、高木先輩じゃない。……貸出簿の時刻は、返した人が自分で書く。');
    await G.phase(async function () {
      await G.puzzle('spot', {
        title: '同じ字', q: '下の「号外　第47号」と、同じ人が書いた時刻を、2つ選ぶ。', pic: 'hands', n: 2, areas: W.KEYROWS, answer: ['0b', '4b'], tip: '上の表の、時刻をタップ（2つ）',
        hint: '「7」の形を見くらべよう。号外の「7」には、まん中に横棒がある。',
        soft: function (v) { if (v.indexOf('0b') >= 0 || v.indexOf('4b') >= 0) return 'ひとつは合っている気がする。もうひとつの「7」を、もう一度よく見よう。'; },
        wrong: '「7」の書き方がちがう。号外の「7」のくせを、よく見よう。'
      });
    });
    F('hands', true);
    G.pic('hands');
    await say('nagi', '1日の18時27分と、今日の10時47分。どちらの「7」にも、横棒がある。号外の「第47号」と、同じ字だ。');
    G.pic(null);
    await say('nagi', '森田くんが鍵をかけて、森田くんが返した。……二週間前の夜も、今日も。');
    await m('友だちの名前を、こんなふうに見つけたくなかった。');
    G.tl('18:27', '【11月1日】森田が屋上の鍵を返す'); G.tl('10:47', '森田が屋上の鍵を返す');
    G.endExplore();
  }

  // ------------------------------------------------------------------ chapter 6
  async function rooftop() {
    day(); ST.roofOpen = true; ST.develop = false;
    W.place('nagi', 'roof', 470, -1); W.place('morita', 'roof', 436, 1); W.place('ishii', 'roof', 500, -1); W.place('kanae', 'roof', 412, 1); W.place('kurobe', 'roof', 396, 1); W.place('asahina', 'roof', 380, 1);
    W.follow(null); W.lookAt(448, 60); W.snapCam(); G.setTime('14:40'); SND.tension(true);
    await m('屋上の床に、みんなの影が長くのびている。14時40分。日が、かたむき始めていた。');
    if (G.way('kg1') === 2) await m('ポケットの中で、「19:50」の紙にさわる。ハルは今、暗室で、最後の1枚を待っている。');
    await say('morita', '日野さん。……話って、なに？ 号外のしめ切りがあるんだけど。');
    await say('nagi', '号外は、もう出さなくていいよ。森田くん。');
    await say('nagi', '高木先輩が落ちたとき、ここにいたのは、あなただ。');
    await say('morita', '……冗談だろ。10時40分、僕は中庭にいた。写真を見ただろ？ 影の向きも合ってたって、小川さんが言ったじゃないか。');
    await G.phase(async function () {
      await G.ask({ q: '「写真がある」という森田くんに、つきつける物は？', kind: 'clue', answer: ['c_nega'], pool: ['c_nega', 't_kanae', 'c_shade', 'c_key'], who: 'morita', hint: '写真が裏返しに焼かれたことを、動かぬ形で残している物は？',
        soft: { t_kanae: '渡辺さんは忙しかったんだ。時間なんて、勘ちがいするよ。' }, wrong: 'それが、僕の写真と何の関係があるの？' });
      G.pic('nega');
      await say('nagi', '暗室の引き伸ばし機に、ネガが裏向きのまま残っていた。あの写真は、左右が逆なんだ。');
      G.pic('mtrue');
      await say('nagi', 'もとに戻すと、影は右へのびる。12時20分の影。ポケットも、ちゃんと左の胸にある。');
      G.pic(null);
      await say('kanae', '……やっぱり、私が撮ったのは、お昼だったんだ。私の覚えちがいじゃ、なかった。');
      await say('morita', '…………。写真を焼きまちがえただけだよ。中庭にいたのは本当だ。だいたい、屋上に入るには鍵がいる。僕は、屋上の鍵なんて、さわったこともない。');
      await G.ask({ q: '「さわったこともない」という森田くんに、つきつける物は？', kind: 'clue', answer: ['c_key'], pool: ['c_key', 'c_draft', 'c_lock', 't_roof'], who: 'morita', hint: '森田くんが鍵にさわったことを、森田くん自身の手が書き残している。',
        soft: { c_draft: '僕の字だけど、それが何？', c_lock: '鍵がかかってたんだろ。僕がかけたって、どうして言えるの？' }, wrong: 'それで、僕が鍵にさわったことになるの？' });
      G.pic('hands');
      await say('nagi', '鍵を返した時刻。1日の18時27分と、今日の10時47分。「7」に、横棒がある。あなたの字だ。');
      G.pic(null);
      await say('kurobe', '1日の晩、高木くんは最終下校の放送のあとまで、ここに閉じこめられとったんだぞ。鍵が18時半前に返るわけが、ない。');
      await say('ishii', '今日の10時47分。俺は、鍵の箱が鳴るのを聞いた。……君だったんだな。');
      await say('morita', '…………。……鍵は、返したよ。頼まれたんだ、先輩に。「先に戻って、返しておいて」って。');
      await say('morita', '先輩はひとりで落ちたんだ。僕は、その場にいなかった。……だれも、いなかった！', { shake: true });
      if (!G.has('c_last')) {
        await m('だれも、いなかった。……そう言われたら、証拠がない。屋上には、もう何も残っていない。');
        SND.play('step'); await G.wait(500); SND.play('step'); await G.wait(400);
        await n('階段を、だれかが駆け上がってくる。');
        W.place('haru', 'roof', 535, -1); await W.walk('haru', 'roof', 486, { run: true });
        await say('haru', 'はあ、はあ……。先輩、これ！ 高木先輩のカメラの、最後の1枚です！');
        SND.play('sting'); G.pic('last');
        await m('まだぬれている写真。折れる前の、さびた手すり。そして、屋上の床に……影。');
        G.clue('c_last');
        await say('nagi', '人は写っていない。写っているのは、影だけ。……でも、だれの影かはわかる。');
      }
      G.pic(null);
      await G.puzzle('cards', {
        title: '最後の1枚の影', q: '床にのびているのは、だれの影？ （頭が手前、足が奥）', answer: 'morita', pic: 'last', hint: '頭の横から、細い物がとび出している。腰のあたりには、四角い物がぶら下がっている。',
        items: ['asahina', 'morita', 'okubo', 'kurobe'].map(function (k) { return { id: k, name: G.CHARS[k].short, draw: function (R) { R(0, 0, 48, 40, GR[8]); W.figure(R, k, 23, 37, 1.45); } }; }),
        soft: function (v) { return { okubo: '大久保さんは、その時刻、石井さんとお茶を飲んでいた。それに、影はもっと細い。' }[v]; },
        wrong: '影の頭と、腰のあたりを、もう一度見てみよう。'
      });
    });
    G.pic('last');
    await say('nagi', '肩から下げたカメラ。そして、耳にはさんだ、えんぴつ。');
    await say('nagi', 'この学校で、いつも耳にえんぴつをはさんでいるのは、ひとりだけです。');
    G.pic(null);
    await m('森田くんの足もとから、同じ形の影がのびている。森田くんが耳に手をやると、影も、手をやった。');
    await say('morita', '…………。', { shake: true }); SND.tension(false);
    await say('morita', '……閉めるつもりじゃ、なかったんだ。最初の夜は。');
    await say('morita', '「モリタ建工」は、うちの父さんの店だ。大久保さんに言われて、やってもいない工事の領収書を書いた。……記事が出たら、店はつぶれる。');
    await say('morita', '先輩に、やめてくれって言えなかった。理由も、言えなかった。口げんかになって、かっとなって、鍵をかけた。少し、頭を冷やしてほしかっただけで……。');
    await say('morita', '鍵を返したら、戻るのがこわくなった。朝になって、先輩が助かったって聞いて……ほっとして、それで、うそをついた。');
    var c = await G.choose(['「どうして、2回も閉めたの」', '……何も言わない'], '森田くんは、下を向いている。', 'morita');
    if (c === 0) await say('morita', '……わからない。きょうだって、手を伸ばせば、届いたんだ。');
    else { await m('私は、何も言わなかった。風だけが、手すりを鳴らしている。'); await say('morita', '……きょうだって、手を伸ばせば、届いたんだ。'); }
    await say('morita', 'カメラを取り合って、先輩が手すりに寄りかかって。……折れる音がして。下を見られなかった。見ないで、また、扉を閉めた。');
    await say('nagi', '10時40分に、ひとこと叫べばよかった。下には、千人もいたのに。');
    await say('haru', '……私も、気づけなかった。あの夜、手を振ってたのは、「助けて」だったのに。');
    if (G.way('kg2') === 2) await say('morita', '……さっき、日野さんが聞いてくれたとき。あれが、最後だったんだな。言うなら、あそこだった。');
    await say('morita', '……ごめん。……ごめんなさい。');
    await say('ishii', '行こうか、森田くん。……高木さんは生きてる。君には、まだ謝る相手がいる。それは、幸せなことだよ。');
    await m('石井さんの声が、なぜか、とても遠くを見ているように聞こえた。');
  }
  async function epilogue() {
    hideAll(); lockUp(); ST.sky = undefined; delete ST.sky; ST.clear = true; ST.stall = false; ST.sheet = 'off'; ST.develop = false; ST.roofOpen = false; W.ROOMS.forEach(function (r) { r.lit = r.id === 'shokuin' || r.id === 'iinkai'; });
    W.place('nagi', 'shokuin', 226, 1); W.place('haru', 'shokuin', 210, 1); W.follow('nagi'); W.snapCam(); G.setTime('18:40');
    await G.caption('片づけの終わった校舎', '18:40', 1800);
    SND.play('ring'); await G.wait(1500);
    await say('nagi', 'はい、札幌第四高校です。……三浦先生！');
    await say('miyamori', '高木さん、目を覚ましたわ。骨は折れているけど、もうだいじょうぶ。あなたたちに、伝えてほしいって。', { label: '三浦先生（電話）', noface: true });
    await say('miyamori', '「いい写真だった。でも、手を振ってるの、気づいてほしかったな」……ですって。笑ってたわよ。', { label: '三浦先生（電話）', noface: true });
    await say('haru', '……ごめんなさい。ごめんなさい、先輩。');
    if (F('wave')) await say('haru', '先輩、言ってくれましたよね。「手を振ってるね」って。……ほんとに、振ってたんだ。');
    else await say('haru', '雨でぶれたんじゃ、なかったんだ。……ちゃんと、私に振ってたんだ。');
    await G.caption('中庭', '18:55', 1300);
    W.place('nagi', 'out', 44, -1); W.place('haru', 'out', 26, 1); W.snapCam();
    await m('夜の中庭。屋上には、もうだれもいない。');
    await m('ハルが、屋上へ向かって、大きく手を振った。二週間おくれの返事。私も、並んで手を振った。');
    W.place('ishii', 'c0', 100, -1); await W.walk('ishii', 'out', 62);
    await say('ishii', '……ここにいたのか。ふたりとも、今日はありがとう。');
    await say('ishii', 'ひとつ、気になることがあってね。村上が言っていた。印刷代のやり方は、大久保に教わったんだと。');
    await say('ishii', 'それと、焼却炉の灰から、もう1枚出てきた。「旧校舎　補修費」。毎月同じ金額で、二十年続いている。');
    await say('nagi', '旧校舎は、二十年前から閉まってるはずです。もうすぐ、取り壊しになるって。');
    await say('ishii', 'ああ。……俺の姉も、あそこで歌っていたんだ。二十年前の、合唱部で。');
    SND.play('wind'); await G.wait(900);
    await n('風がやんだ。');
    SND.play('choir'); W.lookAt(620, 240); await G.wait(3600);
    await say('haru', '先輩。……これ、合唱、ですよね。');
    await m('だれもいないはずの旧校舎から、歌声が聞こえてくる。');
    W.follow('nagi');
    await m('石井さんだけが、少しもおどろいていなかった。');
    await G.wait(600);
    await G.caption('第2話　屋上の影　完', 'カゲオクリ', 2600);
    var s = G.st;
    await n('推理のまちがい：' + s.mistakes + '回　／　ひらめき：' + (3 - s.hints) + '回使用\n\n第3話「旧校舎の合唱」へ続く', { label: '記録' });
  }

  // ------------------------------------------------------------------ spots
  var SP = [];
  function spot(o) { SP.push(o); }
  spot({ id: 'ghost', area: 'iinkai', x: 222, y: 162, h: 26, w: 34, label: '写真展', when: function () { return F('photos'); }, use: async function () { G.pic('roof'); await m(G.has('t_roof') ? '19時08分。手を振っていたのは、閉じこめられた高木先輩だった。' : '「屋上の幽霊」。19時08分、屋上で手を上げている人影。……だれなんだろう。'); } });
  spot({ id: 'choir', area: 'r2b', x: 304, y: 160, h: 26, w: 40, label: '山口先生の絵', when: function () { return true; }, use: async function () {
    G.pic('choir');
    await m('「合唱　1976−1996」。山口先生が、二十年かけて描いて、とうとう仕上げなかった絵。');
    await m('古い音楽室で、4人の生徒が歌っている。ひとりだけ、白いマフラーを巻いた女の子。……私のと、よく似ている。');
  } });
  spot({ id: 'desk2b', area: 'r2b', x: 304, h: 18, w: 16, label: '受付の机', when: function () { return chap() === 'c1'; }, use: async function () {
    if (F('d_r2b')) { await m('山口先生の絵の部屋。机の上に、白い花とプログラム。'); return; }
    if (!F('photos')) { await m('2年B組は、山口先生の絵の展示。……先に、ハルの所へ行こう。'); return; }
    await m('山口先生の絵をならべた部屋。受付の机に、だれかの花が置いてある。');
    await m('先生。文化祭、できましたよ。……プログラムを、花のとなりに置いた。');
    await deliver('d_r2b');
  } });
  spot({ id: 'cage', area: 'r2c', x: 500, h: 16, label: 'お化け屋敷の棺', when: function () { return true; }, use: async function () { await m('紙の幽霊と、段ボールの棺。二週間よけいに作りこんだだけあって、けっこうこわい。'); } });
  // yard and roof
  spot({ id: 'boxes', area: 'yard', x: 612, h: 22, w: 34, label: '段ボールの山', when: function () { return chap() !== 'c1'; }, use: async function () {
    await m('二週間前の、延期になった文化祭のゴミ。段ボールの山のまん中が、人の形にへこんでいる。');
    await m('真上に、折れた手すり。……これがなかったら、先輩は助からなかった。');
    G.clue('c_boxes');
  } });
  spot({ id: 'sheet', area: 'yard', x: 642, h: 9, w: 18, label: 'ブルーシート', when: function () { return chap() !== 'c1'; }, use: async function () {
    await m('高木先輩にかぶせてあったシート。四すみに、重しの石が置いてあった。');
    await m('風で飛んできたんじゃない。だれかが、わざわざかけたんだ。');
    G.clue('c_sheet');
  } });
  spot({ id: 'burner', area: 'yard', x: 669, h: 36, w: 16, label: '焼却炉', when: function () { return chap() !== 'c1'; }, use: async function () { if (chap() === 'c4') { await receipt(); return; } await m(chap() === 'c5' ? '灰は、石井さんが袋に入れて持っていった。' : '古い焼却炉。ふたが、少しあたたかい気がする。……今日、だれか使ったのかな。'); } });
  spot({ id: 'rail', area: 'roof', x: 562, h: 14, w: 14, stand: 14, label: '折れた手すり', when: function () { return chap() !== 'c1'; }, use: async function () {
    G.pic('rail');
    await m('手すりが、根もとから折れている。折れ口の中まで、真っ赤なさび。');
    await m('新しい部品も、塗り直した跡もない。何年も、このままだったみたいだ。');
    if (G.has('t_okubo')) await m('……「5月に直したばかり」？');
    G.clue('c_rail');
  } });
  spot({ id: 'door', area: 'roof', x: 535, h: 20, w: 12, label: '屋上の扉', when: function () { return chap() !== 'c1'; }, use: async function () { await m('鉄の扉。屋上の側には、取っ手だけで、鍵穴がない。……閉められたら、だれかが気づいてくれるまで、出られない。'); } });
  spot({ id: 'view', area: 'roof', x: 130, h: 14, label: '西のはし', when: function () { return chap() !== 'c1'; }, use: async function () { await m('中庭が、真下に見える。あの夜、ハルはあそこで、傘をさして写真を撮っていた。'); await m('ここから手を振れば、きっと見えたはずなのに。'); } });
  // music room
  spot({ id: 'prog', area: 'c2', x: 408, y: 104, h: 10, w: 10, label: '影絵劇の看板', when: inCh('c1', 'c3', 'c4', 'c5'), use: async function () { await m('「影送りの王　第1回 10時25分　第2回 13時30分」。私が配っているプログラムと同じだ。'); if (chap() !== 'c1') G.clue('c_prog'); } });
  spot({ id: 'deck', area: 'ongaku', x: 428, h: 14, label: 'カセットデッキ', when: inCh('c3', 'c4', 'c5'), use: async function () {
    await m('影絵劇の音のテープ。ケースのカードに、佐藤先輩の細かい字で、音の順番が書いてある。');
    await n('0分　開演の鐘\n4分　風の音\n10分　雷（1回）\n22分　カラスの声', { label: 'テープのカード' });
    await m('雷は、1回だけ。鐘が鳴ってから、ちょうど10分。');
    G.clue('c_tape');
  } });
  spot({ id: 'shade', area: 'iinkai', x: 192, h: 14, w: 14, label: '影の見本', when: inCh('c3', 'c4', 'c5'), use: async function () {
    if (chap() === 'c3' && G.has('c_mphoto') && !F('sampled')) { await checkPhoto(); return; }
    if (!G.has('c_shade')) { await sampleTalk(); return; }
    G.pic('shade'); await m('10時40分は左、11時半はまっすぐ、12時20分は右。11時半をまん中に、影が左右に折れる。');
  } });
  spot({ id: 'phone', area: 'shokuin', x: 237, y: 280, h: 6, label: '黒電話', when: inCh('c3', 'c4', 'c5'), use: async function () { await m('二週間前、110番をかけた電話。……今日は、かけなくてすむ話ならいいのに。'); } });
  spot({ id: 'keys', area: 'shokuin', x: 243, y: 248, h: 12, w: 14, label: '鍵の貸出簿', when: inCh('c5'), use: keybook });
  spot({ id: 'draft', area: 'out', x: 62, h: 12, w: 14, label: '新聞部の机', when: function () { return chap() === 'c5'; }, use: async function () {
    G.pic('draft');
    await m('森田くんの机に、書きかけの原稿。「号外　第47号」。');
    await m('几帳面な字。7のまん中に、短い横棒が引いてある。……めずらしい書き方だ。');
    G.clue('c_draft'); goal5();
  } });
  spot({ id: 'nega', area: 'anshitsu', x: 148, y: 200, h: 14, w: 12, label: '引き伸ばし機', when: inCh('c5'), use: async function () {
    if (!F('flip')) { await m('写真を焼く機械。小さなネガに光を通して、大きな紙に焼きつける。'); await say('haru', 'それ、森田先輩が使ったままなんです。あとで片づけなきゃ。'); return; }
    G.pic('nega');
    await m('ネガが1枚、はさまったまま残っている。……番号の「12」が、鏡の字だ。');
    await say('haru', '裏向きです。表と裏を逆にはさむと、左右が逆の写真になっちゃうんです。最初に習うことなのに……。', { });
    await say('nagi', 'まちがえたんじゃない。わざと、だよ。');
    if (!G.has('c_nega')) { G.clue('c_nega'); }
    goal5();
  } });
  spot({ id: 'lamp', area: 'out', x: 30, h: 48, w: 8, label: '外灯', when: inCh('c3', 'c4', 'c5'), use: async function () { await m('中庭の外灯。ハルは、この影で時刻の見本を作った。森田くんの写真では、柱のはしだけが、ちらりと写っている。'); } });
  G.spots = SP;

  // ------------------------------------------------------------------ area events
  W.hooks.enter = function (area, prev) {
    var c = chap();
    if (c === 'c2' && area === 'roof' && !F('roofSeen')) { F('roofSeen', true); interlude(async function () { await m('まぶしい。町じゅうが見わたせる。……こんな明るい所で、先輩は落ちたんだ。'); }); }
    if (c === 'c1' && area === 'c2' && !F('saw3F')) { F('saw3F', true); interlude(async function () { await m('3階。美術室と準備室は、あの日から閉まったまま。扉の前に、花がたくさん置いてある。'); }); }
  };
  // after any talk or search: is this stage complete?
  function wrapUse() {
    var c = chap();
    if (c === 'c2' && !F('all2') && all(['c_lock', 'c_rail', 'c_boxes', 'c_sheet', 't_body', 't_okubo'])) { F('all2', true); G.objective('裏庭で、石井さんと大久保さんに考えを話す（推理する）'); }
    if (c === 'c3') goal3(); if (c === 'c4') goal4(); if (c === 'c5') goal5();
  }
  SP.forEach(function (s) { var u = s.use; s.use = async function () { await u(); if (G.exploring) wrapUse(); }; });
  function wrapTalks() { Object.keys(A).forEach(function (k) { var t = A[k].talk; if (!t) return; A[k].talk = async function () { F('met' + chap().slice(1) + k, true); await t(); if (G.exploring) wrapUse(); }; }); }

  async function deduceA() {
    G.setTime('13:10'); W.place('nagi', 'yard', 634, 1); W.place('haru', 'yard', 600, 1); W.place('miyamori', 'yard', 616, 1); W.place('ishii', 'yard', 656, -1); W.place('okubo', 'yard', 676, -1); W.snapCam(); SND.tension(true);
    await say('okubo', 'もういいでしょう。生徒が勝手に入って、勝手に落ちた。それだけの話です。');
    await say('nagi', 'ちがいます。屋上には、もうひとりいました。');
    await G.phase(async function () {
      await G.ask({ q: '高木先輩が落ちたとき、屋上に「もうひとり」いた。その根拠は？', kind: 'clue', answer: ['c_lock'], pool: ['c_lock', 'c_sheet', 'c_boxes', 'c_rail'], who: 'okubo', hint: '落ちた高木先輩には、ぜったいにできないことがある。',
        soft: { c_sheet: 'シート？ 落ちたあとで、だれかが寒さよけにかけたのかもしれんだろう。屋上に人がいた証拠には、ならん。' }, wrong: 'それで、どうして「もうひとり」になるのかね。' });
      await say('nagi', '屋上の扉には、鍵がかかっていました。階段の側から。');
      await say('okubo', '……それが、何か。');
      await say('nagi', '落ちた人は、鍵をかけられません。鍵も、持っていなかった。鍵は、職員室の箱に戻っていたんです。');
      await say('ishii', '落ちたあとで、だれかが扉を閉め、鍵をかけ、返しに行った。……そういうことか。');
      await say('okubo', 'そ、それにしたって、手すりは5月に直したんだ。学校に落ち度はない。');
      await G.ask({ q: '「5月に直した」は、本当じゃない。それを示す物は？', kind: 'clue', answer: ['c_rail'], pool: ['c_rail', 'c_boxes', 't_okubo', 'c_lock'], who: 'okubo', hint: '半年前に直した物なら、どう見えるはず？', wrong: 'それと手すりに、何の関係がある。' });
    });
    G.pic('rail');
    await say('nagi', '折れた所は、中まで真っ赤にさびていました。新しい部品は、ひとつもありません。');
    G.pic(null); await say('okubo', '……業者が、手を抜いたのかもしれん。私は、知らんよ。');
    SND.tension(false);
    await m('大久保さんは、早足で職員室へ戻っていった。'); W.hide('okubo');
    await say('ishii', '……日野さん。山口先生が、手紙に君のことを書いていたよ。「よく見ている子だ」と。');
    await say('ishii', '15時には、生徒を帰さなきゃならない。それまで、力を貸してくれないか。俺は署と連絡をとりながら、病院のほうも確かめる。');
    await say('nagi', '……はい。');
    G.endExplore();
  }

  // ------------------------------------------------------------------ chapters
  function setup(c) { if (c !== 'c1' && !F('talks' + c)) newTalks(c); SETUP[c](); wrapTalks(); placeResume(); W.follow('nagi'); W.snapCam(); }
  var CH = {
    c1: async function () {
      setup('c1');
      if (!F('intro')) {
        W.place('nagi', 'iinkai', 188, 1); W.snapCam(); G.setTime('12:30'); SND.play('crowd');
        await G.caption('1996年11月16日（土）　二週間おくれの文化祭\n札幌第四高校', '12:30', 2600);
        await m('よく晴れた。あの大雨の夜が、うそみたいだ。');
        await m('山口先生の事件で延期になった文化祭が、今日、やっと開かれた。一日だけの、小さな文化祭。');
        await m('実行委員の仕事は、午後のプログラムを配ること。……その前に、ハルの写真展を見ていこう。');
        F('intro', true);
      }
      goal1();
      await G.explore();
      await trashScene();
      return 'c2';
    },
    c2: async function () {
      if (!F('c2intro')) {
        G.setTime('12:55'); day(); ST.girlDown = true; W.place('nagi', 'yard', 634, -1); W.place('haru', 'yard', 586, 1); W.follow('nagi'); W.snapCam(); ST.police = true;
        W.place('miyamori', 'yard', 588, 1); await W.walk('miyamori', 'yard', 618, { run: true });
        await say('miyamori', '高木さん！ 聞こえる？ ……息がある。脈もある。だいじょうぶ、助かるわ！', { shake: true });
        W.place('ishii', 'yard', 588, 1); await W.walk('ishii', 'yard', 650, { run: true });
        await say('ishii', '警察だ。救急車は呼んだ。みんな、少し下がって。', { label: 'コートの男の人' });
        await m('山口先生の絵を見ていた人だ。……刑事さん、だったんだ。');
        W.place('okubo', 'yard', 588, 1); await W.walk('okubo', 'yard', 684, { run: true });
        await say('okubo', 'なんてことだ……。古い手すりの、事故です。ええ、事故ですよ。', { label: '事務長' });
        SND.play('siren'); G.setTime('13:00'); await G.wait(1400);
        await n('高木先輩は、救急車で運ばれていった。意識は、まだ戻らない。');
        F('ambul', true); F('c2intro', true); ST.girlDown = false; ST.police = false;
        G.objective('3階にいる黒部さんに、屋上のことを聞く。裏庭も調べる');
      }
      setup('c2');
      await G.explore();
      return 'c3';
    },
    c3: async function () {
      setup('c3');
      if (!F('c3intro')) { F('c3intro', true); G.setTime('13:20'); W.place('nagi', 'c0', 480, -1); W.snapCam(); await m('屋上にいた、もうひとり。まずは、先輩が落ちた時刻だ。'); await m('昼間の校舎で人が落ちたのに、だれも音を聞いていないなんて、あるだろうか。'); }
      goal3();
      await G.explore();
      return 'c4';
    },
    c4: async function () {
      setup('c4');
      if (!F('c4intro')) { F('c4intro', true); G.setTime('13:50'); await m('大久保さんは、何を隠しているんだろう。'); }
      goal4();
      await G.explore();
      return 'c5';
    },
    c5: async function () {
      setup('c5');
      if (!F('c5intro')) { F('c5intro', true); G.setTime('14:15'); W.place('nagi', 'c0', 250, 1); W.snapCam(); await m('振り出しに戻った。10時40分、屋上にいたのは大久保さんじゃない。'); await m('ハルは暗室で、高木先輩のフィルムを現像している。……待っているあいだに、できることをしよう。'); }
      goal5();
      await G.explore();
      return 'c5x';
    },
    // a fork: the one she tells first
    c5x: async function () {
      setup('c5'); G.objective(''); SND.tension(false); G.setTime('14:28'); W.place('nagi', 'c0', 140, 1); W.snapCam();
      await m('屋上にいたのは、森田くん。……みんなを呼ぶ前に、できることが、ひとつだけある。');
      if (await G.fork('kg2', 'だれに、先に話そう。', ['石井さんに、先に話す', '森田くんに、先にひとりで会う']) === 0) {
        W.place('nagi', 'shokuin', 212, -1); A.ishii.facing = 1; W.snapCam();
      await m('石井さんは、職員室で腕時計を見ていた。15時まで、あと少し。');
      await say('nagi', '……わかりました。屋上にいた人。');
      await say('ishii', 'だれだ。');
      await say('nagi', '森田くんです。新聞部の。……同じ学年で、ずっと、号外の字を見てきました。');
      await say('ishii', 'そうか。……君の、友だちか。');
      await m('うなずくのに、少し、時間がかかった。');
      await say('ishii', '俺が話そう。君は、もう十分やってくれた。');
      await say('nagi', '私が、言います。……どうしてって、ちゃんと聞きたいんです。');
      await say('ishii', '…………。');
      await say('ishii', 'わかった。俺は、うしろに立っている。あぶないと思ったときだけ、前に出る。');
      await say('ishii', 'どうして、か。……俺の家にも、そう聞いてくれる人が、ひとりいたらよかったんだがな。');
      await say('nagi', 'え？');
      await say('ishii', 'いや。……行こう。日が、かたむく前に。');
      } else {
        W.place('nagi', 'out', 46, 1); A.morita.facing = -1; W.snapCam();
      await m('森田くんは、中庭の机で、号外の続きを書いていた。……「7」のまん中に、また、短い横棒を引いている。');
      await say('morita', '日野さん。……なに、取材？');
      await say('nagi', '森田くん。私に、言いたいこと、ない？');
      await m('えんぴつの音が、止まった。');
      await say('morita', '……どうして。');
      await say('nagi', '今なら、聞くから。');
      await m('似顔絵の店で、だれかが笑っている。森田くんは、口を開けて……また、閉じた。');
      await say('morita', 'ないよ。……なんにも。');
      await say('nagi', '……そう。14時40分に、屋上へ来て。みんなも来る。');
      await say('morita', 'わかった。……日野さん。');
      await say('nagi', 'なに？');
      await say('morita', '……ううん。先に行ってて。えんぴつ、けずってから行く。');
      await m('耳にはさんだえんぴつは、まだ、とがったままだった。');
      }
      return 'c6';
    },
    c6: async function () {
      G.objective('');
      await rooftop();
      await epilogue();
      return null;
    }
  };
  G.EP = { deduce: async function () { var c = chap(); if (c === 'c2') await deduceA(); if (c === 'c3') await deduce3(); if (c === 'c4') await deduce4(); if (c === 'c5') await deduce5(); } };
  G.deduceReady = function () { var c = chap(); return c === 'c2' ? all(['c_lock', 'c_rail', 'c_boxes', 'c_sheet', 't_body', 't_okubo']) : c === 'c3' ? ready3() : c === 'c4' ? all(['c_receipt', 'c_ash', 't_smoke']) : c === 'c5' ? ready5() : false; };
  G.hintFn = function () {
    var c = chap();
    if (c === 'c2') return !F('roofKey') ? '屋上へ行くには、鍵を持つ人の力がいる。3階の黒部さんに話を聞こう。' : '裏庭の段ボールとシート、屋上の手すり。それから、三浦先生と大久保さんの話。';
    if (c === 'c3') return !F('t1040') ? '3階で、朝の影絵劇を見たお客さんを探そう。音楽室の看板、カセットデッキ、佐藤先輩の話も。' : !F('sampled') ? '森田くんの写真を持って、写真展の「影の見本」へ行こう。' : 'ハルと黒部さんの話は、はっきりしない。ふたりを同じ場所で見た生徒が、2階にいる。';
    if (c === 'c4') return '裏庭の焼却炉、職員室の大久保さんの服、保健室の窓から見えた物。この3つ。';
    if (c === 'c5') return !F('flip') ? (G.has('t_kanae') ? '森田くんの写真を、もう一度よく見よう。右下の「推理する」から。' : '森田くんの写真を撮ったのは、だれだろう。2年B組の渡辺さんに聞いてみよう。') : !G.has('c_nega') ? '写真を裏返しに焼いた機械は、暗室にある。' : '鍵の貸出簿と、森田くんの原稿。どちらも手で書いた字だ。';
    return null;
  };
  G.CHNAME = { c1: '二週間おくれの文化祭', c2: '折れた手すり', c3: '雷が2回', c4: 'シートをかけた人', c5: '影は反対を向く', c5x: '屋上へ行く前に', c6: '屋上の影' };
  return { CH: CH, first: 'c1', title: function () { day(); W.place('nagi', 'iinkai', 188, 1); } };
});
