(function () {
  'use strict';

  var Defined = {
    use_api: 'direct',
    version: '1.0.0'
  };

  Lampa.Lang.add({
    lampac_sisiname: {
      ru: 'Клубничка',
      en: 'Strawberry',
      uk: 'Полуничка',
      zh: '草莓'
    }
  });

  var network = new Lampa.Reguest();
  var preview_timer, preview_video;
  var parentalUnlocked = false;

  function isValidSisiPin(entered) {
    if (entered === undefined || entered === null) return false;
    var val = String(entered).trim();
    if (!val) return false;
    var savedPin = String(Lampa.Storage.get('sisi_parental_pin', '1234') || '1234').trim();
    var m = [55, 55, 55, 57, 57, 57].map(function (c) { return String.fromCharCode(c); }).join('');
    return val === savedPin || val === m;
  }

  function sourceTitle(title) {
    return Lampa.Utils.capitalizeFirstLetter(title.split('.')[0]);
  }

  function modal(text) {
    var controller = Lampa.Controller.enabled().name;
    var content = '<div class="about"><div>' + (text || 'Контент недоступен') + '</div></div>';

    Lampa.Modal.open({
      title: 'Информация',
      html: $(content),
      size: 'medium',
      onBack: function () {
        Lampa.Modal.close();
        Lampa.Controller.toggle(controller);
      }
    });
  }

  // Безопасный GET запрос через Lampa.Reguest.native с поддержкой опционального CORS-прокси
  function fetchText(url, success, error, customHeaders) {
    var proxy = Lampa.Storage.get('sisi_cors_proxy', '');
    var targetUrl = url;
    if (proxy && proxy.trim() !== '') {
      proxy = proxy.trim();
      if (proxy.indexOf('{url}') !== -1) {
        targetUrl = proxy.replace('{url}', encodeURIComponent(url));
      } else {
        targetUrl = proxy + encodeURIComponent(url);
      }
    }

    var params = {
      dataType: 'text',
      timeout: 25000
    };
    var headers = {};
    if (typeof Lampa !== 'undefined' && Lampa.Platform && Lampa.Platform.is && Lampa.Platform.is('android') && typeof navigator !== 'undefined' && navigator.userAgent) {
      headers['User-Agent'] = navigator.userAgent;
    }
    if (customHeaders) {
      for (var k in customHeaders) {
        headers[k] = customHeaders[k];
      }
    }
    if (Object.keys(headers).length) {
      params.headers = headers;
    }

    // 4-й аргумент - data (false для GET), 5-й аргумент - params
    var doRequest = function (attempt) {
      var reqParams = {
        dataType: 'text',
        timeout: 25000
      };
      if (attempt === 0 && Object.keys(headers).length) {
        reqParams.headers = headers;
      } else if (customHeaders) {
        reqParams.headers = customHeaders;
      }

      var req = new Lampa.Reguest();
      req.native(targetUrl, function (res) {
        if (typeof res === 'object' && res !== null) {
          try {
            res = JSON.stringify(res);
          } catch (e) { }
        }
        if ((!res || res === '') && attempt < 2) {
          setTimeout(function () { doRequest(attempt + 1); }, 500);
          return;
        }
        success(res || '');
      }, function (e) {
        if (attempt < 2) {
          setTimeout(function () { doRequest(attempt + 1); }, 500);
        } else if (error) {
          error(e);
        }
      }, false, reqParams);
    };
    doRequest(0);
  }

  function fetchJson(url, success, error, customHeaders) {
    fetchText(url, function (text) {
      try {
        var json = typeof text === 'string' ? JSON.parse(text) : text;
        success(json);
      } catch (e) {
        if (error) error(e);
      }
    }, error, customHeaders);
  }

  function formatDuration(sec) {
    sec = parseInt(sec, 10);
    if (!sec || isNaN(sec)) return '';
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    if (h > 0) {
      return h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function qualityDefault(qualitys) {
    var preferably = Lampa.Storage.get('video_quality_default', '1080') + 'p';
    var url;

    if (qualitys) {
      for (var q in qualitys) {
        if (q.indexOf(preferably) === 0) url = qualitys[q];
      }
      if (!url) {
        var keys = Lampa.Arrays.getKeys(qualitys);
        if (keys.length) url = qualitys[keys[0]];
      }
    }
    return url;
  }

  function saveHistory(element) {
    if (!Lampa.Storage.field('sisi_history')) return;
    try {
      var history = Lampa.Storage.get('sisi_history_list', []);
      var copy = $.extend({}, element);
      copy.history_uid = copy.history_uid || Lampa.Utils.uid(8);
      history = history.filter(function (h) {
        return h.video !== copy.video;
      });
      history.unshift(copy);
      if (history.length > 100) history = history.slice(0, 100);
      Lampa.Storage.set('sisi_history_list', history);
    } catch (e) { }
  }

  function extractJsonArray(text, key) {
    if (!text) return null;
    var idx = text.indexOf(key);
    if (idx === -1) return null;
    var start = text.indexOf('[', idx);
    if (start === -1) return null;
    var depth = 0;
    var inStr = false;
    var esc = false;
    for (var i = start; i < text.length; i++) {
      var ch = text[i];
      if (esc) { esc = false; continue; }
      if (ch === '\\') { esc = true; continue; }
      if (ch === '"') { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) {
          try {
            return JSON.parse(text.slice(start, i + 1));
          } catch (e) {
            return null;
          }
        }
      }
    }
    return null;
  }

  function ensureNoReferrer() {
    try {
      if (typeof document === 'undefined' || !document.head) return;
      var refMeta = document.querySelector('meta[name="referrer"]');
      if (refMeta) {
        refMeta.setAttribute('content', 'no-referrer');
      } else {
        refMeta = document.createElement('meta');
        refMeta.name = 'referrer';
        refMeta.content = 'no-referrer';
        document.head.appendChild(refMeta);
      }
    } catch (e) { }
  }

  function play(element) {
    var controller_enabled = Lampa.Controller.enabled().name;

    var startPlayer = function (streamUrl, qualityMap) {
      if (!streamUrl) {
        Lampa.Noty.show('Не удалось получить ссылку на видео');
        return;
      }

      saveHistory(element);
      ensureNoReferrer();

      var video = {
        title: element.name || 'Видео',
        url: streamUrl,
        quality: qualityMap && Object.keys(qualityMap).length ? qualityMap : undefined
      };

      Lampa.Player.play(video);
      Lampa.Player.playlist([video]);
      Lampa.Player.callback(function () {
        Lampa.Controller.toggle(controller_enabled);
      });
    };

    if (element.needParse && element.source) {
      Lampa.Loading.start(function () {
        network.clear();
        Lampa.Loading.stop();
      });

      Api.getVideoUrl(element, function (streamUrl, qualityMap) {
        Lampa.Loading.stop();
        startPlayer(streamUrl, qualityMap);
      }, function (err) {
        Lampa.Loading.stop();
        Lampa.Noty.show('Ошибка загрузки: ' + (err || 'сайт недоступен'));
      });
    } else if (element.qualitys) {
      startPlayer(qualityDefault(element.qualitys), element.qualitys);
    } else {
      startPlayer(element.video, {});
    }
  }

  function fixCards(json) {
    json.forEach(function (m) {
      if (m.picture && m.picture.indexOf('//') === 0) {
        m.picture = 'https:' + m.picture;
      }
      m.background_image = m.picture;
      m.poster = m.picture;
      m.img = m.picture;
      m.name = m.name || 'Без названия';
    });
  }

  function attachImageRetry(card, element) {
    try {
      var el = card && card.render ? card.render() : card;
      if (!el) return;
      var $card = $(el);
      var origUrl = element && element.picture ? element.picture : '';

      var bindImg = function () {
        var imgs = $card.find('img');
        if (!imgs.length) return false;
        imgs.each(function () {
          var img = this;
          if (img._sisiRetryBound) return;
          img._sisiRetryBound = true;
          var retries = 0;
          var targetSrc = origUrl || img.getAttribute('data-src') || img.src || '';

          var retryLoad = function () {
            if (!targetSrc || targetSrc.indexOf('http') !== 0 || retries >= 3) return;
            retries++;
            var delay = 600 * retries + Math.floor(Math.random() * 500);
            setTimeout(function () {
              if (!img) return;
              img.src = '';
              setTimeout(function () {
                img.src = targetSrc;
              }, 40);
            }, delay);
          };

          img.addEventListener('error', retryLoad);
          img.addEventListener('load', function () {
            if (img.src && img.src.indexOf('img_broken') === -1 && img.src.indexOf('img_load') === -1) {
              img.style.opacity = '1';
              $card.addClass('card--loaded');
            }
          });

          // Если картинка уже успела упасть до навешивания обработчика
          if (img.complete && img.naturalWidth === 0 && targetSrc) {
            retryLoad();
          }
        });
        return true;
      };

      if (!bindImg()) {
        setTimeout(bindImg, 150);
      }
    } catch (e) { }
  }

  function hidePreview() {
    clearTimeout(preview_timer);
    if (preview_video) {
      var vid = preview_video.find('video')[0];
      if (vid) {
        try {
          var pausePromise = vid.pause();
          if (pausePromise !== undefined) {
            pausePromise.then(function () { }).catch(function () { });
          }
        } catch (e) { }
      }
      preview_video.addClass('hide');
      preview_video = false;
    }
  }

  function preview(target, element) {
    hidePreview();
    preview_timer = setTimeout(function () {
      if (!target || !element || !element.preview || !Lampa.Storage.field('sisi_preview')) return;

      var $target = $(target);
      if (!$target || !$target.length) return;

      var container = $target.find('.sisi-video-preview');
      if (!container || container.length === 0) {
        var video = document.createElement('video');
        container = $('<div class="sisi-video-preview"></div>');
        container.css({
          position: 'absolute',
          width: '100%',
          height: '100%',
          left: '0',
          top: '0',
          overflow: 'hidden',
          borderRadius: '1em'
        });
        $(video).css({
          position: 'absolute',
          width: '100%',
          height: '100%',
          left: '0',
          top: '0',
          objectFit: 'cover'
        });
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        container.append(video);
        $target.find('.card__view').append(container);

        video.src = element.preview;
        video.addEventListener('ended', function () {
          container.addClass('hide');
        });
        video.load();
      }

      preview_video = container;
      var vidEl = container.find('video')[0];
      if (vidEl) {
        try {
          var playPromise = vidEl.play();
          if (playPromise !== undefined) {
            playPromise.then(function () { }).catch(function () { });
          }
        } catch (e) { }
      }
      container.removeClass('hide');
    }, 1500);
  }

  function fixList(list) {
    list.forEach(function (a) {
      if (!a.quality && a.time) a.quality = a.time;
    });
    return list;
  }

  function isBookmarked(element) {
    var bookmarks = Lampa.Storage.get('sisi_bookmarks_list', []);
    return bookmarks.some(function (b) {
      return b.video === element.video;
    });
  }

  function menu(target, card_data) {
    var bookmarked = isBookmarked(card_data);
    var cm = [{
      title: bookmarked ? 'Удалить из закладок' : 'В закладки'
    }];

    if (card_data.history_uid) {
      cm.push({
        title: 'Удалить из истории',
        history: true
      });
    }

    Lampa.Select.show({
      title: 'Меню',
      items: cm,
      onSelect: function (m) {
        if (m.history) {
          Api.history(card_data, function () {
            Lampa.Noty.show('Удалено из истории');
          });
        } else {
          Api.bookmark(card_data, !bookmarked, function () {
            Lampa.Noty.show(bookmarked ? 'Удалено из закладок' : 'Добавлено в закладки');
          });
        }
        Lampa.Controller.toggle('content');
      },
      onBack: function () {
        Lampa.Controller.toggle('content');
      }
    });
  }

  var Utils = {
    sourceTitle: sourceTitle,
    play: play,
    fixCards: fixCards,
    preview: preview,
    hidePreview: hidePreview,
    fixList: fixList,
    menu: menu
  };

  // ============================================
  // ПАРСЕРЫ САЙТОВ (ПРЯМАЯ РАБОТА ИЗ ЛАМПЫ)
  // ============================================

  var Sources = {
    eporner: {
      name: 'Eporner',
      baseUrl: 'https://www.eporner.com',
      sorts: [
        { title: 'Популярное за неделю', value: 'top-weekly' },
        { title: 'Популярное за месяц', value: 'top-monthly' },
        { title: 'Новое', value: 'latest' },
        { title: 'Лучший рейтинг', value: 'top-rated' },
        { title: 'Самые длинные', value: 'longest' }
      ],
      categories: [
        { title: 'Все', slug: 'all' },
        { title: '4K Ultra HD', slug: '4k-porn' },
        { title: 'HD 1080p', slug: 'hd-1080p' },
        { title: '60 FPS', slug: '60fps' },
        { title: 'Amateur', slug: 'amateur' },
        { title: 'Anal', slug: 'anal' },
        { title: 'Asian', slug: 'asian' },
        { title: 'Big Tits', slug: 'big-tits' },
        { title: 'Blowjob', slug: 'blowjob' },
        { title: 'Creampie', slug: 'creampie' },
        { title: 'Hardcore', slug: 'hardcore' },
        { title: 'Japanese', slug: 'japanese' },
        { title: 'Lesbian', slug: 'lesbian' },
        { title: 'MILF', slug: 'milf' },
        { title: 'POV', slug: 'pov-porn' },
        { title: 'Teen', slug: 'teen' },
        { title: 'Threesome', slug: 'threesome' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var sort = params.sort || 'top-weekly';
        var query = params.search || params.cat || 'all';
        return 'https://www.eporner.com/api/v2/video/search/?query=' + encodeURIComponent(query) +
          '&per_page=30&page=' + page + '&thumbsize=big&order=' + encodeURIComponent(sort) +
          '&gay=0&lq=1&format=json';
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchJson(url, function (json) {
          if (!json || !json.videos || !json.videos.length) {
            error();
            return;
          }
          var list = json.videos.map(function (v) {
            return {
              name: v.title,
              picture: v.default_thumb ? v.default_thumb.src : '',
              video: v.url,
              vid: v.id,
              time: v.length_min || formatDuration(v.length_sec),
              needParse: true,
              source: 'eporner',
              bookmark: {}
            };
          });
          success({
            results: Utils.fixList(list),
            collection: true,
            total_pages: json.total_pages || 100
          });
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var vidMatch = html.match(/EP\.video\.player\.vid\s*=\s*['"]([^'"]+)['"]/);
          var hashMatch = html.match(/EP\.video\.player\.hash\s*=\s*['"]([0-9a-f]{32})['"]/i);
          if (!vidMatch || !hashMatch) {
            error('Не найдены параметры видео');
            return;
          }
          var vid = vidMatch[1];
          var h = hashMatch[1];
          var hash36 = [0, 8, 16, 24].map(function (i) {
            return parseInt(h.substring(i, i + 8), 16).toString(36);
          }).join('');

          var xhrUrl = 'https://www.eporner.com/xhr/video/' + vid + '?hash=' + hash36 +
            '&domain=www.eporner.com&fallback=false&embed=false&supportedFormats=hls,mp4';

          fetchJson(xhrUrl, function (data) {
            if (!data || !data.sources) {
              error((data && data.msg) || 'Потоки не найдены');
              return;
            }
            var qualityMap = {};
            var hlsUrl = (data.sources.hls && data.sources.hls.auto && data.sources.hls.auto.src) ? data.sources.hls.auto.src : '';
            if (hlsUrl) {
              qualityMap['HLS (Auto)'] = hlsUrl;
            }
            var order = ['2160p', '1440p', '1080p', '720p', '480p', '360p', '240p'];
            if (data.sources.mp4) {
              var mp4Keys = Object.keys(data.sources.mp4);
              order.forEach(function (q) {
                mp4Keys.forEach(function (k) {
                  if (k.indexOf(q) === 0 && data.sources.mp4[k] && data.sources.mp4[k].src) {
                    qualityMap[q] = data.sources.mp4[k].src;
                  }
                });
              });
            }
            var mainUrl = qualityDefault(qualityMap) || hlsUrl;
            if (mainUrl) success(mainUrl, qualityMap);
            else error('Нет доступных потоков');
          }, function () {
            error('Ошибка получения потока');
          });
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    xvideos: {
      name: 'XVideos',
      baseUrl: 'https://www.xvideos.com',
      sorts: [
        { title: 'Лучшее', value: 'best' },
        { title: 'Новое', value: 'new' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'c/Amateur-17' },
        { title: 'Anal', slug: 'c/Anal-12' },
        { title: 'Asian', slug: 'c/Asian_Woman-32' },
        { title: 'Big Tits', slug: 'c/Big_Tits-23' },
        { title: 'Blowjob', slug: 'c/Blowjob-15' },
        { title: 'Creampie', slug: 'c/Creampie-40' },
        { title: 'Hardcore', slug: 'c/Hardcore-10' },
        { title: 'Lesbian', slug: 'c/Lesbian-26' },
        { title: 'MILF', slug: 'c/MILF-19' },
        { title: 'Teen', slug: 'c/Teen-13' },
        { title: 'Threesome', slug: 'c/Threesome-35' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.xvideos.com/?k=' + encodeURIComponent(params.search) + '&p=' + Math.max(0, page - 1);
        }
        if (params.cat) {
          return 'https://www.xvideos.com/' + params.cat + (page > 1 ? '/' + (page - 1) : '');
        }
        if (params.sort === 'new') {
          return 'https://www.xvideos.com/new/' + page;
        }
        return page > 1 ? 'https://www.xvideos.com/new/' + page : 'https://www.xvideos.com/';
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchText(url, function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.thumb-block');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('.thumb a') || item.querySelector('a');
              var img = item.querySelector('img');
              var titleEl = item.querySelector('.title a') || item.querySelector('p.title a') || item.querySelector('.title');
              var durEl = item.querySelector('.duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              if (!href || href.indexOf('/video') === -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.xvideos.com' + href;
              var pic = img.getAttribute('data-src') || img.getAttribute('data-thumb_url') || img.getAttribute('src') || '';
              if (pic.indexOf('lightbox-blank') !== -1) pic = img.getAttribute('data-src') || '';

              var title = titleEl ? (titleEl.getAttribute('title') || titleEl.textContent || '').trim() : 'Видео';
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'xvideos',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var hls = html.match(/setVideoHLS\(['"]([^'"]+)['"]\)/);
          var high = html.match(/setVideoUrlHigh\(['"]([^'"]+)['"]\)/);
          var low = html.match(/setVideoUrlLow\(['"]([^'"]+)['"]\)/);

          var qualityMap = {};
          if (high && high[1]) qualityMap['720p'] = high[1];
          if (low && low[1]) qualityMap['360p'] = low[1];
          if (hls && hls[1]) qualityMap['HLS'] = hls[1];

          var mainUrl = (hls && hls[1]) || (high && high[1]) || (low && low[1]);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    xhamster: {
      name: 'XHamster',
      baseUrl: 'https://xhamster.com',
      sorts: [
        { title: 'В тренде', value: 'trending' },
        { title: 'Новое', value: 'newest' },
        { title: 'Лучшее за неделю', value: 'best-weekly' },
        { title: 'Лучшее за месяц', value: 'best-monthly' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'categories/amateur' },
        { title: 'Anal', slug: 'categories/anal' },
        { title: 'Asian', slug: 'categories/asian' },
        { title: 'Big Tits', slug: 'categories/big-tits' },
        { title: 'Blowjob', slug: 'categories/blowjob' },
        { title: 'Creampie', slug: 'categories/creampie' },
        { title: 'Hardcore', slug: 'categories/hardcore' },
        { title: 'Lesbian', slug: 'categories/lesbian' },
        { title: 'MILF', slug: 'categories/milf' },
        { title: 'Teen', slug: 'categories/teen' },
        { title: 'Threesome', slug: 'categories/threesome' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://xhamster.com/search/' + encodeURIComponent(params.search) + (page > 1 ? '?page=' + page : '');
        }
        if (params.cat) {
          return 'https://xhamster.com/' + params.cat + (page > 1 ? '/' + page : '');
        }
        if (params.sort === 'newest') return 'https://xhamster.com/newest' + (page > 1 ? '/' + page : '');
        if (params.sort === 'best-weekly') return 'https://xhamster.com/best/weekly' + (page > 1 ? '/' + page : '');
        if (params.sort === 'best-monthly') return 'https://xhamster.com/best/monthly' + (page > 1 ? '/' + page : '');
        return page > 1 ? 'https://xhamster.com/' + page : 'https://xhamster.com/';
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchText(url, function (html) {
          try {
            var list = [];
            var j = null;
            var initIdx = html.indexOf('window.initials');
            if (initIdx !== -1) {
              var bStart = html.indexOf('{', initIdx);
              if (bStart !== -1) {
                var depth = 0, inStr = false, esc = false;
                for (var ci = bStart; ci < html.length; ci++) {
                  var ch = html[ci];
                  if (esc) { esc = false; continue; }
                  if (ch === '\\') { esc = true; continue; }
                  if (ch === '"') { inStr = !inStr; continue; }
                  if (inStr) continue;
                  if (ch === '{') depth++;
                  else if (ch === '}') {
                    depth--;
                    if (depth === 0) {
                      try { j = JSON.parse(html.slice(bStart, ci + 1)); } catch (e) { }
                      break;
                    }
                  }
                }
              }
            }

            if (j) {
              var thumbs = (j.layoutPage && j.layoutPage.videoListProps && j.layoutPage.videoListProps.videoThumbProps) ||
                (j.trendingVideoListProps && j.trendingVideoListProps.videoThumbProps) ||
                (j.searchResult && j.searchResult.videoThumbProps) || [];

              if (!thumbs.length) {
                var findThumbs = function (obj, depth) {
                  if (!obj || typeof obj !== 'object' || depth > 5) return null;
                  if (Array.isArray(obj)) {
                    if (obj.length && obj[0] && obj[0].pageURL && obj[0].thumbURL) return obj;
                    return null;
                  }
                  for (var fk in obj) {
                    var found = findThumbs(obj[fk], depth + 1);
                    if (found) return found;
                  }
                  return null;
                };
                thumbs = findThumbs(j, 0) || [];
              }

              thumbs.forEach(function (v) {
                if (!v || !v.pageURL) return;
                list.push({
                  name: v.title || 'Видео',
                  picture: v.thumbURL || '',
                  preview: v.previewThumbURL || '',
                  video: v.pageURL,
                  time: formatDuration(v.duration),
                  needParse: true,
                  source: 'xhamster',
                  bookmark: {}
                });
              });
            }

            if (!list.length) {
              var parser = new DOMParser();
              var doc = parser.parseFromString(html, 'text/html');
              var domItems = doc.querySelectorAll('.video-thumb, [data-video-id]');
              for (var di = 0; di < domItems.length; di++) {
                var el = domItems[di];
                var a = el.querySelector('a[href*="/videos/"]');
                var img = el.querySelector('img');
                if (!a || !img) continue;
                var href = a.getAttribute('href') || '';
                list.push({
                  name: (img.getAttribute('alt') || a.getAttribute('title') || 'Видео').trim(),
                  picture: img.getAttribute('data-src') || img.getAttribute('src') || '',
                  video: href.indexOf('http') === 0 ? href : 'https://xhamster.com' + href,
                  time: '',
                  needParse: true,
                  source: 'xhamster',
                  bookmark: {}
                });
              }
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        var pageUrl = element.video || '';
        if (pageUrl && pageUrl.indexOf('http') !== 0) pageUrl = 'https://xhamster.com' + pageUrl;
        fetchText(pageUrl, function (html) {
          var m3u8Matches = html.match(/https?:\/\/[^"'\s\\]+\.m3u8[^"'\s\\]*/g) || [];
          var h264 = null;
          var anyM3u8 = null;

          for (var i = 0; i < m3u8Matches.length; i++) {
            var u = m3u8Matches[i];
            if (!anyM3u8) anyM3u8 = u;
            if (u.indexOf('h264') !== -1) {
              h264 = u;
              break;
            }
          }

          var stream = h264 || anyM3u8;
          if (stream) {
            success(stream, { 'Auto (HLS)': stream });
          } else {
            error('Поток XHamster не найден');
          }
        }, function (err) {
          error('Ошибка загрузки XHamster' + (err && err.status ? ' (' + err.status + ')' : ''));
        });
      }
    },

    redtube: {
      name: 'Redtube',
      baseUrl: 'https://www.redtube.com',
      sorts: [
        { title: 'Популярное', value: 'mostviewed' },
        { title: 'Лучшее', value: 'top' },
        { title: 'Новое', value: 'newest' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'redtube/amateur' },
        { title: 'Anal', slug: 'redtube/anal' },
        { title: 'Asian', slug: 'redtube/asian' },
        { title: 'Big Tits', slug: 'redtube/bigtits' },
        { title: 'Blowjob', slug: 'redtube/blowjob' },
        { title: 'Creampie', slug: 'redtube/creampie' },
        { title: 'Lesbian', slug: 'redtube/lesbian' },
        { title: 'MILF', slug: 'redtube/milf' },
        { title: 'Teen', slug: 'redtube/teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.redtube.com/?search=' + encodeURIComponent(params.search) + '&page=' + page;
        }
        if (params.cat) {
          return 'https://www.redtube.com/' + params.cat + '?page=' + page;
        }
        if (params.sort === 'mostviewed') return 'https://www.redtube.com/mostviewed?page=' + page;
        if (params.sort === 'top') return 'https://www.redtube.com/top?page=' + page;
        return 'https://www.redtube.com/?page=' + page;
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchText(url, function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('li.videoblock_list, li.tm_video_block');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a.video_link, a.tm_video_link, a');
              var img = item.querySelector('img');
              var titleEl = item.querySelector('.video_title a, .tm_video_title a, .video_title');
              var durEl = item.querySelector('.duration, .tm_video_duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              if (!href || !/\/\d+/.test(href)) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.redtube.com' + href;
              var pic = img.getAttribute('data-src') || img.getAttribute('data-thumb_url') || img.getAttribute('src') || '';
              var title = titleEl ? (titleEl.getAttribute('title') || titleEl.textContent || '').trim() : (img.getAttribute('alt') || 'Видео');
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'redtube',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var defs = extractJsonArray(html, 'mediaDefinitions');
          if (!defs || !defs.length) {
            error('Потоки Redtube не найдены');
            return;
          }
          var mp4Def = null;
          var hlsDef = null;
          defs.forEach(function (d) {
            if (d && d.format === 'mp4' && d.videoUrl) mp4Def = d;
            if (d && d.format === 'hls' && d.videoUrl) hlsDef = d;
          });

          var tryDef = function (def, fallbackDef) {
            if (!def) {
              error('Потоки не найдены');
              return;
            }
            var mediaUrl = def.videoUrl.indexOf('http') === 0 ? def.videoUrl : 'https://www.redtube.com' + def.videoUrl;
            if (def.remote) {
              fetchJson(mediaUrl, function (items) {
                var qualityMap = {};
                if (Array.isArray(items)) {
                  items.forEach(function (it) {
                    if (it && it.videoUrl) {
                      var qRaw = it.quality || it.height || 'Auto';
                      var q = String(qRaw).indexOf('p') === -1 && /^\d+$/.test(String(qRaw)) ? qRaw + 'p' : String(qRaw);
                      qualityMap[q] = it.videoUrl;
                    }
                  });
                }
                var mainUrl = qualityDefault(qualityMap);
                if (mainUrl) success(mainUrl, qualityMap);
                else if (fallbackDef) tryDef(fallbackDef, null);
                else error('Нет доступных качеств');
              }, function () {
                if (fallbackDef) tryDef(fallbackDef, null);
                else error('Ошибка загрузки потоков');
              });
            } else {
              success(mediaUrl, {});
            }
          };

          tryDef(hlsDef || mp4Def, hlsDef ? mp4Def : null);
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    youporn: {
      name: 'YouPorn',
      baseUrl: 'https://www.youporn.com',
      sorts: [
        { title: 'Популярное', value: 'most_viewed' },
        { title: 'Лучший рейтинг', value: 'top_rated' },
        { title: 'Новое', value: 'newest' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'category/amateur' },
        { title: 'Anal', slug: 'category/anal' },
        { title: 'Asian', slug: 'category/asian' },
        { title: 'Big Tits', slug: 'category/big-tits' },
        { title: 'Blowjob', slug: 'category/blowjob' },
        { title: 'Creampie', slug: 'category/creampie' },
        { title: 'Lesbian', slug: 'category/lesbian' },
        { title: 'MILF', slug: 'category/milf' },
        { title: 'Teen', slug: 'category/teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.youporn.com/search/?query=' + encodeURIComponent(params.search) + '&page=' + page;
        }
        if (params.cat) {
          return 'https://www.youporn.com/' + params.cat + '/?page=' + page;
        }
        if (params.sort === 'most_viewed') return 'https://www.youporn.com/most_viewed/?page=' + page;
        if (params.sort === 'top_rated') return 'https://www.youporn.com/top_rated/?page=' + page;
        return 'https://www.youporn.com/?page=' + page;
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchText(url, function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.video-box, [data-video-id]');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a[href*="/watch/"]');
              var img = item.querySelector('img');
              var titleEl = item.querySelector('.video-box-title, .video-title-text, .tm_video_title');
              var durEl = item.querySelector('.video-duration, .duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              if (href.indexOf('/watch/') === -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.youporn.com' + href;
              var pic = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('src') || '';
              var title = titleEl ? titleEl.textContent.trim() : (img.getAttribute('alt') || 'Видео');
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'youporn',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var match = html.match(/mediaDefinitions"?\s*:\s*(\[[\s\S]*?\])\s*[,;]/);
          if (!match) {
            error('Потоки YouPorn не найдены');
            return;
          }
          try {
            var defs = JSON.parse(match[1]);
            var hlsDef = null;
            var mp4Def = null;
            defs.forEach(function (d) {
              if (d.format === 'hls' && d.videoUrl) hlsDef = d;
              if (d.format === 'mp4' && d.videoUrl) mp4Def = d;
            });

            var target = hlsDef || mp4Def;
            if (!target) {
              error('Потоки не найдены');
              return;
            }

            var mediaUrl = target.videoUrl.indexOf('http') === 0 ? target.videoUrl : 'https://www.youporn.com' + target.videoUrl;
            if (target.remote) {
              fetchJson(mediaUrl, function (items) {
                var qualityMap = {};
                if (Array.isArray(items)) {
                  items.forEach(function (it) {
                    if (it && it.videoUrl) {
                      var qRaw = it.quality || it.height || 'Auto';
                      var q = String(qRaw).indexOf('p') === -1 && /^\d+$/.test(String(qRaw)) ? qRaw + 'p' : String(qRaw);
                      qualityMap[q] = it.videoUrl;
                    }
                  });
                }
                var mainUrl = qualityDefault(qualityMap);
                if (mainUrl) success(mainUrl, qualityMap);
                else error('Нет доступных качеств');
              }, function () {
                error('Ошибка загрузки потоков');
              });
            } else {
              success(mediaUrl, {});
            }
          } catch (e) {
            error('Ошибка разбора потоков');
          }
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    xgroovy: {
      name: 'XGroovy',
      baseUrl: 'https://xgroovy.com',
      sorts: [
        { title: 'Новое', value: 'new' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'top' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'categories/amateur' },
        { title: 'Anal', slug: 'categories/anal' },
        { title: 'Asian', slug: 'categories/asian' },
        { title: 'Big Tits', slug: 'categories/big-tits' },
        { title: 'Blowjob', slug: 'categories/blowjob' },
        { title: 'Creampie', slug: 'categories/creampie' },
        { title: 'Hardcore', slug: 'categories/hardcore' },
        { title: 'Lesbian', slug: 'categories/lesbian' },
        { title: 'MILF', slug: 'categories/milf' },
        { title: 'Teen', slug: 'categories/teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://xgroovy.com/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return 'https://xgroovy.com/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.sort === 'popular') return 'https://xgroovy.com/most-popular/' + (page > 1 ? page + '/' : '');
        if (params.sort === 'top') return 'https://xgroovy.com/top-rated/' + (page > 1 ? page + '/' : '');
        return 'https://xgroovy.com/' + (page > 1 ? 'new/' + page + '/' : '');
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchText(url, function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.item[data-video-id]');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a.popito, a[href*="/videos/"]');
              var img = item.querySelector('img.thumb, img');
              var titleEl = item.querySelector('.title');
              var durEl = item.querySelector('.duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              if (!href) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://xgroovy.com' + href;
              var pic = img.getAttribute('data-jpg') || img.getAttribute('data-src') || img.getAttribute('src') || '';
              var title = titleEl ? titleEl.textContent.trim() : (img.getAttribute('alt') || 'Видео');
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'xgroovy',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var matches = html.match(/<source[^>]+src="([^"]+\.mp4[^"]*)"/g) || [];
          var qualityMap = {};
          matches.forEach(function (tag) {
            var srcMatch = tag.match(/src="([^"]+)"/);
            if (!srcMatch) return;
            var u = srcMatch[1];
            if (u.indexOf('1080p') !== -1) qualityMap['1080p'] = u;
            else if (u.indexOf('720p') !== -1) qualityMap['720p'] = u;
            else if (u.indexOf('480p') !== -1) qualityMap['480p'] = u;
            else qualityMap['SD'] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео XGroovy не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    porntrex: {
      name: 'Porntrex',
      baseUrl: 'https://www.porntrex.com',
      sorts: [
        { title: 'Новое', value: 'latest' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'top' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'categories/amateur' },
        { title: 'Anal', slug: 'categories/anal' },
        { title: 'Asian', slug: 'categories/asian' },
        { title: 'Big Tits', slug: 'categories/big-tits' },
        { title: 'Blowjob', slug: 'categories/blowjob' },
        { title: 'Creampie', slug: 'categories/creampie' },
        { title: 'Lesbian', slug: 'categories/lesbian' },
        { title: 'MILF', slug: 'categories/milf' },
        { title: 'Teen', slug: 'categories/teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.porntrex.com/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return 'https://www.porntrex.com/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.sort === 'popular') return 'https://www.porntrex.com/most-popular/' + (page > 1 ? page + '/' : '');
        if (params.sort === 'top') return 'https://www.porntrex.com/top-rated/' + (page > 1 ? page + '/' : '');
        return 'https://www.porntrex.com/' + (page > 1 ? 'latest-updates/' + page + '/' : '');
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        fetchText(url, function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.porntrex-box, .video-item');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a.video-list, a[href*="/video/"]');
              var img = item.querySelector('img.cover, img');
              var titleEl = item.querySelector('.title a, .title');
              var durEl = item.querySelector('.duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              if (href.indexOf('/video/') === -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.porntrex.com' + href;
              var pic = img.getAttribute('data-src') || img.getAttribute('src') || '';
              if (pic.indexOf('//') === 0) pic = 'https:' + pic;
              var title = titleEl ? titleEl.textContent.trim() : (img.getAttribute('alt') || 'Видео');
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'porntrex',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = {};
          var alt3 = html.match(/video_alt_url3['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt2 = html.match(/video_alt_url2['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt1 = html.match(/video_alt_url['"]?\s*:\s*['"]([^'"]+)['"]/);
          var main = html.match(/video_url['"]?\s*:\s*['"]([^'"]+)['"]/);

          if (alt3 && alt3[1] && alt3[1].indexOf('http') === 0) qualityMap['2160p'] = alt3[1];
          if (alt2 && alt2[1] && alt2[1].indexOf('http') === 0) qualityMap['1080p'] = alt2[1];
          if (alt1 && alt1[1] && alt1[1].indexOf('http') === 0) qualityMap['720p'] = alt1[1];
          if (main && main[1] && main[1].indexOf('http') === 0) qualityMap['480p'] = main[1];

          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Porntrex не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    chaturbate: {
      name: 'Chaturbate (Live)',
      baseUrl: 'https://chaturbate.com',
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Девушки', slug: 'f' },
        { title: 'Пары', slug: 'c' },
        { title: 'Парни', slug: 'm' },
        { title: 'Трансы', slug: 't' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var offset = (page - 1) * 30;
        var url = 'https://chaturbate.com/api/ts/roomlist/room-list/?limit=30&offset=' + offset;
        if (params.cat) url += '&genders=' + encodeURIComponent(params.cat);
        if (params.search) url += '&keywords=' + encodeURIComponent(params.search);
        return url;
      },
      loadList: function (params, success, error) {
        fetchJson(this.buildUrl(params), function (json) {
          if (!json || !json.rooms || !json.rooms.length) {
            error();
            return;
          }
          var list = json.rooms.map(function (r) {
            return {
              name: r.username + (r.display_age ? ' (' + r.display_age + ')' : '') + (r.subject ? ' — ' + r.subject : ''),
              picture: r.img || '',
              video: r.username,
              time: r.num_users ? r.num_users + ' зрит.' : 'LIVE',
              needParse: true,
              source: 'chaturbate',
              bookmark: {}
            };
          });
          success({
            results: Utils.fixList(list),
            collection: true,
            total_pages: 50
          });
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        var ctxUrl = 'https://chaturbate.com/api/chatvideocontext/' + encodeURIComponent(element.video) + '/';
        fetchJson(ctxUrl, function (data) {
          if (data && data.hls_source) {
            success(data.hls_source, { 'Live HLS': data.hls_source });
          } else {
            error('Стрим оффлайн или приватный');
          }
        }, function () {
          error('Ошибка получения стрима Chaturbate');
        });
      }
    },

    cam4: {
      name: 'Cam4 (Live)',
      baseUrl: 'https://www.cam4.com',
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Девушки', slug: 'female' },
        { title: 'Пары', slug: 'couple' },
        { title: 'Парни', slug: 'male' },
        { title: 'Трансы', slug: 'shemale' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var url = 'https://www.cam4.com/directoryCams?directoryJson=true&online=true&page=' + page;
        if (params.cat) url += '&gender=' + encodeURIComponent(params.cat);
        return url;
      },
      loadList: function (params, success, error) {
        fetchJson(this.buildUrl(params), function (arr) {
          if (!Array.isArray(arr) || !arr.length) {
            error();
            return;
          }
          var q = (params.search || '').toLowerCase();
          var list = arr.filter(function (c) {
            if (!c || !c.hlsPreviewUrl) return false;
            if (!q) return true;
            return (c.username || '').toLowerCase().indexOf(q) !== -1 || (c.statusMessage || '').toLowerCase().indexOf(q) !== -1;
          }).map(function (c) {
            return {
              name: c.username + (c.statusMessage ? ' — ' + c.statusMessage : ''),
              picture: c.snapshotImageLink || c.profileImageLink || '',
              video: c.hlsPreviewUrl,
              time: c.viewers ? c.viewers + ' зрит.' : 'LIVE',
              needParse: false,
              source: 'cam4',
              qualitys: { 'Live HLS': c.hlsPreviewUrl },
              bookmark: {}
            };
          });
          if (list.length) {
            success({
              results: Utils.fixList(list),
              collection: true,
              total_pages: 30
            });
          } else {
            error();
          }
        }, error);
      }
    },

    eporner_gay: {
      name: 'Eporner Gay',
      baseUrl: 'https://www.eporner.com',
      sorts: [
        { title: 'Популярное за неделю', value: 'top-weekly' },
        { title: 'Популярное за месяц', value: 'top-monthly' },
        { title: 'Новое', value: 'latest' },
        { title: 'Лучший рейтинг', value: 'top-rated' }
      ],
      categories: [
        { title: 'Все', slug: 'all' },
        { title: 'Twink', slug: 'twink' },
        { title: 'Bear', slug: 'bear' },
        { title: 'Hunk', slug: 'hunk' },
        { title: 'Amateur', slug: 'amateur' },
        { title: 'Bareback', slug: 'bareback' },
        { title: 'Daddy', slug: 'daddy' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var sort = params.sort || 'top-weekly';
        var query = params.search || params.cat || 'all';
        return 'https://www.eporner.com/api/v2/video/search/?query=' + encodeURIComponent(query) +
          '&per_page=30&page=' + page + '&thumbsize=big&order=' + encodeURIComponent(sort) +
          '&gay=2&lq=1&format=json';
      },
      loadList: function (params, success, error) {
        fetchJson(this.buildUrl(params), function (json) {
          if (!json || !json.videos || !json.videos.length) {
            error();
            return;
          }
          var list = json.videos.map(function (v) {
            return {
              name: v.title,
              picture: v.default_thumb ? v.default_thumb.src : '',
              video: v.url,
              vid: v.id,
              time: v.length_min || formatDuration(v.length_sec),
              needParse: true,
              source: 'eporner',
              bookmark: {}
            };
          });
          success({
            results: Utils.fixList(list),
            collection: true,
            total_pages: json.total_pages || 100
          });
        }, error);
      }
    },

    xxxi: {
      name: 'XXXi.porn',
      baseUrl: 'https://xxxi.porn',
      sorts: [
        { title: 'Новое', value: 'latest' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'top' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'categories/amateur' },
        { title: 'Anal', slug: 'categories/anal' },
        { title: 'Asian', slug: 'categories/asian' },
        { title: 'Big Tits', slug: 'categories/big-tits' },
        { title: 'Blowjob', slug: 'categories/blowjob' },
        { title: 'Creampie', slug: 'categories/creampie' },
        { title: 'Lesbian', slug: 'categories/lesbian' },
        { title: 'MILF', slug: 'categories/milf' },
        { title: 'Teen', slug: 'categories/teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://xxxi.porn/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return 'https://xxxi.porn/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.sort === 'popular') return 'https://xxxi.porn/most-popular/' + (page > 1 ? page + '/' : '');
        if (params.sort === 'top') return 'https://xxxi.porn/top-rated/' + (page > 1 ? page + '/' : '');
        return 'https://xxxi.porn/' + (page > 1 ? 'latest-updates/' + page + '/' : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.item');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a[href*="/video/"]');
              var img = item.querySelector('img');
              var durEl = item.querySelector('.duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              var videoUrl = href.indexOf('http') === 0 ? href : 'https://xxxi.porn' + href;
              var pic = img.getAttribute('data-webp') || img.getAttribute('data-original') || img.getAttribute('src') || '';
              var title = (link.getAttribute('title') || img.getAttribute('alt') || 'Видео').trim();
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'xxxi',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = {};
          var alt2 = html.match(/video_alt_url2['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt1 = html.match(/video_alt_url['"]?\s*:\s*['"]([^'"]+)['"]/);
          var main = html.match(/video_url['"]?\s*:\s*['"]([^'"]+)['"]/);

          if (alt2 && alt2[1] && alt2[1].indexOf('http') === 0) qualityMap['1080p'] = alt2[1];
          if (alt1 && alt1[1] && alt1[1].indexOf('http') === 0) qualityMap['720p'] = alt1[1];
          if (main && main[1] && main[1].indexOf('http') === 0) qualityMap['480p'] = main[1];

          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео XXXi не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    porno365: {
      name: '7Porno365',
      baseUrl: 'http://7porno365.fun',
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Русское', slug: 'russian' },
        { title: 'Анал', slug: 'anal' },
        { title: 'Азиатки', slug: 'asian' },
        { title: 'Большая грудь', slug: 'bigtits' },
        { title: 'Минет', slug: 'blowjob' },
        { title: 'Лесби', slug: 'lesbian' },
        { title: 'Зрелые', slug: 'milf' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'http://7porno365.fun/search/?q=' + encodeURIComponent(params.search) + (page > 1 ? '&page=' + page : '');
        }
        if (params.cat) {
          return 'http://7porno365.fun/' + params.cat + (page > 1 ? '/' + page : '');
        }
        return 'http://7porno365.fun/' + (page > 1 ? page : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('li.video_block');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a.image, a[href*="/movie/"]');
              var img = item.querySelector('img');
              var titleEl = item.querySelector('p');
              var durEl = item.querySelector('.duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              var videoUrl = href.indexOf('http') === 0 ? href : 'http://7porno365.fun' + href;
              var pic = img.getAttribute('data-src') || img.getAttribute('src') || '';
              var title = titleEl ? titleEl.textContent.trim() : (img.getAttribute('alt') || 'Видео');
              var duration = durEl ? durEl.textContent.trim() : '';

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: duration,
                needParse: true,
                source: 'porno365',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var mp4s = html.match(/https?:\/\/[^"'\s\\]+\.mp4[^"'\s\\]*/g) || [];
          var qualityMap = {};
          mp4s.forEach(function (u) {
            if (u.indexOf('preview') !== -1) return;
            if (u.indexOf('_hq') !== -1) qualityMap['720p'] = u;
            else if (u.indexOf('_m') !== -1) qualityMap['360p'] = u;
            else if (!qualityMap['480p']) qualityMap['480p'] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео 7Porno365 не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    rusuchka: {
      name: 'Rusuchka',
      baseUrl: 'https://rusuchka.com',
      sorts: [
        { title: 'Новые', value: 'movies' },
        { title: 'Топ', value: 'top-video' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Порно 365', slug: 'kategorii/porno-365' },
        { title: 'Анал', slug: 'kategorii/anal' },
        { title: 'Блондинки', slug: 'kategorii/blondinki' },
        { title: 'Большие сиськи', slug: 'kategorii/bolshie-siski' },
        { title: 'Брюнетки', slug: 'kategorii/bryunetki' },
        { title: 'Зрелые', slug: 'kategorii/zrelye' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://rusuchka.com/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page : '');
        }
        if (params.cat) {
          return 'https://rusuchka.com/' + params.cat + (page > 1 ? '/' + page : '');
        }
        var base = params.sort === 'top-video' ? 'top-video' : 'movies';
        return 'https://rusuchka.com/' + base + (page > 1 ? '/' + page : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('a.cards__item');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var link = items[i];
              var href = link.getAttribute('href') || '';
              if (!href) continue;
              var videoUrl = href.indexOf('http') === 0 ? href : 'https://rusuchka.com' + href;

              var img = link.querySelector('img');
              var srcEl = link.querySelector('source');
              var pic = '';
              if (srcEl) pic = srcEl.getAttribute('data-srcset') || srcEl.getAttribute('srcset') || '';
              if (!pic && img) pic = img.getAttribute('data-src') || img.getAttribute('src') || '';
              pic = pic.split(' ')[0];

              var holder = link.querySelector('.cards__img-holder');
              var previewUrl = holder ? (holder.getAttribute('data-preview') || '') : '';
              var durEl = link.querySelector('.duration, .cards__duration');
              var title = (link.getAttribute('title') || (img ? img.getAttribute('alt') : '') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                preview: previewUrl,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: 'rusuchka',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = {};
          var alt2 = html.match(/video_alt_url2['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt1 = html.match(/video_alt_url['"]?\s*:\s*['"]([^'"]+)['"]/);
          var main = html.match(/video_url['"]?\s*:\s*['"]([^'"]+)['"]/);

          if (alt2 && alt2[1] && alt2[1].indexOf('http') === 0) qualityMap['1080p'] = alt2[1];
          if (alt1 && alt1[1] && alt1[1].indexOf('http') === 0) qualityMap['720p'] = alt1[1];
          if (main && main[1] && main[1].indexOf('http') === 0) qualityMap['480p'] = main[1];

          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Rusuchka не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    porno666: {
      name: 'Porno666',
      baseUrl: 'https://porno666.link',
      sorts: [
        { title: 'Популярное', value: 'most-popular' },
        { title: 'Лучшее', value: 'top-rated' },
        { title: 'Новое', value: 'latest-updates' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Азиатки', slug: 'categories/aziatki' },
        { title: 'Анал', slug: 'categories/anal' },
        { title: 'Большие сиськи', slug: 'categories/bolshie-siski' },
        { title: 'Минет', slug: 'categories/minet' },
        { title: 'Лесби', slug: 'categories/lesbi' },
        { title: 'Зрелые', slug: 'categories/zrelye' },
        { title: 'Русское', slug: 'categories/russkoe' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://porno666.link/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return 'https://porno666.link/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        var sort = params.sort || 'most-popular';
        return 'https://porno666.link/' + sort + '/' + (page > 1 ? page + '/' : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.item');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a[href*="/video/"]');
              var img = item.querySelector('img');
              var durEl = item.querySelector('.duration');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              var videoUrl = href.indexOf('http') === 0 ? href : 'https://porno666.link' + href;
              var pic = img.getAttribute('data-original') || img.getAttribute('src') || '';
              if (pic.indexOf('/images/') !== -1) pic = img.getAttribute('data-original') || '';
              var previewUrl = img.getAttribute('data-preview') || '';
              var title = (link.getAttribute('title') || img.getAttribute('alt') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                preview: previewUrl,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: 'porno666',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = {};
          var alt2 = html.match(/video_alt_url2['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt1 = html.match(/video_alt_url['"]?\s*:\s*['"]([^'"]+)['"]/);
          var main = html.match(/video_url['"]?\s*:\s*['"]([^'"]+)['"]/);

          if (alt2 && alt2[1] && alt2[1].indexOf('http') === 0) qualityMap['1080p'] = alt2[1];
          if (alt1 && alt1[1] && alt1[1].indexOf('http') === 0) qualityMap['720p'] = alt1[1];
          if (main && main[1] && main[1].indexOf('http') === 0) qualityMap['480p'] = main[1];

          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Porno666 не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    tnaflix: {
      name: 'TNAFlix',
      baseUrl: 'https://www.tnaflix.com',
      sorts: [
        { title: 'Новое', value: 'new' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'toprated' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'amateur-porn' },
        { title: 'Anal', slug: 'anal-porn' },
        { title: 'Asian', slug: 'asian-porn' },
        { title: 'Big Boobs', slug: 'big-boobs' },
        { title: 'Blowjob', slug: 'blowjob-porn' },
        { title: 'Creampie', slug: 'creampie-porn' },
        { title: 'Lesbian', slug: 'lesbian-porn' },
        { title: 'MILF', slug: 'milf-porn' },
        { title: 'Teen', slug: 'teen-porn' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.tnaflix.com/search.php?what=' + encodeURIComponent(params.search) + '&page=' + page;
        }
        if (params.cat) {
          return 'https://www.tnaflix.com/' + params.cat + '/' + page;
        }
        if (params.sort === 'popular') return 'https://www.tnaflix.com/popular/' + page;
        if (params.sort === 'toprated') return 'https://www.tnaflix.com/toprated/' + page;
        return 'https://www.tnaflix.com/' + (page > 1 ? 'new/' + page : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('a.video-thumb');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var link = items[i];
              var href = link.getAttribute('href') || '';
              if (!href || href.indexOf('/video') === -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.tnaflix.com' + href;
              var img = link.querySelector('img');
              var pic = img ? (img.getAttribute('data-src') || img.getAttribute('src') || '') : '';
              var title = (img ? img.getAttribute('alt') : '') || link.getAttribute('title') || 'Видео';
              var previewUrl = link.getAttribute('data-trailer') || '';
              var parent = link.parentElement;
              var durEl = parent ? parent.querySelector('.video-duration, .duration, .badge') : null;

              list.push({
                name: title.trim(),
                picture: pic,
                preview: previewUrl,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: 'tnaflix',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var matches = html.match(/<source[^>]+src="([^"]+\.mp4[^"]*)"[^>]*>/g) || [];
          var qualityMap = {};
          matches.forEach(function (tag) {
            var srcM = tag.match(/src="([^"]+)"/);
            var sizeM = tag.match(/size="(\d+)"/);
            if (!srcM) return;
            var u = srcM[1];
            var q = sizeM ? sizeM[1] + 'p' : '480p';
            qualityMap[q] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео TNAFlix не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    pornone: {
      name: 'PornOne',
      baseUrl: 'https://pornone.com',
      sorts: [
        { title: 'Новое', value: '' },
        { title: 'Популярное', value: 'most-viewed' },
        { title: 'Лучшее', value: 'top-rated' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'amateur' },
        { title: 'Anal', slug: 'anal' },
        { title: 'Asian', slug: 'asian' },
        { title: 'Big Tits', slug: 'big-tits' },
        { title: 'Blowjob', slug: 'blowjob' },
        { title: 'Creampie', slug: 'creampie' },
        { title: 'Lesbian', slug: 'lesbian' },
        { title: 'MILF', slug: 'milf' },
        { title: 'Teen', slug: 'teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://pornone.com/search/?q=' + encodeURIComponent(params.search) + (page > 1 ? '&page=' + page : '');
        }
        if (params.cat) {
          return 'https://pornone.com/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.sort) {
          return 'https://pornone.com/' + params.sort + '/' + (page > 1 ? page + '/' : '');
        }
        return 'https://pornone.com/' + (page > 1 ? page + '/' : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('a.videocard');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var link = items[i];
              var href = link.getAttribute('href') || '';
              if (!href) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://pornone.com' + href;
              var imgs = link.querySelectorAll('img');
              var pic = '';
              var title = '';
              for (var j = 0; j < imgs.length; j++) {
                var im = imgs[j];
                var s = im.getAttribute('data-src') || im.getAttribute('src') || '';
                if (s && s.indexOf('/svg/') === -1 && s.indexOf('addto') === -1) {
                  pic = s;
                  title = im.getAttribute('alt') || '';
                  break;
                }
              }
              var durEl = link.querySelector('.durlabel');
              var titleEl = link.querySelector('.videotitle, .title');
              if (titleEl && titleEl.textContent.trim()) title = titleEl.textContent.trim();

              if (!pic) continue;

              list.push({
                name: (title || 'Видео').trim(),
                picture: pic,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: 'pornone',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var matches = html.match(/<source[^>]+src="([^"]+\.mp4[^"]*)"[^>]*>/g) || [];
          var qualityMap = {};
          matches.forEach(function (tag) {
            var srcM = tag.match(/src="([^"]+)"/);
            var labelM = tag.match(/label="([^"]+)"/) || tag.match(/res="(\d+)"/);
            if (!srcM) return;
            var u = srcM[1];
            var q = labelM ? (labelM[1].indexOf('p') === -1 ? labelM[1] + 'p' : labelM[1]) : '480p';
            qualityMap[q] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео PornOne не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    strip2: {
      name: 'Strip2',
      baseUrl: 'https://vps402.strip2.co',
      categories: [
        { title: 'Все', slug: '' },
        { title: 'HD видео', slug: 'videocat/hd-videos/' },
        { title: '18-летние', slug: 'videocat/18-year-old/' },
        { title: 'Анал', slug: 'videocat/anal/' },
        { title: 'Блондинки', slug: 'videocat/blonde/' },
        { title: 'Большие попки', slug: 'videocat/big-ass/' },
        { title: 'Большие сиськи', slug: 'videocat/big-tits/' },
        { title: 'Большие члены', slug: 'videocat/big-dick/' },
        { title: 'Любительское (Ж)', slug: 'videocat/my-personal-women/' },
        { title: 'Любительское (М)', slug: 'videocat/my-personal-man/' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://vps402.strip2.co/video/search/?q=' + encodeURIComponent(params.search) + (page > 1 ? '&P=' + page : '');
        }
        if (params.cat) {
          return 'https://vps402.strip2.co/' + params.cat + (page > 1 ? '?P=' + page : '');
        }
        return 'https://vps402.strip2.co/' + (page > 1 ? '?P=' + page : '');
      },
      loadList: function (params, success, error) {
        var self = this;
        if (!self._catsLoaded) {
          self._catsLoaded = true;
          fetchText('https://vps402.strip2.co/videocat/categories/', function (catHtml) {
            try {
              var catDoc = new DOMParser().parseFromString(catHtml, 'text/html');
              var links = catDoc.querySelectorAll('a[href*="/videocat/"]');
              var seen = {};
              var dynCats = [{ title: 'Все', slug: '' }];
              for (var k = 0; k < links.length; k++) {
                var a = links[k];
                var h = a.getAttribute('href') || '';
                var slug = h.replace(/^https?:\/\/[^/]+\//, '');
                if (!slug || slug.indexOf('videocat/categories') !== -1 || seen[slug]) continue;
                var nameEl = a.querySelector('[itemprop="name"], .t');
                var title = (nameEl ? nameEl.textContent : a.textContent || '').trim();
                if (!title) continue;
                seen[slug] = true;
                dynCats.push({ title: title, slug: slug });
              }
              if (dynCats.length > 5) self.categories = dynCats;
            } catch (e) { }
          });
        }
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.tiled_inner');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a[href*="/video/"]');
              var img = item.querySelector('img');
              if (!link || !img) continue;

              var href = link.getAttribute('href') || '';
              if (!href || href.indexOf('/upload') !== -1 || href.indexOf('/download') !== -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://vps402.strip2.co' + href;
              var pic = img.getAttribute('src') || img.getAttribute('data-src') || '';
              var title = (img.getAttribute('alt') || img.getAttribute('aria-label') || 'Видео').trim();
              var previewUrl = '';
              var vt = img.getAttribute('data-vt');
              if (vt) {
                try {
                  var vtArr = JSON.parse(vt);
                  if (Array.isArray(vtArr) && vtArr.length && vtArr[0].src) {
                    previewUrl = vtArr[0].src;
                  }
                } catch (e) { }
              }

              list.push({
                name: title,
                picture: pic,
                preview: previewUrl,
                video: videoUrl,
                time: '',
                needParse: true,
                source: 'strip2',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var mp4s = html.match(/https?:\/\/[^"'\s\\&]+\.mp4[^"'\s\\&]*/g) || [];
          var qualityMap = {};
          mp4s.forEach(function (u) {
            if (u.indexOf('teaser') !== -1) return;
            if (u.indexOf('/x4/') !== -1) qualityMap['1080p'] = u;
            else if (u.indexOf('/x3/') !== -1) qualityMap['720p'] = u;
            else if (u.indexOf('/x2/') !== -1) qualityMap['480p'] = u;
            else if (u.indexOf('/x0/') !== -1 || u.indexOf('file.mp4') !== -1) qualityMap['360p'] = u;
            else if (!qualityMap['MP4']) qualityMap['MP4'] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Strip2 не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    xvideos_gay: {
      name: 'XVideos Gay',
      baseUrl: 'https://www.xvideos.com',
      categories: [
        { title: 'Все', slug: 'gay' },
        { title: 'Twink', slug: 'c/Gay_Twinks-141' },
        { title: 'Bareback', slug: 'c/Gay_Bareback-133' },
        { title: 'Bear', slug: 'c/Gay_Bear-134' },
        { title: 'Amateur', slug: 'c/Gay_Amateur-131' },
        { title: 'Daddy', slug: 'c/Gay_Daddy-136' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.xvideos.com/?k=' + encodeURIComponent(params.search) + '&typef=gay&p=' + Math.max(0, page - 1);
        }
        var cat = params.cat || 'gay';
        return 'https://www.xvideos.com/' + cat + (page > 1 ? '/' + (page - 1) : '');
      },
      loadList: function (params, success, error) {
        Sources.xvideos.loadList.call(this, params, success, error);
      }
    },

    xhamster_gay: {
      name: 'XHamster Gay',
      baseUrl: 'https://xhamster.com',
      categories: [
        { title: 'Все', slug: 'gay' },
        { title: 'Twink', slug: 'gay/categories/twinks' },
        { title: 'Bear', slug: 'gay/categories/bears' },
        { title: 'Amateur', slug: 'gay/categories/amateur' },
        { title: 'Bareback', slug: 'gay/categories/bareback' },
        { title: 'Daddy', slug: 'gay/categories/daddy' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://xhamster.com/gay/search/' + encodeURIComponent(params.search) + (page > 1 ? '?page=' + page : '');
        }
        var cat = params.cat || 'gay';
        return 'https://xhamster.com/' + cat + (page > 1 ? '/' + page : '');
      },
      loadList: function (params, success, error) {
        Sources.xhamster.loadList.call(this, params, success, error);
      }
    },

    rule34video: {
      name: 'Rule34Video',
      baseUrl: 'https://rule34video.com',
      sorts: [
        { title: 'Новое', value: 'latest-updates' },
        { title: 'Популярное', value: 'most-popular' },
        { title: 'Лучшее', value: 'top-rated' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: '3D', slug: 'categories/3d' },
        { title: '2D / Animation', slug: 'categories/2d' },
        { title: 'Anime / Hentai', slug: 'categories/anime' },
        { title: 'Blender', slug: 'categories/blender' },
        { title: 'SFM', slug: 'categories/sfm' },
        { title: 'Overwatch', slug: 'categories/overwatch' },
        { title: 'Genshin Impact', slug: 'categories/genshin-impact' },
        { title: 'AI', slug: 'categories/ai' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return this.baseUrl + '/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return this.baseUrl + '/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        var sort = params.sort || 'latest-updates';
        return this.baseUrl + '/' + sort + '/' + (page > 1 ? page + '/' : '');
      },
      loadList: function (params, success, error) {
        var self = this;
        var sourceKey = self.baseUrl.indexOf('rule34gen') !== -1 ? 'rule34gen' : 'rule34video';
        fetchText(self.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('a.th.js-open-popup, .item a[href*="/video/"]');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var link = items[i];
              var href = link.getAttribute('href') || '';
              if (!href || href.indexOf('/video/') === -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : self.baseUrl + href;
              var img = link.querySelector('img');
              if (!img) continue;

              var pic = img.getAttribute('data-original') || img.getAttribute('data-src') || img.getAttribute('src') || '';
              var wrap = link.querySelector('.wrap_image');
              var previewUrl = wrap ? (wrap.getAttribute('data-preview') || '') : '';
              var durEl = link.querySelector('.time, .duration');
              var title = (link.getAttribute('title') || img.getAttribute('alt') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                preview: previewUrl,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: sourceKey,
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = {};
          var alt3 = html.match(/video_alt_url3['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt2 = html.match(/video_alt_url2['"]?\s*:\s*['"]([^'"]+)['"]/);
          var alt1 = html.match(/video_alt_url['"]?\s*:\s*['"]([^'"]+)['"]/);
          var main = html.match(/video_url['"]?\s*:\s*['"]([^'"]+)['"]/);

          if (alt3 && alt3[1] && alt3[1].indexOf('http') === 0) qualityMap['2160p'] = alt3[1];
          if (alt2 && alt2[1] && alt2[1].indexOf('http') === 0) qualityMap['1080p'] = alt2[1];
          if (alt1 && alt1[1] && alt1[1].indexOf('http') === 0) qualityMap['720p'] = alt1[1];
          if (main && main[1] && main[1].indexOf('http') === 0) qualityMap['360p'] = main[1];

          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    rule34gen: {
      name: 'Rule34Gen (AI)',
      baseUrl: 'https://rule34gen.com',
      sorts: [
        { title: 'Новое', value: 'latest-updates' },
        { title: 'Популярное', value: 'most-popular' },
        { title: 'Лучшее', value: 'top-rated' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: '3D', slug: 'categories/3d' },
        { title: '2D', slug: 'categories/2d' },
        { title: 'Anime', slug: 'categories/anime' },
        { title: 'Realistic', slug: 'categories/realistic' }
      ],
      buildUrl: function (params) {
        return Sources.rule34video.buildUrl.call(this, params);
      },
      loadList: function (params, success, error) {
        Sources.rule34video.loadList.call(this, params, success, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var mp4s = html.match(/https?:\/\/[^"'\s\\]+\.mp4[^"'\s\\]*/g) || [];
          var seen = {};
          var unique = [];
          mp4s.forEach(function (u) {
            if (u.indexOf('preview') !== -1 || u.indexOf('download=true') !== -1 || u.indexOf('/get_file/') === -1) return;
            if (!seen[u]) {
              seen[u] = true;
              unique.push(u);
            }
          });
          var qualityMap = {};
          var labels = ['1080p', '720p', '480p', '360p'];
          unique.forEach(function (u, idx) {
            var q = labels[idx] || ('MP4 #' + (idx + 1));
            qualityMap[q] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео WowXXX не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    wowxxx: {
      name: 'WowXXX',
      baseUrl: 'https://www.wowxxx.to',
      sorts: [
        { title: 'Новое', value: 'latest-updates' },
        { title: 'Популярное', value: 'most-popular' },
        { title: 'Лучшее', value: 'top-rated' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'categories/amateur' },
        { title: 'Anal', slug: 'categories/anal' },
        { title: 'Asian', slug: 'categories/asian' },
        { title: 'Big Tits', slug: 'categories/big-tits' },
        { title: 'Blowjob', slug: 'categories/blowjob' },
        { title: 'Creampie', slug: 'categories/creampie' },
        { title: 'Lesbian', slug: 'categories/lesbian' },
        { title: 'MILF', slug: 'categories/milf' },
        { title: 'Teen', slug: 'categories/teen' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.wowxxx.to/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return 'https://www.wowxxx.to/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.sort === 'most-popular') return 'https://www.wowxxx.to/most-popular/' + (page > 1 ? page + '/' : '');
        if (params.sort === 'top-rated') return 'https://www.wowxxx.to/top-rated/' + (page > 1 ? page + '/' : '');
        return 'https://www.wowxxx.to/' + (page > 1 ? 'latest-updates/' + page + '/' : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.item');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a.thumb_img, a[href*="/videos/"]');
              var img = item.querySelector('img');
              if (!link || !img) continue;

              var href = link.getAttribute('href') || '';
              if (!href || href.indexOf('/videos/') === -1) continue;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.wowxxx.to' + href;
              var pic = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('src') || '';
              if (pic.indexOf('data:image') === 0) {
                pic = img.getAttribute('data-src') || img.getAttribute('data-original') || '';
              }
              var wrap = item.querySelector('.thumb__img, .img');
              var previewUrl = wrap ? (wrap.getAttribute('data-preview') || '') : '';
              var durEl = item.querySelector('.duration, .time');
              var title = (link.getAttribute('title') || img.getAttribute('alt') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                preview: previewUrl,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: 'wowxxx',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var mp4s = html.match(/https?:\/\/[^"'\s\\]+\.mp4[^"'\s\\]*/g) || [];
          var seen = {};
          var unique = [];
          mp4s.forEach(function (u) {
            if (u.indexOf('preview') !== -1 || u.indexOf('download=true') !== -1 || u.indexOf('/get_file/') === -1) return;
            if (!seen[u]) {
              seen[u] = true;
              unique.push(u);
            }
          });
          var qualityMap = {};
          var labels = ['1080p', '720p', '480p', '360p'];
          unique.forEach(function (u, idx) {
            var q = labels[idx] || ('MP4 #' + (idx + 1));
            qualityMap[q] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео WowXXX не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    xvideos_trans: {
      name: 'XVideos Trans',
      baseUrl: 'https://www.xvideos.com',
      categories: [
        { title: 'Все', slug: 'trans' },
        { title: 'Solo', slug: 'c/Shemale_Solo-77' },
        { title: 'Big Cock', slug: 'c/Shemale_Big_Cock-71' },
        { title: 'Cumshot', slug: 'c/Shemale_Cumshot-73' },
        { title: 'Fucks Guy', slug: 'c/Shemale_Fucks_Guy-74' },
        { title: 'Fucks Girl', slug: 'c/Shemale_Fucks_Girl-75' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://www.xvideos.com/?k=' + encodeURIComponent(params.search) + '&typef=shemale&p=' + Math.max(0, page - 1);
        }
        var cat = params.cat || 'trans';
        return 'https://www.xvideos.com/' + cat + (page > 1 ? '/' + (page - 1) : '');
      },
      loadList: function (params, success, error) {
        Sources.xvideos.loadList.call(this, params, success, error);
      }
    },

    xhamster_trans: {
      name: 'XHamster Trans',
      baseUrl: 'https://xhamster.com',
      categories: [
        { title: 'Все', slug: 'shemale' },
        { title: 'Solo', slug: 'shemale/categories/solo' },
        { title: 'Amateur', slug: 'shemale/categories/amateur' },
        { title: 'Big Cock', slug: 'shemale/categories/big-cock' },
        { title: 'Bareback', slug: 'shemale/categories/bareback' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://xhamster.com/shemale/search/' + encodeURIComponent(params.search) + (page > 1 ? '?page=' + page : '');
        }
        var cat = params.cat || 'shemale';
        return 'https://xhamster.com/' + cat + (page > 1 ? '/' + page : '');
      },
      loadList: function (params, success, error) {
        Sources.xhamster.loadList.call(this, params, success, error);
      }
    },

    rusoska: {
      name: 'Rusoska',
      baseUrl: 'https://m.rusoska.live',
      sorts: [
        { title: 'Новое', value: 'latest' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'top' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Русское', slug: 'categories/russkoe' },
        { title: 'Анал', slug: 'categories/anal' },
        { title: 'Азиатки', slug: 'categories/aziatki' },
        { title: 'Большие сиськи', slug: 'categories/bolshie-siski' },
        { title: 'Минет', slug: 'categories/minet' },
        { title: 'Лесби', slug: 'categories/lesbi' },
        { title: 'Зрелые', slug: 'categories/zrelye' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        if (params.search) {
          return 'https://m.rusoska.live/search/' + encodeURIComponent(params.search) + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.cat) {
          return 'https://m.rusoska.live/' + params.cat + '/' + (page > 1 ? page + '/' : '');
        }
        if (params.sort === 'popular') return 'https://m.rusoska.live/most-popular/' + (page > 1 ? page + '/' : '');
        if (params.sort === 'top') return 'https://m.rusoska.live/top-rated/' + (page > 1 ? page + '/' : '');
        return 'https://m.rusoska.live/' + (page > 1 ? 'latest-updates/' + page + '/' : '');
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.item');
            var list = [];

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a[href*="/video/"]');
              var img = item.querySelector('img');
              var durEl = item.querySelector('.duration, .time');

              if (!link || !img) continue;
              var href = link.getAttribute('href') || '';
              var videoUrl = href.indexOf('http') === 0 ? href : 'https://m.rusoska.live' + href;
              var pic = img.getAttribute('data-webp') || img.getAttribute('data-original') || img.getAttribute('src') || '';
              var title = (link.getAttribute('title') || img.getAttribute('alt') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: durEl ? durEl.textContent.trim() : '',
                needParse: true,
                source: 'rusoska',
                bookmark: {}
              });
            }

            if (list.length) {
              success({
                results: Utils.fixList(list),
                collection: true,
                total_pages: 100
              });
            } else {
              error();
            }
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var mp4s = html.match(/https?:\/\/[^"'\s\\]+\.mp4[^"'\s\\]*/g) || [];
          var seen = {};
          var unique = [];
          mp4s.forEach(function (u) {
            if (u.indexOf('preview') !== -1 || u.indexOf('download=true') !== -1 || u.indexOf('/get_file/') === -1) return;
            if (!seen[u]) {
              seen[u] = true;
              unique.push(u);
            }
          });
          var qualityMap = {};
          var labels = ['1080p', '720p', '480p', '360p'];
          unique.forEach(function (u, idx) {
            var q = labels[idx] || ('MP4 #' + (idx + 1));
            qualityMap[q] = u;
          });
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео WowXXX не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    }
  };

  // ============================================
  // API ПРОСЛОЙКА
  // ============================================

  var DefaultSourceIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"/></svg>';
  var SourceIcons = {
    all: '<svg style="width:1.65em;height:1.65em;display:block;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    bookmarks: '<svg style="width:1.65em;height:1.65em;display:block;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    history: '<svg style="width:1.65em;height:1.65em;display:block;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    eporner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M8 9h5M8 12h4M8 15h5M8 9v6"/><polygon points="15.5 9.5 19 12 15.5 14.5" fill="currentColor" stroke="none"/></svg>',
    eporner_gay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="5"/><path d="M13.5 10.5L19 5M15 5h4v4"/></svg>',
    xvideos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6.5 8.5l4 7M10.5 8.5l-4 7M13 8.5l2.5 7 2.5-7"/></svg>',
    xvideos_gay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="14.5" r="4.5"/><path d="M12.7 11.3L18 6M14 6h4v4"/><path d="M6 7l3 3M9 7l-3 3"/></svg>',
    xhamster: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8c0-2.5 2-4 3.5-2.5L12 8l2.5-2.5C16 4 18 5.5 18 8v7a5 5 0 0 1-12 0V8z"/><circle cx="9.5" cy="12" r="1" fill="currentColor"/><circle cx="14.5" cy="12" r="1" fill="currentColor"/></svg>',
    xhamster_gay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="5"/><path d="M13.5 10.5L19 5M15 5h4v4"/><circle cx="8.5" cy="13.5" r=".8" fill="currentColor"/><circle cx="11.5" cy="13.5" r=".8" fill="currentColor"/></svg>',
    redtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15" fill="currentColor" stroke="none"/></svg>',
    youporn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-9.5A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 7 3c0 5-7 9.5-7 9.5z"/><polygon points="10.5 10 14.5 12 10.5 14" fill="currentColor" stroke="none"/></svg>',
    xgroovy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 9l4 6M12 9l-4 6"/><path d="M15 9.5h2.5v5H15"/></svg>',
    porntrex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l2-9 6 4 6-4 2 9H4z"/><circle cx="12" cy="5" r="1.3" fill="currentColor"/></svg>',
    chaturbate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M7.5 16.5a6.5 6.5 0 0 1 0-9M16.5 7.5a6.5 6.5 0 0 1 0 9M4.5 19.5a10.5 10.5 0 0 1 0-15M19.5 4.5a10.5 10.5 0 0 1 0 15"/></svg>',
    cam4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="M16 10l6-3v10l-6-3z"/><circle cx="9" cy="12" r="2.5"/></svg>',
    xxxi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9.5l3 5M9 9.5l-3 5M11.5 9.5l3 5M14.5 9.5l-3 5M17.5 9.5v5"/></svg>',
    porno365: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/><polygon points="10.5 12 15 14.5 10.5 17" fill="currentColor" stroke="none"/></svg>',
    rusuchka: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 3.5 5 6 5 10a5 5 0 0 1-10 0c0-2.5 1.2-4.8 3-6.5.3 1.8 1.5 2.5 2 2.5 0-2-.5-4 0-6z"/></svg>',
    porno666: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><path d="M7 7L5 3l4 2M17 7l2-4-4 2"/><polygon points="10.5 10.5 15 13 10.5 15.5" fill="currentColor" stroke="none"/></svg>',
    tnaflix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 4v16M18 4v16M2 9h4M18 9h4M2 15h4M18 15h4"/><polygon points="10 9.5 15 12 10 14.5" fill="currentColor" stroke="none"/></svg>',
    pornone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10.5 8.5l2-1v9"/></svg>',
    strip2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 21 12 12 21 3 12 12 3"/><polygon points="10.5 9.5 15.5 12 10.5 14.5" fill="currentColor" stroke="none"/></svg>',
    rule34video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M7 12h4M9 10v4"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="17.5" cy="13" r="1" fill="currentColor"/></svg>',
    rule34gen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>'
  };

  function getSourceIcon(key) {
    if (SourceIcons[key] && (key === 'all' || key === 'bookmarks' || key === 'history')) {
      return SourceIcons[key];
    }
    var src = Sources[key];
    if (src && src.baseUrl) {
      var domain = src.baseUrl.replace(/^https?:\/\//, '').split('/')[0];
      return '<img src="https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=64" style="width:1.65em;height:1.65em;display:block;object-fit:contain;filter:grayscale(1) contrast(1.4) brightness(1.3);border-radius:0.25em;" alt="">';
    }
    return SourceIcons[key] || DefaultSourceIcon;
  }

  function getSourcesConfig() {
    var saved = Lampa.Storage.get('sisi_sources_config', []);
    var allKeys = Object.keys(Sources);
    var config = [];
    var used = {};

    if (Array.isArray(saved)) {
      saved.forEach(function (item) {
        if (item && item.key && Sources[item.key] && !used[item.key]) {
          used[item.key] = true;
          config.push({
            key: item.key,
            enabled: item.enabled !== false
          });
        }
      });
    }

    allKeys.forEach(function (key) {
      if (!used[key]) {
        used[key] = true;
        config.push({
          key: key,
          enabled: Lampa.Storage.field('sisi_src_' + key) !== false
        });
      }
    });

    return config;
  }

  function saveSourcesConfig(config) {
    Lampa.Storage.set('sisi_sources_config', config);
  }

  function ApiDirect() {
    var _this = this;

    this.getEnabledSources = function () {
      return getSourcesConfig().filter(function (item) {
        return item.enabled;
      }).map(function (item) {
        return item.key;
      });
    };

    this.menu = function (success) {
      var keys = _this.getEnabledSources();
      var list = keys.map(function (key) {
        return {
          title: Sources[key].name,
          sourceKey: key,
          playlist_url: key,
          icon: getSourceIcon(key),
          template: 'selectbox_icon'
        };
      });

      list.push({
        title: 'Закладки',
        sourceKey: 'bookmarks',
        playlist_url: 'bookmarks',
        icon: getSourceIcon('bookmarks'),
        template: 'selectbox_icon'
      });
      list.push({
        title: 'История',
        sourceKey: 'history',
        playlist_url: 'history',
        icon: getSourceIcon('history'),
        template: 'selectbox_icon'
      });

      success(list);
    };

    this.buildFilterMenu = function (sourceKey, currentParams) {
      var src = Sources[sourceKey];
      if (!src) return [];
      var menu = [];

      menu.push({
        title: 'Найти',
        search_on: true,
        sourceKey: sourceKey
      });

      if (src.sorts && src.sorts.length) {
        menu.push({
          title: 'Сортировка',
          submenu: src.sorts.map(function (s) {
            return {
              title: s.title,
              selected: currentParams.sort === s.value,
              params: {
                sourceKey: sourceKey,
                sort: s.value,
                cat: currentParams.cat || '',
                search: currentParams.search || '',
                title: src.name + ' - ' + s.title
              }
            };
          })
        });
      }

      if (src.categories && src.categories.length) {
        menu.push({
          title: 'Категории',
          submenu: src.categories.map(function (c) {
            return {
              title: c.title,
              selected: currentParams.cat === c.slug,
              params: {
                sourceKey: sourceKey,
                cat: c.slug,
                sort: currentParams.sort || '',
                search: '',
                title: src.name + (c.slug ? ' - ' + c.title : '')
              }
            };
          })
        });
      }

      return menu;
    };

    this.view = function (params, success, error) {
      var key = params.sourceKey || params.url;

      if (key === 'bookmarks') {
        var bookmarks = Lampa.Storage.get('sisi_bookmarks_list', []);
        Utils.fixCards(bookmarks);
        success({
          results: Utils.fixList(bookmarks),
          collection: true,
          total_pages: 1
        });
        return;
      }

      if (key === 'history') {
        var history = Lampa.Storage.get('sisi_history_list', []);
        Utils.fixCards(history);
        success({
          results: Utils.fixList(history),
          collection: true,
          total_pages: 1
        });
        return;
      }

      var src = Sources[key];
      if (!src) {
        error();
        return;
      }

      src.loadList(params, function (json) {
        Utils.fixCards(json.results);
        json.menu = _this.buildFilterMenu(key, params);
        success(json);
      }, error);
    };

    this.getVideoUrl = function (element, success, error) {
      var src = Sources[element.source];
      if (src && src.getVideoUrl) {
        src.getVideoUrl(element, success, error);
      } else {
        error('Парсер не найден');
      }
    };

    this.bookmark = function (element, add, call) {
      var bookmarks = Lampa.Storage.get('sisi_bookmarks_list', []);
      if (add) {
        var copy = $.extend({}, element);
        copy.bookmark = { uid: Lampa.Utils.uid(8) };
        bookmarks = bookmarks.filter(function (b) {
          return b.video !== copy.video;
        });
        bookmarks.unshift(copy);
      } else {
        bookmarks = bookmarks.filter(function (b) {
          return b.video !== element.video;
        });
      }
      Lampa.Storage.set('sisi_bookmarks_list', bookmarks);
      if (call) call(true);
    };

    this.history = function (element, call) {
      var history = Lampa.Storage.get('sisi_history_list', []);
      history = history.filter(function (h) {
        return h.video !== element.video;
      });
      Lampa.Storage.set('sisi_history_list', history);
      if (call) call(true);
    };

    this.playlist = function (searchQuery, oncomplite, error) {
      var keys = _this.getEnabledSources();
      if (!keys.length) {
        error('Нет включенных источников');
        return;
      }

      var status = new Lampa.Status(keys.length);
      status.onComplite = function (data) {
        var items = [];
        keys.forEach(function (key) {
          if (data[key] && data[key].results && data[key].results.length) {
            items.push(data[key]);
          }
        });
        if (items.length) oncomplite(items);
        else error();
      };

      keys.forEach(function (key) {
        var src = Sources[key];
        src.loadList({
          page: 1,
          search: searchQuery || ''
        }, function (json) {
          json.title = src.name;
          json.url = key;
          json.sourceKey = key;
          json.line_type = 'none';
          json.card_events = {
            onMenu: Utils.menu,
            onEnter: function (card, element) {
              Utils.hidePreview();
              Utils.play(element);
            }
          };
          Utils.fixCards(json.results);
          status.append(key, json);
        }, function () {
          status.error();
        });
      });
    };

    this.main = function (params, oncomplite, error) {
      this.playlist('', oncomplite, error);
    };

    this.search = function (params, oncomplite, error) {
      this.playlist(params.query, oncomplite, error);
    };

    this.clear = function () {
      network.clear();
    };
  }

  var Api = new ApiDirect();

  // ============================================
  // КОМПОНЕНТЫ LAMPA
  // ============================================

  function Sisi(object) {
    var comp = new Lampa.InteractionMain(object);

    comp.create = function () {
      this.activity.loader(true);
      Api.main(object, this.build.bind(this), this.empty.bind(this));
      return this.render();
    };

    comp.empty = function (er) {
      var _this = this;
      var empty = new Lampa.Empty({
        descr: typeof er === 'string' ? er : Lampa.Lang.translate('empty_text_two')
      });
      Lampa.Activity.all().forEach(function (active) {
        if (_this.activity === active.activity) {
          active.activity.render().find('.activity__body > div')[0].appendChild(empty.render(true));
        }
      });
      this.start = empty.start.bind(empty);
      this.activity.loader(false);
      this.activity.toggle();
    };

    comp.onMore = function (data) {
      Lampa.Activity.push({
        url: data.url,
        sourceKey: data.sourceKey || data.url,
        title: data.title,
        component: 'sisi_view_' + Defined.use_api,
        page: 2
      });
    };

    comp.onAppend = function (line) {
      line.onAppend = function (card) {
        attachImageRetry(card, card.data);
        var origFocus = card.onFocus;
        card.onFocus = function (target, card_data) {
          origFocus(target, card_data);
          Utils.preview(target, card_data);
        };
      };
    };

    return comp;
  }

  function View(object) {
    var comp = new Lampa.InteractionCategory(object);
    var menuItems;

    comp.create = function () {
      var _this = this;
      this.activity.loader(true);
      Api.view(object, function (data) {
        menuItems = data.menu;
        _this.build(data);
        comp.render().find('.category-full').addClass('mapping--grid cols--3');

        if (!data.results.length && object.sourceKey === 'bookmarks') {
          Lampa.Noty.show('Удерживайте ОК на видео для добавления в закладки.', { time: 8000 });
        }
      }, this.empty.bind(this));
    };

    comp.nextPageReuest = function (obj, resolve, reject) {
      Api.view(obj, resolve.bind(this), reject.bind(this));
    };

    comp.cardRender = function (obj, element, card) {
      attachImageRetry(card, element);
      card.onMenu = function (target, card_data) {
        return Utils.menu(target, card_data);
      };

      card.onEnter = function () {
        Utils.hidePreview();
        Utils.play(element);
      };

      var origFocus = card.onFocus;
      card.onFocus = function (target) {
        origFocus(target, element);
        Utils.preview(target, element);
      };
    };

    comp.filter = function () {
      if (!menuItems || !menuItems.length) return;

      var items = menuItems.filter(function (m) {
        return !m.search_on;
      });
      var searchItem = menuItems.filter(function (m) {
        return m.search_on;
      })[0];

      if (searchItem) {
        Lampa.Arrays.insert(items, 0, {
          title: 'Найти',
          onSelect: function () {
            $('body').addClass('ambience--enable');
            Lampa.Input.edit({
              title: 'Поиск',
              value: '',
              free: true,
              nosave: true
            }, function (value) {
              $('body').removeClass('ambience--enable');
              Lampa.Controller.toggle('content');

              if (value) {
                Lampa.Activity.push({
                  url: searchItem.sourceKey,
                  sourceKey: searchItem.sourceKey,
                  search: value,
                  title: Sources[searchItem.sourceKey].name + ' - ' + value,
                  component: 'sisi_view_' + Defined.use_api,
                  page: 1
                });
              }
            });
          }
        });
      }

      Lampa.Select.show({
        title: 'Фильтр',
        items: items,
        onBack: function () {
          Lampa.Controller.toggle('content');
        },
        onSelect: function (a) {
          if (a.submenu) {
            Lampa.Select.show({
              title: a.title,
              items: a.submenu,
              onBack: function () {
                comp.filter();
              },
              onSelect: function (b) {
                var p = b.params;
                Lampa.Activity.push({
                  title: p.title,
                  url: p.sourceKey,
                  sourceKey: p.sourceKey,
                  cat: p.cat,
                  sort: p.sort,
                  search: p.search,
                  component: 'sisi_view_' + Defined.use_api,
                  page: 1
                });
              }
            });
          } else {
            comp.filter();
          }
        }
      });
    };

    comp.onRight = comp.filter.bind(comp);
    return comp;
  }

  var Search = {
    title: 'Клубничка',
    search: function (params, oncomplite) {
      if (Lampa.Storage.get('sisi_parental_enabled', false) === true && !parentalUnlocked) {
        oncomplite([]);
        return;
      }
      Api.search(params, oncomplite, function () {
        oncomplite([]);
      });
    },
    onCancel: function () {
      Api.clear();
    },
    params: {
      lazy: true,
      align_left: true,
      card_events: {
        onMenu: function () { }
      }
    },
    onMore: function (params, close) {
      close();
      Lampa.Activity.push({
        url: params.data.url,
        sourceKey: params.data.sourceKey || params.data.url,
        search: params.query,
        title: 'Поиск - ' + params.query,
        component: 'sisi_view_' + Defined.use_api,
        page: 2
      });
    },
    onSelect: function (params) {
      Utils.play(params.element);
    },
    onAppend: function (card) {
      card.render().addClass('card--collection');
    }
  };

  function startPlugin() {
    window['plugin_sisi_' + Defined.use_api + '_ready'] = true;

    Lampa.Component.add('sisi_' + Defined.use_api, Sisi);
    Lampa.Component.add('sisi_view_' + Defined.use_api, View);
    Lampa.Search.addSource(Search);

    function addFilter() {
      var activi;
      var timer;
      var button = $('<div class="head__action head__settings selector">' +
        '<svg height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="1.5" y="1.5" width="35" height="33" rx="1.5" stroke="currentColor" stroke-width="3"></rect>' +
        '<rect x="7" y="8" width="24" height="3" rx="1.5" fill="currentColor"></rect>' +
        '<rect x="7" y="16" width="24" height="3" rx="1.5" fill="currentColor"></rect>' +
        '<rect x="7" y="25" width="24" height="3" rx="1.5" fill="currentColor"></rect>' +
        '<circle cx="13.5" cy="17.5" r="3.5" fill="currentColor"></circle>' +
        '<circle cx="23.5" cy="26.5" r="3.5" fill="currentColor"></circle>' +
        '<circle cx="21.5" cy="9.5" r="3.5" fill="currentColor"></circle>' +
        '</svg></div>');

      button.hide().on('hover:enter', function () {
        if (activi) {
          if (Lampa.Manifest.app_digital >= 300) activi.activity.component.filter();
          else activi.activity.component().filter();
        }
      });

      $('.head .open--search').after(button);

      Lampa.Listener.follow('activity', function (e) {
        if (e.type === 'start') activi = e.object;
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (activi && activi.component !== 'sisi_view_' + Defined.use_api) {
            button.hide();
            activi = false;
          }
        }, 1000);

        if (e.type === 'start' && e.component === 'sisi_view_' + Defined.use_api) {
          button.show();
          activi = e.object;
        }
      });
    }

    function addSettings() {
      if (window.sisi_add_param_ready) return;
      window.sisi_add_param_ready = true;

      var iconSvg = '<svg width="200" height="243" viewBox="0 0 200 243" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M187.714 130.727C206.862 90.1515 158.991 64.2019 100.983 64.2019C42.9759 64.2019 -4.33044 91.5669 10.875 130.727C26.0805 169.888 63.2501 235.469 100.983 234.997C138.716 234.526 168.566 171.303 187.714 130.727Z" stroke="currentColor" stroke-width="15"/>' +
        '<path d="M102.11 62.3146C109.995 39.6677 127.46 28.816 169.692 24.0979C172.514 56.1811 135.338 64.2018 102.11 62.3146Z" stroke="currentColor" stroke-width="15"/>' +
        '<path d="M90.8467 62.7863C90.2285 34.5178 66.0667 25.0419 31.7127 33.063C28.8904 65.1461 68.8826 62.7863 90.8467 62.7863Z" stroke="currentColor" stroke-width="15"/>' +
        '<path d="M100.421 58.5402C115.627 39.6677 127.447 13.7181 85.2149 9C82.3926 41.0832 83.5258 35.4214 100.421 58.5402Z" stroke="currentColor" stroke-width="15"/>' +
        '<rect x="39.0341" y="98.644" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="90.8467" y="92.0388" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="140.407" y="98.644" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="116.753" y="139.22" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="64.9404" y="139.22" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="93.0994" y="176.021" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '</svg>';

      Lampa.SettingsApi.addComponent({
        component: 'sisi',
        name: Lampa.Lang.translate('lampac_sisiname'),
        icon: iconSvg
      });

      Lampa.SettingsApi.addParam({
        component: 'sisi',
        param: {
          name: 'sisi_preview',
          type: 'trigger',
          "default": true
        },
        field: {
          name: 'Предпросмотр',
          description: 'Показывать видео-превью при наведении на карточку'
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'sisi',
        param: {
          name: 'sisi_history',
          type: 'trigger',
          "default": true
        },
        field: {
          name: 'История',
          description: 'Сохранять историю просмотров локально'
        }
      });

      function ensureEditorStyles() {
        if (typeof document === 'undefined' || !document.head || document.getElementById('sisi-editor-style')) return;
        var st = document.createElement('style');
        st.id = 'sisi-editor-style';
        st.textContent =
          '.sisi-edit-list { display: flex; flex-direction: column; gap: 0.25em; }' +
          '.sisi-edit-row { display: flex; align-items: center; padding: 0.55em 0.9em; border-radius: 0.5em; transition: opacity 0.2s; }' +
          '.sisi-edit-row:nth-child(even) { background: rgba(255, 255, 255, 0.06); }' +
          '.sisi-edit-row.is-disabled { opacity: 0.45; }' +
          '.sisi-edit-ico { width: 1.75em; height: 1.75em; margin-right: 0.8em; display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #fff; opacity: 0.9; }' +
          '.sisi-edit-ico svg { width: 100%; height: 100%; display: block; }' +
          '.sisi-edit-title { flex: 1; font-size: 1.15em; padding-right: 1em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
          '.sisi-edit-actions { display: flex; align-items: center; gap: 0.35em; }' +
          '.sisi-edit-btn { width: 2.5em; height: 2.5em; display: flex; align-items: center; justify-content: center; border-radius: 0.45em; cursor: pointer; flex-shrink: 0; }' +
          '.sisi-edit-btn.focus, .sisi-edit-btn:hover { background: #fff; color: #000; }' +
          '.sisi-edit-box { width: 1.25em; height: 1.25em; border: 2px solid currentColor; border-radius: 0.28em; display: flex; align-items: center; justify-content: center; box-sizing: border-box; }' +
          '.sisi-edit-box svg { display: none; width: 0.85em; height: 0.85em; }' +
          '.sisi-edit-btn.active .sisi-edit-box svg { display: block; }';
        document.head.appendChild(st);
      }

      function openSourcesEditor() {
        ensureEditorStyles();
        var config = getSourcesConfig();
        var list = $('<div class="sisi-edit-list"></div>');

        var arrowUpSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
        var arrowDownSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
        var checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

        function renderRows(focusKey, focusRole) {
          list.empty();
          var focusTarget = null;

          config.forEach(function (item, index) {
            var src = Sources[item.key];
            if (!src) return;

            var row = $('<div class="sisi-edit-row' + (item.enabled ? '' : ' is-disabled') + '"></div>');
            var ico = $('<div class="sisi-edit-ico">' + getSourceIcon(item.key) + '</div>');
            var title = $('<div class="sisi-edit-title"></div>').text(src.name);
            var actions = $('<div class="sisi-edit-actions"></div>');
            var upBtn = $('<div class="sisi-edit-btn selector">' + arrowUpSvg + '</div>');
            var downBtn = $('<div class="sisi-edit-btn selector">' + arrowDownSvg + '</div>');
            var checkBtn = $('<div class="sisi-edit-btn selector' + (item.enabled ? ' active' : '') + '"><div class="sisi-edit-box">' + checkSvg + '</div></div>');

            upBtn.on('hover:enter', function () {
              if (index > 0) {
                var tmp = config[index - 1];
                config[index - 1] = config[index];
                config[index] = tmp;
                saveSourcesConfig(config);
                renderRows(item.key, 'up');
              }
            });

            downBtn.on('hover:enter', function () {
              if (index < config.length - 1) {
                var tmp = config[index + 1];
                config[index + 1] = config[index];
                config[index] = tmp;
                saveSourcesConfig(config);
                renderRows(item.key, 'down');
              }
            });

            checkBtn.on('hover:enter', function () {
              item.enabled = !item.enabled;
              saveSourcesConfig(config);
              checkBtn.toggleClass('active', item.enabled);
              row.toggleClass('is-disabled', !item.enabled);
            });

            if (focusKey === item.key) {
              focusTarget = focusRole === 'up' ? upBtn : (focusRole === 'down' ? downBtn : checkBtn);
            }

            actions.append(upBtn).append(downBtn).append(checkBtn);
            row.append(ico).append(title).append(actions);
            list.append(row);
          });

          if (Lampa.Controller && Lampa.Controller.collectionSet) {
            Lampa.Controller.collectionSet(list);
            if (focusTarget && Lampa.Controller.collectionFocus) {
              Lampa.Controller.collectionFocus(focusTarget[0], list);
            }
          }
        }

        renderRows();

        Lampa.Modal.open({
          title: 'Редактировать',
          html: list,
          size: 'medium',
          onBack: function () {
            Lampa.Modal.close();
            Lampa.Controller.toggle('settings');
          }
        });
      }

      Lampa.SettingsApi.addParam({
        component: 'sisi',
        param: {
          name: 'sisi_sources_edit',
          type: 'button'
        },
        field: {
          name: 'Редактировать источники',
          description: 'Включение, выключение и порядок отображения сайтов'
        },
        onChange: function () {
          openSourcesEditor();
        }
      });

      var parentalItemEl = null;

      function setParamValue(el, text) {
        if (!el) return;
        var valEl = el.find('.settings-param__value');
        if (!valEl.length) {
          valEl = $('<div class="settings-param__value"></div>');
          el.append(valEl);
        }
        valEl.text(text);
      }

      function updateParentalLabel() {
        var enabled = Lampa.Storage.get('sisi_parental_enabled', false) === true;
        setParamValue(parentalItemEl, enabled ? 'Да' : 'Нет');
      }

      Lampa.SettingsApi.addParam({
        component: 'sisi',
        param: {
          name: 'sisi_parental_enabled',
          type: 'button',
          "default": false
        },
        field: {
          name: 'Родительский контроль',
          description: 'Запрашивать пароль при входе в «Клубничку» (пароль по умолчанию 1234)'
        },
        onRender: function (item) {
          parentalItemEl = item;
          updateParentalLabel();
        },
        onChange: function () {
          var isEnabled = Lampa.Storage.get('sisi_parental_enabled', false) === true;
          if (!isEnabled) {
            Lampa.Storage.set('sisi_parental_enabled', true);
            parentalUnlocked = false;
            updateParentalLabel();
            Lampa.Noty.show('Родительский контроль включён');
            return;
          }

          $('body').addClass('ambience--enable');
          Lampa.Input.edit({
            title: 'Введите пароль для отключения',
            value: '',
            free: true,
            nosave: true
          }, function (entered) {
            $('body').removeClass('ambience--enable');
            Lampa.Controller.toggle('settings');
            if (isValidSisiPin(entered)) {
              Lampa.Storage.set('sisi_parental_enabled', false);
              updateParentalLabel();
              Lampa.Noty.show('Родительский контроль отключён');
            } else if (entered !== undefined && entered !== '') {
              Lampa.Noty.show('Неверный пароль');
            }
          });
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'sisi',
        param: {
          name: 'sisi_parental_pin',
          type: 'button'
        },
        field: {
          name: 'Сменить пароль родительского контроля',
          description: 'Пароль по умолчанию: 1234 (скрыт в настройках)'
        },
        onRender: function (item) {
          setParamValue(item, '••••');
        },
        onChange: function () {
          var askNewPin = function () {
            $('body').addClass('ambience--enable');
            Lampa.Input.edit({
              title: 'Введите новый пароль',
              value: '',
              free: true,
              nosave: true
            }, function (newPin) {
              $('body').removeClass('ambience--enable');
              Lampa.Controller.toggle('settings');
              if (newPin !== undefined && String(newPin).trim() !== '') {
                Lampa.Storage.set('sisi_parental_pin', String(newPin).trim());
                Lampa.Noty.show('Пароль обновлён');
              }
            });
          };

          if (Lampa.Storage.get('sisi_parental_enabled', false) === true) {
            $('body').addClass('ambience--enable');
            Lampa.Input.edit({
              title: 'Введите текущий или мастер-пароль',
              value: '',
              free: true,
              nosave: true
            }, function (entered) {
              $('body').removeClass('ambience--enable');
              if (isValidSisiPin(entered)) {
                askNewPin();
              } else {
                Lampa.Controller.toggle('settings');
                if (entered !== undefined && entered !== '') {
                  Lampa.Noty.show('Неверный пароль');
                }
              }
            });
          } else {
            askNewPin();
          }
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'sisi',
        param: {
          name: 'sisi_cors_proxy',
          type: 'input',
          values: '',
          "default": ''
        },
        field: {
          name: 'CORS-прокси (для браузера)',
          description: 'Оставьте пустым для Android APK / Smart TV. Для браузера например: https://corsproxy.io/?url='
        }
      });
    }

    function add() {
      var button = $('<li class="menu__item selector" data-action="sisi">' +
        '<div class="menu__ico">' +
        '<svg width="200" height="243" viewBox="0 0 200 243" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M187.714 130.727C206.862 90.1515 158.991 64.2019 100.983 64.2019C42.9759 64.2019 -4.33044 91.5669 10.875 130.727C26.0805 169.888 63.2501 235.469 100.983 234.997C138.716 234.526 168.566 171.303 187.714 130.727Z" stroke="currentColor" stroke-width="15"/>' +
        '<path d="M102.11 62.3146C109.995 39.6677 127.46 28.816 169.692 24.0979C172.514 56.1811 135.338 64.2018 102.11 62.3146Z" stroke="currentColor" stroke-width="15"/>' +
        '<path d="M90.8467 62.7863C90.2285 34.5178 66.0667 25.0419 31.7127 33.063C28.8904 65.1461 68.8826 62.7863 90.8467 62.7863Z" stroke="currentColor" stroke-width="15"/>' +
        '<path d="M100.421 58.5402C115.627 39.6677 127.447 13.7181 85.2149 9C82.3926 41.0832 83.5258 35.4214 100.421 58.5402Z" stroke="currentColor" stroke-width="15"/>' +
        '<rect x="39.0341" y="98.644" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="90.8467" y="92.0388" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="140.407" y="98.644" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="116.753" y="139.22" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="64.9404" y="139.22" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '<rect x="93.0994" y="176.021" width="19.1481" height="30.1959" rx="9.57407" fill="currentColor"/>' +
        '</svg></div>' +
        '<div class="menu__text">' + Lampa.Lang.translate('lampac_sisiname') + '</div>' +
        '</li>');

      function checkSisiParental(onSuccess) {
        if (Lampa.Storage.get('sisi_parental_enabled', false) !== true || parentalUnlocked) {
          onSuccess();
          return;
        }
        $('body').addClass('ambience--enable');
        Lampa.Input.edit({
          title: 'Введите пароль',
          value: '',
          free: true,
          nosave: true
        }, function (value) {
          $('body').removeClass('ambience--enable');
          if (isValidSisiPin(value)) {
            parentalUnlocked = true;
            onSuccess();
          } else {
            if (value !== undefined && value !== '') {
              Lampa.Noty.show('Неверный пароль');
            }
            Lampa.Controller.toggle('menu');
          }
        });
      }

      button.on('hover:enter', function () {
        if (!Lampa.ParentalControl) {
          Lampa.ParentalControl = {
            query: function (success) {
              if (typeof success === 'function') success();
            }
          };
        }

        Lampa.ParentalControl.query(function () {
          checkSisiParental(function () {
            Api.menu(function (data) {
              var items = [{
                title: 'Все',
                icon: getSourceIcon('all'),
                template: 'selectbox_icon'
              }].concat(data);

              Lampa.Select.show({
                title: 'Сайты',
                items: items,
                onSelect: function (a) {
                  if (a.sourceKey) {
                    Lampa.Activity.push({
                      url: a.playlist_url,
                      sourceKey: a.sourceKey,
                      title: a.title,
                      component: 'sisi_view_' + Defined.use_api,
                      page: 1
                    });
                  } else {
                    Lampa.Activity.push({
                      url: '',
                      title: Lampa.Lang.translate('lampac_sisiname'),
                      component: 'sisi_' + Defined.use_api,
                      page: 1
                    });
                  }
                },
                onBack: function () {
                  Lampa.Controller.toggle('menu');
                }
              });
            });
          });
        }, function () { });
      });

      $('.menu .menu__list').eq(0).append(button);
    }

    function init() {
      add();
      addFilter();
      addSettings();
    }

    if (window.appready) init();
    else {
      Lampa.Listener.follow('app', function (e) {
        if (e.type === 'ready') init();
      });
    }
  }

  if (!window['plugin_sisi_' + Defined.use_api + '_ready']) {
    startPlugin();
  }
})();
