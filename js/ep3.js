/* カゲオクリ 第3話「旧校舎の合唱」 */
G.episode('ep3', { no: '第3話', name: '旧校舎の合唱' }, function () {
  'use strict';
  W.useMap({ yard: 1, old: 1, only: 1, ww: 1064 });
  var A = W.actors, ST = W.state, ROOM = W.ROOM, GR = W.GR;
  var say = G.say, m = G.m, n = G.n;
  function F(k, v) { return G.flag(k, v); }
  function chap() { return G.st.chapter; }
  function inCh() { var l = [].slice.call(arguments); return function () { return l.indexOf(chap()) >= 0; }; }
  function all(l) { return l.every(G.has); }

  // ------------------------------------------------------------------ cast
  G.CHARS = {
    nagi: { name: '日野ナギ', short: 'ナギ' }, haru: { name: '小川ハル', short: 'ハル' }, ishii: { name: '石井刑事', short: '石井さん', low: true },
    kurobe: { name: '黒部さん', short: '黒部さん', low: true }, miyamori: { name: '三浦先生', short: '三浦先生' }, tatsuo: { name: '森田さん（ケイの父）', short: '森田さん', low: true },
    okubo: { name: '大久保さん', short: '大久保さん', low: true }, fumi: { name: '水野フミさん', short: 'フミさん' }, asahina: { name: '佐藤先輩', short: '佐藤先輩', low: true }, kanae: { name: '渡辺カナエ', short: '渡辺' }, takagi: { name: '高木ミサ', short: '高木先輩' }
  };
  [['nagi', 6, 8], ['haru', 5, 7], ['ishii', 7, 10], ['kurobe', 7, 8], ['miyamori', 7, 8], ['tatsuo', 8, 9], ['okubo', 6, 9], ['fumi', 5, 7], ['asahina', 8, 9], ['kanae', 6, 8], ['takagi', 6, 8]]
    .forEach(function (a) { var p = W.addActor(a[0], { leg: a[1], torso: a[2] }); p.noUmbrella = true; p.lamp = a[0] !== 'nagi'; });
  A.nagi.speed = 78;

  G.PEOPLE = {
    nagi: { name: '日野ナギ', role: '2年', desc: '私。白いマフラーは、去年の冬に三浦先生がくれた物。' },
    haru: { name: '小川ハル', role: '1年・写真部', desc: '今夜はカメラと、カセットレコーダーを持ってきた。' },
    ishii: { name: '石井刑事', role: '刑事', desc: '26歳。二十年前にいなくなった水野アキの弟。' },
    aki: { name: '水野アキ', role: '1976年の合唱部', desc: '石井さんの姉。当時17歳。1976年11月23日の夜から、行方がわからない。' },
    kurobe: { name: '黒部さん', role: '用務員', desc: 'この学校に来て15年。旧校舎の中には、めったに入らない。' },
    miyamori: { name: '三浦先生', role: '養護教諭', desc: 'この学校の卒業生。' },
    tatsuo: { name: '森田さん', role: 'モリタ建工', desc: '森田ケイの父。月曜から、旧校舎の取り壊しをする。' },
    okubo: { name: '大久保さん', role: '元事務長', desc: '二十年前も、この学校の事務員だった。' }
  };

  G.CLUES = {
    t_ishii: { name: '二十年前の話', cat: '証言', desc: '1976年11月23日の夜、合唱部の水野アキが帰ってこなかった。駅で【白いマフラーの後ろ姿】が見られていて、家出とされた。最後の汽車は【20時10分】。' },
    t_money: { name: '毎月の3万円', cat: '証言', desc: 'アキさんのお母さんに、差出人のない封筒で【毎月3万円】が届く。お母さんは「アキが送ってくれている」と信じている。' },
    c_pose: { name: '石井さんの寝かされ方', cat: '物', desc: '体は【横向き】、息が苦しくないようにあごが上げてある。頭の下に【たたんだハンカチ】。だれかが、落ちたあとで直したのだ。' },
    c_step: { name: '折れた段', cat: '物', desc: '裏階段の、上から3段目。くさった板を石井さんが踏み抜いた。ほこりに残った小さな靴あとは、2段目から4段目へ、この段だけを【またいで】いる。' },
    c_deck: { name: '空のカセットデッキ', cat: '物', desc: '旧音楽室のデッキ。ふたが開いたままで、【テープがない】。' },
    c_rec: { name: 'ハルの録音', cat: '物', desc: '裏庭から録った音。歌が止まったあと、2階の廊下の床が鳴っている。\n【ミ・レ・ファ・ド・シ】' },
    t_tatsuo: { name: '森田さんの話', cat: '証言', desc: '1階の旧1年教室で図面を見ていた。歌が止まって、上を早足で行く音、それから裏階段で大きな音がした。' },
    t_miya: { name: '三浦先生の話', cat: '証言', desc: '門の外の車に忘れ物を取りに戻っていて、大きな音を聞いて駆けつけた。' },
    c_diary: { name: '合唱部の日誌', cat: '物', desc: '1976年の秋。部員は【水野アキ、岸本恵子、村上健一、森田正男】。\n「寒い。水野は、お母さんが編んだマフラーをしたまま歌う」\n「森田の声は大きすぎるので、列のはしに立たせることになった」\n「岸本は、いつも水野のとなり」\n最後の日付は11月22日。' },
    c_choir: { name: '山口先生の絵', cat: '物', desc: 'ハルが撮っておいた、絵「合唱」の写真。左から、女子、白いマフラーの女子、男子、男子。' },
    c_memo: { name: '手当てのメモ', cat: '物', desc: '石井さんの手当ての記録。最後に【三浦恵子】と名前が書いてある。' },
    c_letter: { name: '山口先生の手紙', cat: '物', desc: '「二十年前、駅でアキさんを見たと話したのは私だ。だが、絵を仕上げようとして気づいた。【何かがちがう】。姉さんは、汽車に乗っていないのではないか」' },
    c_station: { name: '駅のスケッチ', cat: '物', desc: '1976年11月23日、20時10分。白いマフラーの女子生徒の【後ろ姿】。山口先生がその場で描いた。' },
    c_scarf: { name: '私のマフラー', cat: '物', desc: 'すみの折り返しに、白い糸で【A.M.】。三浦先生が、去年の冬にくれた物。「はしは右の肩に。友だちの巻き方なの」と言って、巻いてくれた。' },
    c_patch: { name: '新しい床板', cat: '物', desc: '旧音楽室の床。窓ぎわの一か所だけ、【板が新しい】。昔、穴があいて直したあとのようだ。' },
    c_ledger: { name: '旧校舎の補修費', cat: '物', desc: '大久保さんの帳簿の写し。1976年【11月24日】に「旧校舎　床の補修」。そのあと二十年、毎月25日に「補修費　3万円」。本当の工事は、最初の1回だけ。' },
    c_kashi: { name: '鍵の貸出帳', cat: '物', desc: '旧用務員室の、鍵かけの下の帳面。最後の一行は、1976年【11月23日　夜　旧物置　大久保】。返却のところは、【空いたまま】。' },
    c_mono: { name: '旧物置の床', cat: '物', desc: '戸のすきまから見えた。ほかの部屋は木の床なのに、ここだけ【コンクリート】。戸には、大きな南京錠。' }
  };

  // ------------------------------------------------------------------ helpers
  function clampX(area, x) { var ar = W.AREAS[area]; return Math.max(ar.x0, Math.min(ar.x1, x)); }
  function interlude(fn) {
    var p = A.nagi, path = p.path, cb = p.onArrive; p.path = []; p.onArrive = null;
    G.runAction(async function () { await fn(); if (G.exploring && !p.path.length) { p.path = path; p.onArrive = cb; } });
  }
  function meet(id) { G.person(id); }
  var menu = G.talkMenu(meet);
  function placeResume() { var r = G._resume; G._resume = null; if (r && W.AREAS[r.area]) { W.place('nagi', r.area, clampX(r.area, r.x)); W.snapCam(); } }

  // ------------------------------------------------------------------ gates, light and sound
  W.hooks.portal = function (p) { return p.id !== 'exitE' && !(chap() === 'c5r' && (p.kind === 'stairs')); };
  W.hooks.blocked = function (area) { return area && area[0] === 'c' ? '本校舎は、休みの日で閉まっている' : chap() === 'c5r' ? '2階へは、裏階段から上がろう' : 'そこへは行けない'; };
  W.hooks.step = function (a) {
    if (!a.area || a.area[0] !== 'k') return false;
    var b = Math.floor((a.x - W.BOARDS.x) / W.BOARDS.w), nt = a.area === 'k1' && W.BOARDS.notes[b];
    SND.creak(nt ? W.HZ[nt] : 150 + Math.random() * 40); return true;
  };
  var ILIE = { H: 3, F: 10, f: 9, E: 6, C: 7, S: 10, R: 3, K: 7, L: 3, B: 1, N: 10 };
  W.overlay = function () {
    if (ST.ishiiDown === 'stairs') W.lyingAs(W.LIE, ILIE, 1000, 292);
    if (ST.ishiiDown === 'bed') W.lyingAs(W.LIE, ILIE, 926, 274);
  };
  function dress() {
    W.light = W.torch; ST.clear = true; ST.sheet = 'off0'; ST.boxes = false; ST.dark = 0.84; ST.stepBroken = chap() !== 'c1'; ST.floorOpen = false; ST.flower = false; ST.smoke = false;
    W.ROOMS.forEach(function (r) { r.lit = false; r.locked = false; });
    ROOM.kmono.locked = true; ROOM.kmono.lockMsg = '旧物置。大きな南京錠がかかっている。';
    ROOM.kyomu.lit = chap() !== 'c1' && chap() !== 'c2';
    Object.keys(A).forEach(function (k) { if (k !== 'nagi') W.hide(k); A[k].talk = null; A[k].fresh = false; }); ST.ishiiDown = 0;
  }

  // ------------------------------------------------------------------ setups
  var SETUP = {
    c1: function () {
      dress();
      W.place('haru', 'yard', 632, 1); W.place('kurobe', 'yard', 688, -1); W.place('tatsuo', 'kkyo', 826, -1); W.place('miyamori', 'ktosho', 806, 1); W.place('ishii', 'konga', 902, -1);
      A.haru.talk = menu('haru', async function () {
        await say('haru', '先輩。私、ちゃんと来ましたよ。足は、ちょっとふるえてますけど。');
        await say('haru', '今日は、カセットレコーダーも持ってきたんです。あの歌が聞こえたら、録ろうと思って。……幽霊の声って、テープに入るのかな。');
      });
      A.kurobe.talk = menu('kurobe', async function () {
        await say('kurobe', '懐中電灯は持ったな。電気はとっくに止めてある。足もとだけは、よく見て歩け。');
        await say('kurobe', 'この床はな、板ごとに鳴き声がちがう。昔の生徒は、鳴らさんように歩いて、先生から逃げたそうだ。');
        await say('kurobe', '月曜の朝には、こわし始める。……わしは15年ここにおるが、「旧校舎には入るな」と言われとったから、中のことはよく知らんのだ。');
        await say('nagi', 'だれに、言われたんですか。');
        await say('kurobe', '大久保さんだよ。……あの人なら、火曜に帰された。取り調べは、まだ続いとるらしいがね。');
      });
      A.tatsuo.talk = menu('tatsuo', async function () {
        await m('作業着の男の人が、古い教室で図面を広げている。');
        await say('tatsuo', 'あぶねえぞ、こんな所に。……その制服、2年か。', { label: '作業着の男の人' });
        await say('tatsuo', 'モリタ建工の森田だ。……ケイの、父親だよ。あいつが、とんでもないことをした。すまなかった。');
        await say('nagi', '……森田くんは、今。');
        await say('tatsuo', '家にいる。毎日、病院に通って、廊下で頭を下げてるよ。……俺が、にせの領収書なんか書かなけりゃな。');
        if (G.way('kg2') === 2) await say('tatsuo', '「先に聞いてくれた人がいたのに、言えなかった」って、そればっかり言ってる。……あんたのことか。ありがとうな。');
        await say('tatsuo', 'この校舎は、月曜から俺がこわす。だれにもゆずらねえ。俺が、やらなきゃならねえんだ。');
        await m('「やらなきゃならない」。……どうして、そんな言い方をするんだろう。');
      });
      A.miyamori.talk = menu('miyamori', async function () {
        await say('miyamori', 'あら、日野さん。……見つかっちゃった。こわされる前に、お別れを言いに来たの。私、ここの卒業生だから。');
        await say('nagi', '先生も、この校舎で勉強したんですか。');
        await say('miyamori', 'ええ。私たちの学年が、最後。……冬は寒くてね。すきま風で、譜面が、じゃなくて、教科書がめくれちゃうの。');
        await say('miyamori', 'ほら、マフラーがほどけてる。はしは、右の肩に。……そう。これでいいわ。');
        await m('三浦先生は、いつもこうして巻き直してくれる。去年の冬、これをくれた日から、ずっと。');
        F('taught', true);
      });
      A.ishii.talk = async function () {
        meet('ishii');
        if (!F('i_story')) { F('i_story', true); await ishiiStory(); goal1(); return; }
        if (!(F('met1tatsuo') && F('met1miyamori') && F('met1kurobe'))) { await say('ishii', '今夜この近くにいる人と、一度話しておいてくれ。森田さん、三浦先生、黒部さん。……俺は、機械の用意をしておく。'); return; }
        await say('ishii', '18時になったら、始める。君たちは裏庭で待っていてくれ。窓の下なら、よく聞こえるはずだ。');
        var c = await G.choose(['裏庭へ行く', 'もう少し、中を見てまわる']);
        if (c === 0) { F('go1', true); G.endExplore(); }
      };
      ['haru', 'kurobe', 'tatsuo', 'miyamori', 'ishii'].forEach(function (k) { A[k].fresh = !F('met1' + k); });
    },
    c2: function () {
      dress(); ST.ishiiDown = 'stairs';
      W.place('miyamori', 'k0', 984, 1); W.place('haru', 'k0', 962, 1); W.place('tatsuo', 'k0', 940, 1); W.place('kurobe', 'yard', 690, -1);
      A.haru.talk = menu('haru', async function () {
        await say('haru', '先輩、録れてます。歌も、止まったところも、そのあとの音も。……聞いてください。');
        SND.play('choir'); await G.wait(1500);
        await say('haru', 'ここで歌が切れて……ほら。床が鳴ってます。だれかが、2階の廊下を歩いてる。');
        ['ミ', 'レ', 'ファ', 'ド', 'シ'].forEach(function (s, i) { SND.creak(W.HZ[s], i * 0.55); }); await G.wait(2900);
        await n('ミ・レ・ファ・ド・シ。', { label: 'ハルの録音' });
        await say('haru', '私、ピアノを習ってたので、音の名前ならわかるんです。……でも、どこを歩いた音なのかは、わかりません。');
        G.clue('c_rec');
      });
      A.miyamori.talk = menu('miyamori', async function () {
        await say('miyamori', '頭を打っているけど、息も脈もしっかりしてる。動かさないで、このまま横向きにしておいて。');
        await say('nagi', '先生は、どこにいたんですか。');
        await say('miyamori', '門の外の車に、忘れ物を取りに戻っていたの。……大きな音がしたから、あわてて。');
        await m('先生の靴は、やわらかいゴム底だ。いつも、足音がしない。');
        G.clue('t_miya'); if (F('gate')) await m('……でも、黒部さんは「だれも門を通っていない」と言っていた。');
      }, { c_pose: async function () { await say('miyamori', '……上手に寝かせてあるわね。だれがしたのかは、わからないけれど。'); await m('先生は、ハンカチから目をそらした。'); } });
      A.tatsuo.talk = menu('tatsuo', async function () {
        await say('tatsuo', '俺は1階の教室で、図面を見てた。歌が、ぷつっと止まって、上を早足で行く音がして……裏階段で、どすん、だ。');
        await say('nagi', '裏階段は、よく使いますか。');
        await say('tatsuo', '使わねえよ。上から3段目がくさってるんだ。昔から、知ってるやつは、またいで……。');
        await say('tatsuo', '……いや。下見で見たんだ。それだけだ。');
        G.clue('t_tatsuo');
      }, { c_rec: async function () { await say('tatsuo', '……この床の音。二十年たっても、同じ音で鳴きやがる。'); await m('二十年？'); } });
      A.kurobe.talk = menu('kurobe', async function () { await say('kurobe', '救急車を呼んだ。祝日の夜で、どこも出はらっとる。30分はかかるそうだ。……門は、わしがずっと見とった。だれも、外へは出とらんし、入ってもおらん。'); await m('だれも出ていない。……それなら、テープを持って逃げた人は、まだ中にいる。'); await m(G.has('t_miya') ? '……あれ？ 三浦先生は、「門の外の車にいた」と言っていた。' : 'あの戸を通った人は、いない。それも、覚えておこう。'); F('gate', true); });
      ['haru', 'miyamori', 'tatsuo', 'kurobe'].forEach(function (k) { A[k].fresh = !F('met2' + k); });
    },
    c3: function () {
      dress(); ST.ishiiDown = 'bed';
      W.place('miyamori', 'kyomu', 966, -1); W.place('haru', 'k1', 800, 1); W.place('tatsuo', 'kkyo', 826, -1); W.place('kurobe', 'yard', 690, -1);
      A.haru.talk = menu('haru', async function () {
        await say('haru', '「この校舎をよく知っている人」……。先輩、そういえば、山口先生の絵にも、古い音楽室が描いてありましたよね。');
        G.pic('choir'); await say('haru', '文化祭のときに撮った写真、持ってます。「合唱　1976−1996」。……1976年って、アキさんがいなくなった年です。');
        G.clue('c_choir');
      }, { c_diary: async function () { await say('haru', '村上健一って……村上先生!? 森田正男さんは、下にいる森田さん、ですよね。……じゃあ、岸本恵子さんは？'); } });
      A.miyamori.talk = menu('miyamori', async function () {
        await say('miyamori', '石井さんは、まだ目を覚まさないわ。……ここは暖かいから、だいじょうぶ。黒部さんがストーブをつけてくれたの。');
        await m('先生は、石井さんの額のタオルを替えながら、小さく鼻歌を歌っている。あの歌の、低いほうの声だ。');
        F('hum', true);
      }, { c_diary: async function () { await say('miyamori', '……なつかしいわね。どこにあったの？'); await m('それ以上は、何も言わなかった。'); }, c_choir: async function () { await say('miyamori', '山口先生の絵。……ええ、文化祭で見たわ。長いこと、見ていられなかった。'); } });
      A.tatsuo.talk = menu('tatsuo', async function () { await say('tatsuo', '……上の図書室には、昔の日誌だの名簿だのが、そのまま残ってる。捨てるに捨てられなかったんだろうよ。'); },
        { c_diary: async function () { await say('tatsuo', '…………見つけちまったか。'); await say('tatsuo', '森田正男。俺だよ。声がでかいだけの、へたくそなバスだ。……だが、これ以上は言えねえ。約束なんだ。二十年前の。'); F('tatsuo76', true); } });
      A.kurobe.talk = menu('kurobe', async function () { await say('kurobe', '合唱部？ わしが来たころには、もうなかったなあ。二十年前に、急になくなったと聞いとる。'); });
      ['haru', 'miyamori', 'tatsuo', 'kurobe'].forEach(function (k) { A[k].fresh = !F('met3' + k); });
    },
    c4: function () {
      dress(); W.place('ishii', 'kyomu', 936, 1); W.place('haru', 'kyomu', 960, -1); W.place('tatsuo', 'k0', 800, 1); W.place('kurobe', 'yard', 690, -1);
      A.ishii.talk = menu('ishii', async function () {
        await say('ishii', '……ひどい頭痛だ。だいじょうぶ、立てるよ。テープを止めた人を、追いかけたんだ。声をかけたら、振り向きもせずに走って……俺が、足を踏み外した。');
        await say('nagi', '突き落とされたんじゃ、ないんですね。');
        await say('ishii', 'ああ。……気を失う前に、だれかの手が、頭の下に入った。冷たい手だった。');
        await say('ishii', '日野さん。見てほしい物がある。山口先生の、最後の手紙だ。スケッチが1枚、一緒に入っていた。');
        G.pic('station');
        await n('「二十年前、新任だった私は、駅でアキさんを見たと話した。汽車を待つ後ろ姿を、このスケッチに残した。だが、絵を仕上げようとして気づいた。何かがちがう。姉さんは、汽車に乗っていないのではないか」', { label: '山口先生の手紙' });
        G.pic(null); G.clue('c_letter'); G.clue('c_station'); G.tl('20:10', '【1976年】駅で「白いマフラーの女子生徒」が汽車に乗る（山口先生）');
        await say('ishii', '何度見ても、俺にはわからない。姉さんは左利きで、右の肩にマフラーのはしを流していた。……6歳の俺が覚えているのは、それくらいだ。');
        await say('ishii', 'あのマフラーは、母さんが編んだんだ。すみに、頭文字を縫いとって。');
      });
      A.haru.talk = menu('haru', async function () { await say('haru', '絵のほうも、スケッチのほうも、マフラーのはしは同じ側にありますよね。左に、だらんって。……同じ人に見えるけどなあ。'); });
      A.tatsuo.talk = menu('tatsuo', async function () { await say('tatsuo', '……三浦、先生は？ さっき、2階へ上がっていったぞ。真っ青な顔で。'); F('miya2F', true); });
      A.kurobe.talk = menu('kurobe', async function () { await say('kurobe', '救急車は、もうじきだ。石井さんが起きたなら、よかった。'); });
      ['ishii', 'haru', 'tatsuo', 'kurobe'].forEach(function (k) { A[k].fresh = !F('met4' + k); });
    },
    c5: function () {
      dress(); W.place('ishii', 'k0', 950, -1); W.place('haru', 'k0', 966, -1); W.place('tatsuo', 'k0', 826, 1); W.place('okubo', 'k0', 886, 1); W.place('kurobe', 'yard', 690, -1);
      A.okubo.talk = menu('okubo', async function () {
        await m('旧物置の戸の前に、大久保さんが立っている。白い菊を1本、持って。');
        await say('okubo', '……見のがしてくれ。毎年、今日だけは、ここへ来るんだ。');
        await say('nagi', 'その花は、だれに？');
        await say('okubo', '…………。');
        await say('okubo', '月曜には、全部こわれる。……それで、終わりにできると思っていたんだがな。');
        F('okuboFlower', true);
      }, { c_ledger: async function () { await say('okubo', '床の補修。……ああ、したよ。それが、私の最初の「補修」だ。'); }, c_mono: async function () { await say('okubo', '……開けないでくれ。頼む。'); } });
      A.ishii.talk = menu('ishii', async function () {
        await say('ishii', '汽車に乗ったのが姉さんじゃないなら……姉さんは、この校舎から、出ていない。');
        await say('ishii', 'これは、大久保の机から出た帳簿の写しだ。君の目で、見てくれないか。俺は……冷静でいられる自信がない。');
        G.clue('c_ledger');
      });
      A.haru.talk = menu('haru', async function () { await say('haru', '上の音楽室の床、見ましたか。窓の近くだけ、板の色がちがうんです。あそこ、歩いても鳴らないんですよ。'); });
      A.tatsuo.talk = menu('tatsuo', async function () { await say('tatsuo', '…………。'); await m('森田さんは、旧物置の戸を、じっと見ている。手に、バールをにぎったまま。'); });
      A.kurobe.talk = menu('kurobe', async function () { await say('kurobe', '大久保さんが来たから、通したよ。花を持っとったんでな。……毎年この日に、旧校舎の窓の下に花があった。あれは、あの人だったのか。'); });
      ['okubo', 'ishii', 'haru', 'tatsuo', 'kurobe'].forEach(function (k) { A[k].fresh = !F('met5' + k); });
    }
  };
  SETUP.c5r = function () {
    dress(); ST.floorOpen = ST.flower = true; ROOM.kmono.locked = false; W.place('ishii', 'kmono', 896, -1); W.place('tatsuo', 'k0', 868, 1); W.place('okubo', 'k0', 840, 1); W.place('haru', 'k0', 944, -1); W.place('kurobe', 'kyomu', 980, -1);
    A.ishii.talk = menu('ishii', async function () { await say('ishii', '……もう少しだけ、姉さんのそばに、いさせてくれ。すぐに行く。'); });
    A.haru.talk = menu('haru', async function () { await say('haru', '先輩。……アキさん、二十年も、ここでひとりだったんですね。'); await m('ハルは、懐中電灯を、井戸のほうへ向けたままにしていた。少しでも、明るいように。'); });
    A.tatsuo.talk = menu('tatsuo', async function () { await say('tatsuo', 'あの夜、俺たちは、下へは行かせてもらえなかった。見に行ったのは、大久保さんひとりだ。'); });
    A.okubo.talk = menu('okubo', async function () { await say('okubo', '……息は、なかったんだ。あのときは、たしかに。'); await say('okubo', 'それで、戸を……。いや。何でもない。'); await m('大久保さんは、それきり、口を閉じた。'); });
    A.kurobe.talk = menu('kurobe', async function () { await say('kurobe', '警察には、電話してきたよ。……なあ。わしは15年、ここの鍵を預かってきたが、旧物置の鍵だけは、一度も見たことがないんだ。'); await say('kurobe', '前の用務員から受けついだのは、その鍵かけと、下の帳面だけでな。'); });
    ['haru', 'tatsuo', 'okubo', 'kurobe'].forEach(function (k) { A[k].fresh = !F('met5r' + k); });
  };
  function goal5r() { G.objective('裏階段から、2階へ上がる'); }
  function wrapTalks() { Object.keys(A).forEach(function (k) { var t = A[k].talk; if (!t) return; A[k].talk = async function () { F('met' + chap().slice(1) + k, true); await t(); if (G.exploring) goal(); }; }); }
  function newTalks(c) { Object.keys(G.CHARS).forEach(function (k) { delete G.st.flags['met_inv' + k]; }); F('talks' + c, true); }

  // ------------------------------------------------------------------ chapter 1
  function goal1() {
    var L = [['kurobe', '裏庭の黒部さん'], ['tatsuo', '1階の旧1年教室'], ['miyamori', '2階の旧図書室']].filter(function (a) { return !F('met1' + a[0]); }).map(function (a) { return a[1]; });
    G.objective(!F('i_story') ? '旧校舎の2階、旧音楽室にいる石井さんに会う' : L.length ? '今夜ここにいる人と話す：' + L.join('、') : '旧音楽室の石井さんに、用意ができたと伝える');
  }
  async function ishiiStory() {
    await say('ishii', '来てくれて、ありがとう。……休みの日に、こんな所へ呼び出してすまない。');
    if (G.way('kg2') === 1) await say('ishii', 'あの日、君は「どうしてって、ちゃんと聞きたい」と言ったろう。……俺にも、そう聞きたい相手がいるんだ。');
    await say('ishii', '二十年前の今日。1976年の11月23日だ。俺の姉、水野アキは、この部屋へ合唱の練習に来て、そのまま帰らなかった。');
    await say('nagi', '水野……？');
    await say('ishii', '両親が別れて、俺だけ父の名字になったんだ。姉さんは17歳。俺は、まだ6つだった。');
    await say('ishii', '警察は、家出だと言った。その夜の20時10分、汽車に乗る姉さんを、駅で見た人がいたんだ。白いマフラーの、後ろ姿を。');
    G.clue('t_ishii'); G.person('aki');
    await say('ishii', 'それから毎月、母さんのもとに3万円が届くようになった。差出人の名前はない。母さんは今も、姉さんが送ってくれていると信じてる。');
    G.clue('t_money');
    await say('ishii', '先月の終わりに、山口先生から小包が届いた。中身は、手紙と……このカセットテープだ。旧校舎の天井裏で見つけたと、書いてあった。');
    await m('古いデッキのとなりに、黄ばんだラベルのテープ。「1976.11.23　合唱部」。');
    await say('nagi', 'じゃあ、夜に聞こえていた歌は。');
    await say('ishii', '俺が流していた。姉さんたち4人の声だ。……二十年前のことを知っている人が、聞けば、かならず止めに来ると思ってね。');
    await say('haru', 'ゆ、幽霊じゃなかったんだ……。', { label: '小川ハル（窓の下から）', noface: true });
    await say('ishii', '今日で、ちょうど二十年。月曜には、この校舎もなくなる。来るとしたら、今夜だ。君たちには、外から、だれが来るかを見ていてほしい。');
    await say('ishii', 'その前に、今夜ここへ来ている人と話しておいてくれ。……君の目を、借りたい。');
  }
  async function songScene() {
    W.place('nagi', 'yard', 676, 1); W.place('haru', 'yard', 660, 1); W.place('kurobe', 'yard', 694, -1); W.hide('miyamori'); W.follow(null); W.lookAt(720, 224); W.snapCam(); G.setTime('18:00');
    await G.caption('裏庭', '18:00', 1300);
    await m('息が白い。旧校舎の窓は、どれも真っ暗だ。');
    SND.play('choir'); await G.wait(2600);
    await m('歌が、始まった。……4人の声。女の子がふたり、男の子がふたり。');
    await say('haru', '……きれい。二十年前の人の声なんですよね。録音、ちゃんと回ってます。');
    SND.play('choir'); await G.wait(2600);
    await m('いちばん高い声が、すうっとのびる。この声が、アキさん。');
    await n('歌が、とつぜん、ぷつりと切れた。', { sfx: 'clunk' });
    await say('haru', 'え……？ まだ、途中なのに。');
    ['ミ', 'レ', 'ファ', 'ド', 'シ'].forEach(function (s, i) { SND.creak(W.HZ[s], i * 0.5); }); await G.wait(2700);
    SND.play('crack'); G.shake(); await G.wait(500); SND.play('thud');
    await say('kurobe', 'なんだ、今の音は！', { shake: true });
    G.setTime('18:20'); ST.stepBroken = true; ST.ishiiDown = 'stairs'; W.follow('nagi');
    await Promise.all([W.walk('nagi', 'k0', 986, { run: true }), W.walk('haru', 'k0', 966, { run: true }), W.walk('kurobe', 'k0', 946, { run: true })]);
    SND.play('sting');
    await say('nagi', '石井さん！', { shake: true });
    await m('裏階段の下に、石井さんが倒れている。目を閉じて、動かない。');
    W.place('tatsuo', 'kkyo', 838, 1); await W.walk('tatsuo', 'k0', 930, { run: true });
    await say('tatsuo', 'おい、どうした！ ……こりゃあ。');
    W.place('miyamori', 'k0', 768, 1); await W.walk('miyamori', 'k0', 1000, { run: true }); A.miyamori.facing = 1;
    await say('miyamori', 'どいて、見せて。……息はある。だいじょうぶ、死なせないわ。');
    await m('先生の声が、少しふるえていた。');
    await say('kurobe', 'わしは電話だ。それと、門を閉める。だれも、外へは出さん。');
  }

  // ------------------------------------------------------------------ goals
  function goal2() { var L = []; if (!G.has('c_pose')) L.push('石井さんのようす'); if (!G.has('c_step')) L.push('裏階段'); if (!G.has('c_deck')) L.push('2階の旧音楽室'); if (!G.has('c_rec')) L.push('ハルの録音'); if (!G.has('t_tatsuo')) L.push('森田さんの話'); if (!G.has('t_miya')) L.push('三浦先生の話'); G.objective(L.length ? '何があったのか調べる：' + L.join('、') : 'テープを持ち去った人の足どりを考える（推理する）'); }
  function goal3() { G.objective(!G.has('c_diary') ? '2階の旧図書室で、二十年前の合唱部のことを調べる' : !G.has('c_choir') ? '日誌を見つけた。ハルにも聞いてみる' : !G.has('c_memo') ? '1階の旧用務員室で、石井さんのようすを見る' : '二十年前の4人と、いまの人をつなげる（推理する）'); }
  function goal4() { G.objective(!G.has('c_station') ? '旧用務員室で、目を覚ました石井さんと話す' : '絵とスケッチを見くらべる（推理する）'); }
  function goal5() { var L = []; if (!G.has('c_ledger')) L.push('石井さんの持っている帳簿'); if (!G.has('c_patch')) L.push('2階の旧音楽室の床'); if (!G.has('c_mono')) L.push('1階の旧物置'); if (!F('okuboFlower')) L.push('大久保さんの話'); G.objective(L.length ? 'アキさんは、この校舎から出ていない。調べる：' + L.join('、') : 'アキさんのいる所を、断面図で考える（推理する）'); }
  function goal() { ({ c1: goal1, c2: goal2, c3: goal3, c4: goal4, c5: goal5, c5r: goal5r })[chap()](); }

  // ------------------------------------------------------------------ deductions
  async function deduce2() {
    await m('歌が止まったあとの、床の音。ミ・レ・ファ・ド・シ。2階の廊下の板は、1枚ごとに鳴く音がちがう。');
    await m('旧音楽室のドアから出た人は、どっちへ歩いた？');
    await G.phase(async function () {
      await G.puzzle('route', {
        title: '床の足どり', q: '音楽室のドアの前から始めて、録音と同じ音の板を、歩いた順にタップする。大人が一歩で行けるのは、2枚先まで。',
        seq: ['ミ', 'レ', 'ファ', 'ド', 'シ'], answer: [4, 6, 7, 9, 10], notes: W.BOARDS.notes, doors: [4, 7], max: 2, marks: [{ at: 4, t: '旧音楽室' }, { at: 7, t: '旧音楽室' }, { at: 0, t: '← 表階段' }, { at: 11, t: '裏階段 →' }],
        hint: '同じ音の板が、何枚かある。ドアの前の「ミ」から、2枚以内にある「レ」は、右にも左にもある。最後の「シ」まで届くのは、片方だけ。',
        soft: function (v) {
          for (var i = 0; i < v.length; i++) if (W.BOARDS.notes[v[i]] !== ['ミ', 'レ', 'ファ', 'ド', 'シ'][i]) return;
          for (i = 1; i < v.length; i++) if (Math.abs(v[i] - v[i - 1]) > 2) return '音の順番は合っている。でも、一歩で3枚以上は、とびすぎだ。';
          if (v[0] !== 4 && v[0] !== 7) return '音の順番は合っている。でも、歌を止めた人は、音楽室のドアから出たはずだ。';
        },
        wrong: '録音の音と、順番が合わない。板をタップして、1枚ずつ音を確かめよう。'
      });
      await say('nagi', '音楽室を出て、右へ。1枚とばし、となり、1枚とばし、となり……裏階段だ。');
      await say('haru', 'まっ暗なのに、早足で？ 私だったら、ころんでます。');
      await G.ask({ q: '逃げた人は、この旧校舎をよく知っている。いちばんはっきり示す物は？', kind: 'clue', answer: ['c_step'], pool: ['c_step', 'c_deck', 'c_pose', 't_tatsuo'], hint: '石井さんは踏み抜いた。逃げた人は、踏み抜かなかった。それはなぜ？',
        soft: { c_pose: '寝かせ方からは、手当てになれた人だとわかる。でも、「校舎を知っている」ことのほうは？', t_tatsuo: '森田さんも、くさった段のことを知っていた。……でも、逃げた人が知っていたことを示す「物」がほしい。' }, wrong: 'それだけでは、この校舎を知っている人だとは言えない。' });
      G.pic('step');
      await say('nagi', '上から3段目。石井さんが踏み抜いた段を、小さな靴あとは、またいでいます。暗やみの中で、迷わずに。');
      G.pic(null);
    });
    await say('nagi', '横向きに寝かせて、頭の下にハンカチ。……逃げるのをやめて、戻ってきて、手当てをしたんだ。');
    await say('haru', 'だれだか、わからないけど。……その人、泣きながら結んだのかな。ハンカチのはし、ぬれてました。');
    await m('旧校舎をよく知っていて、けが人をほうっておけない人。……その人は、まだこの中にいる。');
    await say('tatsuo', '……石井さんを、奥の部屋へ運ぼう。床に寝かせとくのは、寒すぎる。');
    F('route', true); G.endExplore();
  }
  async function deduce3() {
    await m('日誌に書かれた4人の名前。山口先生の絵の、4人の姿。');
    await G.phase(async function () {
      await G.puzzle('assign', {
        title: '合唱部の4人', q: '絵の4人に、日誌の名前をあてはめる。', base: false, single: true, art: W.PICS.choir, tip: '名前を選んで、絵の人をタップ',
        items: [['aki', '水野アキ'], ['kishi', '岸本恵子'], ['mashi', '村上健一'], ['tatsu', '森田正男']].map(function (a) { return { id: a[0], name: a[1], draw: function (R, x, y, on) { if (on && Math.floor(W.t * 3) % 2) R(x - 12, 144, 24, 2, GR[11]); else R(x - 12, 144, 24, 2, GR[8]); } }; }),
        places: [[40, '左はし'], [74, '左から2番目'], [110, '右から2番目'], [144, '右はし']].map(function (a, i) { return { id: 'p' + i, name: a[1], x: a[0] - 15, y: 50, w: 30, h: 82, lx: a[0], ly: 154 }; }),
        answer: { aki: 'p1', kishi: 'p0', mashi: 'p2', tatsu: 'p3' }, hint: 'マフラーをしたまま歌うのはだれ？ 列のはしに立たされたのはだれ？ 日誌に書いてある。',
        soft: function (v) { if (v.aki !== 'p1') return '日誌を思い出そう。「水野は、お母さんが編んだマフラーをしたまま歌う」。'; if (v.tatsu === 'p2') return '声の大きすぎる森田さんは、列の「はし」に立たされたはずだ。'; },
        wrong: function (v) { return G.PUZZLES.assign.wrongCount(this, v) + '人、ちがっている。日誌の文を、もう一度読もう。'; }
      });
      G.pic('choir');
      await say('nagi', '左から、岸本恵子さん、水野アキさん、村上健一さん、森田正男さん。');
      await say('haru', '村上先生と、森田くんのお父さん。……アキさんはいなくなって。じゃあ、岸本さんは、今どこに？');
      G.pic(null);
      await G.ask({ q: '岸本恵子さんは、今もこの学校にいる。それを示す物は？', kind: 'clue', answer: ['c_memo'], pool: ['c_memo', 't_miya', 'c_choir', 'c_pose'], hint: '名字は変わっても、変わらないものがある。', soft: { c_pose: '手当てになれた人。……それは合っている気がする。でも、名前のわかる物がほしい。', t_miya: '「門の外にいた」という話は、黒部さんの話と合わない。……でも、「岸本」という名前とつながる物は？' }, wrong: 'その中に、「恵子」という名前はない。' });
    });
    G.pic('memo');
    await say('nagi', '三浦、恵子。……岸本恵子さんは、結婚して、名字が変わったんだ。');
    G.pic(null);
    await say('haru', '三浦先生が、合唱部……？ でも、先生、何も言ってませんでした。');
    await m('言わなかった。私たちにも、石井さんにも。……鼻歌の、低いほうの声。あれは、アルトの節だったんだ。');
    await m('先生のことを、疑いたくない。だから、ちゃんと確かめなきゃいけない。');
    F('four', true);
    await say('kurobe', 'おーい！ 石井さんが、目を開けたぞ！', { label: '黒部さん（下から）', noface: true });
    G.endExplore();
  }
  async function deduce4() {
    await m('山口先生は、「何かがちがう」と書いた。絵のアキさんと、駅のアキさん。……どちらも、マフラーのはしは、見ている私から見て左にある。');
    await m('でも、絵は前から、スケッチは後ろから描いたものだ。人形を回して、考えてみよう。');
    await G.phase(async function () {
      await G.puzzle('doll', {
        title: 'マフラーのはし', q: 'マフラーのはしは、本人のどちらの肩にある？ まん中の人形を回して、左右の絵とくらべる。',
        rows: [{ id: 'pic', name: '絵（前から）' }, { id: 'sta', name: '駅（後ろから）' }], answer: { pic: 'R', sta: 'L' },
        labels: [{ x: 33, y: 32, t: '絵のアキ', c: 'small light' }, { x: 159, y: 32, t: '駅のアキ', c: 'ink' }],
        art: function (R) { R(4, 24, 58, 122, GR[1]); R(5, 25, 56, 120, GR[5]); R(5, 118, 56, 27, GR[3]); W.ART.girl(R, 33, 52, false, 'R'); R(130, 24, 58, 122, GR[1]); R(131, 25, 56, 120, GR[10]); R(131, 128, 56, 1, GR[4]); W.ART.girl(R, 159, 52, true, 'L', [2, 3, 4, 6, 7, 6, 6, 7, 8, 9, 10, 11]); },
        hint: '向かい合った人の右の肩は、私から見ると左にある。後ろ姿の人なら、右の肩は、私から見ても右だ。',
        soft: function (v) { if (v.pic === v.sta) return 'どちらも同じ肩？ ……前を向いた人と、後ろを向いた人では、左右が入れかわるはずだ。人形を回して確かめよう。'; },
        wrong: '左右がさかさまだ。人形を前に向けて、絵とならべてみよう。'
      });
    });
    await say('nagi', '見た目は同じ側。でも、片方は前から、片方は後ろから。……だから、本当は、反対の肩なんだ。');
    await say('ishii', '……左利きの姉さんは、いつも右の肩に流していた。駅の人は、左の肩に……。');
    await say('nagi', 'アキさんのマフラーを巻いた、別の人です。右利きの、だれか。');
    await say('ishii', '姉さんは、汽車に、乗っていない。');
    await m('二十年、みんなが信じていた後ろ姿。……あれも、にせものの影だった。');
    G.tl('20:10', '【1976年】汽車に乗ったのは、アキのマフラーを巻いた別の人');
    await G.wait(600);
    await m('右の肩。……私も、そうだ。三浦先生が、そう巻いてくれる。「友だちの巻き方なの」と言って。');
    await m('手が、かってに動いた。マフラーをほどいて、すみの折り返しを、明かりにかざす。');
    SND.play('sting'); G.pic('scarf'); await G.wait(700);
    await n('白い糸の、小さな縫いとり。「A.M.」', { label: 'マフラーのすみ' });
    await m('A.M.　……水野、アキ。');
    G.clue('c_scarf');
    await say('ishii', '……それは。母さんの、字だ。'); G.pic(null);
    await say('nagi', '去年の冬、三浦先生がくれたんです。ずっと、大事にしていた物だからって。');
    await m('石井さんは、マフラーのはしに、そっと指でふれた。それから、すぐに手をはなした。');
    F('dolled', true); G.endExplore();
  }
  async function deduce5() {
    await m('アキさんは、この校舎から出ていない。二十年間、ずっと。');
    await m('この断面図の、どこに？ 上の階の床と、下の階の床。……つながっている所がある。');
    await G.phase(async function () {
      await G.puzzle('spot', {
        title: 'アキさんのいる所', q: '旧校舎の断面図。アキさんは、どこにいる？', pic: 'cut', areas: W.OLDCUT, answer: ['b2'], tip: '断面図の中の、場所をタップ',
        hint: '2階の音楽室の、新しい床板。その真下の部屋は？ その部屋の床は、どうなっていた？',
        soft: function (v) { return { a2: '新しい床板の真下は、旧物置。……でも、部屋の中には何もない。おかしいのは、床だ。', c2: 'アキさんは、ここで歌っていた。床が抜けたのなら、落ちた先は……。' }[v[0]]; },
        wrong: 'そこには、直したあとがない。新しい床板は、どの部屋にあった？'
      });
    });
    G.pic('cut');
    await say('nagi', '二十年前の今日、旧音楽室の床が抜けた。新しい板は、その穴をふさいだあとです。');
    await say('nagi', '真下は、旧物置。次の日、11月24日に「床の補修」。……旧物置の床だけが、コンクリートです。');
    G.pic(null);
    await say('ishii', '…………。');
    await say('okubo', '……昔の、井戸があるんだ。床の下に。学校が建つ前からの。');
    await say('tatsuo', 'どけ。', { shake: true });
    await W.walk('tatsuo', 'k0', 884, { run: true });
    await say('tatsuo', '俺がやる。……俺が、やらなきゃならねえ。二十年、このためだけに、この校舎をこわす仕事を待ってたんだ。');
    SND.play('clunk'); await G.wait(500); SND.play('crack'); await G.wait(500); ROOM.kmono.locked = false;
    W.place('tatsuo', 'kmono', 880, 1); await n('南京錠が、落ちた。バールの音が、長いあいだ続いた。'); SND.play('crack'); await G.wait(700); SND.play('crack'); ST.floorOpen = true; await G.wait(800);
    await Promise.all([W.walk('ishii', 'kmono', 896), W.walk('nagi', 'k0', 900)]); A.ishii.facing = -1;
    await m('コンクリートの下に、板。板の下に、古い井戸の口。……森田さんが、手を止めた。');
    await m('石井さんが、ひざをついて、明かりを向けた。長いこと、動かなかった。');
    await m('私には、石井さんの背中しか見えなかった。それで、わかった。');
    await say('ishii', '……姉さん。むかえに、来たよ。');
    ST.flower = true; G.pic('well');
    await m('大久保さんの白い菊を、ハルが受け取って、井戸のふちに、そっと置いた。');
    G.pic(null);
    G.tl('19:30', '【1976年】夜の練習のさなか、旧音楽室の床が抜け、アキが旧物置へ落ちる');
    F('found', true); G.endExplore();
  }

  // ------------------------------------------------------------------ chapter 6
  // everyone in the music room upstairs
  function stage6() {
    dress(); ST.floorOpen = ST.flower = true; ROOM.kmono.locked = false; ROOM.konga.lit = true;
    W.place('miyamori', 'konga', 877, 1); W.place('nagi', 'konga', 894, -1); W.place('ishii', 'konga', 909, -1); W.place('haru', 'k1', 930, -1); W.place('tatsuo', 'k1', 946, -1); W.place('okubo', 'k1', 962, -1); W.place('kurobe', 'k1', 978, -1);
    W.follow('nagi'); W.snapCam(); G.setTime('20:10');
  }
  async function finale() {
    stage6();
    await G.caption('旧音楽室', '20:10', 1500);
    await m('三浦先生は、ろうそくを1本ともして、オルガンの前に立っていた。手に、カセットテープを持って。');
    await say('miyamori', '……下の音、聞こえていたわ。見つけて、くれたのね。');
    if (G.way('kg3') === 2) await say('miyamori', '……さっき、高いほうを歌ってくれたの、あなただったのね。一瞬、アキかと、思った。');
    await say('nagi', '先生。二十年前の今夜のことを、話してもいいですか。まちがっていたら、教えてください。');
    await G.phase(async function () {
      await G.puzzle('blank', {
        title: '二十年前の夜', q: '空いた言葉をうめて、1976年11月23日の夜を語り直す。', pic: 'night', go: 'これで話す',
        parts: ['夜の練習のさなか、床が抜けて落ちたのは', { id: 'a', opts: ['岸本', 'アキ', '村上', '森田'] }, '。落ちた先は', { id: 'b', opts: ['旧1年教室', '旧用務員室', '旧物置'] }, '。20時10分の汽車に乗ったのは、アキのマフラーを巻いた', { id: 'c', opts: ['山口先生', '村上', '岸本', 'フミさん'] }, '。それを駅で見て、アキだと思いこんだのが', { id: 'd', opts: ['大久保さん', '山口先生', '森田'] }, '。二十年間、アキのお母さんにお金を送り続けたのは', { id: 'e', opts: ['アキ', '村上', '大久保さん', '岸本'] }, '。'],
        answer: { a: 'アキ', b: '旧物置', c: '岸本', d: '山口先生', e: '大久保さん' }, hint: 'お金は「旧校舎の補修費」から出ていた。駅のスケッチを描いた人の名前は、手紙にある。',
        soft: function (v) { if (v.e === 'アキ') return 'お母さんは、そう信じていた。……でも、アキさんは、汽車に乗っていない。'; if (v.c === '村上' || v.c === 'フミさん' || v.c === '山口先生') return '駅の後ろ姿は、女子生徒だった。合唱部の女子は、アキさんと、もうひとり。'; },
        wrong: function (v) { return G.PUZZLES.blank.wrongCount(this, v) + 'か所、話が合わない。手帳を見ながら、もう一度つなげよう。'; }
      });
      await say('nagi', '床が抜けて、アキさんは旧物置に落ちた。……岸本さんが、アキさんのマフラーを巻いて、駅へ行った。家出に、見せるために。');
      await say('miyamori', '…………よく、調べたのね。でも、岸本恵子という子は、もういないの。私は、ただの保健の先生よ。');
      await say('nagi', '先生が、アキさんのそばにいた証拠があります。');
      await G.ask({ q: '三浦先生が岸本恵子で、あの夜アキさんのそばにいた。それを示す物は？', kind: 'clue', answer: ['c_scarf'], pool: ['c_scarf', 'c_memo', 'c_station', 'c_diary'], who: 'miyamori', hint: '駅で使われたあと、二十年、だれかが持ち続けていた物。', soft: { c_memo: '同じ名前の人は、ほかにもいるわ。……ね、そうでしょう。', c_diary: '合唱部にいたことは、認めるわ。でも、あの夜は……。' }, wrong: '……それが、どうしたの。' });
    });
    SND.tension(false);
    G.pic('scarf');
    await say('nagi', 'このマフラーです。すみに、A.M.と縫ってある。……先生が、私にくれた物です。');
    G.pic(null);
    await say('miyamori', '…………。');
    await say('miyamori', '……右の肩に流すのは、アキの巻き方。あなたに巻いてあげるたびに、アキが、そこにいるみたいだった。');
    await say('miyamori', '床が抜けて、アキが消えて。村上くんが、先生を呼びに走った。大久保さんが下を見に行って……「もう息がない」って。');
    await say('miyamori', '校長先生が言ったの。使用禁止の校舎だ、知られたら全員退学、親の仕事もなくなる。……アキは、家出をしたことにしなさい、って。');
    await say('tatsuo', '俺たちは、16と17だった。……言い返せなかった。だれも。');
    await say('tatsuo', '大人になって、大久保さんににせの領収書を頼まれたときも、断れなかった。あの夜のことを、言われたらと思うとな。……それで、ケイまで苦しめちまった。');
    await say('ishii', '村上も、取り調べで言っていたよ。「まだ、話していないことがある」と。……このことだったんだな。');
    await say('miyamori', '私が、いちばん背かっこうが似ていた。落ちたときに引っかかって残ったマフラーを、巻かれて、汽車に乗った。ひとつ先の駅で降りて、線路ぞいを歩いて帰った。');
    await say('miyamori', '汽車の窓に、アキが映っていたの。私が巻いた、にせもののアキが。……あの影から、私は一度も、降りられなかった。');
    var c = await G.choose(['「どうして、私にマフラーをくれたんですか」', '……先生の手を見る'], '三浦先生は、マフラーを見つめている。', 'miyamori');
    if (c === 0) { await say('miyamori', '似ているのよ。保健室の窓から外を見ているときの、日野さんの背中が。……返す人のいなくなった物を、寒そうなあなたに巻いてあげたかった。勝手よね。'); }
    else { await m('先生の手は、赤くあれて、ふるえている。毎日、だれかの手当てをしてきた手だ。'); await say('miyamori', '……保健の先生になれば、いつか、許される気がしたの。もう、だれも死なせないって。あなたが寒そうにしていたから、それを巻いた。……勝手よね。'); }
    await say('miyamori', '今夜も、私。自分の17の声を聞いていたら、いてもたってもいられなくて、テープを抜いた。石井さんが落ちる音がして……戻ったの。今度は、置いていけなかった。');
    await say('ishii', '……頭の下の手は、あなただったんですね。');
  }
  // a fork: the rest of the tape
  async function beforeTape() {
    await say('ishii', '三浦先生。そのテープを、最後まで聞いたことはありますか。');
    await say('miyamori', 'いいえ。歌の途中で、止めたから。……その先は、床の抜ける音しか、入っていないでしょう？');
    await say('ishii', '山口先生の手紙の、最後の行です。「最後まで聞いてほしい。姉さんは、歌っていた」。');
    await say('miyamori', '……やめて。その先は、聞きたくない。お願い。もう、いいでしょう。');
    await m('石井さんの指が、再生ボタンの上で止まった。……みんなが、私を見た。');
    return await G.fork('kgA', 'デッキの前で。', ['「聞きましょう。最後まで」', '「もう、いいです。……止めましょう」']);
  }
  async function playTape() {
    await say('nagi', '聞きましょう。アキさんが歌っていたのなら。……最後まで、聞く人がいないと。');
    await m('石井さんが、テープをデッキに入れて、早送りをした。だれも、動かなかった。');
    SND.play('clunk'); await G.wait(700);
    await n('床の抜ける音。悲鳴。走っていく足音。……それから、長い、長いしずけさ。', { label: 'テープ' });
    await G.wait(900); SND.play('aki'); await G.wait(4200);
    await n('とても小さな、ソプラノの声。', { label: 'テープ' });
    await m('あの歌の、続きだった。下のほうから。とぎれながら、でも、たしかに、歌っている。');
    await say('miyamori', '……うそ。', { shake: true });
    await say('miyamori', '生きて……生きていたの？ アキ、生きて……。');
    await say('tatsuo', 'ばかな。大久保さん、あんた、息がないって……。');
    SND.play('aki'); await G.wait(3000);
    await n('歌のむこうで、だれかの靴の音が近づいて、止まる。……しばらくして、戸の閉まる音。', { label: 'テープ', sfx: 'door' });
  }
  async function truth() {
    if (G.has('c_kashi')) await m('用務員室の帳面の、最後の一行。「11月23日　夜　旧物置　大久保」。……返却は、空いたままだった。');
    await m('みんなが、ゆっくりと、大久保さんを見た。');
    await say('okubo', '…………聞こえていたんだ。', { shake: true });
    await say('okubo', '一度は、本当に死んだと思った。校長に言われて、戸を閉めに戻ったら……歌っていた。目も開けずに、小さな声で。');
    await say('okubo', 'もう、家出の話ができあがっていた。駅へ行く子に、マフラーも巻いたあとだった。……私は、戸を閉めた。朝には、しずかになっていたよ。');
    await say('okubo', '二十年間、ずっとだ。ずっと、聞こえているんだ。金を送っても、花を置いても。……屋上から落ちたあの子に、シートをかけたときも。');
    await say('nagi', '……二度目。');
    await say('nagi', '高木先輩は、生きています。大久保さんが、もう一度戸を閉めても、見つけた人がいたからです。');
    await say('nagi', 'アキさんのことも、だれかが見つけるまで、アキさんは歌っていた。……私たちは、ちゃんと、聞こえましたよ。');
    await say('okubo', '…………すまない。すまない……。');
    await m('大久保さんは、床にひざをついた。新しい床板の、すぐそばに。');
    await say('kurobe', '……「旧校舎には入るな」か。わしは15年、守っとった。守っちゃいかんものを。');
    await say('ishii', '時効は、とっくに過ぎている。二十年前のことでは、もう、だれも罪には問えない。');
    await say('ishii', 'でも、調書は書く。姉さんがここにいたと。家出なんか、していなかったと。……名前を、書いて残す。');
    if (G.way('kg3') === 1) { await m('石井さんは、白いハンカチを、三浦先生にさし出した。'); await say('ishii', '手当てを、ありがとう。……冷たい手だったけど、ほっとしたんだ。'); }
    await say('ishii', 'それから、三浦先生。あの夜の17歳を、俺は責めない。……姉さんも、きっと責めない。となりで、歌っていた人だから。');
    await m('三浦先生が、声を上げて泣いた。17歳の女の子みたいに。');
    await m('遠くで、サイレンが聞こえた。ろうそくの火が、4つの影を、壁に大きくゆらしていた。');
    G.pic('night'); await G.wait(1800); G.pic(null);
  }
  async function epilogue() {
    W.light = null; W.useMap({ roof: 1, yard: 1, ww: 720 }); Object.keys(ST).forEach(function (k) { delete ST[k]; }); ST.sky = 'day'; ST.clear = true; ST.boxes = false; ST.sheet = 'off0';
    W.ROOMS.forEach(function (r) { r.lit = false; }); Object.keys(A).forEach(function (k) { if (k !== 'nagi') W.hide(k); });
    W.place('nagi', 'yard', 640, 1); W.place('fumi', 'yard', 655, -1); W.place('ishii', 'yard', 669, -1); W.place('miyamori', 'yard', 684, -1); W.place('haru', 'yard', 626, 1); W.place('kanae', 'yard', 613, 1); W.place('asahina', 'yard', 600, 1); W.place('takagi', 'yard', 588, 1); W.place('kurobe', 'yard', 698, -1);
    W.follow('nagi'); W.snapCam(); G.setTime('11:30');
    await G.caption('1996年12月1日（日）　裏庭', '11:30', 2200);
    await m('一週間たった日曜日は、雲ひとつない晴れだった。初雪は、もうとけている。取り壊しは、延期になっている。');
    await m('石井さんのお母さん、水野フミさんが来た。小さな人だった。旧校舎を見上げて、長いこと、何も言わなかった。');
    await say('fumi', '……寒かったでしょうねえ。……ずっと、ここにいたのねえ。');
    await say('fumi', 'お金なんか、いらなかったの。毎月、封筒が届くたびに、あの子が生きていると思って。……でもね、心のどこかで、わかっていたのよ。あの子なら、手紙を1枚、かならず入れるもの。');
    await say('miyamori', '……お母さん。私……。');
    await say('fumi', '恵子ちゃん。大きくなって。……あなたも、寒かったわね。');
    await m('三浦先生は、何も言えずに、頭を下げた。フミさんは、その背中を、ゆっくりなでていた。');
    await say('nagi', 'これ、お返しします。アキさんの、マフラーです。');
    await m('ほどいて、たたんで、差し出した。フミさんは、すみの縫いとりを、指でそっとたどった。');
    await say('fumi', 'へたな字。……ふふ。夜なべして、縫ったの。');
    await say('fumi', 'ちょっと、かがんで。');
    await m('フミさんは、マフラーを広げて、もう一度、私の首に巻いた。はしを、右の肩に流して。');
    await say('fumi', 'あの子は左利きだからね、こっちに流すの。……よく、似合うわ。持っていてちょうだい。だれかの首にいるほうが、アキも、あったかいでしょう。');
    await m('うなずくのが、せいいっぱいだった。');
    await say('asahina', '……おい、そろそろいいか。練習、一週間しかしてないからな。はずしても笑うなよ。');
    await say('takagi', '譜面は、山口先生のテープから起こしたの。私、病院ですることがなくて。');
    await say('kanae', 'ソプラノは、私とハルちゃん。……三浦先生、アルト、お願いできますか。');
    await say('miyamori', '……ええ。……ええ、歌うわ。');
    if (G.way('kg3') === 2) await say('miyamori', '日野さんも、ソプラノにいらっしゃい。……あなたとは、もう、いちど合わせたもの。');
    SND.play('choir'); await G.wait(3000);
    await m('二十年前に、途中で終わった歌。今日は、最後まで続いた。');
    SND.play('choir'); await G.wait(3000);
    await say('haru', 'ナギ先輩。11時半です。太陽がいちばん高くて、影がまっすぐになる時間。……最後に、あれ、やりませんか。');
    await say('nagi', '……影送り。');
    await n('みんなで、一列にならぶ。地面に、影がならぶ。', { label: '' });
    // look at the dark figures while ten is counted; then only the sky is left, and the eye itself puts white figures there
    var line = document.getElementById('line'), nx = document.getElementById('next'), five = ['haru', 'nagi', 'fumi', 'ishii', 'miyamori'];
    W.film = function (R) { W.sendOff(R, 0, five); };
    await n('まん中の白い点を、じっと見つめて。まばたきは、がまん。……10、数えるよ。', { instant: true });
    var num = ['ひとつ', 'ふたつ', 'みっつ', 'よっつ', 'いつつ', 'むっつ', 'ななつ', 'やっつ', 'ここのつ', 'とお'];
    for (var i = 0; i < 10; i++) { line.textContent = num.slice(Math.max(0, i - 2), i + 1).join('、') + '……'; nx.className = ''; if (!G.replaying()) SND.creak(330); await G.wait(1100); }
    var t0 = W.t; W.film = function (R) { W.sendOff(R, 1, ['haru', 'nagi', 'aki', 'fumi', 'ishii', 'miyamori'], Math.max(0, Math.min(0.8, (W.t - t0 - 2.2) * 0.2))); };
    line.textContent = '空を、見上げた。'; await G.wait(4200);
    await m('白い影が、空にならんで浮かんだ。ハル。私。フミさん。石井さん。三浦先生。');
    await m('……ひとり、多い気がした。');
    await say('fumi', 'あら。……あの子ったら。まん中に入って。');
    await m('だれも、おどろかなかった。空の影は、ゆっくりうすくなって、青の中にとけていった。');
    W.film = null;
    await m('影は、うそをつくことがある。だれかが、うそをつかせることがある。');
    await m('でも、ちゃんと見つめて、それから顔を上げれば。……会いたかった人が、見えることもある。');
    SND.play('choir');
    await G.wait(800);
    await G.caption('第3話　旧校舎の合唱　完', 'カゲオクリ', 2600);
    var s = G.st;
    await n('推理のまちがい：' + s.mistakes + '回　／　ひらめき：' + (3 - s.hints) + '回使用', { label: '記録' });
    await G.caption('カゲオクリ\n―札幌第四高校事件ノート―\n\nおわり', '最後まで遊んでくれて、ありがとうございました', 4200);
    await HIST.ended('good');
  }

  // ------------------------------------------------------------------ the two other endings. Nobody is hurt in either; something is not heard, or not said
  function yardDay(who) {
    W.light = null; W.useMap({ roof: 1, yard: 1, ww: 720 }); Object.keys(ST).forEach(function (k) { delete ST[k]; }); ST.sky = 'day'; ST.clear = true; ST.boxes = false; ST.sheet = 'off0';
    W.ROOMS.forEach(function (r) { r.lit = false; }); Object.keys(A).forEach(function (k) { if (k !== 'nagi') W.hide(k); });
    W.place('nagi', 'yard', 640, 1); who.forEach(function (p) { W.place(p[0], 'yard', p[1], p[1] > 640 ? -1 : 1); }); W.follow('nagi'); W.snapCam(); SND.ambient(false);
  }
  // ten is counted over the dark figures; then the sky, with the same figures in white
  async function sendOff(who) {
    var line = document.getElementById('line'), nx = document.getElementById('next'); W.film = function (R) { W.sendOff(R, 0, who); };
    await n('まん中の白い点を、じっと見つめて。……10、数えるよ。', { instant: true }); var num = ['ひとつ', 'ふたつ', 'みっつ', 'よっつ', 'いつつ', 'むっつ', 'ななつ', 'やっつ', 'ここのつ', 'とお'];
    for (var i = 0; i < 10; i++) { line.textContent = num.slice(Math.max(0, i - 2), i + 1).join('、') + '……'; nx.className = ''; if (!G.replaying()) SND.creak(330); await G.wait(800); }
    var t0 = W.t; W.film = function (R) { W.sendOff(R, 1, who, Math.max(0, Math.min(0.8, (W.t - t0 - 1.5) * 0.25))); }; line.textContent = '空を、見上げた。'; await G.wait(3600);
  }
  // バッドエンド1　途中で終わる歌
  async function bad1() {
    await say('nagi', 'もう、いいです。……止めましょう。'); await say('nagi', '今夜はもう、じゅうぶん、つらい話を聞きました。'); await say('ishii', '……そうだな。');
    await m('石井さんは、テープをデッキに入れずに、上着のポケットにしまった。'); await say('miyamori', '……ありがとう。日野さん。'); await m('やさしいことをしたと、思った。先生の肩から、力が抜けていくのが見えた。');
    await m('うしろで、もうひとり、長い息をはいた人がいた。'); await m('ふり返ると、大久保さんが、新しい床板を、じっと見つめていた。……何か言いたそうな口は、閉じたままだった。');
    await m('遠くで、サイレンが聞こえた。……それで、その夜の話は、終わりになった。'); G.pic('night'); await G.wait(1800); G.pic(null);
    yardDay([['fumi', 655], ['ishii', 669], ['miyamori', 684], ['kurobe', 698], ['haru', 626], ['kanae', 613], ['asahina', 600], ['takagi', 588]]); G.setTime('11:30'); await G.caption('1996年12月1日（日）　裏庭', '11:30', 2200);
    await m('一週間たった日曜日は、雲ひとつない晴れだった。石井さんのお母さん、水野フミさんが来た。旧校舎を見上げて、長いこと、何も言わなかった。');
    await say('fumi', '……寒かったでしょうねえ。ずっと、ここにいたのねえ。'); await say('fumi', 'あの子……落ちたあと、ひとりで、待っていたのかしら。'); await say('ishii', '……わからないんだ。ごめん、母さん。'); await m('石井さんは、上着のポケットに手を入れて。……何も出さずに、その手を抜いた。');
    await say('asahina', '……おい、そろそろいいか。練習、一週間しかしてないからな。'); await say('takagi', '譜面は、山口先生のテープから起こしたの。……でも、途中までしか、わからなくて。');
    SND.play('choir'); await G.wait(3000); await m('二十年前に、途中で終わった歌。……今日も、同じところで止まった。'); await say('fumi', '続きは……ないの？'); await say('miyamori', '……ごめんなさい。お母さん。'); await say('fumi', 'いいのよ。……でも、あの子、最後まで歌わないと、気のすまない子だったのにねえ。');
    await say('haru', 'ナギ先輩。……影送り、やりませんか。'); await sendOff(['haru', 'nagi', 'fumi', 'ishii', 'miyamori']); await m('白い影が、空にならんで浮かんだ。ハル。私。フミさん。石井さん。三浦先生。'); await m('……ひとり、足りない気がした。'); W.film = null;
    G.setTime(''); Object.keys(A).forEach(function (k) { if (k !== 'nagi') W.hide(k); }); await G.caption('1997年3月', '', 2200); await m('春になって、石井さんから電話があった。あのテープを、やっぱり最後まで聞いてみようとしたのだという。');
    await say('ishii', 'だめだったよ。二十年前のテープだ。のびてしまって、もう、雑音しか聞こえない。', { label: '石井さん（電話）' }); await say('ishii', '「最後まで聞いてほしい。姉さんは、歌っていた」。……山口先生は、何を、聞いたんだろうな。', { label: '石井さん（電話）' });
    await m('聞けたのは、きっと、あの夜だけだった。'); await m('「止めましょう」と言ったのは、私だ。……あの歌を途中で止めたのは、これで、二度目になる。'); await G.wait(700);
    return await G.badEnd('bad1', 'kgA', 'テープの続きを聞く前に、「もう、いいです。……止めましょう」と言った。');
  }
  // バッドエンド2　低い声のない歌
  var LOOK = ['階段を上がる前に。', '旧用務員室の、鍵の貸出帳を見つける', '帳面には気づかずに、2階へ上がる'];
  async function bad2() {
    await m('……だれが、閉めたんだろう。'); await m('重い靴の音だった気がする。でも、二十年前の、古いテープの音だ。だれの足音かなんて、だれにも言えない。');
    await say('miyamori', '……私だわ。'); await say('ishii', '三浦先生？'); await say('miyamori', '私が、閉めたんだわ。駅から歩いて帰って……ここの前を、通ったもの。覚えていないの。でも、きっと、そう。'); await say('miyamori', 'だって、にせもののアキは、私だったんだから。');
    await say('tatsuo', '恵子。おまえ、そんなこと、ひとことも……。'); await say('miyamori', 'ごめんね、アキ。……聞こえなくて、ごめんね。'); await m('ちがう、と思った。……思っただけだ。ちがうと言える物を、私は、何も持っていなかった。');
    await m('そのとき、大久保さんが、口を開けた。'); await say('okubo', '…………。'); await m('その口は、そのまま、閉じた。'); await m('石井さんは、三浦先生の言葉を、そのまま調書に書いた。ちがうと言う人は、ひとりもいなかった。');
    await m('遠くで、サイレンが聞こえた。ろうそくの火が、影を、壁に大きくゆらしていた。……その中のひとつが、そっと、うしろへ下がった。'); G.pic('night'); await G.wait(1800); G.pic(null);
    yardDay([['fumi', 655], ['ishii', 669], ['kurobe', 684], ['haru', 626], ['kanae', 613], ['asahina', 600], ['takagi', 588]]); G.setTime('11:30'); await G.caption('1996年12月1日（日）　裏庭', '11:30', 2200);
    await m('一週間たった日曜日。石井さんのお母さん、水野フミさんが来た。旧校舎を見上げて、長いこと、何も言わなかった。'); await say('fumi', '……恵子ちゃんは、来ていないの？'); await say('ishii', '学校を、やめたそうだ。遠くの、親せきの家へ行くと言っていた。……合わせる顔がない、と。');
    await say('fumi', 'そう。……会いたかったのに。'); await say('fumi', 'あの子が戸を閉めたなんて、わたしには、どうしても、思えないの。いつも、アキのとなりにいた子なのよ。'); await m('だれも、返事ができなかった。');
    await say('takagi', '譜面は、最後まであるの。……でも、アルトが、いなくて。'); SND.play('aki'); await G.wait(4200); await m('歌は、最後まで続いた。……高いほうの声だけで。'); await m('低いほうの声がないと、どこか、すきまのあいた歌だった。');
    await say('haru', '……先輩。影送り、しますか。'); await sendOff(['haru', 'nagi', 'fumi', 'ishii']); await m('空の白い影は、4つ。……何度数えても、4つだった。'); W.film = null;
    W.useMap({ yard: 1, old: 1, only: 1, ww: 1064 }); Object.keys(ST).forEach(function (k) { delete ST[k]; }); dress(); ST.floorOpen = ST.flower = true; ROOM.kmono.locked = false; ROOM.kyomu.lit = false; W.place('nagi', 'kmono', 896, -1); W.follow('nagi'); W.snapCam(); G.setTime(''); await G.caption('1997年11月23日　旧校舎', '', 2200);
    await m('次の年の、同じ日。取り壊しの前に、一度だけ、中へ入れてもらった。'); G.pic('well'); await m('井戸のふちに、白い菊が、もう置いてあった。三浦先生だと、みんなは言った。'); await m('……去年、同じ花を持っていたのは、だれだったろう。'); G.pic(null);
    W.place('nagi', 'kyomu', 958, 1); W.snapCam(); await m('旧用務員室の、鍵かけの下。ひもでつるした、古い帳面があった。……あの夜も、ここにあったはずの物だ。'); G.pic('kashi'); await n('「11月23日　夜　旧物置　大久保　　返却　　　」', { label: '鍵貸出帳' }); await m('返却のところは、空いたまま。'); G.pic(null);
    await m('あの夜。私は、この帳面の前を、素通りした。'); await m('三浦先生の新しい住所は、だれも知らない。……「ちがいます」と、今なら言えるのに。'); await G.wait(700);
    return await G.badEnd('bad2', 'kgB', '2階へ上がる前に、旧用務員室の鍵の貸出帳に、気づかなかった。', LOOK);
  }

  // ------------------------------------------------------------------ spots
  var SP = [];
  function spot(o) { SP.push(o); }
  spot({ id: 'gate', area: 'yard', x: 700, h: 26, w: 10, label: '旧校舎の入り口', when: inCh('c1'), use: async function () { await m('木の戸に「立入禁止」の札。二日後には、この札ごとなくなる。'); } });
  spot({ id: 'date', area: 'kkyo', x: 804, y: 246, h: 14, w: 26, label: '黒板', when: function () { return true; }, use: async function () { await n('「11月22日（月）　日直　水野・岸本」\n「旧音楽室は、床がいたんでいるため使用禁止」', { label: '黒板の字' }); await m('二十年前の字が、消されないまま残っている。……「水野」。アキさんだ。'); } });
  spot({ id: 'plan', area: 'kkyo', x: 820, h: 14, w: 12, label: '取り壊しの図面', when: function () { return true; }, use: async function () { await m('モリタ建工の図面。どの部屋にも「撤去」の赤い字。……旧物置にだけ、「手で掘ること」と、えんぴつで書いてある。'); } });
  spot({ id: 'mono', area: 'k0', x: 906, y: 292, h: 22, w: 10, label: '旧物置の戸', when: function () { return !F('found'); }, use: async function () {
    await m('大きな南京錠。ほかの部屋には、鍵なんかついていないのに。');
    if (chap() !== 'c5') return;
    await m('戸のすきまに、明かりを入れてみる。……床が、灰色だ。木じゃない。コンクリートで、かためてある。');
    G.clue('c_mono');
  } });
  spot({ id: 'pose', area: 'k0', x: 1012, h: 10, w: 26, label: '石井さん', when: inCh('c2'), use: async function () {
    await m('石井さんは、横向きに寝かされている。あごが少し上がって、息が楽そうだ。頭の下には、きれいにたたんだ白いハンカチ。');
    await m('階段から落ちた人が、自分でこんなかっこうになるだろうか。……だれかが、直したんだ。私たちが来るより、前に。');
    G.clue('c_pose');
  } });
  spot({ id: 'step', area: 'k0', x: 1036, h: 26, w: 16, label: '裏階段', when: function () { return chap() !== 'c1' && chap() !== 'c5r'; }, use: async function () {
    G.pic('step');
    await m('上から3段目が、まっ二つに折れている。折れ口は白い。たった今、折れたばかりだ。');
    await m('ほこりの上に、大きな靴あとと、小さな靴あと。小さいほうは、2段目から4段目へ……この段を、またいでいる。');
    G.clue('c_step');
  } });
  spot({ id: 'deck', area: 'konga', x: 890, h: 14, w: 12, label: 'カセットデッキ', when: function () { return chap() !== 'c1'; }, use: async function () { await m('デッキのふたが開いたまま。……テープがない。歌を止めた人が、持っていったんだ。'); G.clue('c_deck'); } });
  spot({ id: 'patch', area: 'konga', x: 878, h: 8, w: 22, label: '床板', when: inCh('c1', 'c5'), use: async function () {
    if (chap() === 'c1') { await m('床板の色が、ここだけちがう。昔、直したあとかな。……踏んでも、鳴らない。'); return; }
    G.pic('patch'); await m('まわりの板は、すり減って黒い。まん中だけ、色が新しくて、くぎの頭も光っている。人がひとり、通れるくらいの広さ。');
    await m('穴を、ふさいだあとだ。……二十年前に。'); G.clue('c_patch');
  } });
  spot({ id: 'organ', area: 'konga', x: 861, h: 20, w: 18, label: 'オルガン', when: function () { return true; }, use: async function () { await m('足ぶみのオルガン。ふたの上に、うっすらと、指で書いた字のあと。……「ソプラノ、もう半音！」。だれかの、いたずら書き。'); } });
  spot({ id: 'stands3', area: 'konga', x: 912, h: 18, w: 18, label: '譜面台', when: inCh('c1', 'c2', 'c3', 'c4', 'c5'), use: async function () { await m('譜面台が、ほこりをかぶっている。4つあったはずなのに、3つしかない。……ひとつだけ、どこへ行ったんだろう。'); } });
  spot({ id: 'diary', area: 'ktosho', x: 824, h: 40, w: 20, label: '本棚の日誌', when: inCh('c3', 'c4', 'c5'), use: async function () {
    G.pic('diary');
    if (!G.has('c_diary')) await m('本棚の奥に、「合唱部日誌　1976」。……あった。');
    await n('「部員は4人。水野アキ、岸本恵子、村上健一、森田正男」\n「寒い。水野は、お母さんが編んだマフラーをしたまま歌う」', { label: '合唱部日誌' });
    await n('「森田の声は大きすぎるので、列のはしに立たせることになった」\n「岸本は、いつも水野のとなり」', { label: '合唱部日誌' });
    await n('「11月22日　明日は祝日。だれもいないから、旧音楽室でこっそり録音しよう」', { label: '合唱部日誌' });
    await m('日誌は、ここで終わっている。……村上健一。村上先生も、ここにいたんだ。');
    G.clue('c_diary'); G.tl('11/23', '【1976年】合唱部の4人が、旧音楽室で録音をする');
  } });
  spot({ id: 'bones', area: 'krika', x: 989, h: 40, w: 14, label: '骨の標本', when: function () { return true; }, use: async function () { await m('……っ。標本だ。わかってる、標本。明かりを当てると、こっちを見ている気がするだけ。'); } });
  spot({ id: 'keysold', area: 'kyomu', x: 956, y: 246, h: 14, w: 20, label: '鍵かけ', when: function () { return true; }, use: async function () { await m('古い鍵かけ。「旧物置」のくぎにだけ、何もかかっていない。'); } });
  spot({ id: 'kashi', area: 'kyomu', x: 956, y: 262, h: 12, w: 14, label: '帳面', when: inCh('c5r'), use: async function () {
    G.pic('kashi'); if (G.has('c_kashi')) { await m('「11月23日　夜　旧物置　大久保」。返却は、空いたまま。'); return; }
    await m('鍵かけの下に、ひもでつるした古い帳面。「鍵貸出帳」。1976年の秋で、終わっている。'); await n('「11月16日　旧理科室　山口　　返却　済」\n「11月20日　旧音楽室　山口　　返却　済」', { label: '鍵貸出帳' }); await n('「11月23日　夜　旧物置　大久保　　返却　　　」', { label: '鍵貸出帳' });
    await m('最後の一行だけ、返却のところが空いている。……アキさんが落ちた、あの夜だ。'); await m('落ちた人を助けるだけなら、鍵はいらない。……これは、戸を【閉める】ために、借りた鍵だ。'); G.pic(null);
    G.clue('c_kashi'); HIST.fork('kgB', LOOK[0], 0, LOOK.slice(1)); G.st.flags.w = Object.assign({}, G.st.flags.w); G.st.flags.w.kgB = 1;
  } });
  spot({ id: 'c5rup', area: 'k0', x: 1036, h: 26, w: 16, label: '裏階段', noMark: 1, when: inCh('c5r'), use: async function () {
    await m('上から3段目の折れた、裏階段。2階から、かすかに、ろうそくの明かりがもれている。'); if (await G.choose([{ text: '2階へ上がる', cls: '' }, { text: 'もう少し、下を見ておく', cls: 'sub' }]) === 0) G.endExplore();
  } });
  spot({ id: 'memo', area: 'kyomu', x: 990, h: 16, w: 12, label: '手当てのメモ', when: inCh('c3', 'c4', 'c5'), use: async function () { G.pic('memo'); await m('ストーブの上の棚に、三浦先生の手当てのメモ。打った場所、脈の数、時刻。きちんとした字で、最後に「三浦恵子」。'); G.clue('c_memo'); } });
  spot({ id: 'sleep', area: 'kyomu', x: 938, h: 14, w: 26, label: '石井さん', when: inCh('c3'), use: async function () { await m('石井さんは、まだ眠っている。小さく、口が動いた。……「姉さん」と、言った気がした。'); } });
  G.spots = SP;
  SP.forEach(function (s) { var u = s.use; s.use = async function () { await u(); if (G.exploring) goal(); }; });

  // ------------------------------------------------------------------ area events
  W.hooks.enter = function (area, prev) {
    var c = chap();
    if (c === 'c1' && area === 'k0' && !F('sawOld')) { F('sawOld', true); interlude(async function () { await m('暗い。懐中電灯の丸い明かりの中だけが、見える。'); await m('一歩ふみ出すと、床が鳴った。……もう一歩で、ちがう高さの音。まるで、大きな楽器の中にいるみたいだ。'); }); }
    if (c === 'c1' && area === 'k1' && !F('sawK1')) { F('sawK1', true); interlude(async function () { await m('2階の廊下。ここは、とくによく鳴る。ド、レ、ファ……。板の一枚一枚が、自分の音を持っている。'); }); }
  };

  // ------------------------------------------------------------------ chapters
  function setup(c) { if (c !== 'c1' && !F('talks' + c)) newTalks(c); SETUP[c](); wrapTalks(); placeResume(); W.follow('nagi'); W.snapCam(); }
  var CH = {
    c1: async function () {
      setup('c1');
      if (!F('intro')) {
        W.place('nagi', 'yard', 612, 1); W.snapCam(); G.setTime('17:20');
        await G.caption('1996年11月23日（土）　祝日\n札幌第四高校　裏庭', '17:20', 2600);
        await m('文化祭から、一週間。日が落ちると、もう冬のにおいがする。');
        await m('あれから毎晩、旧校舎で歌が聞こえるといううわさが広がっていた。取り壊しは、あさっての月曜日。');
        await m('「見てほしいものがある」。石井さんから電話があったのは、きのうの夜だ。待ち合わせは、旧校舎の2階、旧音楽室。');
        F('intro', true);
        G.tip('<b>懐中電灯</b>：旧校舎の中は、ナギのまわりだけが見える。右はしの戸から入れる。', 7000);
      }
      goal1();
      await G.explore();
      G.hideTip(); await songScene();
      return 'c2';
    },
    c2: async function () { setup('c2'); if (!F('c2intro')) { F('c2intro', true); G.setTime('18:25'); W.place('nagi', 'k0', 972, 1); W.snapCam(); await m('歌を止めた人がいる。石井さんは、その人を追いかけて、階段から落ちた。……落とされた？'); } goal2(); await G.explore(); return 'c3'; },
    c3: async function () { setup('c3'); if (!F('c3intro')) { F('c3intro', true); G.setTime('18:50'); W.place('nagi', 'k0', 920, -1); W.snapCam(); await m('この校舎をよく知っている人。……二十年前に、ここにいた人だ。'); await m('合唱部には、アキさんのほかに、だれがいたんだろう。'); } goal3(); await G.explore(); return 'c4'; },
    c4: async function () { setup('c4'); if (!F('c4intro')) { F('c4intro', true); G.setTime('19:20'); W.place('nagi', 'k0', 924, 1); W.snapCam(); await m('石井さんが目を覚ました。……三浦先生の姿が、見えない。'); } goal4(); await G.explore(); return 'c5'; },
    c5: async function () { setup('c5'); if (!F('c5intro')) { F('c5intro', true); G.setTime('19:45'); W.place('nagi', 'k0', 930, 1); W.snapCam(); await m('アキさんは、汽車に乗っていない。……それなら、どこに。'); await say('haru', '……先輩。もし、アキさんがまだ、この中にいたら。'); await G.mood('ハルの懐中電灯が、小さくふるえている。', [['手をつなぐ', ['m', 'ハルの手は、冷たかった。たぶん、私の手も。'], ['haru', '……手をつなぐと、明かり、ふるえないですね。']], ['「こわかったら、外で待ってて」', ['haru', 'いやです。……二十年も待った人が、いるのに。'], ['m', 'ハルは、懐中電灯を持ちなおした。']], ['あの歌を、小さく口ずさむ', ['m', '覚えたばかりの節を、息だけで歌った。'], ['haru', '……聞こえてるかな。'], ['m', '廊下の板が、ひとつだけ鳴った。']]]); await m('廊下のむこうに、だれかが立っている。白い花を、1本持って。'); } goal5(); await G.explore(); return 'c5r'; },
    // a last look round downstairs. One thing can be passed by
    c5r: async function () {
      setup('c5r'); if (!F('c5rintro')) { F('c5rintro', true); G.setTime('20:00'); W.place('nagi', 'k0', 914, -1); W.snapCam(); await m('コンクリートの下から、アキさんが見つかった。石井さんは、井戸のそばを動かない。'); await m('2階へ上がる前に、この階を、もう一度だけ見ておこう。……二十年前の今夜、ここで何があったのか。まだ、全部は聞いていない。'); }
      goal5r(); await G.explore(); return 'c5x';
    },
    // a fork: what she does before climbing the stairs
    c5x: async function () {
      setup('c5'); W.hide('okubo'); ST.floorOpen = ST.flower = true; G.objective(''); G.setTime('20:02'); W.place('ishii', 'k0', 906, -1); W.place('tatsuo', 'k0', 884, 1); W.place('haru', 'k0', 938, -1); W.place('nagi', 'k0', 922, -1); W.snapCam();
      await m('まだ、2階にひとり、残っている人がいる。……テープを持っていった人。石井さんを、手当てした人。');
      if (await G.fork('kg3', '上へ行く前に。', ['石井さんに、手当てをした人のことを話す', 'ひとりで、先に階段を上がる']) === 0) {
      await say('nagi', '石井さん。……気を失う前の、冷たい手のこと、覚えてますか。');
      await say('ishii', 'ああ。');
      await say('nagi', 'その人が、上で待っていると思います。逃げられたのに、もどってきて、石井さんを横向きに寝かせた人です。');
      await say('ishii', '…………。テープを、持っていった人か。');
      await say('nagi', 'はい。同じ人です。……どっちも、本当なんだと思います。');
      await m('石井さんは、ポケットから、白いハンカチを出した。頭の下に、たたんであったものだ。');
      await say('ishii', '……怒鳴るつもりだったんだ。二十年、そのつもりでいた。');
      await say('ishii', '先に、礼を言わなきゃならないのか。……順番が、ややこしいな。');
      await m('石井さんは、少しだけ笑って、それから、井戸のほうをふり返った。');
      await say('ishii', '姉さん。すぐ、もどる。');
      await say('ishii', '君が、先に話してくれ。俺は、最後まで聞いている。');
      } else {
        W.place('nagi', 'k1', 1010, -1); W.snapCam();
      await m('裏階段を、ひとりで上がった。上から3段目は、またいで。');
      await m('廊下の先から、小さな鼻歌が聞こえる。……あの歌の、低いほうの声だ。');
      await m('低いほうの節だけだと、どこか、すきまのあいた歌だった。');
      SND.play('choir');
      await m('私は、覚えたばかりの高いほうの節を、そっと重ねてみた。');
      await m('低い声が、ふるえた。……でも、止まらなかった。');
      await G.wait(1200);
      await m('ひと節だけ、ふたりで歌った。二十年、となりのいなかった声と。');
      await m('歌が終わると、廊下は、もとのとおりに静かになった。だれも、出てこない。');
      W.place('haru', 'k1', 1030, -1);
      await m('うしろで、床が鳴った。ハルと石井さんたちが、上がってくる。');
      await say('haru', '今の、先輩ですか？');
      await say('nagi', 'うん。……ひとりじゃ、歌いにくそうだったから。');
      }
      return 'c6';
    },
    c6: async function () { G.objective(''); await finale(); return 'c6x'; },
    c6x: async function () { G.objective(''); stage6(); return await beforeTape() ? 'c6z' : F('c5rintro') && !G.has('c_kashi') ? 'c6y' : 'c6b'; },
    c6b: async function () { G.objective(''); stage6(); await playTape(); await truth(); await epilogue(); return null; },
    c6y: async function () { G.objective(''); stage6(); await playTape(); return await bad2(); },
    c6z: async function () { G.objective(''); stage6(); return await bad1(); }
  };
  G.EP = { deduce: async function () { await ({ c2: deduce2, c3: deduce3, c4: deduce4, c5: deduce5 })[chap()](); } };
  G.deduceReady = function () {
    var c = chap(); return c === 'c2' ? all(['c_pose', 'c_step', 'c_deck', 'c_rec', 't_tatsuo', 't_miya']) : c === 'c3' ? all(['c_diary', 'c_choir', 'c_memo']) : c === 'c4' ? all(['c_letter', 'c_station']) : c === 'c5' ? all(['c_ledger', 'c_patch', 'c_mono']) && F('okuboFlower') : false;
  };
  G.hintFn = function () {
    var c = chap();
    if (c === 'c1') return '石井さんは、2階の旧音楽室。廊下に出て、階段を上がって右だ。';
    if (c === 'c2') return '石井さんの寝かされ方、裏階段の折れた段、2階のデッキ。それから、ハルの録音。';
    if (c === 'c3') return '2階の旧図書室の本棚。それから、ハルが撮っておいた絵の写真と、旧用務員室のメモ。';
    if (c === 'c4') return 'スケッチは、後ろ姿。絵は、前から。右下の「推理する」で、人形を回して考えよう。';
    if (c === 'c5r') return G.has('c_kashi') ? '裏階段から、2階へ上がろう。' : '黒部さんが、鍵のことで、首をかしげていた。';
    if (c === 'c5') return '2階の旧音楽室で、色のちがう床板を見よう。それから、鍵のかかった旧物置のすきまも。';
    return null;
  };
  G.CHNAME = { c1: '取り壊しの二日前', c2: '床が鳴る', c3: '二十年前の4人', c4: '駅の影', c5: '床の下', c5r: '二十年前の夜', c5x: '階段の下', c6: '合唱', c6x: 'テープの続き', c6b: '歌', c6y: '戸の閉まる音', c6z: '止めた歌' };
  return { CH: CH, first: 'c1', title: function () { dress(); W.place('nagi', 'yard', 640, 1); } };
});
