(function () {
  'use strict';

  if (window.cvh_plugin) return;
  window.cvh_plugin = true;

  var VERSION = '2.0.7';
  var API_DEFAULT = 'https://plapi.cdnvideohub.com/api/v1/player/sv';
  var CFG = {
    pub: '747',
    aggr: 'kp,imdb,tmdb,mali',
    referer: 'https://animego.org/',
    proxy: 'https://cvh.lampasochka.workers.dev/'
  };
  function api() { return API_DEFAULT; }
  var LAST = '';
  var QUALITY = [
    ['mpegFullHdUrl', '1080p'],
    ['mpegHighUrl', '720p'],
    ['mpegMediumUrl', '480p'],
    ['mpegLowUrl', '360p'],
    ['mpegLowestUrl', '240p'],
    ['mpegTinyUrl', '144p']
  ];

  var REF_METAS = [];
  var REF_TIMER = 0;
  var CVH_ON = false;

  function noReferrer(on) {
    try {
      clearTimeout(REF_TIMER);
      if (on) {
        if (!REF_METAS.length) {
          ['never', 'no-referrer'].forEach(function (v) {
            var m = document.createElement('meta');
            m.name = 'referrer';
            m.content = v;
            document.head.appendChild(m);
            REF_METAS.push(m);
          });
        }
      } else {
        REF_METAS.forEach(function (m) {
          if (m.parentNode) m.parentNode.removeChild(m);
        });
        REF_METAS = [];
      }
    } catch (e) {}
  }

  function noReferrerLater() {
    clearTimeout(REF_TIMER);
    REF_TIMER = setTimeout(function () {
      noReferrer(false);
      CVH_ON = false;
    }, 15000);
  }

  function stripCors(v) {
    try {
      if (v && v.hasAttribute && v.hasAttribute('crossorigin')) {
        v.removeAttribute('crossorigin');
        return true;
      }
    } catch (e) {}
    return false;
  }
  function reloadVideo(v) {
    try {
      v.load();
      var p = v.play();
      if (p && p['catch']) p['catch'](function () {});
    } catch (e) {}
  }
  function isPlayerVideo(v) {
    return !!v && v.tagName === 'VIDEO' && String(v.className).indexOf('player-video__video') >= 0;
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function parse(data) {
    if (typeof data === 'string') {
      try { return JSON.parse(data); } catch (e) { return null; }
    }
    return data || null;
  }

  function request(net, url, ok, fail) {
    var full = url;
    var opt = { dataType: 'text', timeout: 10000 };
    var ref = CFG.referer;
    if (ref) {
      var m = ref.match(/^(https?:\/\/[^\/]+)/i);
      opt.headers = { 'Referer': ref };
      if (m) opt.headers['Origin'] = m[1];
    }
    function good(t) {
      LAST = (typeof t === 'string' ? t : JSON.stringify(t)).slice(0, 240);
      var j = parse(t);
      if (j) ok(j); else fail();
    }
    function direct() {
      net['native'](full, good, function (e1) {
        net.silent(full, good, function (e2) {
          var st = (e2 && e2.status) || (e1 && e1.status) || 0;
          if (CFG.proxy && !tried_proxy) return viaProxy(st);
          LAST = 'ERR ' + st + ' ' + url;
          fail();
        }, false, opt);
      }, false, opt);
    }
    var tried_proxy = false;
    function viaProxy(prev) {
      tried_proxy = true;
      var purl = CFG.proxy + (CFG.proxy.indexOf('?') >= 0 ? '&' : '?') + 'url=' + encodeURIComponent(full);
      net.silent(purl, good, function (e3) {
        LAST = 'ERR ' + ((e3 && e3.status) || prev || 0) + ' (proxy) ' + url;
        fail();
      }, false, { dataType: 'text', timeout: 15000 });
    }
    var isBrowser = false;
    try { isBrowser = !!(Lampa.Platform && Lampa.Platform.is('browser')); } catch (e) {}
    if (CFG.proxy && isBrowser) viaProxy(0); else direct();
  }

  function extractItems(json) {
    if (!json) return [];
    if (Array.isArray(json)) return json;
    var keys = ['items', 'playlist', 'data', 'list', 'videos'];
    var i, k, v;
    for (i = 0; i < keys.length; i++) {
      v = json[keys[i]];
      if (Array.isArray(v)) return v;
      if (v && Array.isArray(v.items)) return v.items;
    }
    for (k in json) if (Array.isArray(json[k])) return json[k];
    return [];
  }

  function normalize(list, serial) {
    var out = [];
    list.forEach(function (e) {
      var id = e.vkId || e.vk_id || e.id;
      if (!id) return;
      var vs = e.voiceStudio || e.studio || '';
      var vt = e.voiceType || '';
      var voice = vs ? (vt ? vs + ' (' + vt + ')' : vs) : (vt || 'Оригинал');
      out.push({
        id: id,
        season: parseInt(e.season, 10) || (serial ? 1 : 0),
        episode: parseInt(e.episode, 10) || 0,
        voice: voice
      });
    });
    return out;
  }

  function getPlaylist(net, pub, aggr, id, cb) {
    var url = api() + '/playlist?pub=' + encodeURIComponent(pub) + '&aggr=' + encodeURIComponent(aggr) + '&id=' + encodeURIComponent(id);
    request(net, url, function (json) {
      cb(extractItems(json));
    }, function () {
      cb(null);
    });
  }

  var Q_WORDS = [['4k', 2160], ['2k', 1440], ['qhd', 1440], ['fullhd', 1080], ['fhd', 1080],
    ['lowest', 240], ['low', 360], ['tiny', 144], ['medium', 480], ['high', 720], ['hd', 720]];

  function qualityOf(key) {
    var k = String(key).toLowerCase();
    var m = k.match(/(\d{3,4})\s*p?/);
    if (m) {
      var n = parseInt(m[1], 10);
      if (n >= 100 && n <= 4320) return n;
    }
    for (var i = 0; i < Q_WORDS.length; i++) if (k.indexOf(Q_WORDS[i][0]) >= 0) return Q_WORDS[i][1];
    return 0;
  }

  function isUrl(s) {
    return typeof s === 'string' && /^(https?:)?\/\//.test(s);
  }
  function fixUrl(s) {
    return s.indexOf('//') === 0 ? 'https:' + s : s;
  }

  function collect(node, key, out, depth) {
    if (node === null || node === undefined || depth > 7) return;
    var k = String(key || '');
    if (typeof node === 'string') {
      if (!isUrl(node) || /poster|thumb|image|cover|preview|storyboard|vtt|subtitle|sprite/i.test(k)) return;
      var u = fixUrl(node);
      if (/hls|m3u8/i.test(k) || /\.m3u8/i.test(u)) { if (!out.hls) out.hls = u; }
      else if (/dash|mpd/i.test(k) || /\.mpd/i.test(u)) { if (!out.dash) out.dash = u; }
      else {
        var q = qualityOf(k);
        if (q) out.mp4[q + 'p'] = u;
        else if (!out.any && /\.mp4|okcdn|vkuser|mycdn/i.test(u)) out.any = u;
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(function (n) { collect(n, key, out, depth + 1); });
      return;
    }
    if (typeof node === 'object') {
      var link = node.url || node.src || node.file || node.link;
      var ql = node.quality || node.label || node.height || node.resolution || node.name;
      if (isUrl(link) && ql !== undefined && !/m3u8|\.mpd/i.test(link)) {
        var n = qualityOf(ql);
        if (n) { out.mp4[n + 'p'] = fixUrl(link); return; }
      }
      for (var p in node) collect(node[p], p, out, depth + 1);
    }
  }

  function getStreams(net, vkId, cb) {
    request(net, api() + '/video/' + encodeURIComponent(vkId), function (json) {
      var out = { mp4: {}, hls: '', dash: '', any: '' };
      collect(json, '', out, 0);
      var nums = Lampa.Arrays.getKeys(out.mp4).map(function (k) { return parseInt(k, 10); });
      nums.sort(function (a, b) { return b - a; });
      var q = {};
      nums.forEach(function (n) { q[n + 'p'] = out.mp4[n + 'p']; });
      var url = '';
      if (nums.length) {
        var want = parseInt(Lampa.Storage.field('video_quality_default'), 10) || 1080;
        url = q[nums[nums.length - 1] + 'p'];
        for (var i = 0; i < nums.length; i++) {
          if (nums[i] <= want) { url = q[nums[i] + 'p']; break; }
        }
      } else {
        url = out.hls || out.any || out.dash || '';
      }
      if (!url) return cb(null);
      if (nums.length && out.hls) q['HLS'] = out.hls;
      cb({ url: url, quality: nums.length ? q : undefined });
    }, function () {
      cb(null);
    });
  }

  function resolveIds(movie, serial, cb) {
    var tmdb = (['cub', 'tmdb'].indexOf(movie.source || 'tmdb') >= 0) ? movie.id : movie.tmdb_id;
    var ids = {
      kp: movie.kinopoisk_id || movie.kp_id || '',
      imdb: movie.imdb_id || '',
      tmdb: tmdb || '',
      mali: movie.mal_id || ''
    };
    if (ids.imdb || !tmdb || !Lampa.Api || !Lampa.Api.sources || !Lampa.Api.sources.tmdb) return cb(ids);
    Lampa.Api.sources.tmdb.get((serial ? 'tv/' : 'movie/') + tmdb + '/external_ids', {}, function (j) {
      if (j && j.imdb_id) ids.imdb = j.imdb_id;
      cb(ids);
    }, function () {
      cb(ids);
    });
  }

  var CTRL = 'cvh_sheet';
  var active = null;

  function innerPlayer() {
    var p = Lampa.Storage.field('player');
    return !p || p === 'inner';
  }
  function img(path) { return path ? Lampa.TMDB.image('t/p/w300' + path) : ''; }
  function airDate(s) {
    var m = String(s || '').match(/^(\d{4})-(\d\d)-(\d\d)/);
    return m ? m[3] + '.' + m[2] + '.' + m[1] : '';
  }
  function uniq(list, key) {
    var out = [];
    list.forEach(function (e) { if (out.indexOf(e[key]) < 0) out.push(e[key]); });
    return out;
  }

  function Sheet(movie) {
    var serial = !!(movie.name || movie.original_name);
    var network = new Lampa.Reguest();
    var nets = [];
    var entries = [];
    var tmdbCache = {};
    var season = 0, voice = '';
    var closed = false, win = null, narrow = false, freed = false;
    var last = null, listMem = null;
    var job = 0, playing = null, playerDone = null, playerStart = null, doneTimer = 0, current = null;
    var otitle = movie.original_name || movie.original_title || movie.name || movie.title || '';

    var root = $('<div class="cvh-sheet"><div class="cvh-sheet__layer"></div><div class="cvh-sheet__box">' +
      '<div class="cvh-sheet__head"><div class="cvh-sheet__title"></div></div>' +
      '<div class="cvh-stage"><div class="cvh-top"></div><div class="cvh-list"></div></div></div></div>');
    var box = root.find('.cvh-sheet__box');
    var stage = root.find('.cvh-stage');
    var top = root.find('.cvh-top');
    var list = root.find('.cvh-list');

    function choice() { return Lampa.Storage.get('cvh_choice', '{}')[movie.id] || {}; }
    function save(patch) {
      var all = Lampa.Storage.get('cvh_choice', '{}');
      var c = all[movie.id] || {};
      for (var k in patch) c[k] = patch[k];
      all[movie.id] = c;
      Lampa.Storage.set('cvh_choice', all);
    }

    function hash(s, e) {
      return Lampa.Utils.hash(serial ? [s, s > 10 ? ':' : '', e, otitle].join('') : otitle);
    }
    function behold(el) {
      return Lampa.Utils.hash(serial ? [el.season, el.season > 10 ? ':' : '', el.episode, otitle, el.voice].join('') : otitle + el.voice);
    }
    function mark(el) {
      var v = Lampa.Storage.cache('online_view', 5000, []);
      var h = behold(el);
      if (v.indexOf(h) < 0) {
        v.push(h);
        Lampa.Storage.set('online_view', v);
      }
    }
    function history() {
      try { if (movie.id) Lampa.Favorite.add('history', movie, 100); } catch (e) {}
    }

    // ---------- фокус и прокрутка ----------
    function owned() {
      try { return Lampa.Controller.enabled().name === CTRL; } catch (e) { return true; }
    }
    function inList(node) { return !!node && $.contains(list[0], node); }
    function visible(node, force) {
      if (!inList(node)) return;
      listMem = node;
      if (!force && Lampa.Platform && Lampa.Platform.screen && Lampa.Platform.screen('mobile')) return;
      var a = list[0].getBoundingClientRect(), b = node.getBoundingClientRect();
      if (b.bottom > a.bottom - 6) list[0].scrollTop += b.bottom - a.bottom + 6;
      else if (b.top < a.top + 6) list[0].scrollTop -= a.top + 6 - b.top;
    }
    function focus(node) {
      if (!node) return;
      last = node;
      if (!owned()) return;
      Lampa.Controller.collectionSet(stage);
      Lampa.Controller.collectionFocus(node, stage);
      visible(node);
    }
    function bind(el, key, enter, long) {
      el.attr('data-key', key);
      el.on('hover:focus', function () { last = this; visible(this); });
      el.on('hover:hover', function () { last = this; if (inList(this)) listMem = this; });
      el.on('hover:enter', enter);
      if (long) el.on('hover:long', long);
      return el;
    }
    function byKey(key) {
      return stage.find('.selector').filter(function () { return this.getAttribute('data-key') === key; })[0];
    }
    function move(dir) {
      var chips = top.find('.selector').toArray();
      var rows = list.find('.selector').toArray();
      var c = chips.indexOf(last), r = rows.indexOf(last);
      var back = listMem && $.contains(list[0], listMem) ? listMem : rows[0];
      if (dir === 'left') {
        if (c > 0) focus(chips[c - 1]);
        else close();
      } else if (dir === 'right') {
        if (c >= 0) focus(chips[c + 1]);
        else focus(chips[0]);
      } else if (dir === 'up') {
        if (r > 0) focus(rows[r - 1]);
        else if (r === 0) focus(chips[0]);
      } else if (dir === 'down') {
        if (r >= 0) focus(rows[r + 1]);
        else focus(back);
      }
      if (!last) focus(rows[0] || chips[0]);
    }

    // ---------- меню ----------
    function select(title, items, pick) {
      Lampa.Select.show({
        title: title,
        items: items,
        onSelect: function (a) {
          Lampa.Select.close();
          Lampa.Controller.toggle(CTRL);
          pick(a);
        },
        onBack: function () { Lampa.Controller.toggle(CTRL); }
      });
    }
    function chip(label, value, key, values, names, current, pick) {
      var el = $('<div class="cvh-chip selector"><span></span><b></b></div>');
      el.find('span').text(label);
      el.find('b').text(value);
      bind(el, key, function () {
        select(label, values.map(function (v, i) {
          return { title: names[i], value: v, selected: v === current };
        }), function (a) { pick(a.value); });
      });
      top.append(el);
    }
    function setProgress(el, percent) {
      var tl = Lampa.Timeline.view(hash(el.season, el.episode));
      var dur = tl.duration || 0;
      tl.percent = percent;
      tl.time = percent ? dur : 0;
      tl.duration = dur;
      Lampa.Timeline.update(tl);
    }
    function longMenu(el, seasonItems, key) {
      var items = [
        { title: 'Отметить просмотренной', act: 'w' },
        { title: 'Сбросить прогресс', act: 'r' }
      ];
      if (serial) items.push({ title: 'Весь сезон — просмотрен', act: 'sw' }, { title: 'Весь сезон — сбросить', act: 'sr' });
      else items[0].title = 'Отметить просмотренным';
      select('Действия', items, function (a) {
        var targets = a.act.charAt(0) === 's' ? seasonItems : [el];
        targets.forEach(function (t) { setProgress(t, a.act === 'w' || a.act === 'sw' ? 100 : 0); });
        render(key);
      });
    }

    // ---------- отрисовка ----------
    var SCAN = '<div class="cvh-load"><div class="broadcast__scan"><div></div></div></div>';
    function loading() {
      list.html(SCAN);
      last = null;
      fit();
    }
    function note(text) {
      list.empty();
      var el = bind($('<div class="cvh-note selector"></div>').text(text), 'note', function () {});
      list.append(el);
      last = null;
      fit();
      focus(el[0]);
    }

    function card(row, el, items) {
      var key = 'ep:' + season + ':' + row.num;
      var tl = Lampa.Timeline.view(hash(season, row.num));
      var done = tl.percent >= 90;
      var time = '';
      if (!el) time = row.others.length ? 'нет в этой озвучке' : 'ещё нет в источнике';
      else if (tl.time && tl.duration && tl.percent && !done) time = 'осталось ' + Math.max(1, Math.round((tl.duration - tl.time) / 60)) + ' мин';
      else if (row.runtime) time = row.runtime + ' мин';

      var html = $('<div class="cvh-ep selector"><div class="cvh-ep__art"><div class="cvh-ep__num"></div></div>' +
        '<div class="cvh-ep__body"><div class="cvh-ep__title"></div><div class="cvh-ep__time"></div>' +
        '<div class="cvh-ep__line"></div><div class="cvh-ep__sub"></div></div></div>');
      var art = html.find('.cvh-ep__art');
      if (row.still) art.prepend($('<img alt="">').attr('src', row.still));
      html.find('.cvh-ep__num').text(row.num);
      html.find('.cvh-ep__title').text(row.title);
      html.find('.cvh-ep__time').text(time);
      html.find('.cvh-ep__sub').text([row.date, row.overview].filter(Boolean).join(' • '));
      html.find('.cvh-ep__line').append(Lampa.Timeline.render(tl));
      if (done || (el && Lampa.Storage.cache('online_view', 5000, []).indexOf(behold(el)) >= 0)) {
        art.append('<div class="cvh-ep__mark">✓</div>');
      }
      if (!el) html.addClass('cvh-ep--off');

      return bind(html, key, function () {
        if (el) return play(el, items);
        if (!row.others.length) return Lampa.Noty.show('Этой серии пока нет в CVH');
        select('Серия есть в озвучках', row.others.map(function (v) { return { title: v, value: v }; }), function (a) {
          voice = a.value;
          save({ voice: voice });
          render(key);
        });
      }, function () {
        longMenu(el || { season: season, episode: row.num }, items, key);
      });
    }

    function drawEpisodes(eps, items, pool, keep) {
      var map = {}, rows = [], seen = {};
      items.forEach(function (e) { map[e.episode] = e; });
      function others(n) {
        return uniq(pool.filter(function (e) { return e.episode == n; }), 'voice');
      }
      eps.forEach(function (t) {
        var n = t.episode_number;
        seen[n] = true;
        rows.push({
          num: n, title: t.name || 'Серия ' + n, still: img(t.still_path || movie.backdrop_path),
          overview: t.overview || '', date: airDate(t.air_date), runtime: t.runtime, others: others(n)
        });
      });
      uniq(pool, 'episode').forEach(function (n) {
        if (!seen[n]) rows.push({ num: n, title: 'Серия ' + n, still: img(movie.backdrop_path || movie.poster_path), overview: '', date: '', others: others(n) });
      });
      rows.sort(function (a, b) { return a.num - b.num; });

      list.empty();
      listMem = null;
      rows.forEach(function (row) { list.append(card(row, map[row.num], items)); });

      var c = choice();
      var at = keep && byKey(keep);
      if (!at && c.season === season && c.episode) {
        var n = c.episode;
        if (Lampa.Timeline.view(hash(season, n)).percent >= 90 && map[n + 1]) n++;
        at = byKey('ep:' + season + ':' + n);
      }
      at = at || list.find('.selector')[0];
      if (inList(at)) {
        list[0].scrollTop += at.getBoundingClientRect().top - list[0].getBoundingClientRect().top - (list[0].clientHeight - at.offsetHeight) / 2;
        listMem = at;
      }
      // если выбор делали кнопкой сверху, фокус остаётся на ней
      if (!(keep && keep.indexOf('chip:') === 0)) focus(at);
    }

    function render(keep) {
      if (closed) return;
      freed = false;
      top.empty();
      list.empty();
      last = null;
      var c = choice();

      if (!serial) {
        var names = uniq(entries, 'voice');
        entries.forEach(function (el) {
          var key = 'voice:' + el.voice;
          if (byKey(key)) return;
          var t = $('<div class="cvh-tile selector"><span></span><i></i></div>');
          var tl = Lampa.Timeline.view(hash(0, 0));
          t.find('span').text(el.voice);
          if (el.voice === c.voice) {
            t.addClass('is-sel');
            t.find('i').text(tl.percent ? Math.round(tl.percent) + '%' : '✓');
          }
          list.append(bind(t, key, function () {
            voice = el.voice;
            play(el, [el]);
          }, function () { longMenu(el, [], key); }));
        });
        fit();
        focus((keep && byKey(keep)) || byKey('voice:' + c.voice) || byKey('voice:' + names[0]));
        return;
      }

      var seasons = uniq(entries, 'season').sort(function (a, b) { return a - b; });
      if (seasons.indexOf(season) < 0) season = seasons.indexOf(c.season) >= 0 ? c.season : seasons[0];
      var pool = entries.filter(function (e) { return e.season === season; });
      var voices = uniq(pool, 'voice');
      if (voices.indexOf(voice) < 0) voice = voices.indexOf(c.voice) >= 0 ? c.voice : voices[0];
      var seen = {};
      var items = pool.filter(function (e) {
        if (e.voice !== voice || seen[e.episode]) return false;
        return (seen[e.episode] = true);
      }).sort(function (a, b) { return a.episode - b.episode; });

      chip('Озвучка', voice, 'chip:voice', voices, voices, voice, function (v) {
        voice = v;
        save({ voice: v });
        render('chip:voice');
      });
      chip('Сезон', season, 'chip:season', seasons, seasons.map(function (s) { return 'Сезон ' + s; }), season, function (s) {
        season = s;
        save({ season: s, episode: 0 });
        render('chip:season');
      });
      if (keep && keep.indexOf('chip:') === 0) focus(byKey(keep));
      fit();

      var n = season;
      function finish(eps) {
        if (closed || n !== season) return;
        tmdbCache[n] = eps;
        drawEpisodes(eps, items, pool, keep);
      }
      if (tmdbCache[n]) return finish(tmdbCache[n]);
      list.html(SCAN);
      var tmdb = ['cub', 'tmdb'].indexOf(movie.source || 'tmdb') >= 0 ? movie.id : movie.tmdb_id;
      if (tmdb && Lampa.Api.sources.tmdb) {
        Lampa.Api.sources.tmdb.get('tv/' + tmdb + '/season/' + n, {}, function (r) {
          finish((r && r.episodes) || []);
        }, function () { finish([]); });
      } else finish([]);
    }

    // ---------- воспроизведение ----------
    function cell(el) {
      var tl = Lampa.Timeline.view(hash(el.season, el.episode));
      var handler = tl.handler;
      var ep = (tmdbCache[el.season] || []).filter(function (t) { return t.episode_number === el.episode; })[0];
      var item = {
        title: (movie.title || movie.name || '') + (serial ? ' · s' + el.season + 'e' + el.episode : '') + ' · ' + el.voice,
        url: '',
        timeline: tl,
        voice_name: el.voice,
        thumbnail: img((ep && ep.still_path) || movie.backdrop_path || movie.poster_path),
        callback: function () { mark(el); }
      };
      if (serial) {
        item.season = el.season;
        item.episode = el.episode;
      }
      var tries = 0, since = 0, busy = false;
      item.error = function (work, call) {
        if (Date.now() - since > 300000) tries = 0;
        if (busy || tries >= 2 || current !== item) return;
        busy = true;
        tries++;
        since = Date.now();
        resolve(el, function (r) {
          busy = false;
          if (!r || current !== item) return;
          item.url = r.url;
          item.quality = r.quality;
          call(r.url);
        });
      };
      tl.handler = function () {
        // плеер сам переключает серии: запоминаем ту, что реально играет
        if (playing !== el) {
          playing = el;
          mark(el);
          save({ season: el.season, episode: el.episode, voice: el.voice });
        }
        if (handler) return handler.apply(this, arguments);
      };
      return item;
    }

    function resolve(el, cb) {
      var net = new Lampa.Reguest();
      nets.push(net);
      getStreams(net, el.id, cb);
    }
    function abort() {
      job++;
      nets.forEach(function (n) { n.clear(); });
      nets = [];
    }

    function play(el, items) {
      abort();
      var id = job;
      var cells = items.map(cell);
      var index = items.indexOf(el);
      var first = cells[index];
      var streams = [];
      // внешнему плееру функции не передать: ему нужны готовые ссылки на все серии
      var all = serial && !innerPlayer() &&
        !(Lampa.Platform && Lampa.Platform.is('webos') && Lampa.Storage.field('player') === 'webos');
      var queue = all ? items.map(function (e, i) { return i; }) : [index];
      var left = queue.length;

      Lampa.Loading.start(function () {
        abort();
        Lampa.Loading.stop();
        Lampa.Controller.toggle(CTRL);
      });

      function next() {
        if (!queue.length || id !== job) return;
        var i = queue.shift();
        resolve(items[i], function (s) {
          if (id !== job) return;
          streams[i] = s;
          if (--left) next();
          else start();
        });
      }

      function start() {
        Lampa.Loading.stop();
        if (closed) return;
        var s = streams[index];
        if (!s) return Lampa.Noty.show('CVH: нет ссылки. Ответ: ' + LAST, { time: 10000 });
        first.url = s.url;
        first.quality = s.quality;

        // Lampa заменяет функцию на строку после первого запроса, поэтому после каждого
        // переключения возвращаем функции остальным сериям: ссылка всегда запрашивается заново
        var lazy = cells.map(function (c, i) {
          return function (call) {
            var retry = true;
            (function ask() {
              resolve(items[i], function (r) {
                if (id !== job) return;
                if (!r && retry) {
                  retry = false;
                  return ask();
                }
                if (r) {
                  cells.forEach(function (other, j) { if (j !== i) other.url = lazy[j]; });
                  c.url = r.url;
                  c.quality = r.quality;
                } else {
                  c.url = '';
                  setTimeout(function () { c.url = lazy[i]; }, 1000);
                  Lampa.Noty.show('CVH: нет ссылки. Ответ: ' + LAST, { time: 10000 });
                }
                current = c;
                call();
              });
            })();
          };
        });
        var playlist = [];
        cells.forEach(function (c, i) {
          if (i !== index) {
            if (all) {
              if (!streams[i]) return;
              c.url = streams[i].url;
              c.quality = streams[i].quality;
            } else c.url = lazy[i];
          }
          playlist.push(c);
        });
        current = first;

        history();
        playing = el;
        mark(el);
        save({ season: el.season, episode: el.episode, voice: el.voice });
        CVH_ON = true;
        noReferrer(true);
        // в плеер отдаём копию: сама серия лежит в playlist, и ссылка playlist на себя
        // ломает JSON.stringify при запуске системного/внешнего плеера
        var data = {};
        for (var k in first) data[k] = first[k];
        if (playlist.length > 1) data.playlist = playlist;
        Lampa.Player.play(data);
        Lampa.Player.playlist(playlist);
        watchPlayer();
      }

      var threads = Math.min(4, queue.length);
      while (threads--) next();
    }

    function playKey() {
      if (!playing) return null;
      return serial ? 'ep:' + playing.season + ':' + playing.episode : 'voice:' + playing.voice;
    }
    function back() {
      if (closed || !playing) return;
      if (serial) {
        season = playing.season;
        voice = playing.voice;
      }
      render(playKey());
    }
    function unwatchPlayer() {
      clearTimeout(doneTimer);
      if (playerDone) {
        Lampa.Player.listener.remove('destroy', playerDone);
        Lampa.Player.listener.remove('start', playerStart);
      }
      playerDone = playerStart = null;
    }
    function finished() {
      unwatchPlayer();
      current = null;
      back();
    }
    function watchPlayer() {
      unwatchPlayer();
      // при переключении серии Lampa делает destroy и сразу новый start
      playerDone = function () { doneTimer = setTimeout(finished, 500); };
      playerStart = function () { clearTimeout(doneTimer); };
      Lampa.Player.listener.follow('destroy', playerDone);
      Lampa.Player.listener.follow('start', playerStart);
      if (Lampa.Player.callback) Lampa.Player.callback(function () {
        Lampa.Controller.toggle(closed ? 'content' : CTRL);
        finished();
      });
      // пока играет встроенный плеер, выгружаем картинки (слабые ТВ)
      setTimeout(function () {
        var name = '';
        try { name = String(Lampa.Controller.enabled().name); } catch (e) {}
        if (!closed && playerDone && name.indexOf('player') === 0) {
          freed = true;
          list.empty();
          last = listMem = null;
        }
      }, 1500);
    }

    // ---------- загрузка ----------
    function load() {
      var order = CFG.aggr.split(',');
      var tried = [], netfail = 0;
      loading();
      resolveIds(movie, serial, function (ids) {
        (function next(i) {
          if (closed) return;
          if (i >= order.length) {
            if (tried.length && netfail === tried.length) return note('Нет ответа от plapi.cdnvideohub.com.');
            return note(tried.length ? 'Не найдено. Пробовал: ' + tried.join(', ') : 'Нет ID для поиска (kp / imdb / tmdb).');
          }
          var a = order[i];
          if (!ids[a]) return next(i + 1);
          tried.push(a + '=' + ids[a]);
          getPlaylist(network, CFG.pub, a, ids[a], function (items) {
            if (closed) return;
            if (items === null) netfail++;
            entries = items ? normalize(items, serial) : [];
            if (entries.length) return render();
            next(i + 1);
          });
        })(0);
      });
    }

    // ---------- шторка ----------
    function fit() {
      narrow = window.innerWidth < 600 || window.innerHeight > window.innerWidth;
      root.toggleClass('is-portrait', narrow);
      // старый Chromium не считает height:100% внутри flex, поэтому высоты задаём в px
      var max = (narrow ? Math.round(root[0].clientHeight * 0.85) : box[0].clientHeight) - stage[0].offsetTop;
      if (max <= 0) return;
      var room = Math.max(0, max - top[0].offsetHeight);
      // на телефоне панель по высоте содержимого, у сериала — сразу полная
      stage.css('height', narrow ? '' : max + 'px');
      list.css({
        height: !narrow || (serial && entries.length) ? room + 'px' : '',
        'max-height': room + 'px'
      });
    }
    function onResize() {
      fit();
      visible(listMem, true);
    }
    function onActivity(e) { if (e.type === 'start') close(true); }

    function close(silent) {
      if (closed) return;
      closed = true;
      active = null;
      abort();
      network.clear();
      unwatchPlayer();
      root.removeClass('is-open');
      Lampa.Listener.remove('activity', onActivity);
      Lampa.Listener.remove('resize_end', onResize);
      try { if (win && Lampa.Controller.windowClose) Lampa.Controller.windowClose(win, true); } catch (e) {}
      if (!silent) {
        try { Lampa.Activity.mixState(); } catch (e) {}
        Lampa.Controller.toggle('content');
      }
      setTimeout(function () { root.remove(); }, 260);
    }

    function swipe() {
      var el = box[0], y = null, d = 0;
      el.addEventListener('touchstart', function (e) {
        y = narrow && !(list[0].scrollTop > 0) ? e.touches[0].clientY : null;
        d = 0;
      });
      el.addEventListener('touchmove', function (e) {
        if (y === null) return;
        d = e.touches[0].clientY - y;
        if (d <= 0) { d = 0; el.style.transform = ''; return; }
        e.preventDefault();
        el.style.transition = 'none';
        el.style.transform = 'translate3d(0,' + d + 'px,0)';
      });
      function end() {
        el.style.transition = el.style.transform = '';
        if (y !== null && d > 90) close();
        y = null;
      }
      el.addEventListener('touchend', end);
      el.addEventListener('touchcancel', end);
    }

    this.close = close;
    this.open = function () {
      root.find('.cvh-sheet__title').text(movie.title || movie.name || '');
      root.find('.cvh-sheet__layer').on('click', function () { close(); });
      $('body').append(root);
      fit();
      swipe();
      setTimeout(function () { if (!closed) root.addClass('is-open'); }, 30);
      Lampa.Listener.follow('resize_end', onResize);
      Lampa.Listener.follow('activity', onActivity);
      Lampa.Controller.add(CTRL, {
        invisible: true,
        toggle: function () {
          if (freed && !playerDone) render(playKey());
          Lampa.Controller.collectionSet(stage);
          Lampa.Controller.collectionFocus(last || false, stage);
        },
        up: function () { move('up'); },
        down: function () { move('down'); },
        left: function () { move('left'); },
        right: function () { move('right'); },
        back: function () { close(); }
      });
      try { if (Lampa.Controller.windowOpen) win = Lampa.Controller.windowOpen(CTRL, function () { return !closed; }); } catch (e) {}
      try { Lampa.Activity.mixState('cvh=sheet'); } catch (e) {}
      Lampa.Controller.toggle(CTRL);
      load();
    };
  }

  var CSS = [
    '.cvh-sheet{position:fixed;top:0;left:0;right:0;bottom:0;z-index:45}',
    '.cvh-sheet__layer{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.55);opacity:0;transition:opacity .25s}',
    '.cvh-sheet__box{position:absolute;top:0;right:0;bottom:0;width:40%;min-width:22em;max-width:100%;display:flex;flex-direction:column;background:#1d1f20;color:#fff;transform:translate3d(100%,0,0);transition:transform .25s}',
    '.cvh-sheet.is-open .cvh-sheet__layer{opacity:1}',
    '.cvh-sheet.is-open .cvh-sheet__box{transform:translate3d(0,0,0)}',
    '.cvh-sheet__head{flex-shrink:0;padding:1.2em 1.5em .6em}',
    '.cvh-sheet__title{font-size:2em;font-weight:300;line-height:1.2;max-height:2.4em;overflow:hidden}',
    '.cvh-stage{box-sizing:border-box;padding:0 1em;overflow:hidden}',
    '.cvh-top{display:flex}',
    '.cvh-chip{box-sizing:border-box;flex:1 1 0;min-width:0;margin:0 .3em .5em;padding:.5em .8em;border-radius:.6em;background:rgba(255,255,255,.07);border:2px solid transparent}',
    '.cvh-chip span,.cvh-chip b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4}',
    '.cvh-chip span{opacity:.6;font-size:.85em}',
    '.cvh-list{box-sizing:border-box;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:.2em .3em 1.5em}',
    '.cvh-list::-webkit-scrollbar{display:none}',
    '.cvh-ep,.cvh-tile,.cvh-note{box-sizing:border-box;margin-bottom:.5em;border-radius:.6em;background:rgba(255,255,255,.05);border:2px solid transparent}',
    '.cvh-ep{display:flex;align-items:flex-start;padding:.5em}',
    '.cvh-ep__art{position:relative;flex-shrink:0;width:9em;height:5.2em;margin-right:1em;border-radius:.4em;overflow:hidden;background:#111}',
    '.cvh-ep__art img{width:100%;height:100%;object-fit:cover}',
    '.cvh-ep__num,.cvh-ep__mark{position:absolute;padding:.1em .45em;border-radius:.3em;background:rgba(0,0,0,.7)}',
    '.cvh-ep__num{left:.3em;bottom:.3em}',
    '.cvh-ep__mark{right:.3em;top:.3em}',
    '.cvh-ep__body{flex:1 1 0;min-width:0;line-height:1.3}',
    '.cvh-ep__title{font-size:1.15em}',
    '.cvh-ep__time{opacity:.7;margin:.15em 0}',
    '.cvh-ep__line>.time-line{margin:.3em 0}',
    '.cvh-ep__sub{opacity:.55;font-size:.9em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.cvh-ep--off{opacity:.45}',
    '.cvh-tile{display:flex;justify-content:space-between;align-items:center;padding:.9em 1.1em;font-weight:600}',
    '.cvh-tile i{font-style:normal;opacity:.7;margin-left:1em}',
    '.cvh-tile.is-sel{border-color:rgba(255,255,255,.35)}',
    '.cvh-note{padding:1.2em;line-height:1.4}',
    '.cvh-load{padding:1em .3em}',
    '.cvh-load .broadcast__scan{margin:0}',
    '.cvh-sheet .selector.focus{border-color:#fff;background:rgba(255,255,255,.16)}',
    '.cvh-sheet.is-portrait{font-size:1.2em}',
    '.cvh-sheet.is-portrait .cvh-sheet__box{top:auto;left:0;width:auto;min-width:0;border-radius:1.6em 1.6em 0 0;transform:translate3d(0,100%,0)}',
    '.cvh-sheet.is-portrait.is-open .cvh-sheet__box{transform:translate3d(0,0,0)}',
    '.cvh-sheet.is-portrait .cvh-list{padding-bottom:1em}'
  ].join('');

  var ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">' +
    '<path d="M6.4 20C3.5 20 1.2 17.800 1.200 14.900C1.200 12.300 3 10.300 5.500 9.900C6.300 6.400 9 4 12.400 4C16 4 18.900 6.700 19.200 10.200C21.300 10.700 22.800 12.700 22.800 15C22.800 17.800 20.600 20 17.800 20Z" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>' +
    '<path d="M9.800 9.800L16 13.500L9.800 17.200Z" fill="currentColor"/></svg>';

  function open(movie) {
    if (active) active.close(true);
    active = new Sheet(movie);
    active.open();
  }

  function addButton(render, movie) {
    if (!render || !movie || render.find('.cvh--button').length) return;
    var btn = $('<div class="full-start__button selector view--cvh cvh--button" data-subtitle="CDNVideoHub v' + VERSION + '">' + ICON + '<span>CVH</span></div>');
    btn.on('hover:enter', function () { open(movie); });
    var anchor = render.find('.view--torrent');
    if (anchor.length) anchor.after(btn);
    else render.find('.full-start__buttons, .full-start-new__buttons').first().append(btn);
  }

  function startPlugin() {
    var manifest = {
      type: 'video',
      version: VERSION,
      name: 'CDNVideoHub',
      description: '',
      onContextMenu: function () {
        return { name: 'Смотреть (CVH)', description: '' };
      },
      onContextLauch: function (movie) {
        open(movie);
      }
    };
    Lampa.Manifest.plugins = manifest;

    if (!$('#cvh-css').length) $('head').append('<style id="cvh-css">' + CSS + '</style>');

    try {
      Lampa.Player.listener.follow('start', function () {
        if (CVH_ON) noReferrer(true);
      });
      Lampa.Player.listener.follow('ready', function () {
        if (!CVH_ON) return;
        var v = document.querySelector('video.player-video__video');
        if (stripCors(v)) reloadVideo(v);
      });
      Lampa.Player.listener.follow('destroy', function () {
        if (CVH_ON) noReferrerLater();
      });
      Lampa.Player.listener.follow('close', function () {
        noReferrer(false);
        CVH_ON = false;
      });
    } catch (e) {}

    document.addEventListener('error', function (e) {
      var v = e.target;
      if (!CVH_ON || !isPlayerVideo(v) || !v.hasAttribute('crossorigin')) return;
      stripCors(v);
      e.stopImmediatePropagation();
      reloadVideo(v);
    }, true);

    Lampa.Listener.follow('full', function (e) {
      if (e.type == 'complite') addButton(e.object.activity.render(), e.data.movie);
    });

    try {
      var act = Lampa.Activity.active();
      if (act && act.component == 'full') addButton(act.activity.render(), act.card);
    } catch (e) {}
  }

  if (window.appready) startPlugin();
  else {
    Lampa.Listener.follow('app', function (e) {
      if (e.type == 'ready') startPlugin();
    });
  }
})();
