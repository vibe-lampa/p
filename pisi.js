(function () {
  'use strict';

  // Логи выключены по умолчанию. Включить: Lampa.Storage.set('pisi_debug', true)
  function __pisiLog() {
    try {
      if (Lampa.Storage.get('pisi_debug', false) === true && window.console) console.log.apply(console, arguments);
    } catch (e) { }
  }

  var Defined = {
    use_api: 'direct',
    version: '1.0.0'
  };

  Lampa.Lang.add({
    pisi_name: {
      ru: 'Клубничка 18+',
      en: 'Strawberry 18+',
      uk: 'Полуничка 18+',
      zh: '草莓 18+'
    }
  });

  var PLUGIN_ICON = '<svg class="pisi-logo" width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">' +
    '<path fill="white" fill-rule="evenodd" d="' +
    'M87.2 185.6C81 185.3 59.1 183.8 53.2 183.3C40.4 182 31.2 177.7 22.6 168.9C11.4 157.5 6.5 144.4 8.3 130.6C9.4 122.8 11.3 118.3 19.8 103.4C23.7 96.6 26.4 91.9 29.2 86.8C40.4 66.2 49.3 54.7 61 45.3C72.2 36.4 85.7 30.7 99.2 29.3C101.3 29 108.1 29.1 109.9 29.4C110.5 29.5 111 29.5 111.1 29.5C111.2 29.4 111 28.3 110.6 27C109.5 22.5 109.1 17.8 109.8 16.6C111 14.1 113.8 13.6 115.7 15.4C116 15.7 117.1 17.1 ' +
    '118.2 18.4C124 25.2 128.5 28.4 137.7 32.3C139.2 32.9 140.9 33.7 141.5 34L142.6 34.6L142.9 34.2C143.1 34 143.8 33.1 144.5 32.2C146.8 29 150.3 26 153.5 24.3C159.3 21.4 165.6 21.3 166.4 24.3C166.7 25.3 166.4 26 164.6 28.2C160.7 33.3 158.9 38.3 158.6 44.8C158.4 50 159.7 54.9 162.7 59.8C163.4 61.1 163.6 61.2 164.1 60.4C166.9 54.9 170.8 50.5 176.2 46.9C182.8 42.5 189.9 40.8 191.5 43.2C192.4 44.6 192.3 4' +
    '6.3 191.2 47.3C190.7 47.9 190.2 48.1 188.3 48.7C180.2 51.2 173.6 56.7 170 64C168.5 67 168.5 66.8 169.3 67.8C171.5 70.4 173.6 74.8 174.9 79.4C175.6 81.8 175.7 82.2 177.1 88.7C178.8 96.3 179.7 99.2 182.2 103.8C186.5 112.1 187.9 116.9 187.9 123.2C187.9 128.8 186.3 135.4 184.4 137.6C183.1 139.1 180.8 139 179.8 137.4C179.6 137.1 179.4 136.1 179.2 135.1C178.8 132.6 178.2 130.7 177.3 128.8C176 126.2 175.' +
    '2 125.5 174.9 126.9C173.7 133.4 168.7 143.8 163.2 151.4C152.6 166.2 140 176.2 126.5 180.9C115 184.9 103.1 186.4 87.2 185.6ZM103.9 179.1C113.6 178.4 121.1 176.6 129 172.9C145.3 165.3 161.9 145.7 167.8 127.2C169.1 122.9 169.6 120.2 169.1 119.9C168.5 119.4 168.2 119.6 167.2 121C163 127.1 152.9 133.8 150.2 132.4C148.6 131.6 148.6 130.7 150.1 126.6C152.4 120.5 152.9 117.3 152.3 111.7C151.7 106.2 151.5 ' +
    '103.7 151.5 100.1C151.5 95.9 151.7 96.1 149.4 97.2C144.2 99.6 139.8 100.5 130.7 100.9C123.7 101.2 123.7 101.2 123 100.7C121.4 99.7 121.4 98.6 123 95.3C123.7 93.9 124.7 91.6 125.2 90.1C127.3 84.1 128.5 81.5 130.5 78.7C131.9 76.9 134.3 74.4 136.1 73C137 72.4 137.6 71.8 137.6 71.6C137.6 71.2 134.4 68.8 132.2 67.5C126 63.9 118 61.4 110.5 60.6C108.6 60.4 108.2 60.3 107.6 59.9C105.8 58.7 106.1 56.5 108.' +
    '5 54.5C111.5 51.9 116.6 49.4 120.6 48.4C122.4 47.9 122.4 47.8 121.3 46.6C119.2 44.3 116.9 41.2 115.1 38L114.5 36.8L112.9 36.5C97.7 32.9 79.2 38.6 63.5 51.7C54.6 59.2 44.7 72.2 37.2 86.5C32 96.3 31.1 97.8 27 104.6C22.2 112.4 19.1 118.3 17.2 123.2C14.3 130.4 14 138.6 16.1 146.2C20.2 160.2 34.3 173.2 48.5 176.1C51.2 176.7 56.3 177.1 68.4 177.9C71.2 178.1 73.9 178.3 74.3 178.4C76.1 178.6 84.3 179.1 91' +
    '.4 179.4C93.6 179.5 101.3 179.3 103.9 179.1ZM90.2 171.7C86.8 170.1 87.9 165.1 91.6 165.1C93.3 165.1 94.3 165.6 95 166.8C96.6 170 93.3 173.3 90.2 171.7ZM128.8 167.8C127.6 167 127.1 166 127.2 164.6C127.4 160.1 134.4 160.3 134.4 164.8C134.4 167.7 131.2 169.4 128.8 167.8ZM54.2 167.5C50.7 165.9 51.8 160.8 55.7 160.8C57.4 160.8 58.7 161.7 59.2 163.4C60 166.2 57 168.7 54.2 167.5ZM74.3 158.4C72.9 157.5 72' +
    '.4 156.3 72.7 154.7C73.1 152.3 75.8 151.2 78.1 152.4C79.6 153.1 80.3 155.5 79.4 157.1C78.5 158.8 76 159.5 74.3 158.4ZM111.7 158.5C109.2 158 108 155.2 109.4 153.1C111 150.8 114.5 151 115.7 153.5C117 156.2 114.6 159.2 111.7 158.5ZM32.3 157.4C28.5 155.4 30.8 149.7 35 150.9C37.2 151.5 38.1 153.4 37.4 155.5C36.7 157.5 34.3 158.4 32.3 157.4ZM142 147.7C138.6 145.8 140.1 140.9 144 141.1C148.7 141.4 148.4 ' +
    '148.1 143.7 148.1C143 148.1 142.5 148 142 147.7ZM43.1 143.6C38.9 141.8 40.9 135.7 45.3 136.8C48.5 137.6 49 141.9 46 143.4C45 143.9 43.9 143.9 43.1 143.6ZM90.1 142C80.8 140.5 75.2 135.1 75.2 127.6C75.2 122.7 77.4 118.9 81.5 116.5C82.9 115.7 82.9 115.7 81.1 114.4C75.7 110.3 75.8 102 81.3 97.3C88.2 91.4 102.5 91.7 108.2 97.7C112.7 102.4 112.1 111 107 114.5C105.7 115.3 105.8 115.4 107.3 116.2C110.4 11' +
    '7.8 112.3 120.2 113.2 123.6C113.7 125.2 113.7 129.2 113.2 130.9C111.7 136.4 107.2 140.3 100.3 141.8C98.1 142.2 92.4 142.4 90.1 142ZM61.6 141.7C60.1 141.4 58.3 140.1 57.7 139C56.9 137.7 56.9 137 57 125.9C57.2 114.8 57.3 110.6 57.2 110.2C57.2 109.9 56.8 110 54.5 111.2C51.7 112.8 50.7 113.1 49.2 113.1C46.3 113.1 44.4 111.1 44.2 107.9C44.1 104.7 45.1 103.4 49.2 101.2C50.7 100.5 53.8 98.8 56.2 97.5C62.' +
    '6 94 62.8 94 64.2 93.7C67.8 93.2 70.7 94.7 71.6 97.5L72 98.6L71.9 111.9C71.6 138.7 71.7 137.6 69.9 139.6C68.1 141.5 64.6 142.4 61.6 141.7ZM131.4 137C130.5 136.8 130 136.5 129.1 135.7C128 134.6 127.9 134 127.9 129.8L127.9 126.3L124.1 126.3C121.2 126.3 120.2 126.3 119.6 126.1C116 124.8 115.7 119.8 119.1 117.8C119.9 117.3 119.9 117.3 123.8 117.2C126 117.2 127.8 117.1 127.8 117.1C127.8 117.1 127.9 115' +
    '.6 127.9 113.8C127.9 110.4 128 109.8 128.8 108.8C130.1 107 134 106.8 135.7 108.4C136.7 109.3 136.8 110 136.8 113.7L136.8 117L137.3 117.1C137.6 117.2 139.2 117.2 140.8 117.2C144.2 117.2 144.8 117.4 145.9 118.4C147.7 120.1 147.7 123.3 146 125C144.9 126.1 143.9 126.3 140 126.3L136.8 126.3L136.8 130C136.8 134.1 136.7 134.7 135.6 135.8C134.7 136.7 132.9 137.2 131.4 137ZM97.5 130.9C99.5 130 100.4 128.7 ' +
    '100.6 126.8C100.7 124.4 99.6 122.5 97.5 121.7C93.2 120.2 88.8 122.6 88.8 126.5C88.8 128.8 90.1 130.5 92.5 131.2C93.6 131.6 96.4 131.5 97.5 130.9ZM181.4 120.6C180.9 116.9 179.9 114.1 176.1 106.5C172.4 99.1 171.6 96.7 170.1 88.8C169.8 86.9 169.4 85.3 169.4 85.2C169.2 85 169 85 168.2 85.4C165.3 86.7 162.1 87 159 86.4C155.3 85.8 151.9 83.1 150.3 79.6C147.6 74.1 150.1 66.7 155.7 63.5C156.3 63.1 156.8 6' +
    '2.7 156.8 62.6C156.8 62.5 156.2 61.4 155.5 60.2C152.8 55.6 151.7 51.6 151.7 46.3C151.7 41.9 152.2 38.4 153.4 35C154.2 32.8 154.2 32.5 153.8 32.5C153.1 32.5 149.5 36.3 148.3 38.3C147.7 39.2 146.9 40.4 146.6 40.9C145.4 42.8 143.6 43 141.2 41.3C139.9 40.4 136.9 38.9 133.8 37.6C128.4 35.3 124.3 33 121.3 30.7C118.5 28.6 118.4 28.8 120.1 32.9C122.7 39.1 127.6 44.7 132.6 47.4C133.2 47.7 133.9 48.1 134.1 ' +
    '48.3C135 49 135.2 50.9 134.5 51.9C133.7 53.1 133.4 53.2 130.5 53.3C127.2 53.5 125 53.8 122.3 54.5C118.6 55.4 118.7 55.5 123 56.7C129 58.3 135.9 61.7 140.4 65.3C142.5 66.9 145.5 70.1 146 71.2C146.8 72.9 146.3 74.2 144.7 75.2C137.4 79.6 134.8 82.8 131.7 91.4C131.2 92.8 130.8 94 130.8 94.2C130.8 94.8 137.9 94.2 141.4 93.3C144.4 92.6 149.4 90.3 152.3 88.3C154.7 86.8 154.8 86.7 155.9 86.7C157.9 86.7 15' +
    '8.9 88.2 158.6 90.8C158 95.1 158.1 103.9 158.7 108.8C159.1 112 159.1 116.6 158.7 118.7C158.3 120.8 158.3 121 158.7 120.9C159.7 120.6 162.5 117 163.9 114C165.1 111.5 165.6 111.1 167.2 111C168.4 111 168.7 111.2 170.9 112.8C175.2 116 178.3 118.9 180.3 121.6C181.6 123.4 181.8 123.2 181.4 120.6ZM30.1 121.5C29.3 121.3 28.1 120.2 27.8 119.5C27.4 118.5 27.5 116.9 28 116.1C29.1 114.7 29.8 114.3 31.2 114.3C' +
    '32.9 114.3 34.1 115.2 34.7 116.9C35.6 119.6 32.9 122.3 30.1 121.5ZM96.3 110.4C96.6 110.3 97.3 110 97.9 109.7C100.3 108.2 100.6 104.4 98.3 102.8C96.3 101.4 92.9 101.5 91.1 103C87.2 106.5 90.9 111.8 96.3 110.4ZM49.7 88C47.6 86.9 47 84.4 48.5 82.6C50.4 80.1 54.5 81.2 54.9 84.3C55.3 87.2 52.2 89.4 49.7 88ZM164 80.1C165.1 79.8 165.7 79.5 166.6 78.9C167.5 78.4 167.5 77.9 166.9 76.5C166.2 75 166.1 75 165' +
    '.6 75.5C164.4 76.6 162.8 76.8 161.7 76C160.4 75.2 160.2 74 160.8 70.7C161 69.6 161.1 68.7 161.1 68.7C161.1 68.1 158.8 69.1 157.7 70.1C156.6 71.2 155.7 73.5 155.9 75.1C156.3 78.8 160.3 81.3 164 80.1ZM113.5 79.8C111 78.4 110.6 75.5 112.7 73.6C113.4 73 114.2 72.8 115.4 72.9C119.2 73.1 120 78.2 116.6 79.7C115.8 80.1 114.2 80.1 113.5 79.8ZM89.9 74.7C89.2 74.5 87.9 73.4 87.6 72.7C87.2 71.8 87.4 69.9 88 ' +
    '69.2C89.3 67.4 91.9 67.1 93.5 68.6C94.9 69.8 95 72.3 93.7 73.6C92.8 74.6 91.2 75 89.9 74.7ZM65.1 67.7C63.6 67 63.1 66.1 63.1 64.4C63.1 62.9 63.6 62.1 64.9 61.3C65.7 60.8 67.6 60.8 68.5 61.2C70.6 62.3 71.1 65.3 69.3 67.1C68.1 68.3 66.6 68.5 65.1 67.7ZM90.4 53.1C87.6 52.3 86.8 48.7 89 46.8C92 44.2 96.4 47.5 94.8 51.1C94.1 52.7 92 53.6 90.4 53.1Z' +
    '"/></svg>';

  // Инверсия логотипа: белый -> чёрный, когда пункт меню / настроек в фокусе
  (function () {
    if (typeof document === 'undefined' || document.getElementById('pisi-logo-style')) return;
    var st = document.createElement('style');
    st.id = 'pisi-logo-style';
    st.textContent =
      '.menu__item.focus .pisi-logo path,' +
      '.menu__item.hover .pisi-logo path,' +
      '.menu__item:hover .pisi-logo path,' +
      '.settings-folder.focus .pisi-logo path,' +
      '.settings-folder.hover .pisi-logo path,' +
      '.settings-folder:hover .pisi-logo path { fill: #000 !important; }' +
      // любые белые иконки в пункте настроек (в т.ч. от других плагинов) -> чёрные в фокусе
      '.settings-folder.focus .settings-folder__icon svg [fill="#fff"],' +
      '.settings-folder.focus .settings-folder__icon svg [fill="#ffffff"],' +
      '.settings-folder.focus .settings-folder__icon svg [fill="white"],' +
      '.settings-folder.focus .settings-folder__icon svg [fill="currentColor"],' +
      '.settings-folder.hover .settings-folder__icon svg [fill="#fff"],' +
      '.settings-folder.hover .settings-folder__icon svg [fill="white"],' +
      '.settings-folder.hover .settings-folder__icon svg [fill="currentColor"] { fill: #000 !important; }' +
      '.settings-folder.focus .settings-folder__icon svg [stroke="#fff"],' +
      '.settings-folder.focus .settings-folder__icon svg [stroke="#ffffff"],' +
      '.settings-folder.focus .settings-folder__icon svg [stroke="white"],' +
      '.settings-folder.focus .settings-folder__icon svg [stroke="currentColor"],' +
      '.settings-folder.hover .settings-folder__icon svg [stroke="#fff"],' +
      '.settings-folder.hover .settings-folder__icon svg [stroke="white"],' +
      '.settings-folder.hover .settings-folder__icon svg [stroke="currentColor"] { stroke: #000 !important; }';
    (document.head || document.documentElement).appendChild(st);
  })();

  // Иконки в настройках: чернеют ровно тогда, когда у пункта чернеет текст
  // (определяем по реальному computed color, а не по имени класса) - работает для любых плагинов
  (function () {
    if (window.__pisi_settings_icon_fix || typeof document === 'undefined') return;
    window.__pisi_settings_icon_fix = true;

    var st = document.createElement('style');
    st.textContent = '.settings-folder.pisi-ico-dark .settings-folder__icon { filter: brightness(0) !important; }';
    (document.head || document.documentElement).appendChild(st);

    var queued = false;
    function isDark(color) {
      var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(color || '');
      if (!m) return false;
      return (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) < 100;
    }
    function sync() {
      queued = false;
      var items = document.querySelectorAll('.settings-folder');
      for (var i = 0; i < items.length; i++) {
        var name = items[i].querySelector('.settings-folder__name') || items[i];
        var dark = isDark(window.getComputedStyle(name).color);
        if (dark !== items[i].classList.contains('pisi-ico-dark')) items[i].classList.toggle('pisi-ico-dark', dark);
      }
    }
    function queue() {
      if (queued) return;
      queued = true;
      (window.requestAnimationFrame || setTimeout)(sync);
    }
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var t = list[i].target;
        if (t.classList && (t.classList.contains('settings-folder') || t.closest && t.closest('.settings-folder'))) return queue();
      }
    }).observe(document.body || document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    document.addEventListener('transitionend', queue, true);
    queue();
  })();

  var network = new Lampa.Reguest();
  var preview_timer, preview_video, preview_target;
  var parentalUnlocked = false;

  function isValidSisiPin(entered) {
    if (entered === undefined || entered === null) return false;
    var val = String(entered).trim();
    if (!val) return false;
    var savedPin = String(Lampa.Storage.get('pisi_parental_pin', '1234') || '1234').trim();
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


  // ===== Видео-превью из HTML списков =====
  // Сайты в карточке отдают и картинку, и мини-видео (data-preview, data-mediabook, data-trailer и т.п.).
  // Имя атрибута у всех разное, поэтому после загрузки списка ищем в карточке любую ссылку на mp4/webm.
  var htmlLog = [];
  var VIDEO_RE = /(?:https?:)?\/\/[^\s"'<>,()]+?\.(?:mp4|webm)(?![a-z0-9])(?:\?[^\s"'<>,()]*)?|\/[^\s"'<>,()\/][^\s"'<>,()]*?\.(?:mp4|webm)(?![a-z0-9])(?:\?[^\s"'<>,()]*)?/i;

  function rememberHtml(url, html) {
    if (typeof html !== 'string' || html.length < 300 || html.indexOf('<') === -1) return;
    htmlLog.push({ url: url, html: html });
    if (htmlLog.length > 8) htmlLog.shift();
  }

  function hrefKey(h) {
    if (!h) return '';
    h = String(h).replace(/#.*$/, '').replace(/^(https?:)?\/\/[^\/]+/i, '');
    if (h.charAt(0) !== '/') return '';
    return h.replace(/\/+$/, '');
  }

  function absUrl(u, base) {
    u = String(u).replace(/&amp;/g, '&');
    if (/^https?:\/\//i.test(u)) return u;
    if (u.indexOf('//') === 0) return 'https:' + u;
    var m = /^(https?:\/\/[^\/]+)/i.exec(base || '');
    if (u.charAt(0) === '/' && m) return m[1] + u;
    return u;
  }

  function findVideoInCard(container, base) {
    var nodes = [container];
    var all = container.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) nodes.push(all[i]);
    var first = '', best = '';
    for (var n = 0; n < nodes.length; n++) {
      var attrs = nodes[n].attributes;
      if (!attrs) continue;
      for (var a = 0; a < attrs.length; a++) {
        var val = attrs[a].value;
        if (!val || val.length > 2000) continue;
        val = val.replace(/\\\//g, '/');
        var m = VIDEO_RE.exec(val);
        if (!m) continue;
        var url = absUrl(m[0], base);
        if (!first) first = url;
        if (!best && /preview|trailer|mediabook|hover|teaser|clip/i.test(attrs[a].name + ' ' + url)) best = url;
      }
    }
    return best || first;
  }

  function enrichPreviews(list) {
    if (!list || !list.length || !htmlLog.length) return;
    var keys = {}, need = [];
    list.forEach(function (m) {
      var k = m && m.video ? hrefKey(m.video) : '';
      if (!k) return;
      keys[k] = true;
      if (!isVideoUrl(m.preview)) need.push({ item: m, key: k });
    });
    if (!need.length) return;

    for (var e = htmlLog.length - 1; e >= 0 && need.length; e--) {
      var entry = htmlLog[e];
      // быстрый отсев: в этом HTML вообще нет ссылок наших карточек
      var hit = false;
      for (var q = 0; q < need.length && q < 4; q++) {
        if (entry.html.indexOf(need[q].key) !== -1) { hit = true; break; }
      }
      if (!hit) continue;

      var doc;
      try { doc = new DOMParser().parseFromString(entry.html, 'text/html'); } catch (err) { continue; }
      var anchors = doc.querySelectorAll('a[href]');
      var index = {};
      for (var i = 0; i < anchors.length; i++) {
        var k = hrefKey(anchors[i].getAttribute('href'));
        if (k && keys[k] && !index[k]) index[k] = anchors[i];
      }

      for (var j = need.length - 1; j >= 0; j--) {
        var a = index[need[j].key];
        if (!a) continue;
        // карточка = самый большой предок, внутри которого нет ссылок на другие видео
        var el = a;
        while (el.parentElement && el.parentElement !== doc.body) {
          var par = el.parentElement, other = false;
          var links = par.querySelectorAll('a[href]');
          for (var l = 0; l < links.length; l++) {
            var lk = hrefKey(links[l].getAttribute('href'));
            if (lk && lk !== need[j].key && keys[lk]) { other = true; break; }
          }
          if (other) break;
          el = par;
        }
        var found = findVideoInCard(el, entry.url);
        if (found) need[j].item.preview = found;
        need.splice(j, 1);
      }
    }
  }


  // Проверка ссылки на видео нативным запросом с телефона (тот же IP, что и у плеера): отдаёт ли CDN файл.
  // Отказ (403/404/410) считаем только при явном коде в ответе, любые другие сбои проверки - не повод блокировать ссылку
  function probeMedia(url, done, referer) {
    var finished = false;
    var finish = function (ok) { if (!finished) { finished = true; done(ok); } };
    try {
      var req = new Lampa.Reguest();
      setTimeout(function () { finish(true); }, 7000);
      req.native(url, function () { finish(true); }, function (e) {
        var t = '';
        try { t = String((e && (e.status || e.statusText || e.responseText || e.message || e.error)) || '') + ' ' + JSON.stringify(e); } catch (x) { }
        finish(!/\b(403|404|410)\b/.test(t));
      }, false, { dataType: 'text', timeout: 7000, headers: referer ? { 'Range': 'bytes=0-1', 'Referer': referer } : { 'Range': 'bytes=0-1' } });
    } catch (err) {
      finish(true);
    }
  }

  // Для HLS мало открыть master.m3u8: CDN нередко отдаёт плейлисты, а первый же сегмент отвечает 410 (ссылка без рабочей подписи).
  // Поэтому проверяем master -> media-плейлист -> первый сегмент
  function probeHls(url, done, referer) {
    var abs = function (rel, base) { try { return new URL(rel, base).href; } catch (e) { return ''; } };
    var dead = function (e) {
      var t = '';
      try { t = String((e && (e.status || e.statusText || e.responseText || e.message || e.error)) || '') + ' ' + JSON.stringify(e); } catch (x) { }
      return /\b(403|404|410)\b/.test(t);
    };
    var firstUri = function (txt) {
      var lines = String(txt || '').split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var l = lines[i].trim();
        if (l && l.charAt(0) !== '#') return l;
      }
      return '';
    };
    var mapUri = function (txt) {
      var m = /#EXT-X-MAP:[^\n]*URI="([^"]+)"/.exec(String(txt || ''));
      return m ? m[1] : '';
    };
    var checkSegment = function (pl, base) {
      var seg = mapUri(pl) || firstUri(pl);
      var segUrl = seg ? abs(seg, base) : '';
      if (!segUrl) { done(true); return; }
      probeMedia(segUrl, done, referer);
    };
    var hdr = referer ? { 'Referer': referer } : undefined;
    fetchText(url, function (master) {
      if (!/#EXT-X-STREAM-INF/.test(master || '')) { checkSegment(master, url); return; }
      var vurl = abs(firstUri(master), url);
      if (!vurl) { done(true); return; }
      fetchText(vurl, function (pl) { checkSegment(pl, vurl); }, function (e) { done(!dead(e)); }, hdr);
    }, function (e) { done(!dead(e)); }, hdr);
  }

  var CORS_PROXY = 'https://pisi.lampasochka.workers.dev/?url=';
  // Свой прокси только для xHamster (см. proxy.js). Формат: 'https://адрес/?url='. Пусто - используется воркер выше
  var XH_PROXY = 'https://proxy.ethiodeploy.app/?url=';

  // Превью Pornhub/Redtube: CDN (phncdn/rdtcdn) отдаёт 403 без Referer, а <img> его не шлёт.
  // Гоним картинку через ethio-прокси, он подставляет Referer сайта. Параметр ref обязан стоять ПЕРЕД url= (url= забирает всё до конца строки)
  function cdnImgProxy(url) {
    url = String(url || '');
    if (url.indexOf('//') === 0) url = 'https:' + url;
    if (url.indexOf('https://') !== 0 || !XH_PROXY) return url;
    var ref = /(^|\.)phncdn\.com\//.test(url.replace(/^https:\/\//, '')) ? 'https://rt.pornhub.com/' :
      /(^|\.)rdtcdn\.com\//.test(url.replace(/^https:\/\//, '')) ? 'https://www.redtube.com/' : '';
    if (!ref) return url;
    return XH_PROXY.replace('?url=', '?ref=' + encodeURIComponent(ref) + '&url=') + encodeURIComponent(url);
  }

  // Безопасный GET запрос через Lampa.Reguest.native с поддержкой опционального CORS-прокси
  function fetchText(url, success, error, customHeaders) {
    var targetUrl = url;
    if (Lampa.Storage.get('pisi_cors_proxy', false) === true) {
      targetUrl = CORS_PROXY + encodeURIComponent(url);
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

    // Cloudflare шлёт 103 Early Hints: нативный запрос Lampa принимает его за итоговый ответ и падает.
    // Ошибка детерминированная (повторы и смена адреса не помогают), поэтому один раз идём через прокси
    var is103 = function (e) {
      var t = '';
      try { t = String((e && (e.responseText || e.statusText || e.message || e.error)) || '') + ' ' + JSON.stringify(e); } catch (x) { }
      return /Invalid response from server:?\s*103|\b103\b/.test(t);
    };
    var proxyUsed = Lampa.Storage.get('pisi_cors_proxy', false) === true;
    // Redtube и Pornhub (с CDN phncdn) подписывают превью и ссылки под IP запросившего: через воркер они приходят «чужими» и телефон их не открывает,
    // поэтому для него только прямые запросы
    var directOnly = /(^|\.)(redtube|pornhub|phncdn)\.com(\/|$)/i.test(String(url).replace(/^https?:\/\//i, ''));
    var canFallback = !proxyUsed && !directOnly && Lampa.Storage.get('pisi_proxy_fallback', true) !== false;

    // На webOS/Tizen/в браузере прямой запрос к Pornhub/Redtube режется CORS, список не грузится вообще.
    // Там страницу берём через ethio-прокси; на Android остаётся прямой запрос (ссылки на видео подписаны под IP телефона).
    // Заголовки, которые WebView выставить не может (Cookie и т.п.), едут с префиксом x-proxy-
    if (directOnly && !proxyUsed && XH_PROXY && !xhIsAndroid()) {
      targetUrl = XH_PROXY + encodeURIComponent(url);
      var pxHeaders = { 'X-Retry': '2' };
      var srcH = customHeaders || {};
      for (var hk in srcH) {
        var lk = hk.toLowerCase();
        pxHeaders[(lk === 'accept' || lk === 'accept-language') ? hk : 'x-proxy-' + lk] = srcH[hk];
      }
      headers = pxHeaders;
      customHeaders = pxHeaders;
    }

    // 4-й аргумент - data (false для GET), 5-й аргумент - params
    var doRequest = function (attempt, target, viaFallback) {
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
      req.native(target, function (res) {
        if (typeof res === 'object' && res !== null) {
          try {
            res = JSON.stringify(res);
          } catch (e) { }
        }
        if ((!res || res === '') && attempt < 2) {
          setTimeout(function () { doRequest(attempt + 1, target, viaFallback); }, 500);
          return;
        }
        rememberHtml(url, res || '');
        success(res || '');
      }, function (e) {
        if (!viaFallback && canFallback && is103(e)) {
          doRequest(0, CORS_PROXY + encodeURIComponent(url), true);
        } else if (attempt < 2 && !(viaFallback && is103(e))) {
          setTimeout(function () { doRequest(attempt + 1, target, viaFallback); }, 500);
        } else if (!viaFallback && canFallback) {
          // прямой запрос не прошёл все попытки (например, «Нет подключения к сети» - сайт режется на уровне сети): последняя попытка через прокси
          doRequest(0, CORS_PROXY + encodeURIComponent(url), true);
        } else if (error) {
          error(e);
        }
      }, false, reqParams);
    };
    doRequest(0, targetUrl, false);
  }

  // Для сайтов, где прямой запрос всегда даёт 103 (Cloudflare Early Hints): сразу воркер, без заведомо проваленной прямой попытки.
  // На Android такая попытка ещё и открывает сайт в WebView-окне (проверка возраста/челлендж). Прямой запрос остаётся запасным
  function fetchWorkerFirst(url, success, error, customHeaders) {
    if (Lampa.Storage.get('pisi_cors_proxy', false) === true || Lampa.Storage.get('pisi_proxy_fallback', true) === false) {
      fetchText(url, success, error, customHeaders);
      return;
    }
    fetchText(CORS_PROXY + encodeURIComponent(url), success, function () {
      fetchText(url, success, error, customHeaders);
    }, customHeaders);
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
        // нет точного совпадения: берём лучшее качество не выше выбранного, иначе ближайшее выше
        var want = parseInt(preferably, 10), best = null, bestN = -1, low = null, lowN = 1e9;
        for (var q2 in qualitys) {
          var n = parseInt(q2, 10);
          if (isNaN(n)) continue;
          if (n <= want && n > bestN) { bestN = n; best = qualitys[q2]; }
          if (n > want && n < lowN) { lowN = n; low = qualitys[q2]; }
        }
        url = best || low;
      }
      if (!url) {
        var keys = Lampa.Arrays.getKeys(qualitys);
        if (keys.length) url = qualitys[keys[0]];
      }
    }
    return url;
  }

  function preferMp4() {
    return Lampa.Storage.get('pisi_prefer_mp4', true) !== false;
  }

  function saveHistory(element) {
    if (!Lampa.Storage.field('pisi_history')) return;
    try {
      var history = Lampa.Storage.get('pisi_history_list', []);
      var copy = $.extend({}, element);
      copy.history_uid = copy.history_uid || Lampa.Utils.uid(8);
      history = history.filter(function (h) {
        return h.video !== copy.video;
      });
      history.unshift(copy);
      if (history.length > 100) history = history.slice(0, 100);
      Lampa.Storage.set('pisi_history_list', history);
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

    var startPlayer = function (streamUrl, qualityMap, extra) {
      if (!streamUrl) {
        Lampa.Noty.show('Не удалось получить ссылку на видео');
        return;
      }

      saveHistory(element);
      ensureNoReferrer();

      // Встроенный плеер грузит HLS через XHR и упирается в CORS на CDN.
      // MP4 играется тегом <video> без CORS, поэтому по умолчанию берём MP4, а HLS оставляем запасным
      if (Lampa.Storage.get('pisi_prefer_mp4', true) !== false && qualityMap && Object.keys(qualityMap).length) {
        var mp4s = {}, hlss = {}, hasMp4 = false;
        for (var mk in qualityMap) {
          if (/\.m3u8/i.test(qualityMap[mk])) hlss[mk] = qualityMap[mk];
          else { mp4s[mk] = qualityMap[mk]; hasMp4 = true; }
        }
        if (hasMp4) {
          var ordered = {};
          for (var a in mp4s) ordered[a] = mp4s[a];
          for (var b in hlss) ordered[b] = hlss[b];
          qualityMap = ordered;
          // mp4 принудительно: берём лучший mp4 по выбранному качеству, что бы источник ни отдал первым
          streamUrl = qualityDefault(mp4s) || streamUrl;
        }
      }

      var video = {
        title: element.name || 'Видео',
        url: streamUrl,
        quality: qualityMap && Object.keys(qualityMap).length ? qualityMap : undefined
      };
      if (extra && extra.headers) video.headers = extra.headers;

      // Android: все источники сразу во внешний плеер (встроенный WebView-плеер часть ссылок не тянет). Остальные платформы не трогаем
      try {
        if (/^blob:/i.test(streamUrl) || (extra && extra.inner)) {
          // blob: (Stripchat через MediaSource) и источники с обязательными заголовками (xHamster) внешний плеер не потянет - только встроенный
          // 'lampa' понимают и старые, и новые сборки Lampa ('inner' - только новые)
          video.launch_player = 'lampa';
          try { if (Lampa.Player && Lampa.Player.runas) Lampa.Player.runas('lampa'); } catch (e) { }
        } else if (Lampa.Platform.is('android')) {
          video.launch_player = 'android';
        }
      } catch (e) { }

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

      Api.getVideoUrl(element, function (streamUrl, qualityMap, extra) {
        Lampa.Loading.stop();
        startPlayer(streamUrl, qualityMap, extra);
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

  // Диагностика: если превью не грузится, проверяем нативным запросом (как плеер, с телефона) ответ CDN без Referer и с Referer сайта.
  // Результат пишется в консоль Lampa строками «Pisi imgdiag ...» (всего две проверки за сессию)
  var imgDiagCount = 0;
  function diagImage(url) {
    try { if (Lampa.Storage.get('pisi_debug', false) !== true) return; } catch (e) { return; }
    if (imgDiagCount >= 4 || !/rdtcdn\.com|phncdn\.com/.test(url)) return;
    imgDiagCount++;
    var run = function (tag, headers) {
      try {
        var req = new Lampa.Reguest();
        req.native(url, function () {
          __pisiLog('Pisi imgdiag', tag, 'OK', url.slice(0, 90));
        }, function (e) {
          var st = '';
          try { st = (e && (e.status || e.statusText)) || JSON.stringify(e).slice(0, 120); } catch (x) { }
          __pisiLog('Pisi imgdiag', tag, 'ERR', st, url.slice(0, 90));
        }, false, { dataType: 'text', timeout: 8000, headers: headers });
      } catch (err) { __pisiLog('Pisi imgdiag', tag, 'EXC', String(err)); }
    };
    var acc = 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8';
    run('no-referer', { 'Accept': acc });
    if (/phncdn\.com/.test(url)) run('referer-pornhub', { 'Accept': acc, 'Referer': 'https://rt.pornhub.com/' });
    else run('referer-redtube', { 'Accept': acc, 'Referer': 'https://www.redtube.com/' });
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
          if (img._pisiRetryBound) return;
          img._pisiRetryBound = true;
          var retries = 0;
          var targetSrc = origUrl || img.getAttribute('data-src') || img.src || '';
          var retryLoad = function () {
            var cur = img._pisiTarget || targetSrc;
            if (!cur || cur.indexOf('http') !== 0) return;
            // через прокси не вышло дважды (например, ссылка привязана к IP) - пробуем исходный адрес напрямую
            if (retries >= 2 && !img._pisiDirect && element && element.picture_direct && cur !== element.picture_direct) {
              img._pisiDirect = true;
              img._pisiTarget = cur = (element.picture_direct.indexOf('//') === 0 ? 'https:' : '') + element.picture_direct;
              retries = 0;
            }
            var slowCdn = /phncdn\.com/.test(cur);
            if (retries >= (slowCdn ? 6 : 3)) { diagImage(cur); return; }
            retries++;
            var delay = (slowCdn ? 1500 : 600) * retries + Math.floor(Math.random() * 500);
            var was = cur;
            setTimeout(function () {
              if (!img) return;
              // превью успели заменить на свежее - старый адрес не возвращаем
              if ((img._pisiTarget || targetSrc) !== was) return;
              img.src = '';
              setTimeout(function () {
                if ((img._pisiTarget || targetSrc) !== was) return;
                img.src = was;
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

  function previewEnabled() {
    var v = Lampa.Storage.get('pisi_preview', true);
    return !(v === false || v === 'false');
  }

  function isVideoUrl(u) {
    return !!u && !/\.(jpe?g|png|gif|webp|avif|svg)(\?|#|$)/i.test(u);
  }

  function hidePreview() {
    clearTimeout(preview_timer);
    preview_timer = null;
    preview_target = null;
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

  function preview(target, element, delay) {
    if (!target || !element) return;
    // повторный focus/hover на той же карточке не должен сбрасывать таймер
    if (preview_target === target && (preview_timer || preview_video)) return;
    hidePreview();
    if (!element.preview || !previewEnabled() || !isVideoUrl(element.preview)) return;
    preview_target = target;

    preview_timer = setTimeout(function () {
      preview_timer = null;
      if (!previewEnabled()) return;

      var $view = $(target).find('.card__view');
      if (!$view.length) return;

      var src = String(element.preview);
      if (src.indexOf('//') === 0) src = 'https:' + src;

      var container = $view.find('.pisi-video-preview');
      if (!container.length) {
        var video = document.createElement('video');
        container = $('<div class="pisi-video-preview"></div>');
        container.css({
          position: 'absolute',
          width: '100%',
          height: '100%',
          left: '0',
          top: '0',
          overflow: 'hidden',
          borderRadius: '1em',
          pointerEvents: 'none',
          zIndex: 2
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
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        video.preload = 'auto';
        container.append(video);
        $view.append(container);

        video.addEventListener('error', function () {
          container.remove();
          if (preview_video === container) preview_video = false;
        });
        video.addEventListener('ended', function () {
          container.addClass('hide');
        });
        video.src = src;
        video.load();
      }

      preview_video = container;
      container.removeClass('hide');
      var vidEl = container.find('video')[0];
      if (vidEl) {
        try {
          var playPromise = vidEl.play();
          if (playPromise !== undefined) {
            playPromise.then(function () { }).catch(function () { });
          }
        } catch (e) { }
      }
    }, delay === undefined ? 1000 : delay);
  }

  // Превью на focus (пульт) и hover (мышь)
  function bindPreview(card, element) {
    var origFocus = card.onFocus;
    card.onFocus = function (target, data) {
      if (origFocus) origFocus.apply(this, arguments);
      preview(target, data || element);
    };
    var origHover = card.onHover;
    card.onHover = function (target, data) {
      if (origHover) origHover.apply(this, arguments);
      preview(target, data || element);
    };
  }

  // Ищет в объекте ссылку на мини-видео (mp4/webm); ключи trailer/preview в приоритете
  function pickVideoUrl(obj) {
    if (!obj || typeof obj !== 'object') return '';
    var best = '';
    Object.keys(obj).forEach(function (k) {
      var val = obj[k];
      if (typeof val !== 'string' || !/\.(mp4|webm)(\?|#|$)/i.test(val)) return;
      if (!best || /trailer|preview/i.test(k)) best = val;
    });
    return best;
  }

  // ===== Сетка карточек =====
  function getCols() {
    var n = parseInt(Lampa.Storage.get('pisi_cols', '3'), 10);
    return n >= 2 && n <= 6 ? n : 0;
  }

  // Метка источника на карточке (закладки и история): откуда видео или комната
  function addSourceBadge(card, element) {
    try {
      var src = Sources[element && element.source];
      if (!src) return;
      if (typeof document !== 'undefined' && document.head && !document.getElementById('pisi-badge-style')) {
        var st = document.createElement('style');
        st.id = 'pisi-badge-style';
        st.textContent = '.pisi-src-badge{position:absolute;left:0.4em;top:0.4em;max-width:90%;padding:0.2em 0.55em;border-radius:0.4em;' +
          'background:rgba(0,0,0,0.7);color:#fff;font-size:0.75em;line-height:1.3;white-space:nowrap;overflow:hidden;' +
          'text-overflow:ellipsis;pointer-events:none;z-index:3;}';
        document.head.appendChild(st);
      }
      var label = String(src.name).replace(/\s*\([^)]*\)\s*$/, '');
      var el = card && card.render ? card.render() : card;
      if (!el) return;
      var put = function () {
        var $view = $(el).find('.card__view').first();
        if (!$view.length) return false;
        if (!$view.find('.pisi-src-badge').length) $view.append($('<div class="pisi-src-badge"></div>').text(label));
        return true;
      };
      if (!put()) setTimeout(put, 150);
    } catch (e) { }
  }

  // ===== Закладки: статус комнат (online/offline) и свежее превью =====
  var PLACEHOLDER_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#2b2b2e"/><circle cx="160" cy="72" r="26" fill="#4a4a4f"/><path d="M104 150c6-30 28-44 56-44s50 14 56 44z" fill="#4a4a4f"/></svg>');
  var roomStatusCache = {};
  var roomQueue = [], roomActive = 0;

  function roomUser(element) {
    if (!element) return '';
    if (element.username) return String(element.username);
    if (element.source === 'chaturbate') return String(element.video || '');
    return String(element.name || '').replace(/\s*[(—].*$/, '');
  }
  function roomKey(element) { return (element.source || '') + ':' + (roomUser(element) || element.video || ''); }

  function roomPump() {
    while (roomActive < 3 && roomQueue.length) {
      (function (job) {
        var done = false;
        roomActive++;
        var fin = function () { if (done) return; done = true; roomActive--; roomPump(); };
        setTimeout(fin, 12000);
        try { job(fin); } catch (e) { fin(); }
      })(roomQueue.shift());
    }
  }

  function ensureLiveStyle() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('pisi-live-style')) return;
    var st = document.createElement('style');
    st.id = 'pisi-live-style';
    st.textContent = '.pisi-live-badge{position:absolute;right:0.4em;top:0.4em;padding:0.2em 0.55em;border-radius:0.4em;' +
      'background:rgba(90,90,90,0.85);color:#fff;font-size:0.75em;line-height:1.3;font-weight:700;white-space:nowrap;' +
      'pointer-events:none;z-index:3;}' +
      '.pisi-live-badge.on{background:rgba(30,160,70,0.92);}' +
      '.pisi-live-badge.off{background:rgba(200,45,45,0.92);}' +
      '.card__view.pisi-has-live .pisi-src-badge{max-width:52%;}' +
      '.card.pisi-room-off .card__img{filter:grayscale(1) !important;opacity:0.45 !important;}';
    document.head.appendChild(st);
  }

  function applyRoomStatus(el, state, tries) {
    try {
      var $card = $(el);
      var $view = $card.find('.card__view').first();
      if (!$view.length) {
        if ((tries || 0) < 4) setTimeout(function () { applyRoomStatus(el, state, (tries || 0) + 1); }, 150);
        return;
      }
      var $b = $view.find('.pisi-live-badge');
      if (!state) { $b.remove(); $view.removeClass('pisi-has-live'); $card.removeClass('pisi-room-off'); return; }
      if (!$b.length) { $b = $('<div class="pisi-live-badge"></div>'); $view.append($b); $view.addClass('pisi-has-live'); }
      $b.attr('class', 'pisi-live-badge' + (state === 'on' ? ' on' : state === 'off' ? ' off' : ''));
      $b.text(state === 'on' ? 'ONLINE' : state === 'off' ? 'OFFLINE' : '…');
      $card.toggleClass('pisi-room-off', state === 'off');
    } catch (e) { }
  }

  // Подменяем превью только после успешной загрузки новой картинки - иначе остаётся старая.
  // url - строка или массив кандидатов: берётся первый, который реально загрузился
  function swapRoomPicture(el, url, element) {
    if (!url || typeof Image === 'undefined') return;
    var cands = (url instanceof Array ? url : [url]).filter(Boolean);
    var apply = function (u) {
      try {
        $(el).find('img').each(function () {
          this._pisiTarget = u;
          this.style.opacity = '1';
          this.src = u;
        });
        $(el).addClass('card--loaded');
        if (u.indexOf('data:') !== 0 && element.picture !== u) {
          element.picture = u;
          var list = Lampa.Storage.get('pisi_bookmarks_list', []);
          var changed = false;
          list.forEach(function (b) { if (b.video === element.video && b.source === element.source) { b.picture = u; changed = true; } });
          if (changed) Lampa.Storage.set('pisi_bookmarks_list', list);
        }
      } catch (e) { }
    };
    (function next(i) {
      if (i >= cands.length) return;
      var im = new Image();
      im.onload = function () { if (im.naturalWidth > 1) apply(cands[i]); else next(i + 1); };
      im.onerror = function () { next(i + 1); };
      im.src = cands[i];
    })(0);
  }

  // Кэш статусов хранится в Storage: при открытии закладок сразу видны прошлые ONLINE/OFFLINE, а проверка идёт в фоне
  var roomCacheLoaded = false, roomSaveTimer = 0;
  function roomCacheLoad() {
    if (roomCacheLoaded) return;
    roomCacheLoaded = true;
    try {
      var saved = Lampa.Storage.get('pisi_room_status', {}) || {};
      for (var k in saved) { if (!roomStatusCache[k]) roomStatusCache[k] = saved[k]; }
    } catch (e) { }
  }
  function roomCacheSave() {
    clearTimeout(roomSaveTimer);
    roomSaveTimer = setTimeout(function () {
      try {
        var keys = Object.keys(roomStatusCache);
        if (keys.length > 300) {
          keys.sort(function (a, b) { return roomStatusCache[a].t - roomStatusCache[b].t; });
          keys.slice(0, keys.length - 300).forEach(function (k) { delete roomStatusCache[k]; });
        }
        var out = {};
        Object.keys(roomStatusCache).forEach(function (k) {
          var c = roomStatusCache[k];
          out[k] = { t: c.t, online: c.online, pt: c.pt || 0, picture: (typeof c.picture === 'string' && c.picture.indexOf('data:') !== 0) ? c.picture : '' };
        });
        Lampa.Storage.set('pisi_room_status', out);
      } catch (e) { }
    }, 3000);
  }

  function trackRoom(card, element) {
    try {
      var src = Sources[element && element.source];
      if (!src || !src.roomStatus) return;
      var el = card && card.render ? card.render() : card;
      if (!el) return;
      ensureLiveStyle();
      roomCacheLoad();
      var key = roomKey(element), c = roomStatusCache[key];
      var age = c ? Date.now() - c.t : 0;
      if (c && age < 90000) {
        applyRoomStatus(el, c.online ? 'on' : 'off');
        if (c.picture) swapRoomPicture(el, c.picture, element);
        return;
      }
      // старый статус (до 3 дней) показываем сразу, пока идёт обновление
      if (c && age < 259200000) applyRoomStatus(el, c.online ? 'on' : 'off');
      else applyRoomStatus(el, 'check');
      var noPic = !!(c && c.pt && Date.now() - c.pt < 600000);
      var queuedAt = Date.now();
      roomQueue.push(function (fin) {
        var node = $(el)[0];
        // карточку уже закрыли (вышли из закладок) - не тратим запрос.
        // cardRender вызывается ДО вставки карточки в DOM, поэтому смотрим только на задачи, ждавшие в очереди дольше 3 с
        if (Date.now() - queuedAt > 3000 && node && document.body && !document.body.contains(node)) { fin(); return; }
        src.roomStatus(element, function (r, more) {
          if (!more) fin();
          if (!r) { if (!more && !c) applyRoomStatus(el, null); return; }
          var prev = roomStatusCache[key] || {};
          var hasPic = !!(r.picture && r.picture.length);
          roomStatusCache[key] = {
            t: Date.now(), online: !!r.online,
            picture: hasPic ? r.picture : (prev.picture || ''),
            pt: hasPic ? Date.now() : (prev.pt || 0)
          };
          applyRoomStatus(el, r.online ? 'on' : 'off');
          if (hasPic) swapRoomPicture(el, r.picture, element);
          roomCacheSave();
        }, { noPic: noPic });
      });
      roomPump();
    } catch (e) { }
  }

  // true, если недавняя проверка показала, что комната оффлайн
  function roomKnownOffline(element) {
    var c = roomStatusCache[roomKey(element)];
    return !!(c && c.online === false && Date.now() - c.t < 90000);
  }

  function ensureGridStyles() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('pisi-grid-style')) return;
    var css = '';
    [2, 3, 4, 5, 6].forEach(function (n) {
      var w = Math.floor(100 / n * 10000) / 10000;
      css += '.category-full.pisi-grid[data-pisi-cols="' + n + '"] > .card{width:' + w + '% !important;}';
    });
    var st = document.createElement('style');
    st.id = 'pisi-grid-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function applyGrid($el) {
    ensureGridStyles();
    var n = getCols();
    $el.addClass('pisi-grid');
    if (n) $el.attr('data-pisi-cols', n);
    else $el.removeAttr('data-pisi-cols');
  }

  function refreshGrid() {
    $('.category-full.pisi-grid').each(function () { applyGrid($(this)); });
    try { Lampa.Layer.update(); } catch (e) { }
  }

  function fixList(list) {
    list.forEach(function (a) {
      if (!a.quality && a.time) a.quality = a.time;
    });
    return list;
  }

  function isBookmarked(element) {
    var bookmarks = Lampa.Storage.get('pisi_bookmarks_list', []);
    return bookmarks.some(function (b) {
      return b.video === element.video;
    });
  }

  // ===== Папки в закладках =====
  // Хранение: pisi_bookmark_folders = [{id, title, items:[ключи видео]}], ключ = источник|video.
  // Сами видео лежат в pisi_bookmarks_list как раньше, папка только ссылается на них.
  var FOLDERS_KEY = 'pisi_bookmark_folders';
  var FOLDER_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#2b2b2e"/><path d="M72 64a8 8 0 0 1 8-8h50l14 16h96a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H80a8 8 0 0 1-8-8z" fill="#5a5a60"/></svg>');
  var FOLDER_NEW_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#2b2b2e"/><path d="M160 58v64M128 90h64" stroke="#8a8a92" stroke-width="10" stroke-linecap="round"/></svg>');

  function bkey(el) { return ((el && el.source) || '') + '|' + ((el && el.video) || ''); }
  function getFolders() {
    var f = Lampa.Storage.get(FOLDERS_KEY, []);
    return f instanceof Array ? f : [];
  }
  function saveFolders(list) { Lampa.Storage.set(FOLDERS_KEY, list); }
  function folderById(id) {
    var list = getFolders();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function inFolder(folder, el) { return !!folder && (folder.items || []).indexOf(bkey(el)) !== -1; }
  function setInFolder(id, el, on) {
    var list = getFolders(), k = bkey(el);
    list.forEach(function (f) {
      if (f.id !== id) return;
      f.items = (f.items || []).filter(function (x) { return x !== k; });
      if (on) f.items.unshift(k);
    });
    saveFolders(list);
  }
  function purgeFromFolders(el) {
    var list = getFolders(), k = bkey(el), changed = false;
    list.forEach(function (f) {
      var n = (f.items || []).filter(function (x) { return x !== k; });
      if (n.length !== (f.items || []).length) { f.items = n; changed = true; }
    });
    if (changed) saveFolders(list);
  }
  function addFolder(title) {
    var list = getFolders();
    var f = { id: Lampa.Utils.uid(8), title: title, items: [] };
    list.push(f);
    saveFolders(list);
    return f;
  }
  function promptNewFolder(back_to, done) {
    Lampa.Input.edit({ title: 'Название папки', free: true, nosave: true, nomic: true, value: '' }, function (name) {
      Lampa.Controller.toggle(back_to || 'content');
      name = String(name || '').replace(/^\s+|\s+$/g, '');
      done(name ? addFolder(name) : null);
    });
  }

  // Авто-группы: «Трансляции» (стрим-сайты) и разбивка остального по сайтам
  function isLiveEl(el) {
    var s = Sources[el && el.source];
    return !!(s && (s.roomStatus || /\(Live\)/i.test(String(s.name || ''))));
  }
  function srcLabel(key) {
    var s = Sources[key];
    return s ? String(s.name).replace(/\s*\([^)]*\)\s*$/, '') : (key || 'Другое');
  }
  function unfiledOf(bookmarks) {
    var folders = getFolders();
    return bookmarks.filter(function (b) {
      return !folders.some(function (f) { return inFolder(f, b); });
    });
  }
  function folderItems(bookmarks, id) {
    id = String(id || '');
    if (id === 'auto:all') return bookmarks.slice();
    if (id.indexOf('auto:') === 0) {
      var rest = unfiledOf(bookmarks);
      if (id === 'auto:live') return rest.filter(isLiveEl);
      if (id === 'auto:video') return rest.filter(function (b) { return !isLiveEl(b); });
      if (id.indexOf('auto:src:') === 0) {
        var key = id.slice(9);
        return rest.filter(function (b) { return (b.source || '') === key && !isLiveEl(b); });
      }
      return [];
    }
    var f = folderById(id);
    if (!f) return [];
    return bookmarks.filter(function (b) { return inFolder(f, b); });
  }
  function folderElement(id, title, items, auto, isNew) {
    var cover = '';
    for (var i = 0; i < items.length && !cover; i++) {
      var p = items[i].picture;
      if (p && String(p).indexOf('data:') !== 0) cover = p;
    }
    return {
      name: title,
      picture: cover || (isNew ? FOLDER_NEW_IMG : FOLDER_IMG),
      video: 'pisi-folder:' + id,
      source: '',
      pisi_folder: isNew ? '' : id,
      pisi_folder_new: !!isNew,
      pisi_folder_auto: !!auto,
      quality: isNew ? '' : items.length + ' шт.'
    };
  }
  // Содержимое экрана закладок: корень (папки + остальное) или одна папка
  function bookmarksView(bookmarks, folderId) {
    if (folderId) return folderItems(bookmarks, folderId);
    var out = [];
    out.push(folderElement('new', 'Новая папка', [], false, true));
    getFolders().forEach(function (f) {
      out.push(folderElement(f.id, f.title, folderItems(bookmarks, f.id), false));
    });
    var rest = unfiledOf(bookmarks);
    var mode = Lampa.Storage.get('pisi_bookmarks_auto', 'source');
    if (mode === 'type' || mode === 'source') {
      var live = rest.filter(isLiveEl);
      var vids = rest.filter(function (b) { return !isLiveEl(b); });
      if (live.length) out.push(folderElement('auto:live', 'Трансляции', live, true));
      if (mode === 'type') {
        if (vids.length) out.push(folderElement('auto:video', 'Видео', vids, true));
      } else {
        var order = [], bySrc = {};
        vids.forEach(function (b) {
          var k = b.source || '';
          if (!bySrc[k]) { bySrc[k] = []; order.push(k); }
          bySrc[k].push(b);
        });
        order.forEach(function (k) { out.push(folderElement('auto:src:' + k, srcLabel(k), bySrc[k], true)); });
      }
      if (bookmarks.length) out.push(folderElement('auto:all', 'Все закладки', bookmarks, true));
    } else {
      rest.forEach(function (b) { out.push(b); });
    }
    return out;
  }

  // Перезагрузить текущий экран закладок после изменений (папки, галочки)
  function refreshBookmarks() {
    try {
      var act = Lampa.Activity.active();
      if (!act || act.sourceKey !== 'bookmarks' || act.component !== 'pisi_view_' + Defined.use_api) return;
      if (Lampa.Activity.replace) Lampa.Activity.replace({ page: 1 });
    } catch (e) { }
  }

  function ensureFolderStyle() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('pisi-folder-style')) return;
    var st = document.createElement('style');
    st.id = 'pisi-folder-style';
    st.textContent = '.pisi-folder-badge{position:absolute;left:0.4em;top:0.4em;max-width:90%;padding:0.2em 0.55em;border-radius:0.4em;' +
      'background:rgba(220,60,110,0.92);color:#fff;font-size:0.75em;line-height:1.3;white-space:nowrap;overflow:hidden;' +
      'text-overflow:ellipsis;pointer-events:none;z-index:3;}';
    document.head.appendChild(st);
  }

  function openFolder(element) {
    Lampa.Activity.push({
      title: 'Закладки - ' + element.name,
      url: 'bookmarks',
      sourceKey: 'bookmarks',
      folder: element.pisi_folder,
      component: 'pisi_view_' + Defined.use_api,
      page: 1
    });
  }

  function currentController() {
    try { var en = Lampa.Controller.enabled(); if (en && en.name) return en.name; } catch (e) { }
    return 'content';
  }

  // Меню папки по лонгтапу: переименовать / удалить (автогруппы не редактируются)
  function folderMenu(element) {
    if (element.pisi_folder_new) return;
    if (element.pisi_folder_auto) {
      Lampa.Noty.show('Автогруппа. Включается и выбирается в настройках: Клубничка 18+ - Автогруппировка закладок');
      return;
    }
    var back_to = currentController();
    var back = function () { Lampa.Controller.toggle(back_to); };
    Lampa.Select.show({
      title: element.name,
      items: [
        { title: 'Переименовать', act: 'rename' },
        { title: 'Удалить папку', act: 'delete' }
      ],
      onSelect: function (it) {
        if (it.act === 'rename') {
          Lampa.Input.edit({ title: 'Название папки', free: true, nosave: true, nomic: true, value: element.name }, function (name) {
            Lampa.Controller.toggle(back_to);
            name = String(name || '').replace(/^\s+|\s+$/g, '');
            if (!name) return;
            var list = getFolders();
            list.forEach(function (f) { if (f.id === element.pisi_folder) f.title = name; });
            saveFolders(list);
            refreshBookmarks();
          });
        } else {
          Lampa.Select.show({
            title: 'Удалить папку «' + element.name + '»?',
            items: [
              { title: 'Удалить (видео останутся в закладках)', ok: true },
              { title: 'Отмена', ok: false }
            ],
            onSelect: function (c) {
              back();
              if (!c.ok) return;
              saveFolders(getFolders().filter(function (f) { return f.id !== element.pisi_folder; }));
              Lampa.Noty.show('Папка удалена');
              refreshBookmarks();
            },
            onBack: back
          });
        }
      },
      onBack: back
    });
  }

  // Карточка папки (и карточка «Новая папка») в сетке закладок
  function folderCardRender(card, element) {
    ensureFolderStyle();
    var el = card && card.render ? card.render() : card;
    var put = function () {
      var $view = $(el).find('.card__view').first();
      if (!$view.length) return false;
      if (!$view.find('.pisi-folder-badge').length) {
        $view.append($('<div class="pisi-folder-badge"></div>').text(element.pisi_folder_new ? 'Создать' : 'Папка'));
      }
      return true;
    };
    if (!put()) setTimeout(put, 150);
    card.onEnter = function () {
      Utils.hidePreview();
      if (element.pisi_folder_new) {
        var back_to = currentController();
        promptNewFolder(back_to, function (f) {
          if (f) { Lampa.Noty.show('Папка создана'); refreshBookmarks(); }
        });
        return;
      }
      openFolder(element);
    };
    card.onMenu = function () { folderMenu(element); };
  }

  // Чекбоксы папок для меню карточки. touch - вызывается при любом изменении
  function folderCheckItems(card_data, touch) {
    return getFolders().map(function (f) {
      return {
        title: f.title,
        checkbox: true,
        checked: inFolder(f, card_data),
        folder_id: f.id,
        onCheck: function () {
          var was = inFolder(folderById(f.id), card_data);
          // кладём в папку - значит видео должно быть и в закладках
          if (!was && !isBookmarked(card_data)) Api.bookmark(card_data, true);
          setInFolder(f.id, card_data, !was);
          if (touch) touch();
        }
      };
    });
  }

  function menu(target, card_data, onChange) {
    var back_to = currentController();
    var changed = false;
    var touch = function () { changed = true; };
    var finish = function () {
      Lampa.Controller.toggle(back_to);
      if (changed && typeof onChange === 'function') setTimeout(onChange, 50);
    };

    var show = function () {
      var bookmarked = isBookmarked(card_data);
      var items = [{ title: bookmarked ? 'Удалить из закладок' : 'В закладки', bm: true }];
      items.push({ title: 'Папки', separator: true });
      folderCheckItems(card_data, touch).forEach(function (it) { items.push(it); });
      items.push({ title: 'Новая папка', newfolder: true });
      if (card_data.history_uid) items.push({ title: 'Удалить из истории', history: true });

      Lampa.Select.show({
        title: 'Меню',
        items: items,
        onSelect: function (m) {
          if (m.separator || m.checkbox) return;
          if (m.newfolder) {
            Lampa.Controller.toggle(back_to);
            promptNewFolder(back_to, function (f) {
              if (f) {
                if (!isBookmarked(card_data)) Api.bookmark(card_data, true);
                setInFolder(f.id, card_data, true);
                touch();
                Lampa.Noty.show('Папка создана, видео добавлено');
              }
              show();
            });
            return;
          }
          if (m.history) {
            Api.history(card_data, function () {
              Lampa.Noty.show('Удалено из истории');
            });
            touch();
          } else if (m.bm) {
            Api.bookmark(card_data, !bookmarked, function () {
              Lampa.Noty.show(bookmarked ? 'Удалено из закладок' : 'Добавлено в закладки');
            });
            touch();
          }
          finish();
        },
        onBack: finish
      });
    };
    show();
  }

  var Utils = {
    sourceTitle: sourceTitle,
    play: play,
    fixCards: fixCards,
    preview: preview,
    hidePreview: hidePreview,
    bindPreview: bindPreview,
    pickVideoUrl: pickVideoUrl,
    applyGrid: applyGrid,
    refreshGrid: refreshGrid,
    fixList: fixList,
    menu: menu,
    bookmarksView: bookmarksView,
    folderCardRender: folderCardRender,
    refreshBookmarks: refreshBookmarks
  };

  // ---------- Помощники для источников Vtrahe / Lenporno / Ebasos / XXXPerevod ----------

  // KVS-плеер: достаём ссылки качества из flashvars (video_url, video_alt_url, video_alt_url2 ...)
  function kvsQualities(html, base) {
    var map = {};
    var keys = ['video_url', 'video_alt_url', 'video_alt_url2', 'video_alt_url3', 'video_alt_url4', 'video_alt_url5'];
    keys.forEach(function (k) {
      var u = html.match(new RegExp(k + '[\'"]?\\s*:\\s*[\'"]([^\'"]+)[\'"]'));
      if (!u || !u[1] || u[1].indexOf('function/') === 0) return;
      var url = absUrl(u[1], base);
      if (!/^https?:\/\//i.test(url)) return;
      var t = html.match(new RegExp(k + '_text[\'"]?\\s*:\\s*[\'"]([^\'"]+)[\'"]'));
      var label = t && t[1] ? t[1] : '';
      if (!label) {
        var q = url.match(/_(\d{3,4}p)\.mp4/i);
        label = q ? q[1] : (k === 'video_url' ? '480p' : k.replace('video_alt_url', 'alt'));
      }
      map[label] = url;
    });
    return map;
  }

  // Движок с карточками .innercont (.preview_screen / .preview_title): Vtrahe и Lenporno
  function previewCardsList(html, base, path, sourceKey) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var cards = doc.querySelectorAll('.innercont');
    var list = [];
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var link = card.querySelector('.preview_screen a[href]') || card.querySelector('.preview_title a[href]');
      if (!link) continue;
      var href = link.getAttribute('href') || '';
      if (href.indexOf(path) < 0) continue;
      var img = card.querySelector('img');
      var titleEl = card.querySelector('.preview_title a');
      var durEl = card.querySelector('.dlit, .duration');
      var pic = img ? (img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('src') || '') : '';
      var title = (titleEl ? titleEl.textContent : '') || (img ? (img.getAttribute('title') || img.getAttribute('alt')) : '') || 'Видео';
      list.push({
        name: title.replace(/\s+/g, ' ').trim(),
        picture: absUrl(pic, base),
        video: absUrl(href, base),
        time: durEl ? durEl.textContent.trim() : '',
        needParse: true,
        source: sourceKey,
        bookmark: {}
      });
    }
    return list;
  }

  // KVS-движок: карточки .item
  function kvsItemsList(html, base, path, sourceKey) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var items = doc.querySelectorAll('.item');
    var list = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var link = item.querySelector('a[href*="' + path + '"]');
      var img = item.querySelector('img');
      if (!link || !img) continue;
      var titleEl = item.querySelector('.title');
      var durEl = item.querySelector('.duration');
      var pic = img.getAttribute('data-original') || img.getAttribute('data-src') || img.getAttribute('src') || '';
      if (/^data:/i.test(pic) || /load\.png/i.test(pic)) pic = img.getAttribute('data-original') || '';
      var title = (link.getAttribute('title') || (titleEl ? titleEl.textContent : '') || img.getAttribute('alt') || 'Видео');
      var prev = img.getAttribute('data-preview') || '';
      list.push({
        name: title.replace(/\s+/g, ' ').replace(/\.$/, '').trim(),
        picture: absUrl(pic, base),
        preview: prev ? absUrl(prev, base) : '',
        video: absUrl(link.getAttribute('href') || '', base),
        time: durEl ? durEl.textContent.replace(/\s+/g, '').trim() : '',
        needParse: true,
        source: sourceKey,
        bookmark: {}
      });
    }
    return list;
  }

  // KVS-адрес списка: /, /latest-updates/N/, /top-rated/N/, /most-popular/N/, /categories/x/N/, /search/q/N/
  function kvsBuildUrl(base, params, sortMap) {
    var page = params.page || 1;
    var tail = page > 1 ? page + '/' : '';
    if (params.search) return base + '/search/' + encodeURIComponent(params.search) + '/' + tail;
    if (params.cat) return base + '/' + params.cat + '/' + tail;
    if (params.sort && sortMap[params.sort]) return base + '/' + sortMap[params.sort] + '/' + tail;
    return base + '/' + (page > 1 ? 'latest-updates/' + page + '/' : '');
  }

  // DLE-адрес списка: /, /top/, /anal/, /page/N/, поиск через index.php?do=search
  function dleBuildUrl(base, params, sortMap) {
    var page = params.page || 1;
    if (params.search) {
      return base + '/index.php?do=search&subaction=search&story=' + encodeURIComponent(params.search) + (page > 1 ? '&search_start=' + page : '');
    }
    var path = params.cat ? params.cat + '/' : (params.sort && sortMap[params.sort] ? sortMap[params.sort] + '/' : '');
    return base + '/' + path + (page > 1 ? 'page/' + page + '/' : '');
  }

  function wrapList(list, params, success, error) {
    if (list.length) {
      success({
        results: Utils.fixList(list),
        collection: true,
        total_pages: params.search ? 1 : 100
      });
    } else {
      error();
    }
  }

  // ---- Диагностика: консоль Lampa (Настройки -> Другое -> Консоль), буфер window.__pisiLog ----
  function pdbg(tag, msg) {
    var line = '[PISI ' + tag + '] ' + msg;
    try { __pisiLog(line); } catch (e) { }
    try {
      var buf = window.__pisiLog = window.__pisiLog || [];
      buf.push(line);
      if (buf.length > 300) buf.shift();
    } catch (e) { }
  }
  function pdbgErr(e) {
    if (e === undefined || e === null) return 'пусто';
    if (typeof e === 'string') return e.slice(0, 200);
    var t = '';
    try {
      t = 'status=' + (e.status || e.code || '?') + ' text=' + String(e.statusText || e.message || e.error || '') +
        ' resp=' + String(e.responseText || e.body || '').replace(/\s+/g, ' ').slice(0, 150);
    } catch (x) { }
    if (!t) { try { t = JSON.stringify(e).slice(0, 200); } catch (x) { t = String(e); } }
    return t;
  }
  function pdbgHtml(html) {
    html = String(html || '');
    var title = (/<title[^>]*>([^<]*)/i.exec(html) || [])[1] || '';
    return 'len=' + html.length + ' title="' + title.replace(/\s+/g, ' ').trim().slice(0, 80) + '" head=' + html.replace(/\s+/g, ' ').slice(0, 200);
  }
  // Быстрый GET без повторов (fetchText делает 3 попытки по 25 с - для перебора адресов это слишком долго)
  function quickGet(url, headers, ok, fail, timeout) {
    var params = { dataType: 'text', timeout: timeout || 12000 };
    var h = {};
    try { if (Lampa.Platform.is('android') && navigator.userAgent) h['User-Agent'] = navigator.userAgent; } catch (e) { }
    if (headers) { for (var k in headers) h[k] = headers[k]; }
    if (Object.keys(h).length) params.headers = h;
    var req = new Lampa.Reguest();
    req.native(url, function (res) {
      if (res && typeof res === 'object') { try { res = JSON.stringify(res); } catch (e) { } }
      ok(String(res || ''));
    }, fail, false, params);
  }
  // Запрос для проверки статуса комнат: одна попытка, 8 с. Ответ 404/403 = «оффлайн», повторы и прокси тут только впустую грузят ТВ
  function statusGet(url, headers, ok, fail) {
    var viaProxy = Lampa.Storage.get('pisi_cors_proxy', false) === true;
    var go = function (target, last) {
      quickGet(target, headers, ok, function (e) {
        var http = !!(e && (e.status >= 400 || e.status === 404));
        if (!last && !viaProxy && !http && Lampa.Storage.get('pisi_proxy_fallback', true) !== false) go(CORS_PROXY + encodeURIComponent(url), true);
        else fail(e);
      }, 8000);
    };
    go(viaProxy ? CORS_PROXY + encodeURIComponent(url) : url, false);
  }
  function statusJson(url, ok, fail, headers) {
    statusGet(url, headers, function (t) {
      var j; try { j = JSON.parse(t); } catch (e) { if (fail) fail(e); return; }
      ok(j);
    }, fail || function () { });
  }
  function looksBlocked(html) {
    return /just a moment|cf-browser-verification|challenge-platform|attention required|enable javascript and cookies/i.test(html || '');
  }

  // Ищем MixDrop-эмбед: iframe с mixdrop/mxdrop, iframe.video-frame, любая ссылка вида .../e/ID, иначе любой iframe
  // Livewire кладёт HTML внутрь JSON/атрибутов: &quot; и \/ мешают искать ссылки
  function mdNorm(s) {
    return String(s || '').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&')
      .replace(/\\u002F/gi, '/').replace(/\\u0026/gi, '&').replace(/\\\//g, '/');
  }
  function mdFindEmbed(html, base) {
    html = mdNorm(html);
    var iframes = [];
    var re = /<iframe[^>]*>/gi, m;
    while ((m = re.exec(html))) {
      var sm = /\bsrc=['"]([^'"]+)['"]/i.exec(m[0]) || /\bdata-src=['"]([^'"]+)['"]/i.exec(m[0]);
      if (sm) iframes.push(absUrl(sm[1], base));
    }
    var i, pick = '';
    for (i = 0; i < iframes.length; i++) { if (/mixdrop|mxdrop|mdbekjwqa|m1xdrop/i.test(iframes[i])) { pick = iframes[i]; break; } }
    if (!pick) {
      var flat = html.replace(/\\\//g, '/');
      var lm = /((?:https?:)?\/\/[^"'\s<>\\]*(?:mixdrop|mxdrop|mdbekjwqa|m1xdrop)[^"'\s<>\\]*\/[ef]\/[a-z0-9]+[^"'\s<>\\]*)/i.exec(flat);
      if (lm) pick = absUrl(lm[1], base);
    }
    if (!pick && iframes.length) pick = iframes[0];
    return { embed: pick, iframes: iframes };
  }

  // распаковка eval(function(p,a,c,k,e,d){...}('...',a,c,'...'.split('|'),0,{}))
  function mdUnpack(src) {
    var out = '';
    var re = /\}\(\s*(['"])((?:\\[\s\S]|(?!\1)[^\\])*)\1\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(['"])((?:\\[\s\S]|(?!\5)[^\\])*)\5\s*\.split\(\s*['"]\|['"]\s*\)/g;
    var m;
    while ((m = re.exec(src))) {
      var p = m[2].replace(/\\(['"\\])/g, '$1');
      var a = parseInt(m[3], 10), c = parseInt(m[4], 10), k = m[6].split('|');
      var enc = function (n) {
        return (n < a ? '' : enc(parseInt(n / a, 10))) + ((n = n % a) > 35 ? String.fromCharCode(n + 29) : n.toString(36));
      };
      var rep = function (word) { return function () { return word; }; };
      while (c--) {
        if (k[c]) p = p.replace(new RegExp('\\b' + enc(c) + '\\b', 'g'), rep(k[c]));
      }
      out += p + '\n';
    }
    return out;
  }

  // Что есть в странице эмбеда, если ссылка не нашлась: ключи MDCore, места eval/split/wurl, хвост страницы
  function mdDiag(h) {
    var idx = function (w) { return h.indexOf(w); };
    pdbg('MD', 'diag: eval=' + idx('eval(') + ' split=' + idx('.split(') + ' wurl=' + idx('wurl') + ' mp4=' + idx('.mp4') + ' MDCore=' + idx('MDCore') + ' /script=' + h.lastIndexOf('</script>') + ' len=' + h.length);
    var keys = [], kr = /MDCore\.(\w+)\s*=\s*(["'])([^"']{0,70})/g, km;
    while ((km = kr.exec(h)) && keys.length < 12) keys.push(km[1] + '=' + km[3]);
    pdbg('MD', 'MDCore ключи: ' + (keys.join(' ; ') || 'нет'));
    var at = idx('MDCore');
    if (at >= 0) pdbg('MD', 'вокруг MDCore: ' + h.slice(Math.max(0, at - 80), at + 220).replace(/\s+/g, ' '));
    var ev = idx('eval(');
    if (ev >= 0) pdbg('MD', 'вокруг eval: ' + h.slice(Math.max(0, ev - 40), ev + 160).replace(/\s+/g, ' '));
    pdbg('MD', 'хвост страницы: ' + h.slice(-200).replace(/\s+/g, ' '));
  }

  // Достаём прямую ссылку из страницы эмбеда: {url} или {why, dead}
  function mdParse(ehtml) {
    ehtml = String(ehtml || '');
    if (!ehtml) return { why: 'пустой ответ' };
    var unpacked = '';
    try { unpacked = mdUnpack(ehtml); } catch (e) { pdbg('MD', 'unpack EXC ' + String(e)); }
    var text = unpacked + '\n' + ehtml;
    pdbg('MD', 'packed=' + (/eval\(function\(p,a,c,k,e,d\)/.test(ehtml) ? 'да' : 'нет') + ' unpacked=' + unpacked.length + ' MDCore=' + (/MDCore/.test(text) ? 'да' : 'нет'));
    if (unpacked) pdbg('MD', 'unpacked: ' + unpacked.replace(/\s+/g, ' ').slice(0, 900));
    var good = function (v) { v = String(v || '').replace(/\\\//g, '/').trim(); return v.length > 8 && /[\/.]/.test(v) ? v : ''; };
    var all = [], ar = /\b(wurl|furl|vurl|surl)\s*=\s*(["'])([^"']*)\2/g, am, seen = [];
    while ((am = ar.exec(text))) {
      seen.push(am[1] + '=' + encodeURIComponent(am[3]).slice(0, 200));
      if (good(am[3])) all.push(good(am[3]));
    }
    if (seen.length) pdbg('MD', 'присваивания: ' + seen.join(' ; '));
    var mr = /["']((?:https?:)?\\?\/\\?\/[^"'\s]+\.(?:mp4|m3u8)[^"'\s]*)["']/ig, mm;
    while ((mm = mr.exec(text))) { if (good(mm[1]) && all.indexOf(good(mm[1])) < 0) all.push(good(mm[1])); }
    // другие MDCore-переменные (вдруг подпись лежит отдельно)
    var other = [], orx = /MDCore\.(\w+)\s*=\s*(?:"([^"]{0,120})"|'([^']{0,120})'|([^;]{0,60});)/g, om;
    while ((om = orx.exec(unpacked)) && other.length < 20) {
      if (!/^(?:wurl|furl|vurl|surl|sublangs)$/.test(om[1])) other.push(om[1] + '=' + encodeURIComponent(om[2] || om[3] || om[4] || '').slice(0, 100));
    }
    if (other.length) pdbg('MD', 'прочие MDCore: ' + other.join(' ; '));
    // подписанная ссылка (с query: ?s=..&e=..) важнее голой
    var found = '';
    for (var q = 0; q < all.length; q++) { if (/\?[^\s]+=/.test(all[q])) { found = all[q]; break; } }
    if (!found && all.length) found = all[0];
    if (found && !/\?[^\s]+=/.test(found)) pdbg('MD', 'ВНИМАНИЕ: ссылка без подписи (нет ?s=..&e=..), сервер может ответить 403: ' + encodeURIComponent(found).slice(0, 160));
    if (found) {
      var url = found;
      if (url.indexOf('//') === 0) url = 'https:' + url;
      return { url: url };
    }
    if (seen.length) { mdDiag(ehtml); return { why: 'MixDrop отдал пустую ссылку (' + seen.join(' ; ') + ')' }; }
    if (/can'?t find the file|file not found|has been removed|has been deleted|does not exist|copyright/i.test(ehtml)) return { why: 'файл удалён на MixDrop', dead: true };
    if (looksBlocked(ehtml)) return { why: 'защита Cloudflare (len=' + ehtml.length + ')' };
    if (unpacked) pdbg('MD', 'unpacked head: ' + unpacked.replace(/\s+/g, ' ').slice(0, 300));
    mdDiag(ehtml);
    return { why: 'в странице нет ссылки на видео (len=' + ehtml.length + (ehtml.length === 78000 ? ', ответ обрезан?' : '') + ')' };
  }

  // MixDrop-эмбед: перебираем исходный адрес, вариант /e/, запасные домены и воркер-прокси; всё пишем в консоль
  var MD_MIRRORS = ['mixdrop.ag', 'mixdrop.co', 'mixdrop.to', 'mxdrop.click', 'mixdrop.ps', 'mixdrop.ch', 'mixdrop.bz', 'mixdrop.sx', 'mxdrop.to', 'm1xdrop.net'];
  var MD_UA = 'Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
  function mixdropResolve(embed, referer, success, error) {
    embed = String(embed || '').replace(/&amp;/g, '&');
    if (embed.indexOf('//') === 0) embed = 'https:' + embed;
    var pm = /^(https?:\/\/)([^\/?#]+)([^?#]*)(.*)$/i.exec(embed);
    var path = pm ? (pm[3] || '/').replace(/^\/f\//, '/e/') : '', tail = pm ? (pm[4] || '') : '';
    var main = pm ? pm[1] + pm[2] + path + tail : embed;
    // Подпись ссылки (?s=..&e=..) может быть привязана к IP запросившего, поэтому сначала ходим напрямую с телефона.
    // MixDrop не отдаёт скрипт со ссылкой клиенту с UA приложения (wv/lampa_client), пробуем обычный браузерный UA
    var cands = [
      { u: main, ref: referer, ua: MD_UA, note: 'браузерный UA, с Referer' },
      { u: main, ref: '', ua: MD_UA, note: 'браузерный UA, без Referer' },
      { u: main, ref: referer, ua: '', note: 'UA приложения, с Referer' },
      { u: CORS_PROXY + encodeURIComponent(main), ref: '', ua: '', note: 'через прокси', proxy: true }
    ];
    if (pm) MD_MIRRORS.forEach(function (h) { if (pm[2].toLowerCase() !== h) cands.push({ u: pm[1] + h + path + tail, ref: referer, ua: MD_UA, note: 'зеркало' }); });
    pdbg('MD', 'embed=' + embed + ' referer=' + referer + ' кандидатов=' + cands.length);

    var reasons = [], i = 0, fallback = null;
    var finish = function (url, headers) { success(url, {}, { headers: headers }); };
    var next = function () {
      if (i >= cands.length) {
        if (fallback) {
          pdbg('MD', 'проверенной ссылки нет, отдаю непроверенную (' + fallback.note + ')');
          finish(fallback.url, fallback.headers);
          return;
        }
        pdbg('MD', 'ВСЕ попытки неудачны: ' + reasons.join(' | '));
        error('MixDrop: ' + (reasons[0] || 'нет ответа') + (reasons.length > 1 ? ' (+' + (reasons.length - 1) + ', см. консоль)' : ''));
        return;
      }
      var c = cands[i++];
      pdbg('MD', 'попытка ' + i + '/' + cands.length + ' (' + c.note + ') ' + c.u);
      var hdr = {};
      if (c.ref) hdr['Referer'] = c.ref;
      if (c.ua) hdr['User-Agent'] = c.ua;
      quickGet(c.u, hdr, function (html) {
        pdbg('MD', 'ответ ' + pdbgHtml(html));
        var r = mdParse(html);
        if (!r.url) {
          reasons.push(c.note + ': ' + r.why);
          pdbg('MD', 'нет ссылки: ' + r.why);
          next();
          return;
        }
        var host = /^(https?:\/\/[^\/]+)/i.exec(main);
        var origin = host ? host[1] : 'https://mxdrop.click';
        var play = { 'Referer': origin + '/', 'Origin': origin };
        if (c.ua) play['User-Agent'] = c.ua;
        pdbg('MD', 'ссылка получена (' + c.note + ') len=' + r.url.length + ' wurl=' + encodeURIComponent(r.url).slice(0, 220));
        // проверяем ссылку с самого телефона (2 байта через Range): 401/403/404 - берём следующий вариант
        var ph = { 'Range': 'bytes=0-1' };
        for (var k in play) ph[k] = play[k];
        quickGet(r.url, ph, function (body) {
          pdbg('MD', 'проверка ссылки: OK, ' + String(body || '').length + ' симв. -> отдаю плееру (' + c.note + ')');
          finish(r.url, play);
        }, function (e) {
          var t = pdbgErr(e);
          pdbg('MD', 'проверка ссылки: ' + t);
          if (/\b(401|403|404|410)\b/.test(t)) {
            reasons.push(c.note + ': CDN отклонил ссылку (' + t.slice(0, 60) + ')');
            if (!fallback) fallback = { url: r.url, headers: play, note: c.note };
            next();
          } else {
            pdbg('MD', 'проверка неоднозначна, отдаю плееру');
            finish(r.url, play);
          }
        }, 8000);
      }, function (e) {
        reasons.push(c.note + ', сеть: ' + pdbgErr(e));
        pdbg('MD', 'ОШИБКА запроса: ' + pdbgErr(e));
        next();
      }, 10000);
    };
    next();
  }

  // ============================================
  // ПАРСЕРЫ САЙТОВ (ПРЯМАЯ РАБОТА ИЗ ЛАМПЫ)
  // ============================================


  // ============================================
  // STRIPCHAT: прямое воспроизведение без прокси
  // Сайт прячет URL сегментов в #EXT-X-MOUFLON:URI, а в плейлисте ставит заглушку media.mp4.
  // Плагин сам читает плейлист, качает fMP4-сегменты и кормит ими MediaSource;
  // плееру Lampa отдаётся blob:-ссылка.
  // ============================================
  var ScLive = {
    sess: null,
    dbg: function (m) {
      // в консоль Lampa (вкладка Other); Noty - только если включить pisi_sc_debug_noty
      try { __pisiLog('[SC] ' + m); } catch (e) { }
      try { if (Lampa.Storage.get('pisi_sc_debug_noty', false) === true) Lampa.Noty.show('SC: ' + m); } catch (e) { }
    },

    // ---- Mouflon v2: расшифровка имён сегментов ----
    hash: null,
    keyCache: {},
    // известные пары pkey -> pdkey (публично обсуждаются в трекерах StreaMonitor / goondvr)
    builtin: { '1Dzcc6OjP73LKbtI': 'Y64UVwX5RrIWnOLp' },
    sha256: function (str) {
      var bytes = [], i;
      str = unescape(encodeURIComponent(str));
      for (i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i));
      var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
      var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
      var l = bytes.length;
      bytes.push(0x80);
      while (bytes.length % 64 !== 56) bytes.push(0);
      var hi = Math.floor(l * 8 / 4294967296), lo = (l * 8) >>> 0;
      bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255, (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
      var rot = function (x, n) { return (x >>> n) | (x << (32 - n)); };
      for (var o = 0; o < bytes.length; o += 64) {
        var w = [];
        for (i = 0; i < 16; i++) w[i] = (bytes[o + i * 4] << 24) | (bytes[o + i * 4 + 1] << 16) | (bytes[o + i * 4 + 2] << 8) | bytes[o + i * 4 + 3];
        for (i = 16; i < 64; i++) {
          var s0 = rot(w[i - 15], 7) ^ rot(w[i - 15], 18) ^ (w[i - 15] >>> 3);
          var s1 = rot(w[i - 2], 17) ^ rot(w[i - 2], 19) ^ (w[i - 2] >>> 10);
          w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
        }
        var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
        for (i = 0; i < 64; i++) {
          var S1 = rot(e, 6) ^ rot(e, 11) ^ rot(e, 25);
          var ch = (e & f) ^ (~e & g);
          var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
          var S0 = rot(a, 2) ^ rot(a, 13) ^ rot(a, 22);
          var mj = (a & b) ^ (a & c) ^ (b & c);
          var t2 = (S0 + mj) | 0;
          h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
        }
        H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
        H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
      }
      var out = [];
      for (i = 0; i < 8; i++) out.push((H[i] >>> 24) & 255, (H[i] >>> 16) & 255, (H[i] >>> 8) & 255, H[i] & 255);
      return out;
    },
    // base64 (XOR-sha256(key)) -> строка или null
    xorDec: function (b64, hash) {
      try {
        b64 = b64.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
        while (b64.length % 4) b64 += '=';
        var bin = atob(b64), r = '';
        for (var i = 0; i < bin.length; i++) r += String.fromCharCode(bin.charCodeAt(i) ^ hash[i % hash.length]);
        return r;
      } catch (e) { return null; }
    },
    // v2: .../<id>_<ENC reversed>_<ts>.mp4 -> подставляем расшифрованную часть
    // имя: <id>_<res>_<codec>_<n>_<ENC>_<ts>[_partN].mp4 ; ENC = перевёрнутый base64
    encOf: function (uri) {
      var m = /_([^_?#]+)_(\d+(?:_part\d+)?)\.mp4(?:[?#].*)?$/.exec(uri);
      return m ? m[1] : '';
    },
    decUri: function (uri, hash) {
      if (!hash) return uri;
      var enc = this.encOf(uri);
      if (!enc) return uri;
      var dec = this.xorDec(enc.split('').reverse().join(''), hash);
      if (!dec || !/^[\x21-\x7e]+$/.test(dec) || dec.indexOf('?') >= 0 || dec.indexOf('#') >= 0) return uri;
      return uri.replace('_' + enc + '_', '_' + dec + '_');
    },
    rawUris: function (txt) {
      var out = [], lines = txt.split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) if (lines[i].indexOf('#EXT-X-MOUFLON:URI:') === 0) out.push(lines[i].slice(19).trim());
      return out;
    },
    // проверка кандидата: расшифровка образца должна дать нормальное имя
    tryKey: function (key, sample) {
      var h = /^[0-9a-f]{64}$/i.test(key) ? null : this.sha256(key);
      if (!h) { h = []; for (var i = 0; i < 64; i += 2) h.push(parseInt(key.substr(i, 2), 16)); }
      return this.decUri(sample, h) !== sample ? h : null;
    },
    // pdkey: вручную (pisi_sc_pdkey) -> кэш -> URL с ключами (pisi_sc_keys_url) -> Doppio*.js сайта
    prepare: function (pkey, sample, ok, fail) {
      var self = this;
      var tryList = function (list) {
        for (var i = 0; i < list.length; i++) {
          var h = null; try { h = self.tryKey(list[i], sample); } catch (e) { }
          if (h) { self.hash = h; self.keyCache[pkey] = list[i]; self.dbg('pdkey ok'); ok(); return true; }
        }
        return false;
      };
      var pairs = function (t) {
        var re = /([A-Za-z0-9]{8,}):([A-Za-z0-9]{8,})/g, mm, pr = [], rs = [];
        while ((mm = re.exec(t || ''))) { if (mm[1] === pkey) pr.push(mm[2]); else rs.push(mm[2]); }
        var lit = new RegExp('"' + pkey + '"\\s*:\\s*"([^"]+)"').exec(t || '');
        if (lit) pr.unshift(lit[1]);
        return pr.concat(rs);
      };
      var failed = function () {
        var pp = sample.split('_'), en = self.encOf(sample), rv = '';
        try { rv = String(self.xorDec(en.split('').reverse().join(''), self.sha256(self.builtin[pkey] || ''))); } catch (e) { }
        self.dbg('pdkey не подошёл. pkey=' + pkey + ' parts=' + pp.length + ' enc=' + en + ' dec=' + rv.replace(/[^\x20-\x7e]/g, '?') + ' uri=' + sample.slice(-90));
        fail(pkey + ' | parts=' + pp.length + ' enc=' + en + ' dec=' + rv.replace(/[^\x20-\x7e]/g, '?') + ' uri=' + sample.slice(-70));
      };

      var cands = [];
      if (self.keyCache[pkey]) cands.push(self.keyCache[pkey]);
      if (self.builtin[pkey]) cands.push(self.builtin[pkey]);
      cands = cands.concat(pairs(String(Lampa.Storage.get('pisi_sc_pdkey', '') || '')));
      var manual = String(Lampa.Storage.get('pisi_sc_pdkey', '') || '').trim();
      if (manual && manual.indexOf(':') < 0) cands = cands.concat(manual.split(/[\s,;]+/));
      if (tryList(cands)) return;

      var auto = function () {
        fetchText('https://stripchat.com/api/front/v3/config/static', function (t) {
          var j, o, v;
          try { j = JSON.parse(t); var st = j.static || j; o = st.features.MMPExternalSourceOrigin; v = st.featuresV2.playerModuleExternalLoading.mmpVersion; } catch (e) { }
          if (!o || !v) { self.dbg('нет mmp в config'); failed(); return; }
          var base = o + '/v' + v;
          fetchText(base + '/main.js', function (mj) {
            var m = /require\("\.\/(Doppio[^"]*?\.js)"\)/.exec(mj) || /(Doppio[\w.\-]*\.js)/.exec(mj);
            if (!m) { self.dbg('Doppio*.js не найден'); failed(); return; }
            fetchText(base + '/' + m[1], function (dj) {
              if (!tryList(pairs(dj))) failed();
            }, function () { self.dbg('Doppio.js не скачался'); failed(); }, { 'Accept': '*/*' });
          }, function () { self.dbg('main.js не скачался'); failed(); }, { 'Accept': '*/*' });
        }, function () { self.dbg('config не скачался'); failed(); }, { 'Accept': 'application/json, */*' });
      };

      var syncUrl = String(Lampa.Storage.get('pisi_sc_keys_url', '') || '').trim();
      if (!syncUrl) { auto(); return; }
      fetchText(syncUrl, function (t) {
        if (!tryList(pairs(t))) { self.dbg('в URL ключей нет подходящего'); auto(); }
      }, function () { self.dbg('URL ключей не скачался'); auto(); }, { 'Accept': '*/*' });
    },
    u32: function (u, o) { return u[o] * 16777216 + (u[o + 1] << 16) + (u[o + 2] << 8) + u[o + 3]; },
    // обход MP4-боксов; fn(type, bodyStart, end)
    boxes: function (u, s, e, fn) {
      while (s + 8 <= e) {
        var sz = this.u32(u, s);
        var t = String.fromCharCode(u[s + 4], u[s + 5], u[s + 6], u[s + 7]);
        var hdr = 8;
        if (sz === 1) { sz = this.u32(u, s + 8) * 4294967296 + this.u32(u, s + 12); hdr = 16; }
        if (sz === 0) sz = e - s;
        if (sz < hdr || s + sz > e) break;
        fn(t, s + hdr, s + sz);
        s += sz;
      }
    },
    // из init-сегмента: id и timescale видеодорожки
    videoTrack: function (u) {
      var self = this, res = null;
      self.boxes(u, 0, u.length, function (t, s, e) {
        if (t !== 'moov') return;
        self.boxes(u, s, e, function (t2, s2, e2) {
          if (t2 !== 'trak') return;
          var id = 0, ts = 0, hd = '';
          self.boxes(u, s2, e2, function (t3, s3, e3) {
            if (t3 === 'tkhd') id = self.u32(u, s3 + (u[s3] === 1 ? 20 : 12));
            if (t3 === 'mdia') self.boxes(u, s3, e3, function (t4, s4) {
              if (t4 === 'mdhd') ts = self.u32(u, s4 + (u[s4] === 1 ? 20 : 12));
              if (t4 === 'hdlr') hd = String.fromCharCode(u[s4 + 8], u[s4 + 9], u[s4 + 10], u[s4 + 11]);
            });
          });
          if (hd === 'vide' && !res) res = { id: id, ts: ts };
        });
      });
      return res;
    },
    // время начала первого фрагмента видеодорожки (сек)
    firstTime: function (u, vt) {
      var self = this, out = null;
      self.boxes(u, 0, u.length, function (t, s, e) {
        if (t !== 'moof' || out !== null) return;
        self.boxes(u, s, e, function (t2, s2, e2) {
          if (t2 !== 'traf' || out !== null) return;
          var id = 0, base = null;
          self.boxes(u, s2, e2, function (t3, s3) {
            if (t3 === 'tfhd') id = self.u32(u, s3 + 4);
            if (t3 === 'tfdt') base = u[s3] === 1 ? self.u32(u, s3 + 4) * 4294967296 + self.u32(u, s3 + 8) : self.u32(u, s3 + 4);
          });
          if (id === vt.id && base !== null) out = base / vt.ts;
        });
      });
      return out;
    },
    // Mouflon-плейлист -> { init, segs:[url], target }
    // абсолютный URL из относительного (base - адрес плейлиста)
    abs: function (u, base) {
      if (/^https?:\/\//i.test(u)) return u;
      var b = String(base).split('#')[0].split('?')[0];
      if (u.charAt(0) === '/') {
        var o = /^(https?:\/\/[^\/]+)/.exec(b);
        return (o ? o[1] : '') + u;
      }
      return b.slice(0, b.lastIndexOf('/') + 1) + u;
    },
    // base задан - «plain»-режим (CamSoda): обычный fMP4-плейлист без Mouflon, сегменты - просто строки с URI
    parse: function (txt, base) {
      var lines = txt.split(/\r?\n/), pending = '', segs = [], init = '', target = 2;
      for (var i = 0; i < lines.length; i++) {
        var l = lines[i];
        var m = /^#EXT-X-MAP:URI="([^"]+)"/.exec(l);
        if (m) { init = base ? this.abs(m[1], base) : m[1]; continue; }
        m = /^#EXT-X-TARGETDURATION:(\d+)/.exec(l);
        if (m) { target = parseInt(m[1], 10) || 2; continue; }
        if (base) {
          l = l.trim();
          if (l && l.charAt(0) !== '#') segs.push(this.abs(l, base));
          continue;
        }
        if (l.indexOf('#EXT-X-MOUFLON:URI:') === 0) { pending = this.decUri(l.slice(19).trim(), this.hash); continue; }
        if (l.indexOf('#EXT-X-PART:') === 0) { pending = ''; continue; }
        if (l && l.charAt(0) !== '#') {
          if (pending) segs.push(pending);
          pending = '';
        }
      }
      return { init: init, segs: segs, target: target };
    },
    bin: function (url, ok, fail) {
      var x = new XMLHttpRequest();
      x.open('GET', url, true);
      x.responseType = 'arraybuffer';
      x.timeout = 15000;
      x.onload = function () {
        if (x.status >= 200 && x.status < 300 && x.response) ok(new Uint8Array(x.response));
        else fail(x.status);
      };
      x.onerror = x.ontimeout = function () { fail(0); };
      x.send();
    },
    stop: function () {
      var list = (this.group || []).slice();
      if (this.sess && list.indexOf(this.sess) < 0) list.push(this.sess);
      this.group = [];
      this.sess = null;
      this.respawn = null;
      list.forEach(function (s) {
        s.dead = true;
        clearTimeout(s.timer);
        try { if (s.ms && s.ms.readyState === 'open') s.ms.endOfStream(); } catch (e) { }
        try { URL.revokeObjectURL(s.url); } catch (e) { }
      });
    },
    // при переключении качества новый MediaSource открывается, предыдущий гасим и заводим ему свежую ссылку
    activate: function (sess) {
      var self = this;
      if (!self.group || self.group.indexOf(sess) < 0) return;
      self.sess = sess;
      self.group.slice().forEach(function (o) {
        if (o === sess || o.dead || !o.opened) return;
        o.dead = true;
        clearTimeout(o.timer);
        try { if (o.ms && o.ms.readyState === 'open') o.ms.endOfStream(); } catch (e) { }
        try { URL.revokeObjectURL(o.url); } catch (e) { }
        self.group.splice(self.group.indexOf(o), 1);
        if (self.respawn) self.respawn(o.label);
      });
    },
    // vars: [{ label, h, url (медиа-плейлист с psch/pkey), codecs }]; первым создаётся выбранное качество.
    // Остальные - заготовки MediaSource: оживают только когда плеер их открывает (смена качества в меню плеера)
    startVariants: function (vars, primaryUrl, success, error) {
      var self = this, map = {}, byLabel = {}, urls = {}, primary = null, i;
      self.stop();
      var make = function (v, isPrimary) {
        var u = null;
        self.start(v.url, v.codecs, 2, function (x) { u = x; }, function (e) { if (isPrimary) error(e); }, { keep: true, label: v.label, plain: v.plain });
        return u;
      };
      for (i = 0; i < vars.length; i++) {
        byLabel[vars[i].label] = vars[i];
        if (vars[i].url === primaryUrl) primary = vars[i];
      }
      if (!primary) primary = vars[0];
      var pu = make(primary, true);
      if (!pu) return;
      urls[primary.label] = pu;
      vars.forEach(function (v) { if (v !== primary) { var u = make(v, false); if (u) urls[v.label] = u; } });
      vars.slice().sort(function (a, b) { return b.h - a.h; }).forEach(function (v) { if (urls[v.label]) map[v.label] = urls[v.label]; });
      self.respawn = function (label) {
        var v = byLabel[label]; if (!v) return;
        var u = make(v, false);
        if (u) map[label] = u;
      };
      success(pu, Object.keys(map).length > 1 ? map : {});
    },
    // playlistUrl - готовая ссылка на медиа-плейлист с psch/pkey; codecs - из мастера
    start: function (playlistUrl, codecs, first, success, error, opts) {
      var self = this;
      if (!opts || !opts.keep) self.stop();
      var MS = window.MediaSource || window.WebKitMediaSource;
      if (!MS) { error('MediaSource не поддерживается на этом устройстве'); return; }
      var mime = 'video/mp4; codecs="' + codecs + '"';
      if (MS.isTypeSupported && !MS.isTypeSupported(mime)) { error('Кодек не поддерживается: ' + codecs); return; }

      var ms = new MS();
      var sess = { ms: ms, url: URL.createObjectURL(ms), dead: false, timer: 0, seen: {}, queue: [], sb: null, offsetSet: false, vt: null, fails: 0 };
      if (!opts || !opts.keep || !self.sess) self.sess = sess;
      sess.label = opts && opts.label;
      sess.plain = !!(opts && opts.plain);
      if (opts && opts.keep) { (self.group = self.group || []).push(sess); }

      var pump = function () {
        var sb = sess.sb;
        if (sess.dead || !sb || sb.updating || !sess.queue.length) return;
        var item = sess.queue.shift();
        try {
          if (item.media && !sess.offsetSet && sess.vt) {
            var t0 = self.firstTime(item.data, sess.vt);
            if (t0 !== null) { sb.timestampOffset = -t0; sess.offsetSet = true; }
          }
          sb.appendBuffer(item.data);
        } catch (e) {
          // переполнение буфера - чистим старое и пробуем снова
          if (!sess.warned) { sess.warned = true; self.dbg('append error: ' + (e && e.name)); }
          sess.queue.unshift(item);
          try {
            if (sb.buffered.length) sb.remove(sb.buffered.start(0), Math.max(sb.buffered.start(0), sb.buffered.end(sb.buffered.length - 1) - 20));
          } catch (x) { }
        }
      };

      var trim = function () {
        var sb = sess.sb;
        try {
          if (sb && !sb.updating && sb.buffered.length) {
            var st = sb.buffered.start(0), en = sb.buffered.end(sb.buffered.length - 1);
            if (en - st > 60) sb.remove(st, en - 40);
          }
        } catch (e) { }
      };

      var poll = function (initDone) {
        if (sess.dead) return;
        if (ms.readyState !== 'open') { if (self.group && self.group.length) { sess.dead = true; return; } self.stop(); return; }
        fetchText(playlistUrl, function (txt) {
          if (sess.dead) return;
          var pl = self.parse(txt || '', sess.plain ? playlistUrl : '');
          if (!pl.segs.length) { if (++sess.fails > 8) self.stop(); else sess.timer = setTimeout(function () { poll(true); }, 1000); return; }
          sess.fails = 0;
          var fresh = pl.segs.filter(function (u) { return !sess.seen[u]; });
          if (!initDone) fresh = fresh.slice(-first);
          else if (fresh.length > 5) fresh = fresh.slice(-5);
          var left = fresh.length;
          var results = [];
          var done = function () {
            if (sess.dead) return;
            if (!sess.sd) { sess.sd = 1; self.dbg('сегментов скачано: ' + results.length); }
            results.sort(function (a, b) { return a.i - b.i; });
            results.forEach(function (r) { sess.queue.push({ media: true, data: r.d }); });
            pump(); trim();
            sess.timer = setTimeout(function () { poll(true); }, Math.max(700, pl.target * 500));
          };
          if (!left) { done(); return; }
          fresh.forEach(function (u, i) {
            sess.seen[u] = true;
            self.bin(u, function (d) { results.push({ i: i, d: d }); if (--left === 0) done(); },
              function (st) { if (!sess.sf) { sess.sf = 1; self.dbg('сегмент не скачался: ' + st); } if (--left === 0) done(); });
          });
        }, function () {
          if (sess.dead) return;
          if (++sess.fails > 8) self.stop(); else sess.timer = setTimeout(function () { poll(true); }, 1500);
        }, { 'Accept': '*/*' });
      };

      ms.addEventListener('sourceopen', function () {
        if (sess.dead || sess.sb) return;
        self.dbg('sourceopen');
        sess.opened = true;
        self.activate(sess);
        fetchText(playlistUrl, function (txt) {
          var pl = self.parse(txt || '', sess.plain ? playlistUrl : '');
          if (!pl.init) { self.dbg('нет init в плейлисте'); self.stop(); return; }
          self.bin(pl.init, function (initData) {
            if (sess.dead) return;
            try {
              sess.sb = ms.addSourceBuffer(mime);
            } catch (e) { self.dbg('addSourceBuffer: ' + (e && e.name)); self.stop(); return; }
            sess.vt = self.videoTrack(initData);
            self.dbg('init ' + initData.length + ' байт, vt=' + (sess.vt ? sess.vt.id + '/' + sess.vt.ts : 'нет'));
            sess.sb.addEventListener('updateend', function () {
              sess.ue = (sess.ue || 0) + 1;
              if (sess.ue <= 3) {
                var r = '';
                try { r = sess.sb.buffered.length ? sess.sb.buffered.start(0).toFixed(1) + '-' + sess.sb.buffered.end(0).toFixed(1) : 'пусто'; } catch (e) { }
                self.dbg('append #' + sess.ue + ' buf ' + r);
              }
              pump();
            });
            sess.sb.addEventListener('error', function () { self.dbg('SourceBuffer error event'); });
            sess.queue.push({ media: false, data: initData });
            pump();
            poll(false);
          }, function (st) { self.dbg('init не скачался: ' + st); self.stop(); });
        }, function () { self.dbg('плейлист не скачался'); self.stop(); }, { 'Accept': '*/*' });
      });

      sess.t = Date.now();
      // диагностика: что делает плеер Lampa и сам <video> в первые секунды
      var vdbg = function (tag) {
        var v = document.querySelector('video');
        self.dbg('+' + (Date.now() - sess.t) + 'мс ' + tag + ': video=' + (v ? 'есть rs=' + v.readyState + ' err=' + (v.error ? v.error.code + '/' + (v.error.message || '') : 0) + ' src=' + (v.src ? v.src.slice(0, 5) : '-') : 'нет') + ' ms=' + ms.readyState);
      };
      setTimeout(function () { if (self.sess === sess) vdbg('1.5с'); }, 1500);
      setTimeout(function () { if (self.sess === sess) vdbg('3с'); }, 3000);
      sess.evt = function (name, e) {
        var m = '';
        try { m = JSON.stringify(e && (e.error || e.msg || e)).slice(0, 160); } catch (x) { }
        self.dbg('player ' + name + ' +' + (Date.now() - sess.t) + 'мс ' + m);
      };
      setTimeout(function () { if (self.sess === sess) vdbg('6с'); }, 6000);
      setTimeout(function () {
        if (self.sess !== sess) return;
        var v = document.querySelector('video'), b = '';
        try { if (v && v.buffered.length) b = v.buffered.start(0).toFixed(1) + '-' + v.buffered.end(0).toFixed(1); } catch (e) { }
        self.dbg('ms=' + ms.readyState + ' video: ' + (v ? 'rs=' + v.readyState + ' err=' + (v.error ? v.error.code : 0) + ' t=' + v.currentTime.toFixed(1) + ' buf=' + b + ' src=' + (v.src ? v.src.slice(0, 5) : '-') : 'нет'));
      }, 6000);
      if (!self.bound) {
        self.bound = true;
        try {
          if (Lampa.Player && Lampa.Player.listener) {
            ['start', 'ready', 'error', 'destroy'].forEach(function (n) {
              Lampa.Player.listener.follow(n, function (e) { if (self.sess && self.sess.evt) self.sess.evt(n, e); });
            });
          }
        } catch (e) { }
        try {
          if (Lampa.Player && Lampa.Player.listener) Lampa.Player.listener.follow('destroy', function () {
            // Lampa шлёт destroy и при старте нового воспроизведения - его игнорируем
            if (self.sess && Date.now() - self.sess.t > 4000) self.stop();
          });
        } catch (e) { }
      }
      success(sess.url, {});
    }
  };

  // ============================================
  // xHamster: логирование, браузерные заголовки, расшифровка ссылок
  // ============================================
  // Лог xHamster копится только в памяти (window.__xhLog, последние 500 строк), в консоль Lampa ничего не выводится
  var XH_BASE = 'https://ru.xhamster.com';
  var XH_UA = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36';
  var xhT0 = Date.now();
  var xhEnvLogged = false;
  var xhDirect103 = false;

  function xhLog(level, msg) {
    msg = String(msg === undefined ? '' : msg).replace(/</g, '\u2039').replace(/>/g, '\u203a');
    try {
      var buf = window.__xhLog = window.__xhLog || [];
      buf.push('+' + (Date.now() - xhT0) + 'ms [' + level + '] ' + msg);
      if (buf.length > 500) buf.shift();
    } catch (e) { }
  }

  function xhErr(e) {
    if (e === undefined || e === null) return 'пусто';
    if (typeof e === 'string') return e.slice(0, 300);
    var t = '';
    try {
      t = 'status=' + (e.status !== undefined ? e.status : (e.code || '?')) + ' text=' + String(e.statusText || e.message || e.error || '') +
        ' resp=' + String(e.responseText || e.body || '').replace(/\s+/g, ' ').slice(0, 200);
    } catch (x) { }
    if (!t) { try { t = JSON.stringify(e).slice(0, 300); } catch (x) { t = String(e); } }
    return t;
  }

  function xhEnv() {
    if (xhEnvLogged) return;
    xhEnvLogged = true;
    var plat = [];
    try { ['android', 'webos', 'tizen', 'apple', 'browser'].forEach(function (p) { if (Lampa.Platform.is(p)) plat.push(p); }); } catch (e) { }
    xhLog('log', 'окружение: платформа=' + (plat.join(',') || '?') + ' cors_proxy=' + (Lampa.Storage.get('pisi_cors_proxy', false) === true) +
      ' proxy_fallback=' + (Lampa.Storage.get('pisi_proxy_fallback', true) !== false) + ' worker=' + CORS_PROXY);
    try { xhLog('log', 'UA устройства: ' + navigator.userAgent); } catch (e) { }
    xhLog('log', 'UA для запросов: ' + XH_UA);
  }

  function xhIsAndroid() {
    try { return !!Lampa.Platform.is('android'); } catch (e) { return false; }
  }

  // Набор заголовков из реального HAR (мобильный Chrome). Без cookie: в HAR их не было
  function xhBrowserHeaders(referer) {
    return {
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'ru-RU,ru;q=0.6',
      'User-Agent': XH_UA,
      'Referer': referer || (XH_BASE + '/'),
      'DNT': '1',
      'Sec-GPC': '1',
      'Upgrade-Insecure-Requests': '1',
      'sec-ch-ua': '"Not:A-Brand";v="8", "Chromium";v="156", "Quetta";v="156"',
      'sec-ch-ua-mobile': '?1',
      'sec-ch-ua-platform': '"Android"',
      'sec-ch-ua-platform-version': '"12.0.0"',
      'sec-ch-ua-model': '"M2102J20SG"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'same-origin'
    };
  }

  // Прямой запрос: на Android нативный клиент Lampa принимает любые заголовки.
  // В браузерных WebView (webOS/Tizen) User-Agent, Referer и sec-* выставить нельзя, шлём только Accept*
  function xhDirectHeaders(referer) {
    var full = xhBrowserHeaders(referer);
    if (xhIsAndroid()) return full;
    return { 'Accept': full['Accept'], 'Accept-Language': full['Accept-Language'] };
  }

  // Через воркер: всё, что воркер не пропускает сам, едет с префиксом x-proxy- (воркер должен снять префикс, см. worker.js)
  function xhProxyHeaders(referer) {
    var full = xhBrowserHeaders(referer);
    // X-Retry: воркер сам повторит запрос до 3 раз, если сайт ответит 403/429/5xx (см. worker.js)
    var out = { 'Accept': full['Accept'], 'Accept-Language': full['Accept-Language'], 'X-Retry': '3' };
    for (var k in full) {
      if (k === 'Accept' || k === 'Accept-Language') continue;
      out['x-proxy-' + k.toLowerCase()] = full[k];
    }
    return out;
  }

  // Достаём JSON из window.initials={...}; со строгим учётом строк и экранирования
  function xhInitials(html) {
    var at = html.indexOf('window.initials');
    if (at < 0) return null;
    var i = html.indexOf('{', at);
    if (i < 0) return null;
    var depth = 0, instr = false, esc = false, end = -1;
    for (var j = i; j < html.length; j++) {
      var ch = html.charAt(j);
      if (instr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') instr = false;
      } else if (ch === '"') instr = true;
      else if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) { end = j; break; } }
    }
    if (end < 0) return null;
    return JSON.parse(html.slice(i, end + 1));
  }

  // Ищем в данных страницы массив карточек видео (поле pageURL + картинка). Структура у разных страниц отличается
  function xhFindThumbs(root) {
    var best = null, seen = 0;
    (function walk(o, depth) {
      if (!o || typeof o !== 'object' || depth > 9 || seen > 20000) return;
      seen++;
      if (Array.isArray(o)) {
        if (o.length && o[0] && typeof o[0] === 'object' && o[0].pageURL && (o[0].thumbURL || o[0].imageURL)) {
          if (!best || o.length > best.length) best = o;
          return;
        }
        for (var a = 0; a < o.length && a < 80; a++) walk(o[a], depth + 1);
      } else {
        for (var k in o) walk(o[k], depth + 1);
      }
    })(root, 0);
    return best;
  }

  function xhFindKey(root, key) {
    var found, seen = 0;
    (function walk(o, depth) {
      if (found !== undefined || !o || typeof o !== 'object' || depth > 9 || seen > 20000) return;
      seen++;
      if (!Array.isArray(o) && o[key] !== undefined) { found = o[key]; return; }
      for (var k in o) walk(o[k], depth + 1);
    })(root, 0);
    return found;
  }

  function xhDur(sec) {
    sec = parseInt(sec, 10);
    if (!sec || isNaN(sec)) return '';
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ':' + (m < 10 ? '0' : '') + m : m) + ':' + (s < 10 ? '0' : '') + s;
  }

  // Порт расшифровки ссылок из плеера xHamster: hex, байт 0 - номер алгоритма (1..7), байты 1-4 - seed, остальное XOR с потоком
  function xhDecodeHex(e) {
    var t = e.length;
    if (!(t >= 12 && (t & 1) === 0 && /^[0-9a-fA-F]+$/.test(e))) return null;
    var b = [], p;
    for (p = 0; p < t; p += 2) b.push(parseInt(e.substr(p, 2), 16));
    var algo = b[0];
    if (algo < 1 || algo > 7) return null;
    var i = (b[1] | (b[2] << 8) | (b[3] << 16) | (b[4] << 24)) | 0;
    var O = Math.imul || function (x, y) { var lo = x & 65535, ly = y & 65535, r = ((x >>> 16 & 65535) * ly + lo * (y >>> 16 & 65535) & 65535) << 16; return lo * ly + r | 0; };
    var gen;
    if (algo === 1) gen = function () { i = O(i, 1664525) + 0x3c6ef35f | 0; return i & 255; };
    else if (algo === 2) gen = function () { i |= 0; i ^= i << 13; i ^= i >>> 17; i ^= i << 5; i |= 0; return i & 255; };
    else if (algo === 3) gen = function () { i = i + 0x9e3779b9 | 0; var x = i; x ^= x >>> 16; x = O(x, 0x85ebca77) | 0; x ^= x >>> 13; x = O(x, 0xc2b2ae3d) | 0; x ^= x >>> 16; return x & 255; };
    else if (algo === 4) gen = function () { i = i + 0x6d2b79f5 | 0; var x = (i << 7) | (i >>> 25); x = x + 0x9e3779b9 | 0; x ^= x >>> 11; x = O(x, 0x27d4eb2d) | 0; return x & 255; };
    else if (algo === 5) gen = function () { i |= 0; i ^= i << 7; i ^= i >>> 9; i ^= i << 8; i = i + 0xa5a5a5a5 | 0; return i & 255; };
    else if (algo === 6) gen = function () { i = O(i, 0x2c9277b5) + 0xac564b05 | 0; return (i ^ (i >>> 18)) >>> (i >>> 27 & 31) & 255; };
    else gen = function () { i = i + 0x9e3779b9 | 0; var x = i ^ (i << 5); x = O(x, 0x7feb352d) | 0; x ^= x >>> 15; x = O(x, 0x846ca68b) | 0; return x & 255; };
    var bytes = [];
    for (p = 5; p < b.length; p++) bytes.push((b[p] ^ gen()) & 255);
    var pct = '';
    for (p = 0; p < bytes.length; p++) { var h = bytes[p].toString(16); pct += '%' + (h.length < 2 ? '0' + h : h); }
    var s;
    try { s = decodeURIComponent(pct); } catch (x) { s = ''; for (p = 0; p < bytes.length; p++) s += String.fromCharCode(bytes[p]); }
    return /^[\x20-\x7E]+$/.test(s) ? s : null;
  }

  function xhDecodeUrl(v) {
    if (typeof v !== 'string' || !v) return v;
    var d = xhDecodeHex(v);
    return d !== null ? d : v;
  }

  // Плеер заменяет первую часть хоста (video-nss-h -> video-nss-b) по таблице hostMap
  function xhApplyHost(url, mapped) {
    if (!url || !mapped) return url;
    return url.replace(/^(https?:\/\/|\/\/)([^.\/]+)(\.)/, function (m, a, b, c) { return a + mapped + c; });
  }

  // xHamster сам решает по IP запрашивающего, размывать ли превью (ageVerificationInfo.isBlurredMedia в window.appContext).
  // Через воркер сайт видит IP Cloudflare (другой регион) и отдаёт размытые превью для пользовательских видео
  function xhBlurInfo(html) {
    var b = /"isBlurredMedia"\s*:\s*(true|false)/.exec(html || '');
    var c = /"country"\s*:\s*"([A-Za-z]{2})"/.exec(html || '');
    return { blurred: !!(b && b[1] === 'true'), known: !!b, country: c ? c[1].toUpperCase() : '?' };
  }

  // Запрос страницы xHamster с перебором способов и подробным логом каждой попытки.
  // Если пришло не то (нет window.initials, челлендж, пустой ответ), пробуем следующий способ: прямой/воркер по кругу
  function xhGet(url, opt, ok, fail) {
    opt = opt || {};
    xhEnv();
    var proxyOn = Lampa.Storage.get('pisi_cors_proxy', false) === true;
    // Прямой запрос к xHamster на многих клиентах Lampa всегда падает с 103 (Cloudflare Early Hints), поэтому воркер идёт первым,
    // а прямой остаётся запасным; после первого же 103 прямые попытки пропускаются до перезапуска
    var plan = ['proxy', 'proxy', 'direct', 'proxy', 'proxy', 'direct'];
    if (Lampa.Storage.get('pisi_proxy_fallback', true) === false && !proxyOn) plan = ['direct', 'direct', 'direct'];
    if (opt.plan) plan = opt.plan;
    var check = opt.check || function (t) { return t.indexOf('window.initials') >= 0 ? '' : 'в ответе нет window.initials'; };
    var label = opt.label || 'GET';
    var reasons = [];
    var n = 0, t00 = Date.now(), done = false;

    var step = function () {
      if (done) return;
      while (n < plan.length && plan[n] === 'direct' && xhDirect103 && plan.indexOf('proxy') >= 0) n++;
      if (n >= plan.length) {
        done = true;
        xhLog('error', label + ': все ' + plan.length + ' попыток неудачны за ' + (Date.now() - t00) + ' мс. Причины: ' + reasons.join(' | '));
        fail(reasons[reasons.length - 1] || 'нет ответа');
        return;
      }
      var mode = plan[n];
      n++;
      var no = n + '/' + plan.length;
      var t0 = Date.now();
      var target = mode === 'proxy' ? (XH_PROXY || CORS_PROXY) + encodeURIComponent(url) : url;
      var headers = mode === 'proxy' ? xhProxyHeaders(opt.referer) : xhDirectHeaders(opt.referer);
      xhLog('log', label + ' #' + no + ' ' + mode + ' -> ' + url + ' (заголовков: ' + Object.keys(headers).length + ')');

      var finished = false;
      var next = function (why) {
        if (finished) return;
        finished = true;
        reasons.push('#' + no + ' ' + mode + ': ' + why);
        xhLog('warn', label + ' #' + no + ' ' + mode + ' неудача за ' + (Date.now() - t0) + ' мс: ' + why);
        setTimeout(step, 350 * n);
      };

      try {
        var req = new Lampa.Reguest();
        req.native(target, function (res) {
          if (finished) return;
          if (res && typeof res === 'object') { try { res = JSON.stringify(res); } catch (e) { } }
          res = String(res || '');
          var ms = Date.now() - t0;
          if (!res) { next('пустой ответ (' + ms + ' мс)'); return; }
          var bad = check(res);
          if (bad) {
            var title = (/<title[^>]*>([^<]*)/i.exec(res) || [])[1] || '';
            next(bad + '; len=' + res.length + ' title="' + title.replace(/\s+/g, ' ').trim().slice(0, 80) + '"' + (looksBlocked(res) ? ' ПОХОЖЕ НА ЧЕЛЛЕНДЖ/БЛОК' : '') +
              ' head=' + res.replace(/\s+/g, ' ').slice(0, 200));
            return;
          }
          finished = true;
          done = true;
          xhLog('log', label + ' #' + no + ' ' + mode + ' OK за ' + ms + ' мс, len=' + res.length + (n > 1 ? ' (с ' + n + '-й попытки)' : ''));
          ok(res, mode);
        }, function (e) {
          var et = xhErr(e);
          if (mode === 'direct' && /Invalid response from server:?\s*103|status=103/.test(et) && !xhDirect103) {
            xhDirect103 = true;
            xhLog('warn', 'прямой запрос даёт 103 (Cloudflare Early Hints) - на этом клиенте это постоянно, дальше только воркер');
          }
          next('ошибка запроса за ' + (Date.now() - t0) + ' мс: ' + et);
        }, false, { dataType: 'text', timeout: 15000, headers: headers });
      } catch (ex) {
        next('исключение: ' + String(ex));
      }
    };
    step();
  }

  // Диагностика запуска: что отвечает CDN на master/media-плейлист/сегмент (с телефона, как плеер)
  function xhProbe(master, referer) {
    var abs = function (rel, base) { try { return new URL(rel, base).href; } catch (e) { return ''; } };
    var first = function (txt) {
      var ls = String(txt || '').split(/\r?\n/);
      for (var i = 0; i < ls.length; i++) { var l = ls[i].trim(); if (l && l.charAt(0) !== '#') return l; }
      return '';
    };
    var get = function (u, hdr, cb, what) {
      var t0 = Date.now();
      try {
        var r = new Lampa.Reguest();
        r.native(u, function (res) {
          if (res && typeof res === 'object') { try { res = JSON.stringify(res); } catch (e) { } }
          res = String(res || '');
          xhLog('log', 'проверка ' + what + ': OK ' + (Date.now() - t0) + ' мс, len=' + res.length + ' ' + u.slice(-70));
          cb(res);
        }, function (e) {
          xhLog('error', 'проверка ' + what + ': ОШИБКА ' + xhErr(e) + ' ' + u.slice(-70));
          cb(null);
        }, false, { dataType: 'text', timeout: 10000, headers: hdr });
      } catch (ex) { xhLog('error', 'проверка ' + what + ': исключение ' + ex); cb(null); }
    };
    var hdr = { 'Accept': '*/*', 'Accept-Language': 'ru-RU,ru;q=0.6' };
    if (xhIsAndroid()) { hdr['Referer'] = referer; hdr['Origin'] = XH_BASE; hdr['User-Agent'] = XH_UA; }
    get(master, hdr, function (m) {
      if (m === null) return;
      if (!/#EXTM3U/.test(m)) xhLog('error', 'master не похож на плейлист: ' + m.replace(/\s+/g, ' ').slice(0, 150));
      var v = abs(first(m), master);
      if (!v) return;
      get(v, hdr, function (pl) {
        if (pl === null) return;
        var map = /#EXT-X-MAP:[^\n]*URI="([^"]+)"/.exec(pl);
        var seg = abs(map ? map[1] : first(pl), v);
        if (!seg) return;
        var h2 = {}; for (var k in hdr) h2[k] = hdr[k]; h2['Range'] = 'bytes=0-1';
        get(seg, h2, function () { }, 'сегмент');
      }, 'media-плейлист');
    }, 'master');
  }

  // События встроенного плеера Lampa: пишем в лог xHamster, только пока играет наш поток
  var xhPlaying = { url: '', t: 0 };
  (function hookPlayerEvents() {
    try {
      var L = Lampa.PlayerVideo && Lampa.PlayerVideo.listener;
      if (!L || !L.follow) return;
      ['error', 'waiting', 'canplay', 'ended'].forEach(function (ev) {
        L.follow(ev, function (e) {
          if (!xhPlaying.url || Date.now() - xhPlaying.t > 3 * 3600 * 1000) return;
          var d = '';
          try { d = JSON.stringify(e).slice(0, 300); } catch (x) { d = String(e); }
          xhLog(ev === 'error' ? 'error' : 'log', 'плеер: ' + ev + ' ' + d);
        });
      });
    } catch (e) { }
  })();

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
      name: 'xHamster',
      baseUrl: 'https://ru.xhamster.com',
      sorts: [
        { title: 'Рекомендации', value: '' },
        { title: 'Новые', value: 'newest' },
        { title: 'Лучшие за неделю', value: 'best/weekly' },
        { title: 'Лучшие за месяц', value: 'best/monthly' },
        { title: 'HD', value: 'hd' },
        { title: '4K', value: '4k' }
      ],
      categories: [{ title: 'Все', slug: '' }],
      // Группы по темам, как на странице «Категории» xHamster. В меню это отдельные кнопки-разделы со стрелкой ›
      catGroups: [
        { title: 'Производство', items: [
          { title: '3D', slug: 'categories/3d' },
          { title: 'JAV', slug: 'categories/jav' },
          { title: 'PMV', slug: 'categories/pmv' },
          { title: 'POV', slug: 'categories/pov' },
          { title: 'Passthrough', slug: 'categories/passthrough' },
          { title: 'Show', slug: 'categories/show' },
          { title: 'Без цензуры', slug: 'categories/uncensored' },
          { title: 'Веб-камера', slug: 'categories/webcam' },
          { title: 'Винтаж', slug: 'categories/vintage' },
          { title: 'Гонзо', slug: 'categories/gonzo' },
          { title: 'Домашнее', slug: 'categories/homemade' },
          { title: 'За кулисами', slug: 'categories/behind-the-scenes' },
          { title: 'Интерактивное', slug: 'categories/interactive' },
          { title: 'История', slug: 'categories/story' },
          { title: 'Крупным планом', slug: 'categories/close-up' },
          { title: 'Любительницы', slug: 'categories/amateur' },
          { title: 'Мультфильмы', slug: 'categories/cartoon' },
          { title: 'Подборка', slug: 'categories/compilation' },
          { title: 'Подписи', slug: 'categories/caption' },
          { title: 'Порнозвезды', slug: 'categories/pornstar' },
          { title: 'Приколы', slug: 'categories/funny' },
          { title: 'Ретро', slug: 'categories/retro' },
          { title: 'Хентай', slug: 'categories/hentai' },
          { title: 'Эротика (Softcore)', slug: 'categories/softcore' },
          { title: 'Эротика (Erotica)', slug: 'categories/erotica' }
        ] },
        { title: 'Действия', items: [
          { title: '69', slug: 'categories/69' },
          { title: 'Сперма на ступнях', slug: 'categories/cum-on-feet' },
          { title: 'Анал', slug: 'categories/anal' },
          { title: 'Анал в рот', slug: 'categories/ass-to-mouth' },
          { title: 'Анальная мастурбация', slug: 'categories/anal-masturbation' },
          { title: 'Анилингус', slug: 'categories/rimjob' },
          { title: 'Бритье', slug: 'categories/shaving' },
          { title: 'Буккаке', slug: 'categories/bukkake' },
          { title: 'Верхом', slug: 'categories/riding' },
          { title: 'Гейпинг', slug: 'categories/gaping' },
          { title: 'Глотает сперму', slug: 'categories/cum-swallowing' },
          { title: 'Глубокая глотка', slug: 'categories/deep-throat' },
          { title: 'Групповой минет', slug: 'categories/blowbang' },
          { title: 'Грязные разговоры', slug: 'categories/dirty-talk' },
          { title: 'Двойное проникновение', slug: 'categories/double-penetration' },
          { title: 'Ебля в рот', slug: 'categories/face-fuck' },
          { title: 'Женская мастурбация', slug: 'categories/female-masturbation' },
          { title: 'Жесткий анал', slug: 'categories/rough-anal' },
          { title: 'Жесткий секс (Rough sex)', slug: 'categories/rough-sex' },
          { title: 'Жесткий секс (Brutal sex)', slug: 'categories/brutal-sex' },
          { title: 'Засветы', slug: 'categories/flashing' },
          { title: 'Йога', slug: 'categories/yoga' },
          { title: 'Камшот', slug: 'categories/cumshot' },
          { title: 'Кончил в рот', slug: 'categories/cum-in-mouth' },
          { title: 'Крики', slug: 'categories/screaming' },
          { title: 'Кримпай', slug: 'categories/creampie' },
          { title: 'Куннилингус', slug: 'categories/cunnilingus' },
          { title: 'Лизание жопы', slug: 'categories/ass-licking' },
          { title: 'Лизание киски', slug: 'categories/eating-pussy' },
          { title: 'Массаж', slug: 'categories/massage' },
          { title: 'Массаж простаты', slug: 'categories/prostate-massage' },
          { title: 'Между сисек', slug: 'categories/titty-fucking' },
          { title: 'Минет', slug: 'categories/blowjob' },
          { title: 'Миссионерская поза', slug: 'categories/missionary' },
          { title: 'Наездница', slug: 'categories/cowgirl' },
          { title: 'Ножницы', slug: 'categories/scissoring' },
          { title: 'Обмен спермой', slug: 'categories/cumswap' },
          { title: 'Оргазм', slug: 'categories/orgasm' },
          { title: 'Пальцами', slug: 'categories/fingering' },
          { title: 'Пеггинг', slug: 'categories/pegging' },
          { title: 'Поцелуи', slug: 'categories/kissing' },
          { title: 'Прелюдия', slug: 'categories/foreplay' },
          { title: 'Раком', slug: 'categories/doggy-style' },
          { title: 'Сидение на лице', slug: 'categories/facesitting' },
          { title: 'Сквирт', slug: 'categories/squirting' },
          { title: 'Сперма на лице', slug: 'categories/facial' },
          { title: 'Сперма на сиськах', slug: 'categories/cum-on-tits' },
          { title: 'Стоны', slug: 'categories/moaning' },
          { title: 'Стриптиз', slug: 'categories/striptease' },
          { title: 'Сухой секс', slug: 'categories/dry-humping' },
          { title: 'Счастливый конец', slug: 'categories/happy-ending' },
          { title: 'Тверк', slug: 'categories/twerking' },
          { title: 'Фистинг', slug: 'categories/fisting' },
          { title: 'Футджоб', slug: 'categories/footjob' },
          { title: 'Хампинг', slug: 'categories/humping' },
          { title: 'Хенджоб', slug: 'categories/handjob' },
          { title: 'Эджинг', slug: 'categories/edging' },
          { title: 'Экстремальное введение', slug: 'categories/extreme-insertion' }
        ] },
        { title: 'Фетиш', items: [
          { title: 'CEI', slug: 'categories/cei' },
          { title: 'Ахегао', slug: 'categories/ahegao' },
          { title: 'БДСМ', slug: 'categories/bdsm' },
          { title: 'Боди-арт', slug: 'categories/body-paint' },
          { title: 'Болбастинг', slug: 'categories/ballbusting' },
          { title: 'Бондаж', slug: 'categories/bondage' },
          { title: 'Бондаж клейкой лентой', slug: 'categories/tape-bondage' },
          { title: 'Борьба', slug: 'categories/wrestling' },
          { title: 'В масле', slug: 'categories/oiled' },
          { title: 'Воздушный шар', slug: 'categories/balloon' },
          { title: 'Врезавшиеся трусики', slug: 'categories/wedgie' },
          { title: 'Гинекологический фетиш', slug: 'categories/gyno-fetish' },
          { title: 'Гоккун', slug: 'categories/gokkun' },
          { title: 'Доминирование', slug: 'categories/domination' },
          { title: 'Еда', slug: 'categories/food' },
          { title: 'Жмет педаль', slug: 'categories/pedal-pumping' },
          { title: 'Игры с воском', slug: 'categories/wax-play' },
          { title: 'Извращения', slug: 'categories/kinky' },
          { title: 'Контроль оргазма', slug: 'categories/orgasm-control' },
          { title: 'Контроль сознания', slug: 'categories/mind-control' },
          { title: 'Курение', slug: 'categories/smoking' },
          { title: 'Лактация', slug: 'categories/lactating' },
          { title: 'Лесбийское доминирование', slug: 'categories/lezdom' },
          { title: 'Мокрые и грязные', slug: 'categories/wet-messy' },
          { title: 'Молоко', slug: 'categories/milk' },
          { title: 'На публике', slug: 'categories/dogging' },
          { title: 'Наказание', slug: 'categories/punishment' },
          { title: 'Неудобный бондаж', slug: 'categories/predicament-bondage' },
          { title: 'Пердеж', slug: 'categories/farting' },
          { title: 'Петплей', slug: 'categories/pet-play' },
          { title: 'Писсинг', slug: 'categories/pissing' },
          { title: 'Плевки', slug: 'categories/spitting' },
          { title: 'Подвешивание в бондаже', slug: 'categories/suspension-bondage' },
          { title: 'Подмышки', slug: 'categories/armpit' },
          { title: 'Поклонение ногам', slug: 'categories/foot-worship' },
          { title: 'Покорные', slug: 'categories/submissive' },
          { title: 'Поощрение маленького пениса', slug: 'categories/small-penis-encouragement' },
          { title: 'Порка', slug: 'categories/whipping' },
          { title: 'Пояс верности', slug: 'categories/chastity' },
          { title: 'Презерватив', slug: 'categories/condom' },
          { title: 'Пытки члена', slug: 'categories/cbt' },
          { title: 'Расовые игры', slug: 'categories/raceplay' },
          { title: 'Связанные (Hogtied)', slug: 'categories/hogtied' },
          { title: 'Связанные (Tied up)', slug: 'categories/tied-up' },
          { title: 'Сисси', slug: 'categories/sissy' },
          { title: 'Спанкинг', slug: 'categories/spanking' },
          { title: 'Странная', slug: 'categories/weird' },
          { title: 'Трамплинг', slug: 'categories/trampling' },
          { title: 'Удушение', slug: 'categories/smothering' },
          { title: 'Унижение', slug: 'categories/humiliation' },
          { title: 'Унижение маленького пениса', slug: 'categories/small-penis-humiliation' },
          { title: 'Фемдом', slug: 'categories/femdom' },
          { title: 'Фетиш', slug: 'categories/fetish' },
          { title: 'Фетиш волос на теле', slug: 'categories/body-hair-fetish' },
          { title: 'Фетиш живота', slug: 'categories/belly-fetish' },
          { title: 'Фетиш лица', slug: 'categories/face-fetish' },
          { title: 'Фетиш рта', slug: 'categories/mouth-fetish' },
          { title: 'Фетиш рук', slug: 'categories/hand-fetish' },
          { title: 'Фут фетиш', slug: 'categories/foot-fetish' },
          { title: 'Футанари', slug: 'categories/futanari' },
          { title: 'Человеческая мебель', slug: 'categories/human-furniture' },
          { title: 'Человеческая пепельница', slug: 'categories/human-ashtray' },
          { title: 'Шибари', slug: 'categories/shibari' },
          { title: 'Щекотка', slug: 'categories/tickling' },
          { title: 'Электростимуляция', slug: 'categories/estim' }
        ] },
        { title: 'Ориентация', items: [
          { title: 'Бисексуалы', slug: 'categories/bisexual' },
          { title: 'Лесбиянки', slug: 'categories/lesbian' }
        ] },
        { title: 'Возраст', items: [
          { title: '18 летние', slug: 'categories/18-year-old' },
          { title: 'Бабушки', slug: 'categories/granny' },
          { title: 'Гилфа', slug: 'categories/gilf' },
          { title: 'Зрелые', slug: 'categories/mature' },
          { title: 'Красотки', slug: 'categories/babe' },
          { title: 'Милфа', slug: 'categories/milf' },
          { title: 'Молодые и старые', slug: 'categories/old-young' },
          { title: 'Пума', slug: 'categories/cougar' },
          { title: 'Старики', slug: 'categories/old-man' },
          { title: 'Тинейджерки', slug: 'categories/teen' }
        ] },
        { title: 'Этнос', items: [
          { title: 'AMWF', slug: 'categories/amwf' },
          { title: 'Азиатки', slug: 'categories/asian' },
          { title: 'Американки', slug: 'categories/american' },
          { title: 'Арабки', slug: 'categories/arab' },
          { title: 'Африканки', slug: 'categories/african' },
          { title: 'Дези', slug: 'categories/desi' },
          { title: 'Еврейки', slug: 'categories/jewish' },
          { title: 'Европейки', slug: 'categories/european' },
          { title: 'Латинки', slug: 'categories/latina' },
          { title: 'Межрасовое', slug: 'categories/interracial' },
          { title: 'Негры', slug: 'categories/black' },
          { title: 'ЮАР', slug: 'categories/mzansi' }
        ] },
        { title: 'Тело', items: [
          { title: 'PAWG', slug: 'categories/pawg' },
          { title: 'SSBBW', slug: 'categories/ssbbw' },
          { title: 'Ампутантки', slug: 'categories/amputee' },
          { title: 'Беременные', slug: 'categories/pregnant' },
          { title: 'Бодибилдерши', slug: 'categories/fbb' },
          { title: 'Большие жопы', slug: 'categories/big-ass' },
          { title: 'Большие натуральные сиськи', slug: 'categories/big-natural-tits' },
          { title: 'Большие соски', slug: 'categories/big-nipples' },
          { title: 'Большие титьки', slug: 'categories/big-tits' },
          { title: 'Большой белый член', slug: 'categories/bwc' },
          { title: 'Большой клитор', slug: 'categories/big-clit' },
          { title: 'Большой черный член', slug: 'categories/bbc' },
          { title: 'Большой член', slug: 'categories/big-cock' },
          { title: 'Великанши', slug: 'categories/giantess' },
          { title: 'Верблюжья лапка', slug: 'categories/cameltoe' },
          { title: 'Волосатые', slug: 'categories/hairy' },
          { title: 'Гермафродитки', slug: 'categories/hermaphrodite' },
          { title: 'Гибкие', slug: 'categories/flexible' },
          { title: 'Гигантский член', slug: 'categories/monster-cock' },
          { title: 'Голые', slug: 'categories/nude' },
          { title: 'Жопа', slug: 'categories/ass' },
          { title: 'Загорелые девушки', slug: 'categories/tan-girl' },
          { title: 'Идеальное тело', slug: 'categories/perfect-body' },
          { title: 'Карлицы', slug: 'categories/midget' },
          { title: 'Клитор', slug: 'categories/clit' },
          { title: 'Красивая девушка', slug: 'categories/beauty' },
          { title: 'Маленькие сиськи', slug: 'categories/small-tits' },
          { title: 'Милые', slug: 'categories/cute' },
          { title: 'Миниатюрные', slug: 'categories/petite' },
          { title: 'Мускулистые женщины', slug: 'categories/muscular-woman' },
          { title: 'Ноги', slug: 'categories/legs' },
          { title: 'Огромные', slug: 'categories/giant' },
          { title: 'Отвисшие сиськи', slug: 'categories/saggy-tits' },
          { title: 'Пизда', slug: 'categories/pussy' },
          { title: 'Пирсинг', slug: 'categories/piercing' },
          { title: 'Пухлые', slug: 'categories/chubby' },
          { title: 'Пухлые соски', slug: 'categories/puffy-nipples' },
          { title: 'Силиконовые сиськи', slug: 'categories/fake-tits' },
          { title: 'Сиськи', slug: 'categories/tits' },
          { title: 'Соски', slug: 'categories/nipples' },
          { title: 'Тату', slug: 'categories/tattoo' },
          { title: 'Толстушки', slug: 'categories/bbw' },
          { title: 'Тугая киска', slug: 'categories/tight-pussy' },
          { title: 'Худые', slug: 'categories/skinny' },
          { title: 'Экзотика', slug: 'categories/exotic' }
        ] },
        { title: 'Волосы', items: [
          { title: 'Блондинки', slug: 'categories/blonde' },
          { title: 'Брюнетки', slug: 'categories/brunette' },
          { title: 'Длинные волосы', slug: 'categories/long-hair' },
          { title: 'Короткие волосы', slug: 'categories/short-hair' },
          { title: 'Рыжая', slug: 'categories/redhead' },
          { title: 'Цветные волосы', slug: 'categories/colored-hair' }
        ] },
        { title: 'Количество участников', items: [
          { title: 'Генгбенг', slug: 'categories/gangbang' },
          { title: 'Групповой секс', slug: 'categories/group-sex' },
          { title: 'Оргия', slug: 'categories/orgy' },
          { title: 'Пара', slug: 'categories/couple' },
          { title: 'Секс вчетвером', slug: 'categories/foursome' },
          { title: 'Соло', slug: 'categories/solo' },
          { title: 'Тройничок', slug: 'categories/threesome' }
        ] },
        { title: 'Секс-игрушки', items: [
          { title: 'Hitachi', slug: 'categories/hitachi' },
          { title: 'Анальная пробка', slug: 'categories/butt-plug' },
          { title: 'Анальные бусы', slug: 'categories/anal-beads' },
          { title: 'Вибратор', slug: 'categories/vibrator' },
          { title: 'Двойное дилдо', slug: 'categories/double-dildo' },
          { title: 'Дилдо', slug: 'categories/dildo' },
          { title: 'Клизма', slug: 'categories/enema' },
          { title: 'Кляп во рту', slug: 'categories/ball-gagged' },
          { title: 'Накачка киски', slug: 'categories/pussy-pump' },
          { title: 'С завязанными глазами', slug: 'categories/blindfolded' },
          { title: 'Секс-игрушки', slug: 'categories/sex-toy' },
          { title: 'Секс-машина', slug: 'categories/fucking-machine' },
          { title: 'Сибиан', slug: 'categories/sybian' },
          { title: 'Страпон', slug: 'categories/strapon' }
        ] },
        { title: 'Одежда', items: [
          { title: 'Бикини', slug: 'categories/bikini' },
          { title: 'В джинсах', slug: 'categories/jeans' },
          { title: 'В маске', slug: 'categories/masked' },
          { title: 'В чулках', slug: 'categories/stockings' },
          { title: 'В юбке', slug: 'categories/skirt' },
          { title: 'Кожа', slug: 'categories/leather' },
          { title: 'Колготки', slug: 'categories/pantyhose' },
          { title: 'Комбинезон-боди', slug: 'categories/bodystocking' },
          { title: 'Кружевное белье', slug: 'categories/lingerie' },
          { title: 'Латекс', slug: 'categories/latex' },
          { title: 'Леггинсы', slug: 'categories/leggings' },
          { title: 'Лифчик', slug: 'categories/bra' },
          { title: 'На каблуках', slug: 'categories/high-heels' },
          { title: 'Нейлон', slug: 'categories/nylon' },
          { title: 'Носки', slug: 'categories/socks' },
          { title: 'Очки', slug: 'categories/glasses' },
          { title: 'Перчатки', slug: 'categories/gloves' },
          { title: 'Спандекс', slug: 'categories/spandex' },
          { title: 'Стринги', slug: 'categories/thong' },
          { title: 'Трусики', slug: 'categories/panties' },
          { title: 'Форма', slug: 'categories/uniform' },
          { title: 'Чулки в сетку', slug: 'categories/fishnet' },
          { title: 'Школьная форма', slug: 'categories/school-uniform' }
        ] },
        { title: 'Сценарий', items: [
          { title: 'ASMR', slug: 'categories/asmr' },
          { title: 'CFNM', slug: 'categories/cfnm' },
          { title: 'CMNF', slug: 'categories/cmnf' },
          { title: 'E-girl', slug: 'categories/e-girl' },
          { title: 'Агент', slug: 'categories/agent' },
          { title: 'Близняшки', slug: 'categories/twins' },
          { title: 'Борьба', slug: 'categories/fighting' },
          { title: 'Босс', slug: 'categories/boss' },
          { title: 'Вампиры', slug: 'categories/vampire' },
          { title: 'Вечеринка', slug: 'categories/party' },
          { title: 'Военные', slug: 'categories/military' },
          { title: 'Вуайеризм', slug: 'categories/voyeur' },
          { title: 'Геймерши', slug: 'categories/gamer-girl' },
          { title: 'Гетто', slug: 'categories/ghetto' },
          { title: 'Глорихол', slug: 'categories/glory-hole' },
          { title: 'Голые на публике', slug: 'categories/public-nudity' },
          { title: 'Горничная', slug: 'categories/maid' },
          { title: 'Госпожа', slug: 'categories/mistress' },
          { title: 'Готика', slug: 'categories/gothic' },
          { title: 'Готовка', slug: 'categories/cook' },
          { title: 'Девственницы', slug: 'categories/virgin' },
          { title: 'Девушка', slug: 'categories/girlfriend' },
          { title: 'День Рождения', slug: 'categories/birthday' },
          { title: 'День святого Валентина', slug: 'categories/valentines-day' },
          { title: 'Доктор', slug: 'categories/doctor' },
          { title: 'Домохозяйки', slug: 'categories/housewife' },
          { title: 'Жена', slug: 'categories/wife' },
          { title: 'Жена секс-вайф', slug: 'categories/wife-sharing' },
          { title: 'Женские драки', slug: 'categories/catfight' },
          { title: 'Задроты', slug: 'categories/nerd' },
          { title: 'Зайчик', slug: 'categories/bunny' },
          { title: 'Застряла', slug: 'categories/stuck' },
          { title: 'Злодеи', slug: 'categories/baddie' },
          { title: 'Знаменитости', slug: 'categories/celebrity' },
          { title: 'Игра', slug: 'categories/game' },
          { title: 'Измена', slug: 'categories/cheating' },
          { title: 'Инопланетянки', slug: 'categories/alien' },
          { title: 'Инструкция по дрочке', slug: 'categories/joi' },
          { title: 'Кастинг', slug: 'categories/casting' },
          { title: 'Клоуны', slug: 'categories/clown' },
          { title: 'Комикс', slug: 'categories/comic' },
          { title: 'Косплей', slug: 'categories/cosplay' },
          { title: 'Кукла', slug: 'categories/doll' },
          { title: 'Куколд', slug: 'categories/cuckold' },
          { title: 'Мамки', slug: 'categories/mom' },
          { title: 'Медицина', slug: 'categories/medical' },
          { title: 'Медсестра', slug: 'categories/nurse' },
          { title: 'Монашки', slug: 'categories/nun' },
          { title: 'Монстры', slug: 'categories/monster' },
          { title: 'Незнакомки', slug: 'categories/stranger' },
          { title: 'Нимфоманки', slug: 'categories/nympho' },
          { title: 'Нудизм', slug: 'categories/nudist' },
          { title: 'Няня', slug: 'categories/babysitter' },
          { title: 'Обмен женами', slug: 'categories/wife-swap' },
          { title: 'Обмен телами', slug: 'categories/body-swap' },
          { title: 'Обратный генгбенг', slug: 'categories/reverse-gangbang' },
          { title: 'Остановка времени', slug: 'categories/time-stop' },
          { title: 'Официантки', slug: 'categories/waitress' },
          { title: 'Папочка', slug: 'categories/daddy' },
          { title: 'Пародия', slug: 'categories/parody' },
          { title: 'Первый раз', slug: 'categories/first-time' },
          { title: 'Пикап', slug: 'categories/pick-up' },
          { title: 'Под юбкой', slug: 'categories/upskirt' },
          { title: 'Полиция', slug: 'categories/police' },
          { title: 'Правда или действие', slug: 'categories/truth-or-dare' },
          { title: 'Принцесса', slug: 'categories/princess' },
          { title: 'Прослушивание', slug: 'categories/audition' },
          { title: 'Публичный секс', slug: 'categories/public-sex' },
          { title: 'Рабыни', slug: 'categories/slave' },
          { title: 'Разговор', slug: 'categories/interview' },
          { title: 'Рождество', slug: 'categories/xmas' },
          { title: 'Ролевая игра', slug: 'categories/role-play' },
          { title: 'Романтика', slug: 'categories/romantic' },
          { title: 'Сантехник', slug: 'categories/plumber' },
          { title: 'Свадьба', slug: 'categories/wedding' },
          { title: 'Свингеры', slug: 'categories/swingers' },
          { title: 'Секретарша', slug: 'categories/secretary' },
          { title: 'Соблазнение', slug: 'categories/seduce' },
          { title: 'Соседка', slug: 'categories/neighbor' },
          { title: 'Спортивные', slug: 'categories/sport' },
          { title: 'Средние века', slug: 'categories/medieval' },
          { title: 'Страстная', slug: 'categories/passionate' },
          { title: 'Студентки', slug: 'categories/coed' },
          { title: 'Супергероини', slug: 'categories/superhero' },
          { title: 'Сюрприз', slug: 'categories/surprise' },
          { title: 'Табу', slug: 'categories/taboo' },
          { title: 'Танцы', slug: 'categories/dance' },
          { title: 'Ужасы', slug: 'categories/horror' },
          { title: 'Уроки секса', slug: 'categories/sex-instruction' },
          { title: 'Утренний секс', slug: 'categories/morning' },
          { title: 'Ученицы', slug: 'categories/student' },
          { title: 'Учительница', slug: 'categories/teacher' },
          { title: 'Фантазия', slug: 'categories/fantasy' },
          { title: 'Хардкор', slug: 'categories/hardcore' },
          { title: 'Хэллоуин', slug: 'categories/halloween' },
          { title: 'Чирлидерши', slug: 'categories/cheerleader' },
          { title: 'Шаловливые', slug: 'categories/naughty' },
          { title: 'Эмо', slug: 'categories/emo' },
          { title: 'Эскорт', slug: 'categories/escort' }
        ] },
        { title: 'Местоположение', items: [
          { title: 'Автобус', slug: 'categories/bus' },
          { title: 'Бассейн', slug: 'categories/pool' },
          { title: 'Больница', slug: 'categories/hospital' },
          { title: 'В ванной', slug: 'categories/bathroom' },
          { title: 'В душе', slug: 'categories/shower' },
          { title: 'В машине', slug: 'categories/car' },
          { title: 'В офисе', slug: 'categories/office' },
          { title: 'В поезде', slug: 'categories/train' },
          { title: 'Деревня', slug: 'categories/village' },
          { title: 'Джунгли', slug: 'categories/jungle' },
          { title: 'Колледж', slug: 'categories/college' },
          { title: 'На кухне', slug: 'categories/kitchen' },
          { title: 'На пляже', slug: 'categories/beach' },
          { title: 'На улице', slug: 'categories/outdoor' },
          { title: 'На ферме', slug: 'categories/farm' },
          { title: 'Отель', slug: 'categories/hotel' },
          { title: 'Под водой', slug: 'categories/underwater' },
          { title: 'Сауна', slug: 'categories/sauna' },
          { title: 'Спортзал', slug: 'categories/gym' },
          { title: 'Такси', slug: 'categories/taxi' },
          { title: 'Туалет', slug: 'categories/toilet' },
          { title: 'Тюрьма', slug: 'categories/prison' },
          { title: 'Фитнес', slug: 'categories/fitness' }
        ] }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var base = XH_BASE;
        if (params.search) {
          // Как на сайте: слова через '+', регистр не важен (в HAR: /search/alysa+gap, дальше ?page=N)
          var q = String(params.search).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').toLowerCase();
          return base + '/search/' + encodeURIComponent(q).replace(/%20/g, '+') + (page > 1 ? '?page=' + page : '');
        }
        var path = params.cat || params.sort || '';
        if (path) return base + '/' + path + (page > 1 ? '/' + page : '');
        return base + (page > 1 ? '/' + page : '/');
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        xhLog('log', '=== список: page=' + (params.page || 1) + ' cat=' + (params.cat || '-') + ' sort=' + (params.sort || '-') + ' search=' + (params.search || '-'));
        var process = function (html, mode) {
          var list = [], via = 'initials';
          var data = null;
          try { data = xhInitials(html); } catch (e) { xhLog('error', 'список: JSON window.initials не разобран: ' + String(e) + ' (len=' + html.length + ')'); }

          if (data) {
            var thumbs = xhFindThumbs(data);
            if (thumbs) {
              for (var i = 0; i < thumbs.length; i++) {
                var t = thumbs[i];
                if (!t || !t.pageURL || t.videoType && t.videoType !== 'video') continue;
                list.push({
                  name: t.title || 'Видео',
                  picture: t.thumbURL || t.imageURL || '',
                  video: t.pageURL,
                  preview: t.trailerFallbackUrl || '',
                  time: xhDur(t.duration),
                  needParse: true,
                  source: 'xhamster',
                  bookmark: {}
                });
              }
            } else {
              xhLog('error', 'список: массив карточек не найден. Ключи initials: ' + Object.keys(data).slice(0, 25).join(','));
            }
          }

          // запасной путь: ссылки на видео прямо из HTML
          if (!list.length) {
            via = 'dom';
            try {
              var doc = new DOMParser().parseFromString(html, 'text/html');
              var as = doc.querySelectorAll('a[href*="/videos/"]');
              var seen = {};
              for (var j = 0; j < as.length; j++) {
                var a = as[j], href = a.getAttribute('href') || '';
                if (!href || seen[href]) continue;
                var img = a.querySelector('img');
                if (!img) continue;
                seen[href] = 1;
                list.push({
                  name: (img.getAttribute('alt') || a.getAttribute('title') || 'Видео').trim(),
                  picture: img.getAttribute('src') || img.getAttribute('data-src') || '',
                  video: absUrl(href, XH_BASE),
                  time: '',
                  needParse: true,
                  source: 'xhamster',
                  bookmark: {}
                });
              }
            } catch (e) { xhLog('error', 'список: запасной разбор HTML упал: ' + String(e)); }
          }

          var pages = 100;
          try {
            // На ленте число страниц лежит в paginationProps, на поиске - в paginationComponent / pagination (maxPages)
            var pg = data && (xhFindKey(data, 'paginationProps') || xhFindKey(data, 'paginationComponent') || xhFindKey(data, 'pagination'));
            var lastPg = pg && (pg.lastPageNumber || pg.maxPages);
            if (lastPg) pages = Math.min(parseInt(lastPg, 10) || 100, 1000);
          } catch (e) { }

          if (list.length) {
            xhLog('log', 'список: карточек ' + list.length + ' (' + via + ', через ' + mode + '), страниц ' + pages);
            success({ results: Utils.fixList(list), collection: true, total_pages: pages });
          } else {
            xhLog('error', 'список: 0 карточек. ' + pdbgHtml(html));
            error();
          }
        };

        xhGet(url, { label: 'список' }, function (html, mode) {
          try {
            var bl = xhBlurInfo(html);
            xhLog('log', 'список: isBlurredMedia=' + (bl.known ? bl.blurred : '?') + ' country=' + bl.country + ' через ' + mode);
          } catch (e) { xhLog('error', 'список: диагностика blur упала: ' + String(e)); }
          try {
            process(html, mode);
          } catch (e) {
            xhLog('error', 'список: исключение при разборе: ' + (e && e.stack ? e.stack : String(e)));
            error();
          }
        }, function () { error(); });
      },
      getVideoUrl: function (element, success, error) {
        xhLog('log', '=== видео: ' + element.video);
        xhGet(element.video, {
          label: 'видео',
          referer: XH_BASE + '/',
          check: function (t) {
            return t.indexOf('xplayerSettings') >= 0 ? '' : 'в ответе нет xplayerSettings';
          }
        }, function (html, mode) {
          var data;
          try { data = xhInitials(html); } catch (e) {
            xhLog('error', 'видео: JSON window.initials не разобран: ' + String(e));
            error('Не удалось разобрать страницу видео');
            return;
          }
          var xs = data && (data.xplayerSettings || data.xplayerSettings2);
          if (!xs || !xs.sources) {
            xhLog('error', 'видео: нет xplayerSettings.sources. Ключи: ' + (data ? Object.keys(data).slice(0, 30).join(',') : 'нет данных'));
            error('Источники видео не найдены');
            return;
          }
          var src = xs.sources, hm = data.hostMap || {};
          var qualityMap = {}, master = '', undecoded = 0;

          var fix = function (raw, key) {
            var u = xhDecodeUrl(raw);
            if (typeof u === 'string' && /^[0-9a-fA-F]{12,}$/.test(u)) { undecoded++; return ''; }
            u = xhApplyHost(u, hm[key]);
            return u || '';
          };

          try {
            if (src.hls) {
              ['h264', 'av1'].forEach(function (codec) {
                if (!src.hls[codec] || !src.hls[codec].url) return;
                var u = fix(src.hls[codec].url, 'hls.' + codec);
                xhLog('log', 'видео: hls.' + codec + ' -> ' + (u || 'НЕ РАСШИФРОВАНО'));
                // av1 на ТВ и старых WebView не играет, берём только как запасной, если h264 нет
                if (u && codec === 'h264') master = u;
                if (u && !master && codec === 'av1') master = u;
              });
            }
            var std = (src.standard && src.standard.h264) || [];
            for (var i = 0; i < std.length; i++) {
              var it = std[i];
              if (!it || !it.url || !/^\d+p$/.test(it.quality || '')) continue;
              var u2 = fix(it.url, 'standard.h264.' + it.quality + '.prime');
              if (u2 && /\.m3u8/i.test(u2)) qualityMap[it.quality] = u2;
              else xhLog('warn', 'видео: качество ' + it.quality + ' пропущено: ' + (u2 || 'не расшифровано'));
            }
          } catch (ex) {
            xhLog('error', 'видео: исключение при расшифровке: ' + String(ex));
          }

          if (undecoded) xhLog('error', 'видео: не расшифровано ссылок: ' + undecoded + ' (возможно, сменился алгоритм в плеере)');

          // от меньшего к большему, как привыкла Lampa
          var ordered = {};
          Object.keys(qualityMap).sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); }).forEach(function (k) { ordered[k] = qualityMap[k]; });
          if (master) ordered['Авто'] = master;

          var main = master || qualityDefault(qualityMap);
          if (!main) {
            xhLog('error', 'видео: ни одной рабочей ссылки. hls=' + JSON.stringify(Object.keys(src.hls || {})) + ' standard=' + JSON.stringify(Object.keys(src.standard || {})));
            error('Ссылка на видео не найдена');
            return;
          }
          // Если Lampa выбрала качество по настройке - играем его, иначе авто-мастер
          var pick = qualityDefault(qualityMap) || main;
          xhLog('log', 'видео: качества ' + Object.keys(ordered).join(', ') + '; играем ' + pick.slice(-60));
          xhPlaying.url = pick; xhPlaying.t = Date.now();
          // проверка CDN в фоне, не задерживая запуск
          try { xhProbe(master || pick, XH_BASE + '/'); } catch (e) { }
          success(pick, ordered, {
            headers: { 'Referer': XH_BASE + '/', 'Origin': XH_BASE, 'User-Agent': XH_UA },
            inner: true
          });
        }, function (why) { error('xHamster не отдал страницу видео'); });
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
                picture_direct: pic,
                picture: cdnImgProxy(pic),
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
          var mp4Def = null, hlsDef = null;
          defs.forEach(function (d) {
            if (d && d.format === 'mp4' && d.videoUrl) mp4Def = d;
            if (d && d.format === 'hls' && d.videoUrl) hlsDef = d;
          });

          // def -> { '1080p': url, ... }
          var resolveDef = function (def, cb) {
            var mediaUrl = def.videoUrl.indexOf('http') === 0 ? def.videoUrl : 'https://www.redtube.com' + def.videoUrl;
            if (!def.remote) { cb({ 'Auto': mediaUrl }); return; }
            fetchJson(mediaUrl, function (items) {
              var map = {};
              if (Array.isArray(items)) {
                items.forEach(function (it) {
                  if (it && it.videoUrl) {
                    var qRaw = it.quality || it.height || 'Auto';
                    var q = String(qRaw).indexOf('p') === -1 && /^\d+$/.test(String(qRaw)) ? qRaw + 'p' : String(qRaw);
                    map[q] = it.videoUrl;
                  }
                });
              }
              cb(map);
            }, function () { cb({}); }, { 'Referer': element.video, 'Accept': '*/*' });
          };

          // каждый формат: получить ссылки, проверить выбранное качество (для HLS - вплоть до первого сегмента);
          // берём первый формат, который реально отдаёт данные (порядок задаёт «Предпочитать MP4»)
          var RT_REF = 'https://www.redtube.com/';
          var order = preferMp4() ? [mp4Def, hlsDef] : [hlsDef, mp4Def];
          order = order.filter(function (d) { return !!d; });
          var tried = 0;

          var next = function () {
            if (tried >= order.length) {
              error('Redtube: CDN отклоняет ссылки (410/403) для этого видео');
              return;
            }
            var def = order[tried++];
            resolveDef(def, function (map) {
              var main = qualityDefault(map);
              if (!main) { next(); return; }
              var check = /\.m3u8/i.test(main) ? probeHls : probeMedia;
              // CDN отдаёт файлы только с Referer сайта (в браузере он всегда есть), поэтому и проверяем, и играем с ним
              check(main, function (ok) {
                if (ok) success(main, map, { headers: { 'Referer': RT_REF, 'Origin': 'https://www.redtube.com' } });
                else next();
              }, RT_REF);
            });
          };
          next();
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    pornhub: {
      name: 'Pornhub',
      baseUrl: 'https://rt.pornhub.com',
      sorts: [
        { title: 'Горячее', value: 'ht' },
        { title: 'Просматриваемые', value: 'mv' },
        { title: 'Лучший рейтинг', value: 'tr' },
        { title: 'Новое', value: 'cm' },
        { title: 'Длинные', value: 'lg' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: '360°', slug: '612' },
        { title: '60FPS', slug: '105' },
        { title: 'Closed Captions', slug: '732' },
        { title: 'FFM', slug: '761' },
        { title: 'Scissoring', slug: '532' },
        { title: 'Trans With Girl', slug: '572' },
        { title: 'Uncensored', slug: '712' },
        { title: 'Азиатки', slug: '1' },
        { title: 'Анальный секс', slug: '35' },
        { title: 'Арабское', slug: '98' },
        { title: 'БДСМ', slug: '10' },
        { title: 'Бисексуалы', slug: '76' },
        { title: 'Блондинки', slug: '9' },
        { title: 'Большая грудь', slug: '8' },
        { title: 'Большие члены', slug: '7' },
        { title: 'Бразильское', slug: '102' },
        { title: 'Британское', slug: '96' },
        { title: 'Брызги', slug: '69' },
        { title: 'Брюнетки', slug: '11' },
        { title: 'Буккаке', slug: '14' },
        { title: 'В школе', slug: '88' },
        { title: 'Веб-камера', slug: '61' },
        { title: 'Вечеринки', slug: '53' },
        { title: 'Гонзо', slug: '41' },
        { title: 'Грубый секс', slug: '67' },
        { title: 'Групповуха', slug: '80' },
        { title: 'Двойное проникновение', slug: '72' },
        { title: 'Девушки (соло)', slug: '492' },
        { title: 'Дрочит', slug: '20' },
        { title: 'Европейцы', slug: '55' },
        { title: 'Женский оргазм', slug: '502' },
        { title: 'Жесткий секс', slug: '21' },
        { title: 'За кадром', slug: '141' },
        { title: 'Звезды', slug: '12' },
        { title: 'Золотой дождь', slug: '211' },
        { title: 'Зрелые', slug: '28' },
        { title: 'Игрушки', slug: '23' },
        { title: 'Игры', slug: '881' },
        { title: 'Индийское', slug: '101' },
        { title: 'Итальянское', slug: '97' },
        { title: 'Кастинги', slug: '90' },
        { title: 'Кончают', slug: '16' },
        { title: 'Корейское', slug: '103' },
        { title: 'Косплей', slug: '241' },
        { title: 'Кремпай', slug: '15' },
        { title: 'Кунилингус', slug: '131' },
        { title: 'Курящие', slug: '91' },
        { title: 'Латинки', slug: '26' },
        { title: 'Лесбиянки', slug: '27' },
        { title: 'Любительское', slug: '3' },
        { title: 'Маленькая грудь', slug: '59' },
        { title: 'Мамочки', slug: '29' },
        { title: 'Массаж', slug: '78' },
        { title: 'Мастурбация', slug: '22' },
        { title: 'Межрассовый Секс', slug: '25' },
        { title: 'Минет', slug: '13' },
        { title: 'Музыка', slug: '121' },
        { title: 'Мулаты', slug: '17' },
        { title: 'Мультики', slug: '86' },
        { title: 'Мускулистые Мужчины', slug: '512' },
        { title: 'На публике', slug: '24' },
        { title: 'Немецкое', slug: '95' },
        { title: 'Ноги', slug: '93' },
        { title: 'Няни', slug: '89' },
        { title: 'Парни (соло)', slug: '92' },
        { title: 'Пародия', slug: '201' },
        { title: 'Пенсионеры / подростки', slug: '181' },
        { title: 'Подкаст', slug: '891' },
        { title: 'Попки', slug: '4' },
        { title: 'Приколы', slug: '32' },
        { title: 'Проверенное Любительское', slug: '138' },
        { title: 'Проверенные Модели', slug: '139' },
        { title: 'Проверенные Пары', slug: '482' },
        { title: 'Разное', slug: '57' },
        { title: 'Реальный секс', slug: '31' },
        { title: 'Ретро', slug: '43' },
        { title: 'Рогоносцы', slug: '242' },
        { title: 'Ролевые Игры', slug: '81' },
        { title: 'Романтическое', slug: '522' },
        { title: 'Русское', slug: '99' },
        { title: 'Рыжие', slug: '42' },
        { title: 'Секс втроем', slug: '65' },
        { title: 'Секс-оргия', slug: '2' },
        { title: 'Семейные фантазии', slug: '444' },
        { title: 'Страпон', slug: '542' },
        { title: 'Стриптиз', slug: '33' },
        { title: 'Татуированные Женщины', slug: '562' },
        { title: 'Толстушки', slug: '6' },
        { title: 'Удовлетворение пальцами', slug: '592' },
        { title: 'Фетиш', slug: '18' },
        { title: 'Фистинг', slug: '19' },
        { title: 'Французское', slug: '94' },
        { title: 'Чешское', slug: '100' },
        { title: 'Эксклюзивное', slug: '115' },
        { title: 'Японцы', slug: '111' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var base = 'https://rt.pornhub.com';
        if (params.search) {
          return base + '/video/search?search=' + encodeURIComponent(params.search) + '&page=' + page;
        }
        var q = [];
        if (params.cat) q.push('c=' + params.cat);
        if (params.sort) q.push('o=' + params.sort);
        q.push('page=' + page);
        return base + '/video?' + q.join('&');
      },
      loadList: function (params, success, error) {
        var url = this.buildUrl(params);
        var page = params.page || 1;
        // ссылки и превью Pornhub подписаны под IP запросившего, поэтому запросы только прямые (см. directOnly в fetchText)
        fetchText(url, function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            // основной список: результаты поиска или список категории; иначе все карточки на странице
            var items = doc.querySelectorAll('#videoListSearchResults li[data-video-vkey], ul.browseVideo-tabSplit li[data-video-vkey]');
            if (!items.length) items = doc.querySelectorAll('ul.videoList li[data-video-vkey]');
            if (!items.length) items = doc.querySelectorAll('li[data-video-vkey]');
            var list = [], seen = {};

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var key = item.getAttribute('data-video-vkey') || '';
              if (!key || seen[key]) continue;
              var img = item.querySelector('img.videoThumb, img');
              var titleEl = item.querySelector('.title a');
              var durEl = item.querySelector('.duration');
              if (!img) continue;

              var pic = img.getAttribute('src') || img.getAttribute('data-path') || img.getAttribute('data-mediumthumb') || '';
              if (!pic || pic.indexOf('data:') === 0) pic = img.getAttribute('data-path') || img.getAttribute('data-mediumthumb') || '';
              var title = ((titleEl && (titleEl.getAttribute('title') || titleEl.textContent)) || img.getAttribute('alt') || '').replace(/\s+/g, ' ').trim() || 'Видео';
              var duration = durEl ? durEl.textContent.replace(/\s+/g, '').trim() : '';

              seen[key] = true;
              list.push({
                name: title,
                picture: cdnImgProxy(pic),
                video: 'https://rt.pornhub.com/view_video.php?viewkey=' + key,
                picture_direct: pic,
                time: duration,
                needParse: true,
                source: 'pornhub',
                bookmark: {}
              });
            }

            if (!list.length) { error(); return; }

            // число страниц: самое большое число в пагинации; если есть «следующая» - не меньше page+1
            var maxPage = page;
            var nums = doc.querySelectorAll('.pagination3 li.page_number a, .pagination3 li.page_current span');
            for (var n = 0; n < nums.length; n++) {
              var v = parseInt((nums[n].textContent || '').trim(), 10);
              if (v > maxPage) maxPage = v;
            }
            var nextA = doc.querySelector('.pagination3 .page_next a[href]');
            var hasNext = !!(nextA && (nextA.getAttribute('href') || ''));
            var total = hasNext ? Math.max(maxPage, page + 1) : Math.max(maxPage, page);

            success({
              results: Utils.fixList(list),
              collection: true,
              total_pages: total
            });
          } catch (e) {
            error();
          }
        }, error, { 'Accept-Language': 'ru-RU,ru;q=0.9', 'Cookie': 'accessAgeDisclaimerPH=1' });
      },
      getVideoUrl: function (element, success, error) {
        var PH_REF = 'https://rt.pornhub.com/';
        fetchText(element.video, function (html) {
          var defs = extractJsonArray(html, '"mediaDefinitions"');
          if (!defs || !defs.length) {
            error('Потоки Pornhub не найдены (видео недоступно или удалено)');
            return;
          }
          var toQ = function (raw) {
            var s = String(raw === undefined || raw === null ? '' : raw).replace(/p$/i, '');
            return /^\d+$/.test(s) ? s + 'p' : '';
          };

          // HLS: на каждое качество отдельный master.m3u8 прямо в definitions
          var hlsMap = {}, hlsCount = 0, remoteDef = null;
          defs.forEach(function (d) {
            if (!d || !d.videoUrl) return;
            if (d.format === 'hls') {
              var q = toQ(d.quality || d.height);
              if (q) { hlsMap[q] = d.videoUrl; hlsCount++; }
            } else if (d.format === 'mp4' && d.remote) {
              remoteDef = d;
            }
          });

          // MP4: videoUrl - ссылка на API, которое отдаёт массив {quality, videoUrl}
          var loadMp4 = function (cb) {
            if (!remoteDef) { cb({}); return; }
            fetchJson(remoteDef.videoUrl, function (items) {
              var map = {};
              if (Array.isArray(items)) {
                items.forEach(function (it) {
                  if (!it || !it.videoUrl) return;
                  var q = toQ(it.quality || it.height);
                  if (q) map[q] = it.videoUrl;
                });
              }
              cb(map);
            }, function () { cb({}); }, { 'Referer': element.video, 'Accept': '*/*' });
          };

          var variants = [];
          var mp4First = preferMp4();
          var addHls = function (cb) { cb(hlsCount ? hlsMap : {}); };
          var order = mp4First ? [loadMp4, addHls] : [addHls, loadMp4];
          var tried = 0;

          var next = function () {
            if (tried >= order.length) {
              error('Pornhub: CDN отклоняет ссылки для этого видео');
              return;
            }
            order[tried++](function (map) {
              var main = qualityDefault(map);
              if (!main) { next(); return; }
              var check = /\.m3u8/i.test(main) ? probeHls : probeMedia;
              check(main, function (ok) {
                if (ok) success(main, map, { headers: { 'Referer': PH_REF, 'Origin': 'https://rt.pornhub.com' } });
                else next();
              }, PH_REF);
            });
          };
          next();
        }, function () {
          error('Ошибка загрузки страницы');
        }, { 'Accept-Language': 'ru-RU,ru;q=0.9', 'Cookie': 'accessAgeDisclaimerPH=1' });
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
          var defs;
          try { defs = JSON.parse(match[1]); } catch (e) { error('Ошибка разбора потоков'); return; }
          var hlsDef = null, mp4Def = null;
          defs.forEach(function (d) {
            if (d && d.format === 'hls' && d.videoUrl) hlsDef = d;
            if (d && d.format === 'mp4' && d.videoUrl) mp4Def = d;
          });

          // def -> { '720p': url, ... }
          var resolveDef = function (def, cb) {
            var mediaUrl = def.videoUrl.indexOf('http') === 0 ? def.videoUrl : 'https://www.youporn.com' + def.videoUrl;
            if (!def.remote) { cb({ 'Auto': mediaUrl }); return; }
            fetchJson(mediaUrl, function (items) {
              var map = {};
              if (Array.isArray(items)) {
                items.forEach(function (it) {
                  if (it && it.videoUrl) {
                    var qRaw = it.quality || it.height || 'Auto';
                    var q = String(qRaw).indexOf('p') === -1 && /^\d+$/.test(String(qRaw)) ? qRaw + 'p' : String(qRaw);
                    map[q] = it.videoUrl;
                  }
                });
              }
              cb(map);
            }, function () { cb({}); }, { 'Referer': element.video, 'Accept': '*/*' });
          };

          // прямые mp4 с ypncdn часто отвечают 410 (протухшая/чужая подпись), а подписанный HLS живой:
          // пробуем форматы по очереди и берём первый, который реально отдаёт данные
          var YP_REF = 'https://www.youporn.com/';
          var order = preferMp4() ? [mp4Def, hlsDef] : [hlsDef, mp4Def];
          order = order.filter(function (d) { return !!d; });
          if (!order.length) { error('Потоки не найдены'); return; }
          var tried = 0;

          var next = function () {
            if (tried >= order.length) {
              error('YouPorn: CDN отклоняет ссылки (410/403) для этого видео');
              return;
            }
            var def = order[tried++];
            resolveDef(def, function (map) {
              var main = qualityDefault(map);
              if (!main) { next(); return; }
              var check = /\.m3u8/i.test(main) ? probeHls : probeMedia;
              check(main, function (ok) {
                if (ok) success(main, map, { headers: { 'Referer': YP_REF, 'Origin': 'https://www.youporn.com' } });
                else next();
              }, YP_REF);
            });
          };
          next();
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
      roomsUrl: function (offset, limit, cat, keywords) {
        var url = 'https://chaturbate.com/api/ts/roomlist/room-list/?limit=' + limit + '&offset=' + offset;
        if (cat) url += '&genders=' + encodeURIComponent(cat);
        if (keywords) url += '&keywords=' + encodeURIComponent(keywords);
        return url;
      },
      mapRoom: function (r) {
        return {
          name: r.username + (r.display_age ? ' (' + r.display_age + ')' : '') + (r.subject ? ' — ' + r.subject : ''),
          picture: r.img || '',
          video: r.username,
          time: r.num_users ? r.num_users + ' зрит.' : 'LIVE',
          needParse: true,
          source: 'chaturbate',
          bookmark: {}
        };
      },
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var q = String(params.search || '').trim();

        function done(rooms, totalPages) {
          if (!rooms.length) { error(); return; }
          success({
            results: Utils.fixList(rooms.map(function (r) { return self.mapRoom(r); })),
            collection: true,
            total_pages: totalPages
          });
        }

        if (!q) {
          fetchJson(self.roomsUrl((page - 1) * 30, 30, params.cat, ''), function (json) {
            done(json && json.rooms || [], 50);
          }, error);
          return;
        }

        // Поиск: сервер может игнорировать keywords, поэтому проверяем совпадения на клиенте
        var words = q.toLowerCase().split(/\s+/);
        function match(r) {
          var hay = [r.username, r.display_name, r.subject, (r.tags || []).join(' ')].join(' ').toLowerCase();
          return words.every(function (w) { return hay.indexOf(w) !== -1; });
        }

        // Прямое попадание по нику (один токен без пробелов)
        function userCard(cb) {
          if (page > 1 || !/^[A-Za-z0-9_@\-]+$/.test(q)) { cb(null); return; }
          fetchJson('https://chaturbate.com/api/chatvideocontext/' + encodeURIComponent(q.replace(/^@/, '')) + '/', function (d) {
            if (d && d.broadcaster_username) {
              cb({
                username: d.broadcaster_username,
                img: 'https://roomimg.stream.highwebmedia.com/ri/' + d.broadcaster_username + '.jpg',
                subject: d.room_title || '',
                num_users: d.num_viewers || 0
              });
            } else cb(null);
          }, function () { cb(null); });
        }

        function merge(card, rooms, totalPages) {
          if (card) {
            rooms = rooms.filter(function (r) { return String(r.username).toLowerCase() !== String(card.username).toLowerCase(); });
            rooms.unshift(card);
          }
          done(rooms, totalPages);
        }

        userCard(function (card) {
          fetchJson(self.roomsUrl((page - 1) * 90, 90, params.cat, q), function (json) {
            var rooms = json && json.rooms || [];
            var matched = rooms.filter(match);

            // сервер фильтрует корректно
            if (rooms.length && matched.length >= rooms.length * 0.5) {
              merge(card, rooms, 50);
              return;
            }
            // сервер игнорирует keywords: сканируем список на клиенте (только для 1-й страницы)
            if (page > 1) { merge(card, [], 1); return; }

            var found = matched.slice(), seen = {}, i = 1, MAX = 15;
            found.forEach(function (r) { seen[r.username] = 1; });
            (function next() {
              if (i >= MAX) { merge(card, found, 1); return; }
              fetchJson(self.roomsUrl(i * 90, 90, params.cat, ''), function (j) {
                var chunk = j && j.rooms || [];
                if (!chunk.length) { merge(card, found, 1); return; }
                chunk.forEach(function (r) {
                  if (!seen[r.username] && match(r)) { seen[r.username] = 1; found.push(r); }
                });
                i++;
                next();
              }, function () { merge(card, found, 1); });
            })();
          }, function () { merge(card, [], 1); });
        });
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
      },
      // Статус комнаты для закладок: online/offline + свежее превью
      roomStatus: function (element, cb) {
        var u = String(element.video || '');
        if (!u) { cb(null); return; }
        statusJson('https://chaturbate.com/api/chatvideocontext/' + encodeURIComponent(u) + '/', function (d) {
          var on = !!(d && d.hls_source && (!d.room_status || d.room_status === 'public'));
          cb({ online: on, picture: 'https://roomimg.stream.highwebmedia.com/ri/' + encodeURIComponent(u) + '.jpg?t=' + Math.floor(Date.now() / 60000) });
        }, function () { cb(null); });
      }
    },

    cam4: {
      name: 'Cam4 (Live)',
      baseUrl: 'https://www.cam4.com',
      sorts: [
        { title: 'В тренде', value: 'trending' },
        { title: 'Больше зрителей', value: 'mostViewers' }
      ],
      categories: [
        { title: 'Девушки', slug: '' },
        { title: 'Пары', slug: 'couple' },
        { title: 'Парни', slug: 'male' },
        { title: 'Трансы', slug: 'shemale' }
      ],
      perPage: 60,
      // Карточки из ответа GraphQL / из apolloState страницы: берём только публичные шоу с живым превью-HLS
      makeList: function (items, q) {
        var list = [];
        (items || []).forEach(function (c) {
          if (!c || !c.username || !c.preview || !c.preview.src) return;
          if (c.showType && c.showType !== 'PUBLIC_SHOW') return;
          if (q) {
            var tags = (c.tags || []).map(function (t) { return t && t.name || ''; }).join(' ');
            if ((c.username + ' ' + tags).toLowerCase().indexOf(q) === -1) return;
          }
          var src = absUrl(c.preview.src, 'https://www.cam4.com');
          list.push({
            name: c.username + (c.country ? ' (' + String(c.country).toUpperCase() + ')' : ''),
            picture: c.preview.poster || c.profileImageURL || '',
            video: src,
            username: c.username,
            time: c.viewers ? c.viewers + ' зрит.' : 'LIVE',
            needParse: true,
            source: 'cam4',
            bookmark: {}
          });
        });
        return list;
      },
      // Вытаскиваем window.apolloState из HTML и собираем список в порядке выдачи
      parseApollo: function (html) {
        var key = 'window.apolloState = ';
        var i = html.indexOf(key);
        if (i < 0) return [];
        i += key.length;
        var depth = 0, inStr = false, esc = false, end = -1;
        for (var p = i; p < html.length; p++) {
          var ch = html.charAt(p);
          if (inStr) {
            if (esc) esc = false;
            else if (ch === '\\') esc = true;
            else if (ch === '"') inStr = false;
          } else if (ch === '"') inStr = true;
          else if (ch === '{') depth++;
          else if (ch === '}') { depth--; if (depth === 0) { end = p + 1; break; } }
        }
        if (end < 0) return [];
        var state = JSON.parse(html.slice(i, end));
        var root = state.ROOT_QUERY || {};
        var items = [];
        Object.keys(root).forEach(function (k) {
          if (k.indexOf('broadcasts(') !== 0 || !root[k] || !root[k].items) return;
          root[k].items.forEach(function (ref) {
            var o = ref && ref.__ref ? state[ref.__ref] : null;
            if (o) {
              // теги лежат вложенными объектами
              items.push(o);
            }
          });
        });
        if (!items.length) {
          Object.keys(state).forEach(function (k) { if (k.indexOf('BroadcastItem:') === 0) items.push(state[k]); });
        }
        return items;
      },
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var gender = params.cat || 'female';
        var order = params.sort || 'trending';
        var q = (params.search || '').toLowerCase();

        var finish = function (items, total) {
          var list = self.makeList(items, q);
          if (!list.length) return false;
          var pages = total ? Math.min(Math.ceil(total / self.perPage), 30) : 30;
          success({ results: Utils.fixList(list), collection: true, total_pages: pages || 1 });
          return true;
        };

        // 3) старый API (запасной)
        var legacy = function () {
          var url = 'https://www.cam4.com/directoryCams?directoryJson=true&online=true&page=' + page;
          if (params.cat) url += '&gender=' + encodeURIComponent(params.cat);
          fetchJson(url, function (arr) {
            if (!Array.isArray(arr) || !arr.length) { error(); return; }
            var list = arr.filter(function (c) {
              if (!c || !c.hlsPreviewUrl) return false;
              if (!q) return true;
              return (c.username || '').toLowerCase().indexOf(q) !== -1 || (c.statusMessage || '').toLowerCase().indexOf(q) !== -1;
            }).map(function (c) {
              return {
                name: c.username + (c.statusMessage ? ' — ' + c.statusMessage : ''),
                picture: c.snapshotImageLink || c.profileImageLink || '',
                video: c.hlsPreviewUrl,
                username: c.username,
                time: c.viewers ? c.viewers + ' зрит.' : 'LIVE',
                needParse: true,
                source: 'cam4',
                bookmark: {}
              };
            });
            if (list.length) success({ results: Utils.fixList(list), collection: true, total_pages: 30 });
            else error();
          }, error);
        };

        // 2) HTML страницы со встроенным apolloState
        var viaHtml = function () {
          var url = 'https://www.cam4.com/' + gender + (page > 1 ? '?page=' + page : '');
          fetchText(url, function (html) {
            try {
              if (finish(self.parseApollo(html), 0)) return;
            } catch (e) { }
            legacy();
          }, legacy);
        };

        // 1) GraphQL (то же, что дёргает сам сайт)
        var query = 'query q($input: BroadcastsInput){broadcasts(input: $input){total items{... on BroadcastItem{id username country gender viewers showType profileImageURL preview{sourceType src poster orientation} tags{name}}}}}';
        var variables = { input: { cursor: { first: self.perPage, offset: self.perPage * (page - 1) }, filters: [], gender: gender, orderBy: order } };
        var gqlUrl = 'https://www.cam4.com/graph?operationName=q&query=' + encodeURIComponent(query) + '&variables=' + encodeURIComponent(JSON.stringify(variables));
        fetchJson(gqlUrl, function (json) {
          var b = json && json.data && json.data.broadcasts;
          if (b && b.items && finish(b.items, b.total)) return;
          viaHtml();
        }, viaHtml, { 'apollo-require-preflight': 'true' });
      },
      // Реальный поток берём из streamInfo (как сайт), а не из preview.src
      getVideoUrl: function (element, success, error) {
        var user = element.username || String(element.name || '').replace(/\s*[(—].*$/, '');
        if (!user) { error('Нет username'); return; }
        var url = 'https://www.cam4.com/rest/v1.0/profile/' + encodeURIComponent(user) + '/streamInfo';
        fetchJson(url, function (d) {
          var q = {};
          if (d && d.edgeURL) q['Live HLS (edge)'] = d.edgeURL;
          if (d && d.cdnURL) q['Live HLS (CDN)'] = d.cdnURL;
          var main = q['Live HLS (edge)'] || q['Live HLS (CDN)'];
          if (main) success(main, q);
          else error('Стрим оффлайн или приватный');
        }, function () {
          error('Ошибка получения стрима Cam4');
        });
      },
      roomStatus: function (element, cb) {
        var user = element.username || String(element.name || '').replace(/\s*[(—].*$/, '');
        if (!user) { cb(null); return; }
        statusJson('https://www.cam4.com/rest/v1.0/profile/' + encodeURIComponent(user) + '/streamInfo', function (d) {
          cb({
            online: !!(d && (d.edgeURL || d.cdnURL)),
            picture: 'https://snapshots.xcdnpro.com/thumbnails/' + encodeURIComponent(user) + '?t=' + Math.floor(Date.now() / 60000)
          });
        }, function () { cb(null); });
      }
    },

    bongacams: {
      name: 'BongaCams (Live)',
      baseUrl: 'https://ru20.bongacams.com',
      videoHost: 'bcvcdn.com',
      perPage: 36,
      // slug: 'female'/'new' — вкладка (livetab), 'c:xxx' — категория (параметр category)
      categories: [
        { title: 'Все', slug: 'female' },
        { title: 'Новые', slug: 'new' },
        { title: 'BBW', slug: 'c:bbw' },
        { title: 'Азиатки', slug: 'c:asian' },
        { title: 'Анал', slug: 'c:anal' },
        { title: 'Арабки', slug: 'c:arab' },
        { title: 'Беременность', slug: 'c:pregnant' },
        { title: 'Блондинки', slug: 'c:blonde' },
        { title: 'Большие попы', slug: 'c:big-ass' },
        { title: 'Большие сиськи', slug: 'c:big-tits' },
        { title: 'Бондаж', slug: 'c:bondage' },
        { title: 'Бритые киски', slug: 'c:shaved-pussy' },
        { title: 'Брюнетки', slug: 'c:brunette' },
        { title: 'Волосатые киски', slug: 'c:hairy-pussy' },
        { title: 'Групповой секс', slug: 'c:group-sex' },
        { title: 'Домохозяйки', slug: 'c:housewives' },
        { title: 'Звёзды «взрослого кино»', slug: 'c:pornstar' },
        { title: 'Зрелые', slug: 'c:mature' },
        { title: 'Игрушки', slug: 'c:toys' },
        { title: 'Индианки', slug: 'c:indian' },
        { title: 'Крошки', slug: 'c:babes' },
        { title: 'Курение', slug: 'c:smoking' },
        { title: 'Латинки', slug: 'c:latina' },
        { title: 'Лучшие для приватов', slug: 'c:best-for-privates' },
        { title: 'Маленькие сиськи', slug: 'c:small-tits' },
        { title: 'Молодые 18+', slug: 'c:teens-18' },
        { title: 'Мускулы', slug: 'c:muscle' },
        { title: 'Огромные сиськи', slug: 'c:huge-tits' },
        { title: 'Пышечки', slug: 'c:curvy' },
        { title: 'Рыжие', slug: 'c:redhead' },
        { title: 'Светлокожие', slug: 'c:white-girls' },
        { title: 'Сквирт', slug: 'c:squirt' },
        { title: 'Средние сиськи', slug: 'c:medium-tits' },
        { title: 'Старушки', slug: 'c:granny' },
        { title: 'Студентки', slug: 'c:college-girls' },
        { title: 'Темнокожие', slug: 'c:ebony' },
        { title: 'Фетиш', slug: 'c:fetish' },
        { title: 'Худые', slug: 'c:petite' }
      ],
      hdrs: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json, text/javascript, */*; q=0.01' },
      // vsid из списка -> хост видеосервера: 22 -> live-edge22, -us77 -> live-edge-us77
      edgeHost: function (m) {
        if (m.esid) return String(m.esid);
        return m.vsid || m.vsid === 0 ? 'live-edge' + m.vsid : '';
      },
      hlsUrl: function (host, user) {
        return 'https://' + host + '.' + this.videoHost + '/hls/stream_' + user + '/playlist.m3u8';
      },
      thumbUrl: function (m) {
        return m.vsid || m.vsid === 0 ? 'https://mobile-edge' + m.vsid + '.' + this.videoHost + '/stream_' + m.username + '.jpg' : '';
      },
      makeCard: function (m, picture) {
        var host = this.edgeHost(m);
        if (!m.username || !host) return null;
        var hls = this.hlsUrl(host, m.username);
        return {
          name: m.display_name || m.username,
          picture: picture || this.thumbUrl(m),
          video: hls,
          username: m.username,
          esid: host,
          time: m.viewers ? m.viewers + ' зрит.' : 'LIVE',
          needParse: true,
          source: 'bongacams',
          bookmark: {}
        };
      },
      // Основной путь: тот же JSON, что дёргает мобильный сайт при прокрутке списка
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var cat = params.cat || '';
        var tab = 'female', category = '';
        if (cat.indexOf('c:') === 0) category = cat.slice(2);
        else if (cat) tab = cat;
        var url = this.baseUrl + '/tools/listing_v3.php?livetab=' + encodeURIComponent(tab) +
          (category ? '&category=' + encodeURIComponent(category) : '') +
          '&is_mobile=true&limit=' + this.perPage + '&offset=' + (this.perPage * (page - 1));
        if (params.search) url += '&model_search%5Bdisplay_name%5D%5Btext%5D=' + encodeURIComponent(params.search) + '&_online_filter=0';

        // Запасной путь: HTML главной страницы (только 1-я страница), карточки .thumbnail
        var viaHtml = function () {
          if (page > 1) { error(); return; }
          fetchText(self.baseUrl + '/', function (html) {
            var list = [];
            try {
              var doc = new DOMParser().parseFromString(html, 'text/html');
              var nodes = doc.querySelectorAll('.thumbnail');
              for (var i = 0; i < nodes.length; i++) {
                var a = nodes[i].querySelector('a.thm_a');
                if (!a) continue;
                var user = a.getAttribute('data-chathost') || nodes[i].getAttribute('data-chathost');
                var esid = a.getAttribute('data-esid');
                if (!user || !esid) continue;
                var img = nodes[i].querySelector('img.profile_image');
                var vw = nodes[i].querySelector('.bage_viewers');
                var card = self.makeCard({
                  username: user,
                  display_name: nodes[i].getAttribute('data-name') || user,
                  esid: esid,
                  viewers: vw ? parseInt(vw.textContent, 10) : 0
                }, img ? absUrl(img.getAttribute('src') || '', self.baseUrl) : '');
                if (card) list.push(card);
              }
            } catch (e) { }
            if (list.length) success({ results: Utils.fixList(list), collection: true, total_pages: 1 });
            else error();
          }, error);
        };

        fetchJson(url, function (json) {
          var models = json && (json.models || (json.data && json.data.models));
          if (!models || !models.length) { viaHtml(); return; }
          var list = [];
          models.forEach(function (m) {
            if (!m || (m.room && m.room !== 'public')) return;
            var card = self.makeCard(m, '');
            if (card) list.push(card);
          });
          if (!list.length) { viaHtml(); return; }
          var total = parseInt(json.total_count, 10) || 0;
          success({
            results: Utils.fixList(list),
            collection: true,
            total_pages: total ? Math.min(Math.ceil(total / self.perPage), 50) : 30
          });
        }, viaHtml, this.hdrs);
      },
      // Ищет комнату по нику и возвращает её ТЕКУЩИЙ видеосервер (live-edgeNN / live-edge-usNN).
      // Хост в сохранённой ссылке (закладки, история) устаревает: комната переезжает на другой сервер и старый даёт 404
      findModel: function (user, cb) {
        var self = this;
        var tabs = ['female', 'male', 'couples', 'trans'], i = 0;
        var low = String(user).toLowerCase();
        (function next() {
          if (i >= tabs.length) { cb(null); return; }
          var url = self.baseUrl + '/tools/listing_v3.php?livetab=' + tabs[i++] +
            '&is_mobile=true&limit=36&offset=0&model_search%5Bdisplay_name%5D%5Btext%5D=' + encodeURIComponent(user) + '&_online_filter=0';
          fetchJson(url, function (json) {
            var models = json && (json.models || (json.data && json.data.models)) || [];
            for (var k = 0; k < models.length; k++) {
              var m = models[k];
              if (m && String(m.username).toLowerCase() === low && self.edgeHost(m)) { cb(m); return; }
            }
            next();
          }, next, self.hdrs);
        })();
      },
      findHost: function (user, cb) {
        var self = this;
        self.findModel(user, function (m) { cb(m ? self.edgeHost(m) : ''); });
      },
      roomStatus: function (element, cb, opts) {
        var self = this;
        var noPic = !!(opts && opts.noPic);
        var user = element.username || '';
        if (!user) {
          var um = /stream_([^\/]+)\/playlist/.exec(element.video || '');
          if (um) user = um[1];
        }
        if (!user) { cb(null); return; }
        var slow = function () {
          self.findModel(user, function (m) {
            var host = m ? self.edgeHost(m) : '';
            var master = host ? self.hlsUrl(host, user) : (element.video || '');
            var pic = m ? self.thumbUrl(m) : '';
            if (!/^https?:\/\//i.test(master)) { cb({ online: false, picture: pic }); return; }
            statusGet(master, { 'Accept': '*/*' }, function (txt) {
              cb({ online: !!(txt && txt.indexOf('#EXTM3U') !== -1), picture: pic });
            }, function () { cb({ online: false, picture: pic }); });
          });
        };
        var saved = String(element.video || '');
        if (!/^https?:\/\//i.test(saved)) { slow(); return; }
        // быстрый путь: сохранённый хост ещё жив - онлайн за один запрос, без перебора 4 вкладок
        statusGet(saved, { 'Accept': '*/*' }, function (txt) {
          if (!(txt && txt.indexOf('#EXTM3U') !== -1)) { slow(); return; }
          if (noPic) { cb({ online: true, picture: '' }); return; }
          cb({ online: true, picture: '' }, true);
          self.findModel(user, function (m) { cb({ online: true, picture: m ? self.thumbUrl(m) : '' }); });
        }, slow);
      },
      getVideoUrl: function (element, success, error) {
        var self = this;
        var offline = 'Стрим оффлайн или приватный';
        var user = element.username || '';
        if (!user) {
          var um = /stream_([^\/]+)\/playlist/.exec(element.video || '');
          if (um) user = um[1];
        }
        var master = element.video;
        if (!/^https?:\/\//i.test(master || '')) {
          if (!user || !element.esid) { error('Нет данных стрима'); return; }
          master = self.hlsUrl(element.esid, user);
        }

        // Проверяем мастер-плейлист (оффлайн/приват -> onfail) и достаём варианты качества
        var playMaster = function (url, onfail) {
          fetchText(url, function (txt) {
            if (!txt || txt.indexOf('#EXTM3U') === -1) { onfail(); return; }
            var q = { 'Авто': url };
            var lines = txt.split(/\r?\n/);
            for (var i = 0; i < lines.length; i++) {
              if (lines[i].indexOf('#EXT-X-STREAM-INF') !== 0) continue;
              var res = /RESOLUTION=(\d+)x(\d+)/.exec(lines[i]);
              var uri = lines[i + 1] ? lines[i + 1].trim() : '';
              if (!uri || uri.charAt(0) === '#') continue;
              var abs = /^https?:\/\//i.test(uri) ? uri : url.replace(/[^\/]*$/, '') + uri;
              q[res ? Math.min(res[1], res[2]) + 'p' : 'HLS ' + (i + 1)] = abs;
            }
            success(url, q);
          }, onfail, { 'Accept': '*/*' });
        };
        var fail = function () { error(offline); };

        if (!user) { playMaster(master, fail); return; }

        // сохранённая запись (закладки/история): хост почти наверняка устарел - сначала узнаём актуальный
        var saved = !!((element.bookmark && element.bookmark.uid) || element.history_uid);
        if (saved) {
          self.findHost(user, function (host) {
            var fresh = host ? self.hlsUrl(host, user) : '';
            if (fresh) playMaster(fresh, function () { playMaster(master, fail); });
            else playMaster(master, fail);
          });
          return;
        }

        // свежая карточка из списка: хост актуален, поиск только если он не ответил
        playMaster(master, function () {
          self.findHost(user, function (host) {
            var fresh = host ? self.hlsUrl(host, user) : '';
            if (fresh && fresh !== master) playMaster(fresh, fail);
            else fail();
          });
        });
      }
    },

    stripchat: {
      name: 'Stripchat (Live)',
      baseUrl: 'https://stripchat.com',
      perPage: 60,
      sorts: [
        { title: 'По зрителям', value: 'viewersRating' },
        { title: 'Рейтинг', value: 'stripRanking' }
      ],
      // Пол - это primaryTag запроса (параметр plat), категории - теги (filterGroupTags). Группы показываются отдельными кнопками фильтра
      platformsTitle: 'Пол',
      platforms: [
        { title: 'Девушки', slug: 'girls' },
        { title: 'Пары', slug: 'couples' },
        { title: 'Парни', slug: 'men' },
        { title: 'Трансы', slug: 'trans' }
      ],
      categories: [{ title: 'Все', slug: '' }],
      catGroups: [
        { title: 'Фетиши и кинки', items: [
            { title: 'БДСМ', slug: 'subcultureBdsm' },
            { title: 'Беременные', slug: 'specificPregnant' },
            { title: 'Госпожи', slug: 'subcultureMistresses' },
            { title: 'Джинсы', slug: 'specificJeans' },
            { title: 'Каблуки', slug: 'heels' },
            { title: 'Кожа', slug: 'leather' },
            { title: 'Корсет', slug: 'corset' },
            { title: 'Куколд', slug: 'subcultureCuckold' },
            { title: 'Курение', slug: 'doSmoking' },
            { title: 'Латекс', slug: 'latex' },
            { title: 'Нейлон', slug: 'nylon' },
            { title: 'Нижнее бельё', slug: 'lingerie' },
            { title: 'Пирсинг', slug: 'specificsPiercing' },
            { title: 'Рейтинг члена', slug: 'cockRating' },
            { title: 'Спортивная форма', slug: 'specificSportGear' },
            { title: 'Татуировки', slug: 'specificsTattoos' },
            { title: 'Фут-фетиш', slug: 'doFootFetish' }
          ] },
        { title: 'Особенности', items: [
          { title: 'Субкультуры', items: [
            { title: 'Аниме-девушки', slug: 'subcultureAnime' },
            { title: 'Ботанички', slug: 'subcultureNerds' },
            { title: 'Геймерши', slug: 'subcultureGamers' },
            { title: 'Гламур', slug: 'subcultureGlamour' },
            { title: 'Готы', slug: 'subcultureGoth' },
            { title: 'Домохозяйки', slug: 'subcultureHousewives' },
            { title: 'Квир-девушки', slug: 'specificQueer' },
            { title: 'Кейпоп', slug: 'subcultureKpop' },
            { title: 'Клубные девушки', slug: 'subcultureClubber' },
            { title: 'Панкушки', slug: 'subculturePunks' },
            { title: 'Романтика', slug: 'subcultureRomantic' },
            { title: 'Студентки', slug: 'subcultureStudent' },
            { title: 'Томбои', slug: 'specificTomboy' },
            { title: 'Фитоняшки', slug: 'subcultureGymBabe' },
            { title: 'Эмо', slug: 'subcultureEmo' },
            { title: 'E-girl', slug: 'subcultureEgirl' }
          ] },
          { title: 'Трансляция', items: [
            { title: 'Записываемое', slug: 'autoTagRecordablePublic' },
            { title: 'Мобильные стримы', slug: 'mobile' },
            { title: 'HD', slug: 'autoTagHd' },
            { title: 'VR-камеры', slug: 'autoTagVr' }
          ] },
          { title: 'Игрушки', items: [
            { title: 'Kiiroo', slug: 'autoTagKiiroo' },
            { title: 'Lovense', slug: 'autoTagLovense' },
            { title: 'The Handy', slug: 'autoTagHandy' }
          ] }
        ] },
        { title: 'Регионы', items: [
          { title: 'Языки и страны', items: [
            { title: 'Русскоязычные', slug: 'tagLanguageRussianSpeaking' },
            { title: 'Украиноязычные', slug: 'tagLanguageUkrainian' },
            { title: 'Бенгалоязычные', slug: 'tagLanguageBengali' },
            { title: 'Каннадоязычные', slug: 'tagLanguageKannada' },
            { title: 'Малаяламоязычные', slug: 'tagLanguageMalayalam' },
            { title: 'Маратхиязычные', slug: 'tagLanguageMarathi' },
            { title: 'Панджабиязычные', slug: 'tagLanguagePunjabi' },
            { title: 'Тамилоязычные', slug: 'tagLanguageTamil' },
            { title: 'Телугуязычные', slug: 'tagLanguageTelugu' },
            { title: 'Хиндиязычные', slug: 'tagLanguageHindi' }
          ] },
          { title: 'Африка', items: [
            { title: 'Малагасийки', slug: 'tagLanguageMalagasy' },
            { title: 'Марокканки', slug: 'tagLanguageMoroccan' },
            { title: 'Нигерийки', slug: 'tagLanguageNigerian' },
            { title: 'Южноафриканки', slug: 'tagLanguageSouthAfrican' }
          ] },
          { title: 'Ближний Восток', items: [
            { title: 'Арабки', slug: 'ethnicityMiddleEastern' },
            { title: 'Израильтянки', slug: 'tagLanguageIsraeli' },
            { title: 'Турчанки', slug: 'tagLanguageTurkish' }
          ] }
        ] },
        { title: 'Внешность', items: [
          { title: 'Возраст', items: [
            { title: 'Тинейджеры 18+', slug: 'ageTeen' },
            { title: 'Молодые', slug: 'ageYoung' },
            { title: 'MILF', slug: 'ageMilf' },
            { title: 'Зрелые', slug: 'ageMature' },
            { title: 'Пожилые', slug: 'ageOld' }
          ] },
          { title: 'Этничность', items: [
            { title: 'Азиатки', slug: 'ethnicityAsian' },
            { title: 'Эбони', slug: 'ethnicityEbony' },
            { title: 'Индианки', slug: 'ethnicityIndian' },
            { title: 'Латинки', slug: 'ethnicityLatino' },
            { title: 'Мулатки', slug: 'ethnicityMultiracial' },
            { title: 'Белые', slug: 'ethnicityWhite' },
            { title: 'Арабки', slug: 'ethnicityMiddleEastern' }
          ] },
          { title: 'Телосложение', items: [
            { title: 'Миниатюрные', slug: 'bodyTypePetite' },
            { title: 'Спортивные', slug: 'bodyTypeAthletic' },
            { title: 'Средние', slug: 'bodyTypeMedium' },
            { title: 'Пышные', slug: 'bodyTypeCurvy' },
            { title: 'BBW', slug: 'bodyTypeBBW' }
          ] },
          { title: 'Цвет волос', items: [
            { title: 'Блондинки', slug: 'hairColorBlonde' },
            { title: 'Шатенки', slug: 'hairColorBrown' },
            { title: 'Брюнетки', slug: 'hairColorBlack' },
            { title: 'Рыжие', slug: 'hairColorRed' },
            { title: 'Цветные', slug: 'hairColorColorful' }
          ] },
          { title: 'Особенности тела', items: [
            { title: 'Большая грудь', slug: 'specificsBigTits' },
            { title: 'Маленькая грудь', slug: 'specificSmallTits' },
            { title: 'Большая попа', slug: 'specificsBigAss' },
            { title: 'Волосатые', slug: 'specificsHairy' },
            { title: 'Бритые', slug: 'specificShaven' }
          ] }
        ] },
        { title: 'Действия', items: [
            { title: 'Анал', slug: 'doAnal' },
            { title: 'Анальные игрушки', slug: 'doAnalToys' },
            { title: 'Минет', slug: 'doBlowjob' },
            { title: 'Глубокий минет', slug: 'doDeepThroat' },
            { title: 'Сквирт', slug: 'doSquirt' },
            { title: 'Мастурбация', slug: 'doMasturbation' },
            { title: 'Стриптиз', slug: 'doStriptease' },
            { title: 'Эротический танец', slug: 'doEroticDance' },
            { title: 'Тверк', slug: 'doTwerk' },
            { title: 'Масляное шоу', slug: 'doOilShow' },
            { title: 'Фингеринг', slug: 'doFingering' },
            { title: 'Секс-игрушки', slug: 'doSexToys' },
            { title: 'Ролевые игры', slug: 'doRolePlay' },
            { title: 'Косплей', slug: 'doCosplay' },
            { title: 'Массаж', slug: 'doMassage' },
            { title: 'Душ', slug: 'doShower' },
            { title: 'Фистинг', slug: 'doFisting' },
            { title: 'Фут-джоб', slug: 'doFootjob' },
            { title: 'Групповое шоу', slug: 'groupShow' }
          ] }
      ],
      apiHdrs: { 'Accept': 'application/json, text/plain, */*', 'Front-Version': '12.2.8' },
      makeList: function (models, q) {
        var list = [];
        (models || []).forEach(function (m) {
          if (!m || !m.username || !m.id) return;
          if (m.status && m.status !== 'public') return;
          if (q && String(m.username).toLowerCase().indexOf(q) === -1) return;
          var ts = m.popularSnapshotTimestamp || m.snapshotTimestamp;
          list.push({
            name: m.username + (m.country ? ' (' + String(m.country).toUpperCase() + ')' : ''),
            picture: ts ? 'https://img.doppiocdn.media/snapshot/' + m.id + '/' + ts : (m.previewUrlThumbSmall || m.avatarUrl || ''),
            video: String(m.id),
            username: m.username,
            time: m.viewersCount ? m.viewersCount + ' зрит.' : 'LIVE',
            needParse: true,
            source: 'stripchat',
            bookmark: {}
          });
        });
        return list;
      },
      postJson: function (url, body, extra, success, error) {
        if (extra) for (var k in extra) body[k] = extra[k];
        var req = new Lampa.Reguest();
        req.native(url, function (res) {
          try { success(typeof res === 'string' ? JSON.parse(res) : res); } catch (e) { error(e); }
        }, error, JSON.stringify(body), {
          dataType: 'text',
          timeout: 25000,
          headers: { 'Content-Type': 'application/json', 'Front-Version': '12.2.8' }
        });
      },
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var isGender = /^(girls|couples|men|trans)$/.test(params.cat || '');
        var tag = params.plat || (isGender ? params.cat : 'girls');
        var subTag = (!isGender && params.cat) ? params.cat : '';
        var sort = params.sort || 'viewersRating';
        var q = (params.search || '').toLowerCase();
        var offset = self.perPage * (page - 1);

        var finish = function (json) {
          var models = json && json.models;
          if (!models || !models.length) return false;
          var list = self.makeList(models, q);
          if (!list.length) return false;
          var total = json.filteredCount || json.totalCount || 0;
          success({
            results: Utils.fixList(list),
            collection: true,
            total_pages: total ? Math.min(Math.ceil(total / self.perPage), 30) : 30
          });
          return true;
        };

        var viaPost = function () {
          self.postJson(self.baseUrl + '/api/front/models', {
            removeShows: false, recInFeatured: false, favoriteIds: [], watchedIds: [],
            limit: self.perPage, offset: offset, primaryTag: tag, sortBy: sort,
            nic: true, byw: false, iem: true, ctryTop: true, gwb: true
          }, subTag ? { filterGroupTags: [[subTag]], parentTag: subTag } : null, function (json) {
            if (!finish(json)) error();
          }, error);
        };

        var url = self.baseUrl + '/api/front/models?limit=' + self.perPage + '&offset=' + offset +
          '&primaryTag=' + encodeURIComponent(tag) + '&sortBy=' + encodeURIComponent(sort) +
          (subTag ? '&filterGroupTags=' + encodeURIComponent(JSON.stringify([[subTag]])) + '&parentTag=' + encodeURIComponent(subTag) : '');
        fetchJson(url, function (json) {
          if (!finish(json)) viaPost();
        }, viaPost, self.apiHdrs);
      },
      // video = id модели. Мастер -> выбор качества -> MediaSource (см. ScLive)
      getVideoUrl: function (element, success, error) {
        var id = String(element.video || '');
        if (!/^\d+$/.test(id)) { error('Нет id стрима'); return; }
        var masterUrl = 'https://edge-hls.doppiocdn.media/hls/' + id + '/master/' + id + '_auto.m3u8?playlistType=lowLatency';
        fetchText(masterUrl, function (txt) {
          if (!txt || txt.indexOf('#EXTM3U') === -1) { error('Стрим оффлайн или приватный'); return; }
          var key = '';
          var km = /#EXT-X-MOUFLON:PSCH:v2:(\S+)/.exec(txt);
          if (km) key = km[1];
          if (!key) { error('Stripchat: нет ключа плейлиста'); return; }
          var wantRaw = String(Lampa.Storage.get('pisi_sc_quality', 'max') || 'max');
          var want = wantRaw === 'max' ? 100000 : (parseInt(wantRaw, 10) || 100000);
          var lines = txt.split(/\r?\n/), best = null, allVars = [];
          for (var i = 0; i < lines.length; i++) {
            if (lines[i].indexOf('#EXT-X-STREAM-INF') !== 0) continue;
            var uri = (lines[i + 1] || '').trim();
            if (!uri || uri.charAt(0) === '#') continue;
            var rs = /RESOLUTION=(\d+)x(\d+)/.exec(lines[i]);
            var h = rs ? Math.min(parseInt(rs[1], 10), parseInt(rs[2], 10)) : 0;
            var cd = /CODECS="([^"]+)"/.exec(lines[i]);
            var cand = { url: uri, h: h, codecs: cd ? cd[1] : 'avc1.4d601f,mp4a.40.2' };
            allVars.push(cand);
            // ближайшее к выбранному качество, при равенстве - то, что не выше
            if (!best || Math.abs(h - want) < Math.abs(best.h - want) || (Math.abs(h - want) === Math.abs(best.h - want) && h < best.h)) best = cand;
          }
          if (!best) { error('Stripchat: нет потоков'); return; }
          var plUrl = best.url + (best.url.indexOf('?') < 0 ? '?' : '&') + 'psch=v2&pkey=' + encodeURIComponent(key);
          var viaMse = function () {
          // проверяем, что медиа-плейлист живой
          fetchText(plUrl, function (pt) {
            pt = pt || '';
            var raw = ScLive.rawUris(pt);
            var go = function () {
              var pl = ScLive.parse(pt);
              if (!pl.init || !pl.segs.length) { error('Стрим оффлайн или приватный'); return; }
              var seenH = {}, vars = [];
              allVars.forEach(function (c) {
                var lb = c.h ? c.h + 'p' : 'Auto';
                if (seenH[lb]) return;
                seenH[lb] = true;
                vars.push({ label: lb, h: c.h, codecs: c.codecs, url: c.url + (c.url.indexOf('?') < 0 ? '?' : '&') + 'psch=v2&pkey=' + encodeURIComponent(key) });
              });
              ScLive.startVariants(vars, plUrl, success, error);
            };
            if (!raw.length) { go(); return; }
            ScLive.hash = null;
            ScLive.prepare(key, raw[raw.length - 1], go, function (pk) {
              error('Stripchat: ключ не подошёл, pkey ' + pk);
            });
          }, function () {
            error('Ошибка получения стрима Stripchat');
          }, { 'Accept': '*/*' });
          };
          viaMse();
        }, function () {
          error('Ошибка получения стрима Stripchat');
        }, { 'Accept': '*/*' });
      },
      // Свежие превью берём из того же списка /api/front/models, что и в обычной ленте (cam-API отвечает 418).
      // Один проход на сессию (кэш 5 мин) сразу для всех закладок Stripchat
      scCache: { t: 0, map: {}, loading: false, waiters: [] },
      picOf: function (m) {
        var out = [];
        var ts = m.popularSnapshotTimestamp || m.snapshotTimestamp;
        if (ts && m.id) out.push('https://img.doppiocdn.media/snapshot/' + m.id + '/' + ts);
        [m.previewUrlThumbBig, m.previewUrlThumbSmall, m.previewUrl, m.avatarUrlThumb, m.avatarUrl].forEach(function (x) { if (x) out.push(x); });
        return out;
      },
      scan: function (done) {
        var self = this, c = this.scCache;
        if (c.t && Date.now() - c.t < 300000) { done(); return; }
        c.waiters.push(done);
        if (c.loading && Date.now() - c.start < 40000) return;
        c.loading = true; c.start = Date.now();
        var wanted = {};
        (Lampa.Storage.get('pisi_bookmarks_list', []) || []).forEach(function (b) {
          if (b && b.source === 'stripchat' && /^\d+$/.test(String(b.video))) wanted[b.video] = 1;
        });
        var left = function () { return Object.keys(wanted).filter(function (k) { return !c.map[k]; }).length; };
        var jobs = [];
        [['girls', 6], ['couples', 2], ['men', 3], ['trans', 2]].forEach(function (t) {
          for (var p = 0; p < t[1]; p++) jobs.push([t[0], p]);
        });
        var finished = false, i = 0;
        var finish = function () {
          if (finished) return; finished = true;
          c.loading = false; c.t = Date.now();
          c.waiters.splice(0).forEach(function (f) { try { f(); } catch (e) { } });
        };
        setTimeout(finish, 30000);
        (function next() {
          if (finished) return;
          if (i >= jobs.length || !left()) { finish(); return; }
          var j = jobs[i++];
          var url = self.baseUrl + '/api/front/models?limit=' + self.perPage + '&offset=' + (self.perPage * j[1]) +
            '&primaryTag=' + j[0] + '&sortBy=viewersRating';
          fetchJson(url, function (json) {
            ((json && json.models) || []).forEach(function (m) {
              if (m && m.id) { var u = self.picOf(m); if (u.length) c.map[m.id] = u; }
            });
            next();
          }, next, self.apiHdrs);
        })();
      },
      // Страница комнаты (SSR) отдаёт постоянные картинки static-proxy.strpst.com/previews/... даже для оффлайн-комнат
      pagePics: function (html) {
        var out = [];
        var t = String(html || '').split('\\u002F').join('/').split('\\/').join('/');
        var push = function (m) { if (m && m[1] && out.indexOf(m[1]) === -1) out.push(m[1]); };
        push(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/.exec(t));
        push(/"previewUrlThumbBig":"(https?:[^"]+)"/.exec(t));
        push(/"previewUrl":"(https?:[^"]+)"/.exec(t));
        push(/"previewUrlThumbSmall":"(https?:[^"]+)"/.exec(t));
        push(/"avatarUrl":"(https?:[^"]+)"/.exec(t));
        return out;
      },
      roomStatus: function (element, cb, opts) {
        var self = this;
        var id = String(element.video || '');
        if (!/^\d+$/.test(id)) { cb(null); return; }
        var master = 'https://edge-hls.doppiocdn.media/hls/' + id + '/master/' + id + '_auto.m3u8?playlistType=lowLatency';
        var resolve = function (on) {
          // статус отдаём сразу, а долгий поиск картинки (скан списков, страница комнаты) идёт после и по необходимости
          if (opts && opts.noPic) { cb({ online: on, picture: '' }); return; }
          cb({ online: on, picture: '' }, true);
          var user = element.username || String(element.name || '').replace(/\s*\(.*$/, '');
          var pics = [], seen = {};
          var add = function (x) { if (x && typeof x === 'string' && !seen[x]) { seen[x] = 1; pics.push(x.indexOf('//') === 0 ? 'https:' + x : x); } };
          var finish = function () {
            // запасные догадки по формату URL и тёмная заглушка, чтобы не оставалась битая иконка
            var now = Math.floor(Date.now() / 60000) * 60;
            add('https://img.doppiocdn.media/thumbs/' + now + '/' + id);
            add('https://img.doppiocdn.media/thumbs/' + (now - 60) + '/' + id);
            add(PLACEHOLDER_IMG);
            cb({ online: on, picture: pics });
          };
          self.scan(function () {
            (self.scCache.map[id] || []).forEach(add);
            if (pics.length || !user) { finish(); return; }
            // не нашли в списках (оффлайн/глубоко в списке): берём картинки со страницы комнаты, потом cam-API
            var viaCam = function () {
              fetchJson(self.baseUrl + '/api/front/v2/models/username/' + encodeURIComponent(user) + '/cam', function (j) {
                var u = j && j.user && j.user.user || {};
                var ts = u.snapshotTimestamp || u.popularSnapshotTimestamp;
                if (ts) add('https://img.doppiocdn.media/snapshot/' + id + '/' + ts);
                [u.previewUrlThumbBig, u.previewUrlThumbSmall, u.previewUrl, u.avatarUrl].forEach(add);
                finish();
              }, function () { finish(); }, self.apiHdrs);
            };
            fetchText(self.baseUrl + '/' + encodeURIComponent(user), function (html) {
              self.pagePics(html).forEach(add);
              if (pics.length) finish(); else viaCam();
            }, viaCam, { 'Accept': 'text/html,application/xhtml+xml,*/*;q=0.8' });
          });
        };
        // оффлайн/приват: плейлист отдаёт 404 - это не повод пропускать поиск картинки
        statusGet(master, { 'Accept': '*/*' }, function (txt) {
          resolve(!!(txt && txt.indexOf('#EXTM3U') !== -1));
        }, function () { resolve(false); });
      }
    },

    // CamSoda - live-камеры. Список: JSON API /api/v1/browse/react/... (запасной путь - __PRELOADED_STATE__ из HTML страницы сайта).
    // Стрим: /api/v1/chat/react/<ник> (запасной путь - состояние страницы модели) -> edge + stream_name + token -> LL-HLS (fMP4).
    // Играется через MediaSource (ScLive в режиме plain, без Mouflon); если MediaSource нет - прямой HLS
    camsoda: {
      name: 'CamSoda (Live)',
      baseUrl: 'https://www.camsoda.com',
      perPage: 98,
      sorts: [
        { title: 'Популярные', value: '' },
        { title: 'Новые', value: 'new' }
      ],
      // Пол - раздел сайта (girls/couples/men/trans), категории - теги (catGroups). Группы показываются отдельными кнопками фильтра
      platformsTitle: 'Пол',
      platforms: [
        { title: 'Девушки', slug: 'girls' },
        { title: 'Пары', slug: 'couples' },
        { title: 'Парни', slug: 'men' },
        { title: 'Трансы', slug: 'trans' }
      ],
      categories: [{ title: 'Все', slug: '' }],
      catGroups: [
        { title: 'Этническая принадлежность', items: [
          { title: 'Арабки', slug: 'arab' },
          { title: 'Азиатки', slug: 'asian' },
          { title: 'Эбони', slug: 'ebony' },
          { title: 'Индианки', slug: 'indian' },
          { title: 'Латиночки', slug: 'latina' },
          { title: 'Белые', slug: 'white' }
        ] },
        { title: 'Тип телосложения', items: [
          { title: 'Спортивные', slug: 'athletic' },
          { title: 'Среднее телосложение', slug: 'average' },
          { title: 'BBW', slug: 'bbw' },
          { title: 'Полненькие', slug: 'chubby' },
          { title: 'Мускулы', slug: 'muscle' },
          { title: 'Миниатюрные', slug: 'petite' },
          { title: 'Рельефное тело', slug: 'shredded' },
          { title: 'Стройные (skinny)', slug: 'skinny' },
          { title: 'Пышные', slug: 'thick' },
          { title: 'Стройные (thin)', slug: 'thin' }
        ] },
        { title: 'Возраст', items: [
          { title: 'Молодые женщины (18+)', slug: 'teen-18' },
          { title: 'Молодые взрослые', slug: 'young-adult' },
          { title: 'Среднего возраста', slug: 'middle-aged' },
          { title: 'Зрелые', slug: 'mature' },
          { title: 'Милфы', slug: 'milf' },
          { title: 'Пожилые (senior)', slug: 'senior' },
          { title: 'Бабушки', slug: 'granny' },
          { title: 'Пожилые (old)', slug: 'old' }
        ] },
        { title: 'Глаза', items: [
          { title: 'Голубые глаза', slug: 'blue-eyes' },
          { title: 'Карие глаза', slug: 'brown-eyes' },
          { title: 'Серые глаза', slug: 'gray-eyes' },
          { title: 'Зеленые глаза', slug: 'green-eyes' }
        ] },
        { title: 'Волосы', items: [
          { title: 'Светлые волосы', slug: 'blonde-hair' },
          { title: 'Темные волосы', slug: 'brown-hair' },
          { title: 'Рыжая', slug: 'red-hair' }
        ] },
        { title: 'Тип модели', items: [
          { title: 'Любительницы', slug: 'amateur' },
          { title: 'Студентки (18+)', slug: 'college' },
          { title: 'Геймерши', slug: 'gamer' },
          { title: 'Домохозяйка', slug: 'housewife' },
          { title: 'Порнозвезды', slug: 'pornstar' },
          { title: 'Соло', slug: 'solo' },
          { title: 'Студентки', slug: 'student' },
          { title: 'Свингеры', slug: 'swingers' },
          { title: 'Секс втроем', slug: 'threesome' }
        ] },
        { title: 'Наряды', items: [
          { title: 'Бикини', slug: 'bikini' },
          { title: 'Косплей', slug: 'cosplay' },
          { title: 'Наездница', slug: 'cowgirl' },
          { title: 'Эмо', slug: 'emo' },
          { title: 'Подвязки', slug: 'garter' },
          { title: 'В очках', slug: 'glasses' },
          { title: 'Готки', slug: 'goth' },
          { title: 'Нижнее белье', slug: 'lingerie' },
          { title: 'Колготки', slug: 'pantyhose' },
          { title: 'Чулки', slug: 'stockings' },
          { title: 'Стринги', slug: 'thong' }
        ] },
        { title: 'Обстановка', items: [
          { title: 'Спальня', slug: 'bedroom' },
          { title: 'В машине', slug: 'car' },
          { title: 'Кухня', slug: 'kitchen' },
          { title: 'Гостиная', slug: 'living-room' },
          { title: 'Офис', slug: 'office' },
          { title: 'На улице', slug: 'outside' },
          { title: 'В общественных местах', slug: 'public' },
          { title: 'Душ', slug: 'shower' }
        ] },
        { title: 'Интимная прическа', items: [
          { title: 'Волосатый лобок', slug: 'bush' },
          { title: 'Волосатая киска', slug: 'hairy-pussy' },
          { title: 'Аккуратная стрижка', slug: 'trimmed' }
        ] },
        { title: 'Особенности', items: [
          { title: 'Пресс', slug: 'abs' },
          { title: 'Большая попка', slug: 'big-ass' },
          { title: 'Большой клитор', slug: 'big-clit' },
          { title: 'Большие соски', slug: 'big-nipples' },
          { title: 'Большая грудь', slug: 'big-tits' },
          { title: 'Волосатые подмышки', slug: 'hairy-armpits' },
          { title: 'Натуральные', slug: 'natural' },
          { title: 'Беременная', slug: 'pregnant' },
          { title: 'Маленькая попка', slug: 'small-ass' },
          { title: 'Маленькая грудь', slug: 'small-tits' },
          { title: 'Татуировки', slug: 'tattoos' }
        ] },
        { title: 'Особенности шоу', items: [
          { title: '69', slug: '69' },
          { title: 'Анал', slug: 'anal' },
          { title: 'АСМР', slug: 'asmr' },
          { title: 'Анус', slug: 'asshole' },
          { title: 'Из жопы в рот', slug: 'atm' },
          { title: 'Большой черный член', slug: 'bbc' },
          { title: 'БДСМ', slug: 'bdsm' },
          { title: 'Бисексуалки', slug: 'bisexual' },
          { title: 'Минет', slug: 'blowjob' },
          { title: 'Бондаж', slug: 'bondage' },
          { title: 'Камера на камеру', slug: 'private-shows/cam2cam' },
          { title: 'Оценка члена', slug: 'cock-rating' },
          { title: 'Управление', slug: 'control' },
          { title: 'Кремпей', slug: 'creampie' },
          { title: 'Кончать', slug: 'cum' },
          { title: 'Дилдо', slug: 'dildo' },
          { title: 'Пошлые', slug: 'dirty' },
          { title: 'Грязные разговоры', slug: 'dirty-talk' },
          { title: 'Доминант', slug: 'dom' },
          { title: 'Фейшл', slug: 'facial' },
          { title: 'Ножки', slug: 'foot-fetish' },
          { title: 'Фемдом', slug: 'femdom' },
          { title: 'Фетиш', slug: 'fetish' },
          { title: 'Пальцы', slug: 'fingers' },
          { title: 'Флэшинг', slug: 'flashing' },
          { title: 'Секс-машина', slug: 'fuck-machine' },
          { title: 'Гейп', slug: 'gape' },
          { title: 'Хэндджоб', slug: 'handjob' },
          { title: 'HD', slug: 'hd' },
          { title: 'JOI (инструкции по дрочке)', slug: 'joi' },
          { title: 'Кинки', slug: 'kinky' },
          { title: 'Лесбиянки', slug: 'lesbian' },
          { title: 'Lovense', slug: 'lovense' },
          { title: 'Lush', slug: 'lush' },
          { title: 'Молоко', slug: 'milk' },
          { title: 'Масло', slug: 'oil' },
          { title: 'Оргазм', slug: 'orgasm' },
          { title: 'Пеггинг', slug: 'pegging' },
          { title: 'POV', slug: 'pov' },
          { title: 'Киска', slug: 'shaved-pussy' },
          { title: 'Ролевые игры', slug: 'roleplay' },
          { title: 'Секс', slug: 'sex' },
          { title: 'Рабыня', slug: 'slave' },
          { title: 'Курение', slug: 'smoke' },
          { title: 'Порка', slug: 'spank' },
          { title: 'Spy', slug: 'spy' },
          { title: 'Сквирт', slug: 'squirt' },
          { title: 'Страпон', slug: 'strapon' },
          { title: 'Стриптиз', slug: 'striptease' },
          { title: 'Покорные', slug: 'submissive' },
          { title: 'Соблазнение', slug: 'tease' },
          { title: 'Игрушки', slug: 'toys' },
          { title: 'Заглядывание под юбку', slug: 'upskirt' },
          { title: 'Мокрые', slug: 'wet' },
          { title: 'Йога', slug: 'yoga' }
        ] },
        { title: 'Страны', items: [
          { title: 'Африканки', slug: 'african' },
          { title: 'Американки', slug: 'american' },
          { title: 'Бразильянки', slug: 'brazilian' },
          { title: 'Канадки', slug: 'canadian' },
          { title: 'Японки', slug: 'japanese' },
          { title: 'Мексиканки', slug: 'mexican' },
          { title: 'Испанки', slug: 'spanish' },
          { title: 'Великобритания', slug: 'uk' },
          { title: 'Колумбийки', slug: 'colombian' },
          { title: 'Аргентинки', slug: 'argentinian' },
          { title: 'Венесуэлки', slug: 'venezuelan' },
          { title: 'Француженки', slug: 'french' },
          { title: 'Румынки', slug: 'romanian' },
          { title: 'Итальянки', slug: 'italian' },
          { title: 'Украинки', slug: 'ukrainian' },
          { title: 'Австралийки', slug: 'australian' },
          { title: 'Индианки', slug: 'indian' },
          { title: 'Китаянки', slug: 'chinese' },
          { title: 'Вьетнамки', slug: 'vietnamese' },
          { title: 'Южноафриканки', slug: 'south-african' },
          { title: 'Арабки', slug: 'arab' }
        ] },
        { title: 'Язык общения', items: [
          { title: 'Говорит по-арабски', slug: 'language/arabic' },
          { title: 'Говорит по-китайски', slug: 'language/chinese' },
          { title: 'Говорит по-нидерландски', slug: 'language/dutch' },
          { title: 'Говорит по-английски', slug: 'language/english' },
          { title: 'Говорит по-французски', slug: 'language/french' },
          { title: 'Говорит по-немецки', slug: 'language/german' },
          { title: 'Говорит по-итальянски', slug: 'language/italian' },
          { title: 'Говорит по-японски', slug: 'language/japanese' },
          { title: 'Говорит по-корейски', slug: 'language/korean' },
          { title: 'Говорит по-польски', slug: 'language/polish' },
          { title: 'Говорит по-португальски', slug: 'language/portuguese' },
          { title: 'Говорит по-румынски', slug: 'language/romanian' },
          { title: 'Говорит по-русски', slug: 'language/russian' },
          { title: 'Говорит по-испански', slug: 'language/spanish' },
          { title: 'Говорит по-украински', slug: 'language/ukrainian' }
        ] },
        { title: 'Тип трансляции', items: [
          { title: 'VR-камеры', slug: 'vr' },
          { title: 'Мобильные камеры', slug: 'mobile' }
        ] },
        { title: 'Популярные комбинации тегов', items: [
          { title: 'Камеры с азиатским аналом', slug: 'asian-anal' },
          { title: 'Камеры с эбони аналом', slug: 'ebony-anal' },
          { title: 'Камеры с аналом с латиноамериканками', slug: 'anal-latina' },
          { title: 'Камеры с аналом милф', slug: 'anal-milf' },
          { title: 'Камеры: анал с молодыми женщинами 18+', slug: 'anal-teen-18' },
          { title: 'Камеры с аналом с белыми', slug: 'anal-white' },
          { title: 'Камеры с азиатскими бабушками', slug: 'asian-granny' },
          { title: 'Камеры со зрелыми азиатками', slug: 'asian-mature' },
          { title: 'Камеры с азиатскими милфами', slug: 'asian-milf' },
          { title: 'Камеры: азиатки молодые женщины 18+', slug: 'asian-teen-18' },
          { title: 'Камеры: спортивные арабки', slug: 'arab-athletic' },
          { title: 'Камеры спортивных эбони', slug: 'athletic-ebony' },
          { title: 'Камеры со спортивными милфами', slug: 'athletic-milf' },
          { title: 'Камеры: спортивные молодые женщины 18+', slug: 'athletic-teen-18' },
          { title: 'Камеры с белыми спортивными', slug: 'athletic-white' },
          { title: 'Камеры: арабки BBW', slug: 'arab-bbw' },
          { title: 'Камеры: азиатки BBW', slug: 'asian-bbw' },
          { title: 'Камеры пышных эбони', slug: 'bbw-ebony' },
          { title: 'Камеры: бабушки BBW', slug: 'granny-bbw' },
          { title: 'Камеры со зрелыми BBW', slug: 'bbw-mature' },
          { title: 'Камеры с милфами BBW', slug: 'bbw-milf' },
          { title: 'Камеры: BBW молодые женщины 18+', slug: 'bbw-teen-18' },
          { title: 'Камеры с белыми bbw', slug: 'bbw-white' },
          { title: 'Камеры с милфами и БДСМ', slug: 'bdsm-milf' },
          { title: 'Азиатские камеры с большой попкой', slug: 'asian-big-ass' },
          { title: 'Камеры с эбони с большой попкой', slug: 'ebony-big-ass' },
          { title: 'Камеры с бабушками с большой попкой', slug: 'granny-big-ass' },
          { title: 'Камеры с латинками с большой попкой', slug: 'big-ass-latina' },
          { title: 'Камеры с милфами с большой попой', slug: 'big-ass-milf' },
          { title: 'Камеры: большие попки молодых женщин 18+', slug: 'big-ass-teen-18' },
          { title: 'Камеры с белыми с большой попкой', slug: 'white-big-ass' },
          { title: 'Азиатские камеры с большой грудью', slug: 'asian-big-tits' },
          { title: 'Камеры с эбони с большой грудью', slug: 'ebony-big-tits' },
          { title: 'Камеры с бабушками с большой грудью', slug: 'granny-big-tits' },
          { title: 'Камеры с латинками с большой грудью', slug: 'big-tits-latina' },
          { title: 'Камеры с милфами с большой грудью', slug: 'big-tits-milf' },
          { title: 'Камеры с белыми с большой грудью', slug: 'white-big-tits' },
          { title: 'Трансляции бабушек-блондинок', slug: 'granny-blonde-hair' },
          { title: 'Камеры с милфами-блондинками', slug: 'blonde-hair-milf' },
          { title: 'Камеры: блондинки молодые женщины 18+', slug: 'blonde-hair-teen-18' },
          { title: 'Камеры с пожилыми шатенками', slug: 'granny-brown-hair' },
          { title: 'Камеры с милфами-шатенками', slug: 'brown-hair-milf' },
          { title: 'Камеры: шатенки молодые женщины 18+', slug: 'brown-hair-teen-18' },
          { title: 'Камеры с колумбийскими милфами', slug: 'colombia-milf' },
          { title: 'Косплей-камеры с бабушками', slug: 'cosplay-granny' },
          { title: 'Камеры с косплеем милф', slug: 'cosplay-milf' },
          { title: 'Веб-камеры: пышные азиатки', slug: 'asian-curvy' },
          { title: 'Веб-камеры: пышные блондинки', slug: 'blonde-hair-curvy' },
          { title: 'Веб-камеры: пышные латинки', slug: 'curvy-latina' },
          { title: 'Камеры с пышными милфами', slug: 'curvy-milf' },
          { title: 'Камеры: пышные молодые женщины 18+', slug: 'curvy-teen-18' },
          { title: 'Камеры пышных белых моделей', slug: 'white-curvy' },
          { title: 'Камеры с бабушками: дилдо или вибратор', slug: 'dildo-or-vibrator-granny' },
          { title: 'Камеры с милфами с дилдо или вибратором', slug: 'dildo-or-vibrator-milf' },
          { title: 'Камеры с милфами эбони', slug: 'ebony-milf' },
          { title: 'Камеры: эбони молодые женщины 18+', slug: 'ebony-teen-18' },
          { title: 'Камеры латино с фингэрингом', slug: 'fingering-latina' },
          { title: 'Камеры с фингерингом милф', slug: 'fingering-milf' },
          { title: 'Камеры с белым фингерингом', slug: 'fingering-white' },
          { title: 'Камеры с бабушками и интерактивными игрушками', slug: 'interactivetoy-granny' },
          { title: 'Камеры со зрелыми моделями и интерактивными игрушками', slug: 'interactivetoy-mature' },
          { title: 'Камеры: интерактивные игрушки и молодые женщины 18+', slug: 'interactivetoy-teen-18' },
          { title: 'Веб-камеры латиноамериканских бабушек', slug: 'granny-latina' },
          { title: 'Камеры со зрелыми латиноамериканками', slug: 'latina-mature' },
          { title: 'Камеры с латиноамериканскими милфами', slug: 'latina-milf' },
          { title: 'Камеры: латинки молодые женщины 18+', slug: 'latina-teen-18' },
          { title: 'Камеры: миниатюрные азиатки', slug: 'asian-petite' },
          { title: 'Камеры: миниатюрные блондинки', slug: 'blonde-hair-petite' },
          { title: 'Камеры: миниатюрные эбони', slug: 'ebony-petite' },
          { title: 'Камеры: mini пожилые', slug: 'granny-petite' },
          { title: 'Камеры: миниатюрные латинки', slug: 'latina-petite' },
          { title: 'Камеры с миниатюрными милфами', slug: 'petite-milf' },
          { title: 'Камеры: миниатюрные молодые женщины 18+', slug: 'petite-teen-18' },
          { title: 'Веб-камеры рыжеволосых бабушек', slug: 'red-hair-granny' },
          { title: 'Камеры с рыжими милфами', slug: 'red-hair-milf' },
          { title: 'Камеры: рыжие молодые женщины 18+', slug: 'red-hair-teen-18' },
          { title: 'Веб-камеры бабушек с ролевыми играми', slug: 'role-play-granny' },
          { title: 'Камеры с милфами и ролевыми играми', slug: 'role-play-milf' },
          { title: 'Арабские веб-камеры с маленькой грудью', slug: 'arab-small-tits' },
          { title: 'Веб-камеры: эбони с маленькой грудью', slug: 'ebony-small-tits' },
          { title: 'Камеры: маленькая грудь молодых женщин 18+', slug: 'small-tits-teen-18' },
          { title: 'Камеры со зрелыми испанками', slug: 'spanish-mature' },
          { title: 'Камеры с испанскими милфами', slug: 'spanish-milf' },
          { title: 'Камеры: испанки молодые женщины 18+', slug: 'spanish-teen-18' },
          { title: 'Трансляции скрытых камер с блондинками', slug: 'spy-blonde-hair' },
          { title: 'Скрытые камеры с шатенками', slug: 'spy-brown-hair' },
          { title: 'Скрытые камеры с пышными', slug: 'spy-curvy' },
          { title: 'Скрытые камеры с бабушками', slug: 'spy-granny' },
          { title: 'Скрытые камеры с латино', slug: 'spy-latina' },
          { title: 'Скрытые камеры со зрелыми', slug: 'spy-mature' },
          { title: 'Скрытые камеры с милфами', slug: 'spy-milf' },
          { title: 'Скрытые камеры: mini', slug: 'spy-petite' },
          { title: 'Камеры азиатский сквирт', slug: 'asian-squirt' },
          { title: 'Камеры сквирт темнокожих', slug: 'ebony-squirt' },
          { title: 'Камеры сквирт бабушек', slug: 'granny-squirt' },
          { title: 'Камеры сквирт латиноамериканок', slug: 'squirt-latina' },
          { title: 'Камеры со сквиртом милф', slug: 'squirt-milf' },
          { title: 'Камеры: сквирт молодых женщин 18+', slug: 'squirt-teen-18' },
          { title: 'Камеры со сквиртом у белых', slug: 'squirt-white' },
          { title: 'Камеры с арабским стриптизом', slug: 'arab-striptease' },
          { title: 'Камеры с азиатским стриптизом', slug: 'striptease-asian' },
          { title: 'Веб-камеры со стриптизом бабушек', slug: 'striptease-granny' },
          { title: 'Камеры латино со стриптизом', slug: 'striptease-latina' },
          { title: 'Камеры со стриптизом милф', slug: 'striptease-milf' },
          { title: 'Камеры: стриптиз от молодых женщин 18+', slug: 'striptease-teen-18' },
          { title: 'Камеры с арабками с тату', slug: 'arab-tattoos' },
          { title: 'Веб-камеры бабушек с татуировками', slug: 'tattoos-granny' },
          { title: 'Камеры с аккуратными арабками', slug: 'trimmed-arab' },
          { title: 'Камеры: азиатки с аккуратной стрижкой', slug: 'trimmed-asian' },
          { title: 'Камеры эбони с подстриженной киской', slug: 'trimmed-ebony' },
          { title: 'Веб-камеры бабушек с аккуратной стрижкой', slug: 'trimmed-granny' },
          { title: 'Камеры с латино с интимной стрижкой', slug: 'trimmed-latina' },
          { title: 'Камеры: аккуратная стрижка у молодых женщин 18+', slug: 'trimmed-teen-18' },
          { title: 'Камеры с арабским тверком', slug: 'arab-twerk' },
          { title: 'Камеры: азиатский тверк', slug: 'twerk-asian' },
          { title: 'Камеры латино с тверком', slug: 'twerk-latina' },
          { title: 'Камеры со зрелыми белыми', slug: 'white-mature' },
          { title: 'Камеры с белыми милфами', slug: 'white-milf' },
          { title: 'Камеры: белые молодые женщины 18+', slug: 'white-teen-18' },
          { title: 'Камеры с милфами и йогой', slug: 'yoga-milf' }
        ] }
      ],
      // Комбинации тегов (раздел «Популярные комбинации тегов»): только страницы сайта, без API и без «Новые»
      comboSlugs: {'asian-anal': 1, 'ebony-anal': 1, 'anal-latina': 1, 'anal-milf': 1, 'anal-teen-18': 1, 'anal-white': 1, 'asian-granny': 1, 'asian-mature': 1, 'asian-milf': 1, 'asian-teen-18': 1, 'arab-athletic': 1, 'athletic-ebony': 1, 'athletic-milf': 1, 'athletic-teen-18': 1, 'athletic-white': 1, 'arab-bbw': 1, 'asian-bbw': 1, 'bbw-ebony': 1, 'granny-bbw': 1, 'bbw-mature': 1, 'bbw-milf': 1, 'bbw-teen-18': 1, 'bbw-white': 1, 'bdsm-milf': 1, 'asian-big-ass': 1, 'ebony-big-ass': 1, 'granny-big-ass': 1, 'big-ass-latina': 1, 'big-ass-milf': 1, 'big-ass-teen-18': 1, 'white-big-ass': 1, 'asian-big-tits': 1, 'ebony-big-tits': 1, 'granny-big-tits': 1, 'big-tits-latina': 1, 'big-tits-milf': 1, 'white-big-tits': 1, 'granny-blonde-hair': 1, 'blonde-hair-milf': 1, 'blonde-hair-teen-18': 1, 'granny-brown-hair': 1, 'brown-hair-milf': 1, 'brown-hair-teen-18': 1, 'colombia-milf': 1, 'cosplay-granny': 1, 'cosplay-milf': 1, 'asian-curvy': 1, 'blonde-hair-curvy': 1, 'curvy-latina': 1, 'curvy-milf': 1, 'curvy-teen-18': 1, 'white-curvy': 1, 'dildo-or-vibrator-granny': 1, 'dildo-or-vibrator-milf': 1, 'ebony-milf': 1, 'ebony-teen-18': 1, 'fingering-latina': 1, 'fingering-milf': 1, 'fingering-white': 1, 'interactivetoy-granny': 1, 'interactivetoy-mature': 1, 'interactivetoy-teen-18': 1, 'granny-latina': 1, 'latina-mature': 1, 'latina-milf': 1, 'latina-teen-18': 1, 'asian-petite': 1, 'blonde-hair-petite': 1, 'ebony-petite': 1, 'granny-petite': 1, 'latina-petite': 1, 'petite-milf': 1, 'petite-teen-18': 1, 'red-hair-granny': 1, 'red-hair-milf': 1, 'red-hair-teen-18': 1, 'role-play-granny': 1, 'role-play-milf': 1, 'arab-small-tits': 1, 'ebony-small-tits': 1, 'small-tits-teen-18': 1, 'spanish-mature': 1, 'spanish-milf': 1, 'spanish-teen-18': 1, 'spy-blonde-hair': 1, 'spy-brown-hair': 1, 'spy-curvy': 1, 'spy-granny': 1, 'spy-latina': 1, 'spy-mature': 1, 'spy-milf': 1, 'spy-petite': 1, 'asian-squirt': 1, 'ebony-squirt': 1, 'granny-squirt': 1, 'squirt-latina': 1, 'squirt-milf': 1, 'squirt-teen-18': 1, 'squirt-white': 1, 'arab-striptease': 1, 'striptease-asian': 1, 'striptease-granny': 1, 'striptease-latina': 1, 'striptease-milf': 1, 'striptease-teen-18': 1, 'arab-tattoos': 1, 'tattoos-granny': 1, 'trimmed-arab': 1, 'trimmed-asian': 1, 'trimmed-ebony': 1, 'trimmed-granny': 1, 'trimmed-latina': 1, 'trimmed-teen-18': 1, 'arab-twerk': 1, 'twerk-asian': 1, 'twerk-latina': 1, 'white-mature': 1, 'white-milf': 1, 'white-teen-18': 1, 'yoga-milf': 1},
      apiHdrs: { 'Accept': 'application/json, text/plain, */*', 'X-Requested-With': 'XMLHttpRequest' },
      // Страница сайта без языкового префикса: /girls, /girls/<тег>, /girls/new, /girls/new-<тег>, /couples ...
      routePath: function (gender, tag, isNew) {
        if (!tag) return '/' + gender + (isNew ? '/new' : '');
        if (isNew && tag.indexOf('/') < 0 && !this.comboSlugs[tag]) return '/' + gender + '/new-' + tag;
        return '/' + gender + '/' + tag;
      },
      // JSON API есть только для проверенных по HAR случаев: общий список девушек и тег без сортировки «Новые»
      apiUrl: function (gender, tag, isNew, page) {
        if (gender !== 'girls' || isNew) return '';
        if (!tag) return this.baseUrl + '/api/v1/browse/react?p=' + page + '&gender-hide=m,t,c';
        if (tag.indexOf('/') >= 0 || this.comboSlugs[tag]) return '';
        return this.baseUrl + '/api/v1/browse/react/girls/tag/' + encodeURIComponent(tag) + '-cams?p=' + page + '&gender-hide=m,t';
      },
      // Состояние SSR-страницы: <script type="application/json" id="__PRELOADED_STATE__">{...}</script>
      stateOf: function (html) {
        html = String(html || '');
        var key = 'id="__PRELOADED_STATE__">';
        var i = html.indexOf(key);
        if (i < 0) return null;
        i += key.length;
        var j = html.indexOf('</script>', i);
        if (j < 0) return null;
        try { return JSON.parse(html.slice(i, j)); } catch (e) { return null; }
      },
      // Ищет вглубь объект стрима (есть edge_servers и stream_name)
      findStream: function (o, depth) {
        if (!o || typeof o !== 'object' || depth > 5) return null;
        if (o.edge_servers && o.stream_name) return o;
        for (var k in o) {
          if (Object.prototype.hasOwnProperty.call(o, k)) {
            var r = this.findStream(o[k], depth + 1);
            if (r) return r;
          }
        }
        return null;
      },
      makeList: function (users, q) {
        var list = [];
        (users || []).forEach(function (u) {
          if (!u || !u.username) return;
          if (u.status && u.status !== 'online') return;
          if (q && (String(u.username) + ' ' + String(u.displayName || '') + ' ' + String(u.subjectText || '')).toLowerCase().indexOf(q) === -1) return;
          list.push({
            name: (u.displayName || u.username) + (u.countryCode ? ' (' + String(u.countryCode).toUpperCase() + ')' : ''),
            picture: u.thumbUrl || u.offlinePictureUrl || '',
            video: String(u.username),
            username: String(u.username),
            time: u.connectionCount && parseInt(u.connectionCount, 10) ? u.connectionCount + ' зрит.' : 'LIVE',
            needParse: true,
            source: 'camsoda',
            bookmark: {}
          });
        });
        return list;
      },
      // cb(users, total, perPage) или cb(null) при пустом ответе/ошибке
      fetchPage: function (gender, tag, isNew, page, cb) {
        var self = this;
        var viaHtml = function () {
          fetchText(self.baseUrl + self.routePath(gender, tag, isNew) + (page > 1 ? '?p=' + page : ''), function (html) {
            var st = self.stateOf(html);
            var d = st && st.browsePage && st.browsePage.data;
            if (d && d.userList && d.userList.length) cb(d.userList, d.totalCount || 0, d.perPageCount || self.perPage);
            else cb(null);
          }, function () { cb(null); }, { 'Accept': 'text/html,application/xhtml+xml,*/*' });
        };
        var api = self.apiUrl(gender, tag, isNew, page);
        if (!api) { viaHtml(); return; }
        fetchJson(api, function (json) {
          if (json && json.userList && json.userList.length) cb(json.userList, json.totalCount || 0, json.perPageCount || self.perPage);
          else viaHtml();
        }, viaHtml, self.apiHdrs);
      },
      // Данные комнаты модели: { stream, mode, user }; apiOnly - без запасного пути через HTML (для проверки статуса закладок)
      roomInfo: function (username, cb, apiOnly) {
        var self = this;
        var name = String(username || '').replace(/[^A-Za-z0-9_.\-]/g, '');
        if (!name) { cb(null); return; }
        var viaHtml = function () {
          if (apiOnly) { cb(null); return; }
          fetchText(self.baseUrl + '/' + encodeURIComponent(name), function (html) {
            var st = self.stateOf(html);
            var rooms = st && st.chatRoom && st.chatRoom.roomByUsername;
            var room = null;
            if (rooms) {
              for (var k in rooms) {
                if (String(k).toLowerCase() === name.toLowerCase()) { room = rooms[k]; break; }
              }
            }
            cb(room && room.stream ? room : null);
          }, function () { cb(null); }, { 'Accept': 'text/html,application/xhtml+xml,*/*' });
        };
        (apiOnly ? statusJson : fetchJson)(self.baseUrl + '/api/v1/chat/react/' + encodeURIComponent(name), function (j) {
          var room = null;
          if (j && j.stream) room = j;
          else if (j && j.data && j.data.stream) room = j.data;
          else {
            var s0 = self.findStream(j, 0);
            if (s0) room = { stream: s0, mode: j && j.mode, user: j && j.user };
          }
          if (room) cb(room); else viaHtml();
        }, viaHtml, self.apiHdrs);
      },
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var gender = /^(girls|couples|men|trans)$/.test(params.plat || '') ? params.plat : 'girls';
        var tag = params.cat || '';
        var isNew = params.sort === 'new';
        var q = String(params.search || '').trim().toLowerCase();

        var pages = function (total, per) {
          return total ? Math.min(Math.ceil(total / (per || self.perPage)), 30) : 30;
        };

        if (!q) {
          self.fetchPage(gender, tag, isNew, page, function (users, total, per) {
            var list = users ? self.makeList(users, '') : [];
            if (!list.length) { error(); return; }
            success({ results: Utils.fixList(list), collection: true, total_pages: pages(total, per) });
          });
          return;
        }

        // Поиск: у сайта нет доступного API поиска, поэтому прямое попадание по нику + просмотр первых страниц выдачи
        if (page > 1) { error(); return; }
        var found = [], seen = {}, MAXP = 6;
        var add = function (items) {
          items.forEach(function (it) {
            var key = String(it.username).toLowerCase();
            if (!seen[key]) { seen[key] = 1; found.push(it); }
          });
        };
        var scan = function (i) {
          self.fetchPage(gender, tag, isNew, i, function (users, total, per) {
            if (users) add(self.makeList(users, q));
            var last = !users || i >= MAXP || i >= pages(total, per);
            if (!last) { scan(i + 1); return; }
            if (!found.length) { error(); return; }
            success({ results: Utils.fixList(found), collection: true, total_pages: 1 });
          });
        };
        if (/^[A-Za-z0-9_.\-]+$/.test(q)) {
          self.roomInfo(q, function (room) {
            var u = room && room.user;
            if (room && room.stream && room.stream.status === 'online' && u) {
              add([{
                name: (u.displayName || q),
                picture: u.profilePictureThumbUrl || u.profilePictureUrl || u.avatarUrl || '',
                video: q,
                username: q,
                time: 'LIVE',
                needParse: true,
                source: 'camsoda',
                bookmark: {}
              }]);
            }
            scan(1);
          }, true);
        } else {
          scan(1);
        }
      },
      // video = ник модели. Токен и сервер стрима -> мастер-плейлист -> выбор качества -> MediaSource (см. ScLive, режим plain)
      getVideoUrl: function (element, success, error) {
        var self = this;
        var user = String(element.username || element.video || '');
        self.roomInfo(user, function (room) {
          var st = room && room.stream;
          if (!st || st.status !== 'online' || !st.token || !st.stream_name || !st.edge_servers || !st.edge_servers.length) {
            error('Стрим оффлайн или приватный');
            return;
          }
          var n = parseInt(st.quality_renditions, 10) || 4, tracks = '', t;
          for (t = n; t >= 1; t--) tracks += 'v' + t;
          tracks += 'a1a2';
          var edges = st.edge_servers.slice();
          var tryEdge = function (ei) {
            if (ei >= edges.length) {
              error(room.mode && room.mode !== 'public' ? 'CamSoda: модель в привате или платном шоу' : 'Ошибка получения стрима CamSoda');
              return;
            }
            var edge = String(edges[ei]).replace(/^https?:\/\//, '').replace(/\/+$/, '');
            var masterUrl = 'https://' + edge + '/' + st.stream_name + '_v1/index.ll.m3u8?multitrack=true&filter=tracks:' + tracks + '&token=' + encodeURIComponent(st.token);
            fetchText(masterUrl, function (txt) {
              if (!txt || txt.indexOf('#EXTM3U') === -1) { tryEdge(ei + 1); return; }
              var wantRaw = String(Lampa.Storage.get('pisi_sc_quality', 'max') || 'max');
              var want = wantRaw === 'max' ? 100000 : (parseInt(wantRaw, 10) || 100000);
              var lines = txt.split(/\r?\n/), best = null, all = [];
              for (var i = 0; i < lines.length; i++) {
                if (lines[i].indexOf('#EXT-X-STREAM-INF') !== 0) continue;
                var uri = (lines[i + 1] || '').trim();
                if (!uri || uri.charAt(0) === '#') continue;
                var rs = /RESOLUTION=(\d+)x(\d+)/.exec(lines[i]);
                var h = rs ? Math.min(parseInt(rs[1], 10), parseInt(rs[2], 10)) : 0;
                var cd = /CODECS="([^"]+)"/.exec(lines[i]);
                var cand = { url: ScLive.abs(uri, masterUrl), h: h, codecs: cd ? cd[1] : 'avc1.42c01f,mp4a.40.2', plain: true };
                all.push(cand);
                // ближайшее к выбранному качество, при равенстве - то, что не выше
                if (!best || Math.abs(h - want) < Math.abs(best.h - want) || (Math.abs(h - want) === Math.abs(best.h - want) && h < best.h)) best = cand;
              }
              if (!best) { tryEdge(ei + 1); return; }
              var seenH = {}, vars = [];
              all.forEach(function (c) {
                var lb = c.h ? c.h + 'p' : 'Auto';
                if (seenH[lb]) return;
                seenH[lb] = true;
                vars.push({ label: lb, h: c.h, codecs: c.codecs, url: c.url, plain: true });
              });
              var MS = window.MediaSource || window.WebKitMediaSource;
              // CamSoda: всегда прямой HLS (внешний плеер на Android), без MediaSource. Вернуть: заменить true на !MS
              if (true) {
                // отдаём обычный HLS, разбираться будет плеер
                var qs = {};
                vars.slice().sort(function (a, b) { return b.h - a.h; }).forEach(function (v) { qs[v.label] = v.url; });
                success(best.url, Object.keys(qs).length > 1 ? qs : {});
                return;
              }
              ScLive.startVariants(vars, best.url, success, error);
            }, function () { tryEdge(ei + 1); }, { 'Accept': '*/*' });
          };
          tryEdge(0);
        });
      },
      roomStatus: function (element, cb) {
        var u = String(element.username || element.video || '');
        if (!u) { cb(null); return; }
        this.roomInfo(u, function (room) {
          if (!room || !room.stream) { cb(null); return; }
          var on = room.stream.status === 'online' && (!room.mode || room.mode === 'public');
          var us = room.user;
          cb({ online: on, picture: us && us.profilePictureThumbUrl ? us.profilePictureThumbUrl : '' });
        }, true);
      }
    },

    // Archivebate - архив записей камер. Списки грузит Livewire (GET страницы -> POST /livewire/message/<имя> с wire:init),
    // видео - iframe MixDrop на странице /watch/ID
    archivebate: {
      name: 'Archivebate (записи)',
      baseUrl: 'https://archivebate.com',
      sorts: [
        { title: 'Новое', value: 'recent' },
        { title: 'Популярное', value: 'popular' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Chaturbate', slug: 'platform/' + btoa('chaturbate') },
        { title: 'Stripchat', slug: 'platform/' + btoa('stripchat') },
        { title: 'BongaCams', slug: 'platform/' + btoa('bongacams') },
        { title: 'Cam4', slug: 'platform/' + btoa('cam4') },
        { title: 'CamSoda', slug: 'platform/' + btoa('camsoda') },
        { title: 'MyFreeCams', slug: 'platform/' + btoa('myfreecams') },
        { title: 'Instagram', slug: 'platform/' + btoa('instagram') }
      ],
      buildUrl: function (params) {
        var q = [];
        if (params.sort === 'popular') q.push('filter=popular');
        if ((params.page || 1) > 1) q.push('page=' + params.page);
        return 'https://archivebate.com/' + (params.cat || '') + (q.length ? '?' + q.join('&') : '');
      },
      parseCards: function (html) {
        var BASE = 'https://archivebate.com/';
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var items = doc.querySelectorAll('.video_item');
        var list = [], seen = {};
        for (var i = 0; i < items.length; i++) {
          var item = items[i];
          var link = item.querySelector('a[href*="/watch/"]');
          if (!link) continue;
          var href = absUrl(link.getAttribute('href'), BASE);
          if (seen[href]) continue;
          var vid = item.querySelector('video');
          var srcEl = item.querySelector('video source');
          var pic = vid ? (vid.getAttribute('poster') || '') : '';
          if (!pic) { var im = item.querySelector('img[src*="thumb"], img[data-src]'); pic = im ? (im.getAttribute('data-src') || im.getAttribute('src') || '') : ''; }
          if (!pic) continue;
          var user = item.querySelector('a[href*="/profile/"]');
          var meta = item.querySelector('.info p');
          var durEl = item.querySelector('.duration');
          var dm = /(\d{1,2}:\d{2}(?::\d{2})?)/.exec(durEl ? durEl.textContent : '');
          var name = (user ? user.textContent.trim() : 'Видео');
          if (meta) name += ' · ' + meta.textContent.replace(/\s+/g, ' ').trim();
          seen[href] = true;
          var card = {
            name: name,
            picture: absUrl(pic, BASE),
            video: href,
            time: dm ? dm[1] : '',
            needParse: true,
            source: 'archivebate',
            bookmark: {}
          };
          var pv = srcEl ? srcEl.getAttribute('src') : '';
          if (pv) card.preview = absUrl(pv, BASE);
          list.push(card);
        }
        return list;
      },
      // Карточки страницы: сразу из HTML, иначе вызываем Livewire-метод из wire:init (на странице профиля их два - берём тот, что про видео)
      // Livewire проверяет CSRF по сессии, поэтому cookie из GET нужно вернуть в POST (нативный запрос сам их не хранит)
      cookiesFrom: function (h) {
        var jar = {}, order = [];
        var push = function (v) {
          if (v === null || v === undefined) return;
          if (Array.isArray(v)) { v.forEach(push); return; }
          String(v).split(/,(?=\s*[^;,\s]+=)/).forEach(function (c) {
            var kv = c.split(';')[0].trim();
            var i = kv.indexOf('=');
            if (i > 0) { var n = kv.slice(0, i); if (!(n in jar)) order.push(n); jar[n] = kv.slice(i + 1); }
          });
        };
        if (Array.isArray(h)) h.forEach(function (x) { if (x && /^set-cookie2?$/i.test(x.name || x.key || '')) push(x.value); });
        else if (h && typeof h === 'object') Object.keys(h).forEach(function (k) { if (/^set-cookie2?$/i.test(k)) push(h[k]); });
        return order.map(function (n) { return n + '=' + jar[n]; }).join('; ');
      },
      pageWithCookies: function (url, done, error) {
        var self = this;
        var hdr = {};
        try { if (Lampa.Platform.is('android') && navigator.userAgent) hdr['User-Agent'] = navigator.userAgent; } catch (e) { }
        var fallback = function (why) {
          fetchText(url, function (html) {
            done(String(html || ''), '');
          }, function (e) { error(e); });
        };
        var req = new Lampa.Reguest();
        req.native(url, function (res) {
          var body = res, cookie = '', kind = typeof res;
          if (typeof res === 'string' && /^\s*\{\s*"(?:headers|body|status)"/.test(res.slice(0, 40))) {
            try { res = JSON.parse(res); kind += '->json'; } catch (e) { }
          }
          if (res && typeof res === 'object' && res.body !== undefined) {
            body = res.body;
            cookie = self.cookiesFrom(res.headers);
          }
          if (body && typeof body === 'object') { try { body = JSON.stringify(body); } catch (e) { } }
          body = String(body || '');
          if (!body || looksBlocked(body)) { fallback(!body ? 'пустой ответ' : 'Cloudflare'); return; }
          done(body, cookie);
        }, function (e) {
          fallback(pdbgErr(e).slice(0, 60));
        }, false, { dataType: 'text', timeout: 25000, returnHeaders: true, headers: hdr });
      },
      getCards: function (url, success, error) {
        var self = this;
        self.pageWithCookies(url, function (html, cookie) {
          var ready = self.parseCards(html);
          if (ready.length) { success(ready); return; }
          var csrf = (/<meta name="csrf-token" content="([^"]+)"/.exec(html) || [])[1];
          var re = /wire:initial-data="([^"]+)"[^>]*wire:init="([^"]+)"/g, m, pick = null;
          while ((m = re.exec(html))) {
            if (!pick || /video/i.test(m[2])) pick = m;
            if (/video/i.test(m[2])) break;
          }
          if (!csrf || !pick) { error(); return; }
          var init;
          try {
            init = JSON.parse(pick[1].replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&'));
          } catch (e) { error(); return; }
          var body = {
            fingerprint: init.fingerprint,
            serverMemo: init.serverMemo,
            updates: [{ type: 'callMethod', payload: { id: Math.random().toString(36).slice(2, 7), method: pick[2], params: [] } }]
          };
          var post = {
            dataType: 'text',
            timeout: 25000,
            headers: {
              'Content-Type': 'application/json',
              'X-CSRF-TOKEN': csrf,
              'X-Livewire': 'true',
              'Referer': url,
              'Accept': 'application/json'
            }
          };
          if (cookie) post.headers['Cookie'] = cookie;
          var req = new Lampa.Reguest();
          req.native('https://archivebate.com/livewire/message/' + init.fingerprint.name, function (res) {
            try {
              var j = typeof res === 'string' ? JSON.parse(res) : res;
              var cards = self.parseCards((j && j.effects && j.effects.html) || '');
              success(cards);
            } catch (e) { error(); }
          }, function (e) { error(e); }, JSON.stringify(body), post);
        }, error);
      },
      loadList: function (params, success, error) {
        var self = this;
        var finish = function (list) { wrapList(list, params, success, error); };
        if (params.search) {
          // поиск сайта ищет моделей: /api/v1/search?query=... -> [{username, platform, gender}], видео - на странице профиля
          var q = String(params.search).trim();
          if (q.length < 3) { error(); return; }
          fetchJson('https://archivebate.com/api/v1/search?query=' + encodeURIComponent(q), function (json) {
            var raw = json && json.data ? json.data : [];
            var users = Array.isArray(raw) ? raw : Object.keys(raw).map(function (k) { return raw[k]; });
            users = users.filter(function (u) { return u && u.username; });
            users.sort(function (x, y) {
              return (String(y.username).toLowerCase() === q.toLowerCase() ? 1 : 0) - (String(x.username).toLowerCase() === q.toLowerCase() ? 1 : 0);
            });
            users = users.slice(0, 3);
            if (!users.length) { error(); return; }
            var left = users.length, merged = [], seen = {};
            var one = function (list) {
              (list || []).forEach(function (c) { if (!seen[c.video]) { seen[c.video] = true; merged.push(c); } });
              if (--left === 0) finish(merged);
            };
            users.forEach(function (u) {
              self.getCards('https://archivebate.com/profile/' + encodeURIComponent(u.username), one, function () { one([]); });
            });
          }, error, { 'Accept': 'application/json' });
          return;
        }
        this.getCards(this.buildUrl(params), finish, function (e) { error(e); });
      },
      // Плеер на /watch/ может подгружаться Livewire-методом (wire:init), как и списки: вызываем их и ищем эмбед в ответе
      viaLivewire: function (url, success, fail) {
        var self = this;
        self.pageWithCookies(url, function (html, cookie) {
          var csrf = (/<meta name="csrf-token" content="([^"]+)"/.exec(html) || [])[1];
          var comps = [], re = /<[^>]*wire:initial-data="[^"]+"[^>]*>/g, m;
          while ((m = re.exec(html))) {
            var di = /wire:initial-data="([^"]+)"/.exec(m[0]), mi = /wire:init="([^"]+)"/.exec(m[0]);
            if (di) comps.push({ data: di[1], method: mi ? mi[1] : '' });
          }
          pdbg('AB', 'watch livewire: csrf=' + (csrf ? 'да' : 'нет') + ' компонентов=' + comps.length + ' [' +
            comps.map(function (c) { return c.method || '-'; }).join(',') + '] iframe=' + (html.match(/<iframe/gi) || []).length +
            ' mixdrop/mxcontent в HTML=' + (/mixdrop|mxdrop|mxcontent/i.test(mdNorm(html)) ? 'да' : 'нет'));
          var todo = comps.filter(function (c) { return c.method; });
          if (!todo.length) {
            // wire:init нет - выводим, что вообще есть на странице, чтобы понять, откуда грузится плеер
            try {
              var nm = comps.map(function (c) {
                var d = JSON.parse(mdNorm(c.data));
                return (d.fingerprint && d.fingerprint.name) + '{' + Object.keys((d.serverMemo && d.serverMemo.data) || {}).join(',') + '}';
              });
              pdbg('AB', 'компоненты: ' + nm.join(' ; '));
            } catch (e) { }
            var wattrs = {}, wr2 = /\b(wire:[a-z.\-]+)(?:=|\s|>)/g, wm2;
            while ((wm2 = wr2.exec(html))) wattrs[wm2[1]] = (wattrs[wm2[1]] || 0) + 1;
            pdbg('AB', 'wire-атрибуты: ' + JSON.stringify(wattrs));
            var urls = {}, ur = /(?:fetch|axios\.get|axios\.post|\$\.get|\$\.post|src|href|data-[a-z-]+)\s*[=(:]\s*["'`]([^"'`]*(?:\/api\/|embed|player|stream|video)[^"'`]{0,80})/gi, um;
            while ((um = ur.exec(mdNorm(html))) && Object.keys(urls).length < 12) urls[um[1].slice(0, 100)] = 1;
            pdbg('AB', 'похожие адреса: ' + Object.keys(urls).join(' ; '));
          }
          if (!csrf || !todo.length) { fail('нет Livewire-компонентов (' + comps.length + ')'); return; }
          todo.sort(function (a, b) { return (/video|player|embed|load/i.test(b.method) ? 1 : 0) - (/video|player|embed|load/i.test(a.method) ? 1 : 0); });
          var i = 0;
          var next = function () {
            if (i >= todo.length) { fail('Livewire не вернул плеер'); return; }
            var c = todo[i++], init;
            try { init = JSON.parse(mdNorm(c.data)); } catch (e) { next(); return; }
            var body = {
              fingerprint: init.fingerprint,
              serverMemo: init.serverMemo,
              updates: [{ type: 'callMethod', payload: { id: Math.random().toString(36).slice(2, 7), method: c.method, params: [] } }]
            };
            var post = { dataType: 'text', timeout: 25000, headers: {
              'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf, 'X-Livewire': 'true', 'Referer': url, 'Accept': 'application/json'
            } };
            if (cookie) post.headers['Cookie'] = cookie;
            var req = new Lampa.Reguest();
            req.native('https://archivebate.com/livewire/message/' + init.fingerprint.name, function (res) {
              var txt = typeof res === 'string' ? res : JSON.stringify(res || '');
              var f = mdFindEmbed(txt, 'https://archivebate.com/');
              pdbg('AB', 'livewire ' + c.method + ': ответ ' + txt.length + ' байт, эмбед=' + (f.embed || 'нет'));
              if (f.embed) success(f.embed); else next();
            }, function (e) {
              pdbg('AB', 'livewire ' + c.method + ': ' + pdbgErr(e).slice(0, 80));
              next();
            }, JSON.stringify(body), post);
          };
          next();
        }, function (e) { fail('страница: ' + pdbgErr(e).slice(0, 60)); });
      },
      // Страницу видео пробуем по очереди: напрямую -> через воркер-прокси -> стандартным fetchText (он умеет обходить 103).
      // Каждый шаг пишется в консоль с кодом ошибки и началом ответа
      getVideoUrl: function (element, success, error) {
        var BASE = 'https://archivebate.com/';
        var self = this;
        var url = element.video;
        var reasons = [];

        var useHtml = function (html, via) {
          if (!html) { reasons.push(via + ': пустой ответ'); return false; }
          if (looksBlocked(html)) { reasons.push(via + ': Cloudflare'); return false; }
          var f = mdFindEmbed(html, BASE);
          if (!f.embed) {
            var wires = [], wr = /wire:init="([^"]+)"/g, wm;
            while ((wm = wr.exec(html))) wires.push(wm[1]);
            reasons.push(via + ': плеер не найден (len=' + html.length + ')');
            return false;
          }
          mixdropResolve(f.embed, BASE, success, error);
          return true;
        };

        var steps = [
          function (nextStep) {
            quickGet(url, { 'Referer': BASE, 'Accept': 'text/html,application/xhtml+xml' }, function (html) {
              if (!useHtml(html, 'прямо')) nextStep();
            }, function (e) {
              reasons.push('прямо: ' + pdbgErr(e).slice(0, 70));
              nextStep();
            }, 15000);
          },
          function (nextStep) {
            quickGet(CORS_PROXY + encodeURIComponent(url), {}, function (html) {
              if (!useHtml(html, 'прокси')) nextStep();
            }, function (e) {
              reasons.push('прокси: ' + pdbgErr(e).slice(0, 70));
              nextStep();
            }, 20000);
          },
          function (nextStep) {
            fetchText(url, function (html) {
              if (!useHtml(html, 'fetchText')) nextStep();
            }, function (e) {
              reasons.push('fetchText: ' + pdbgErr(e).slice(0, 70));
              nextStep();
            }, { 'Referer': BASE });
          },
          function (nextStep) {
            self.viaLivewire(url, function (embed) {
              mixdropResolve(embed, BASE, success, error);
            }, function (why) {
              reasons.push('livewire: ' + why);
              nextStep();
            });
          }
        ];
        var si = 0;
        var run = function () {
          if (si >= steps.length) {
            error('Archivebate: ' + reasons.join(' | ').slice(0, 230));
            return;
          }
          steps[si++](run);
        };
        run();
      }
    },

    // Записи вебкам-шоу (ShowCamRips). Список - HTML (ul.content > li), страница видео - iframe loading_video.php,
    // из него ссылка play.php?idd=..&vv=.. (обходим рекламный редирект ads_video.php), в play.php ищем поток
    showcamrips: {
      name: 'ShowCamRips (записи)',
      baseUrl: 'https://www.showcamrips.com',
      sorts: [
        { title: 'Новое', value: 'new' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Женщины', slug: 'cat/en/Female/' },
        { title: 'Пары', slug: 'cat/en/Couple/' },
        { title: 'Транс', slug: 'cat/en/Trans/' },
        { title: 'Chaturbate', slug: 'site/en/Chaturbate/' },
        { title: 'Stripchat', slug: 'site/en/Stripchat/' },
        { title: 'BongaCams', slug: 'site/en/Bongacams/' },
        { title: 'CamSoda', slug: 'site/en/Camsoda/' }
      ],
      _next: {},
      firstUrl: function (params) {
        var base = 'https://www.showcamrips.com';
        if (params.search) return base + '/search.php?Src=' + encodeURIComponent(params.search) + '&lg=en';
        return base + '/' + (params.cat || '');
      },
      // Формат пагинации на странице списка в записи не попал: ссылки на страницы берём из самой страницы,
      // а если их там нет - пробуем ?page=N
      buildUrl: function (params) {
        var page = params.page || 1;
        var first = Sources.showcamrips.firstUrl(params);
        if (page <= 1) return first;
        var known = Sources.showcamrips._next[first + '|' + page];
        if (known) return known;
        return first + (first.indexOf('?') > -1 ? '&' : '?') + 'page=' + page;
      },
      parseCards: function (html) {
        var BASE = 'https://www.showcamrips.com/';
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var items = doc.querySelectorAll('li');
        var list = [], seen = {};
        for (var i = 0; i < items.length; i++) {
          var item = items[i];
          var link = item.querySelector('a.moiclick1') || item.querySelector('a[href*="/show-cam-sex-movies/"]');
          if (!link) continue;
          var href = absUrl(link.getAttribute('href') || '', BASE);
          if (href.indexOf('/show-cam-sex-movies/') === -1 || seen[href]) continue;
          seen[href] = true;

          var id = link.getAttribute('data-id') || '';
          if (!id) { var im = /\/(\d+)-/.exec(href); id = im ? im[1] : ''; }
          var img = link.querySelector('img');
          var pic = img ? (img.getAttribute('data-tn') || '') : '';
          if (!pic && id) pic = 'https://www.showpicmoi.com/img/' + id + '.jpg';
          if (!pic && img) pic = img.getAttribute('src') || '';

          var raw = (link.getAttribute('title') || '').trim();
          if (!raw) { var h3 = item.querySelector('h3.title'); raw = h3 ? h3.textContent.replace(/\s+/g, ' ').trim() : ''; }
          var name = raw || 'Запись';
          var m = /^(\S+)\s+(\S+)\s+webcam rip\s+(\d{4})\.(\d{2})\.(\d{2})_(\d{2})\.(\d{2})/i.exec(raw);
          if (m) name = m[1] + ' · ' + m[2] + ' · ' + m[5] + '.' + m[4] + '.' + m[3] + ' ' + m[6] + ':' + m[7];

          var durEl = item.querySelector('.dur');
          var dm = /(\d{1,2}:\d{2}(?::\d{2})?)/.exec(durEl ? durEl.textContent : '');

          list.push({
            name: name,
            picture: absUrl(pic, BASE),
            video: href,
            time: dm ? dm[1] : '',
            needParse: true,
            source: 'showcamrips',
            bookmark: {}
          });
        }
        return list;
      },
      // Запоминаем ссылки на другие страницы списка, чтобы вторая и следующие страницы шли по настоящим адресам сайта
      rememberPages: function (html, first) {
        try {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          // в блоке .pages номер страницы - текст ссылки (формат адреса сайта не важен)
          var pa = doc.querySelectorAll('.pages a[href]');
          for (var j = 0; j < pa.length; j++) {
            var pn = /^\s*(\d+)\s*$/.exec(pa[j].textContent || '');
            var ph = pa[j].getAttribute('href') || '';
            if (pn && parseInt(pn[1], 10) > 1 && ph.charAt(0) !== '#') {
              Sources.showcamrips._next[first + '|' + parseInt(pn[1], 10)] = absUrl(ph, 'https://www.showcamrips.com/');
            }
          }
          var as = doc.querySelectorAll('a[href]');
          for (var i = 0; i < as.length; i++) {
            var h = as[i].getAttribute('href') || '';
            var m = /[?&](?:page|p|pg)=(\d+)/i.exec(h) || /\/(?:page|p)\/(\d+)/i.exec(h) || /[-_\/]page[-_]?(\d+)/i.exec(h);
            if (!m) continue;
            var n = parseInt(m[1], 10);
            if (n > 1) Sources.showcamrips._next[first + '|' + n] = absUrl(h, 'https://www.showcamrips.com/');
          }
        } catch (e) { }
      },
      // Ссылки на модели из выдачи поиска ("Search Models"), самые похожие на запрос - первыми
      modelLinks: function (html, q) {
        var BASE = 'https://www.showcamrips.com/';
        var out = [], seen = {};
        try {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var as = doc.querySelectorAll('a[href*="/model/"]');
          for (var i = 0; i < as.length; i++) {
            var h = absUrl(as[i].getAttribute('href') || '', BASE).replace(/[?#].*$/, '');
            var m = /\/model\/[a-z]{2}\/([^\/]+)/i.exec(h);
            if (!m) continue;
            var slug = m[1].toLowerCase();
            if (seen[slug]) continue;
            seen[slug] = true;
            out.push({ url: BASE + 'model/en/' + m[1] + '/', slug: slug.replace(/[\s_\-]+/g, ''), idx: i });
          }
        } catch (e) { }
        var qq = String(q || '').toLowerCase().replace(/[\s_\-]+/g, '');
        var rank = function (o) { return o.slug === qq ? 0 : (o.slug.indexOf(qq) === 0 ? 1 : (o.slug.indexOf(qq) > -1 ? 2 : 3)); };
        out.sort(function (a, b) { return (rank(a) - rank(b)) || (a.idx - b.idx); });
        return out;
      },
      // ---- Поиск по началу имени модели ----
      // Сайт ищет только по точному имени, но /cat/en/allmodels/ - общий список моделей по алфавиту (20 на страницу, /N-pg/),
      // отсортированный по имени с учётом регистра (байтовый порядок: '-' < цифры < A-Z < '_' < a-z).
      // Поэтому нужную страницу ищем бинарным поиском, а границы страниц копим в кеше (Lampa.Storage pisi_scr_pg)
      _pg: null,
      _pgNo: {},
      _pgData: {},
      pgCache: function () {
        var self = Sources.showcamrips;
        if (self._pg) return self._pg;
        var c = {};
        try {
          var raw = Lampa.Storage.get('pisi_scr_pg', '');
          if (raw && typeof raw === 'string') c = JSON.parse(raw) || {};
          else if (raw && typeof raw === 'object') c = raw;
        } catch (e) { c = {}; }
        self._pg = c;
        return c;
      },
      pgSave: function () {
        try {
          var c = Sources.showcamrips.pgCache(), keys = [], k;
          for (k in c) keys.push(k);
          if (keys.length > 500) { for (var i = 0; i < keys.length - 500; i++) delete c[keys[i]]; }
          Lampa.Storage.set('pisi_scr_pg', JSON.stringify(c));
        } catch (e) { }
      },
      // Страница N списка моделей -> cb({ first, last, slugs }) или cb(null), если страницы нет
      pgFetch: function (n, cb) {
        var self = Sources.showcamrips;
        var BASE = 'https://www.showcamrips.com/';
        if (self._pgNo[n]) return cb(null);
        if (self._pgData[n]) return cb(self._pgData[n]);
        var url = BASE + 'cat/en/allmodels/' + (n > 1 ? n + '-pg/' : '');
        fetchText(url, function (html) {
          var slugs = [], re = /<span class="src"><a href="[^"]*\/model\/[a-z]{2}\/([^\/"]+)\/"/g, m;
          while ((m = re.exec(html))) {
            var sl = m[1];
            try { sl = decodeURIComponent(sl); } catch (e) { }
            slugs.push(sl);
          }
          // если сайт вместо несуществующей страницы отдаёт последнюю - в пейджере current покажет настоящий номер
          var cur = /class="delta\d+ current"[^>]*>\s*(\d+)\s*</.exec(html);
          if (!slugs.length || (cur && parseInt(cur[1], 10) < n)) { self._pgNo[n] = true; return cb(null); }
          var d = { first: slugs[0], last: slugs[slugs.length - 1], slugs: slugs };
          self._pgData[n] = d;
          self.pgCache()[n] = [d.first, d.last];
          cb(d);
        }, function () { self._pgNo[n] = true; cb(null); }, { 'Referer': BASE });
      },
      // Параллельно грузим список страниц -> cb({ n: данные|null })
      pgFetchMany: function (list, cb) {
        var res = {}, left = list.length;
        if (!left) return cb(res);
        for (var i = 0; i < list.length; i++) {
          (function (n) {
            Sources.showcamrips.pgFetch(n, function (d) {
              res[n] = d;
              if (--left === 0) cb(res);
            });
          })(list[i]);
        }
      },
      // Найти модели, имя которых начинается с t (с учётом регистра) -> done([slug,...])
      prefixOne: function (t, done) {
        var self = Sources.showcamrips;
        var lo = 1, hi = 0, n;
        var c = self.pgCache();
        // g(k): страницы нет, либо её последнее имя >= t (монотонно по k)
        for (n in c) {
          var k = parseInt(n, 10);
          if (c[n][1] >= t) { if (!hi || k < hi) hi = k; } else if (k + 1 > lo) lo = k + 1;
        }
        for (n in self._pgNo) { var kn = parseInt(n, 10); if (!hi || kn < hi) hi = kn; }
        if (hi && lo > hi) lo = hi;
        var gOf = function (d) { return !d || d.last >= t; };
        var collect = function (page, left, acc) {
          self.pgFetch(page, function (d) {
            if (!d) return done(acc);
            for (var i = 0; i < d.slugs.length; i++) if (d.slugs[i].indexOf(t) === 0) acc.push(d.slugs[i]);
            if (left > 0 && d.last.indexOf(t) === 0) return collect(page + 1, left - 1, acc);
            done(acc);
          });
        };
        var search = function () {
          if (lo >= hi) return collect(lo, 3, []);
          var pts = [], span = hi - lo;
          if (span <= 3) { for (var x = lo; x < hi; x++) pts.push(x); }
          else { for (var q = 1; q <= 3; q++) { var v = lo + Math.floor(span * q / 4); if (pts.indexOf(v) === -1 && v < hi) pts.push(v); } }
          self.pgFetchMany(pts, function (res) {
            var found = false;
            for (var i = 0; i < pts.length; i++) {
              if (gOf(res[pts[i]])) { hi = pts[i]; found = true; break; }
              lo = pts[i] + 1;
            }
            if (!found && lo > hi) lo = hi;
            search();
          });
        };
        if (hi) return search();
        // верхняя граница неизвестна: пробуем сразу несколько далёких страниц
        var probes = [];
        for (var p = 64; p <= 65536; p *= 4) if (p >= lo) probes.push(p);
        self.pgFetchMany(probes, function (res) {
          hi = 65537;
          for (var i = 0; i < probes.length; i++) {
            if (gOf(res[probes[i]])) { hi = probes[i]; break; }
            lo = probes[i] + 1;
          }
          search();
        });
      },
      // Варианты регистра: сначала как введено в нижнем регистре, затем С заглавной, затем ВЕРХНИЙ
      prefixSearch: function (q, done) {
        var self = Sources.showcamrips;
        var base = String(q || '').replace(/\s+/g, '');
        if (!base) return done([]);
        var low = base.toLowerCase();
        var variants = [low, low.charAt(0).toUpperCase() + low.slice(1), low.toUpperCase()];
        var uniq = [];
        for (var i = 0; i < variants.length; i++) if (uniq.indexOf(variants[i]) === -1) uniq.push(variants[i]);
        var all = [], idx = 0;
        var next = function () {
          if (idx >= uniq.length) { self.pgSave(); return done(all); }
          self.prefixOne(uniq[idx++], function (found) {
            for (var j = 0; j < found.length; j++) if (all.indexOf(found[j]) === -1) all.push(found[j]);
            pdbg('SCR', 'префикс «' + uniq[idx - 1] + '»: ' + found.length);
            if (all.length) { self.pgSave(); return done(all); }
            next();
          });
        };
        next();
      },
      // Поиск сайта ищет модели, а не записи: если в выдаче нет карточек записей - берём страницы найденных моделей,
      // а если и моделей не нашлось - пробуем адрес модели напрямую (/model/en/<имя>/ и /model/en/<имя>_/)
      loadSearch: function (params, success, error) {
        var self = Sources.showcamrips;
        var BASE = 'https://www.showcamrips.com/';
        var H = { 'Referer': BASE };
        var q = String(params.search || '').replace(/^\s+|\s+$/g, '');
        var all = [], seen = {};
        var addCards = function (html) {
          var l = self.parseCards(html);
          for (var i = 0; i < l.length; i++) {
            if (seen[l[i].video]) continue;
            seen[l[i].video] = true;
            all.push(l[i]);
          }
          return l.length;
        };
        var finish = function () { wrapList(all, params, success, error); };
        var loadModels = function (urls, i, stopFirst) {
          if (i >= urls.length || i >= 3 || all.length >= 60 || (stopFirst && all.length)) return finish();
          fetchText(urls[i], function (html) {
            try { addCards(html); } catch (e) { }
            loadModels(urls, i + 1, stopFirst);
          }, function () { loadModels(urls, i + 1, stopFirst); }, H);
        };
        var fuzzy = function () {
          self.prefixSearch(q, function (slugs) {
            if (!slugs.length) return guess();
            var urls = [];
            for (var i = 0; i < slugs.length && i < 3; i++) urls.push(BASE + 'model/en/' + encodeURIComponent(slugs[i]) + '/');
            loadModels(urls, 0, false);
          });
        };
        var guess = function () {
          var s = q.toLowerCase().replace(/\s+/g, '');
          if (!s) return finish();
          var urls = [BASE + 'model/en/' + encodeURIComponent(s) + '/'];
          if (!/_$/.test(s)) urls.push(BASE + 'model/en/' + encodeURIComponent(s + '_') + '/');
          loadModels(urls, 0, true);
        };
        fetchText(self.firstUrl(params), function (html) {
          try {
            if (addCards(html)) return finish();
            var ml = self.modelLinks(html, q);
            if (ml.length) {
              var urls = [];
              for (var i = 0; i < ml.length; i++) urls.push(ml[i].url);
              return loadModels(urls, 0, false);
            }
          } catch (e) { }
          fuzzy();
        }, fuzzy, H);
      },
      loadList: function (params, success, error) {
        if (params.search) return Sources.showcamrips.loadSearch(params, success, error);
        var first = Sources.showcamrips.firstUrl(params);
        fetchText(Sources.showcamrips.buildUrl(params), function (html) {
          try {
            Sources.showcamrips.rememberPages(html, first);
            wrapList(Sources.showcamrips.parseCards(html), params, success, error);
          } catch (e) {
            error();
          }
        }, error, { 'Referer': 'https://www.showcamrips.com/' });
      },
      // Ищем в тексте поток: m3u8, mp4, <source>/<video>, jwplayer-подобные file:"..." (+ label)
      findStreams: function (text, base) {
        var t = String(text || '').replace(/\\\//g, '/').replace(/&amp;/g, '&');
        var map = {}, count = 0, hls = '';
        var add = function (u, label) {
          u = absUrl(String(u).replace(/^\s+|\s+$/g, ''), base);
          if (!/^https?:\/\//i.test(u)) return;
          if (/\.(?:jpe?g|png|gif|webp|vtt|srt|css|js)(?:\?|$)/i.test(u)) return;
          // в play.php есть подставные ссылки-ловушки (livecamstreamrip.com, расширение .mp6): настоящая - .mp4/.m3u8 на CDN
          if (/livecamstreamrip\.com/i.test(u) || !/\.(?:mp4|m3u8)(?:\?|$)/i.test(u)) return;
          if (/\.m3u8/i.test(u)) { if (!hls) hls = u; return; }
          var q = label || '';
          if (!q) { var qm = /(\d{3,4})p/i.exec(u); q = qm ? qm[1] + 'p' : ''; }
          if (!q) q = count ? 'Видео ' + (count + 1) : 'Видео';
          if (/^\d{3,4}$/.test(q)) q += 'p';
          for (var k in map) if (map[k] === u) return;
          if (map[q]) q = q + ' (' + (count + 1) + ')';
          map[q] = u;
          count++;
        };
        var re, m;
        re = /<source[^>]+src=["']([^"']+)["'][^>]*>/gi;
        while ((m = re.exec(t))) {
          var lm = /(?:label|title|res|size)=["']([^"']+)["']/i.exec(m[0]);
          add(m[1], lm ? lm[1] : '');
        }
        re = /<video[^>]+src=["']([^"']+)["']/gi;
        while ((m = re.exec(t))) add(m[1], '');
        re = /["']?file["']?\s*:\s*["']([^"']+)["'](?:\s*,\s*["']?label["']?\s*:\s*["']([^"']+)["'])?/gi;
        while ((m = re.exec(t))) add(m[1], m[2] || '');
        re = /https?:\/\/[^"'\s\\<>()]+\.(?:mp4|m3u8)(?:\?[^"'\s\\<>()]*)?/gi;
        while ((m = re.exec(t))) add(m[0], '');
        return { hls: hls, map: map, count: count };
      },
      getVideoUrl: function (element, success, error) {
        var BASE = 'https://www.showcamrips.com/';
        var self = Sources.showcamrips;
        var reasons = [];

        var finish = function (found, via) {
          var qualityMap = {};
          var k;
          for (k in found.map) qualityMap[k] = found.map[k];
          if (found.hls) qualityMap['HLS'] = found.hls;
          var mainUrl = qualityDefault(found.map) || found.hls;
          if (!mainUrl) for (k in found.map) { mainUrl = found.map[k]; }
          pdbg('SCR', 'поток найден (' + via + '): ' + mainUrl);
          // CDN (vida.movdelt.top) без Referer сайта отвечает 404 - плееру нужно отдать его вместе со ссылкой
          success(mainUrl, qualityMap, { headers: { 'Referer': BASE } });
        };

        // 1) страница видео -> iframe loading_video.php?idd=..&vv=..
        fetchText(element.video, function (html) {
          var h = String(html || '').replace(/&amp;/g, '&');
          var im = /(?:loading_video|play)\.php\?idd=(\d+)&vv=(\d+)/i.exec(h);
          if (!im) {
            var idm = /\/(\d+)-/.exec(element.video);
            pdbg('SCR', 'iframe плеера не найден, len=' + h.length + (idm ? ', id=' + idm[1] : ''));
            error('ShowCamRips: плеер не найден на странице');
            return;
          }
          var loadingUrl = BASE + 'loading_video.php?idd=' + im[1] + '&vv=' + im[2];
          var playUrl = BASE + 'play.php?idd=' + im[1] + '&vv=' + im[2];

          // 2) play.php: напрямую поток, либо ещё один iframe
          fetchText(playUrl, function (play) {
            var p = String(play || '');
            var found = self.findStreams(p, playUrl);
            if (found.count || found.hls) { finish(found, 'play.php'); return; }

            var fm = /<iframe[^>]+src=["']([^"']+)["']/i.exec(p);
            if (!fm) {
              pdbg('SCR', 'play.php: поток не найден, len=' + p.length + ', начало: ' + p.replace(/\s+/g, ' ').slice(0, 160));
              error('ShowCamRips: в play.php нет ссылки на поток');
              return;
            }
            var embed = absUrl(fm[1], playUrl);
            fetchText(embed, function (emb) {
              var f2 = self.findStreams(emb, embed);
              if (f2.count || f2.hls) { finish(f2, 'iframe'); return; }
              pdbg('SCR', 'iframe ' + embed + ': поток не найден, len=' + String(emb || '').length);
              error('ShowCamRips: в плеере нет ссылки на поток');
            }, function (e) {
              error('ShowCamRips: плеер недоступен (' + pdbgErr(e).slice(0, 60) + ')');
            }, { 'Referer': playUrl });
          }, function (e) {
            error('ShowCamRips: play.php недоступен (' + pdbgErr(e).slice(0, 60) + ')');
          }, { 'Referer': loadingUrl });
        }, function (e) {
          error('ShowCamRips: страница недоступна (' + pdbgErr(e).slice(0, 60) + ')');
        }, { 'Referer': BASE });
      }
    },

    // Записи вебкам-шоу. Поиск - JSON API сайта, плеер - VOE-эмбед (HLS/MP4), ссылка зашифрована в <script type="application/json">
    onscreens: {
      name: 'OnScreens (записи)',
      baseUrl: 'https://www.onscreens.me',
      perPage: 12,
      sorts: [
        { title: 'Новые', value: 'created_at' },
        { title: 'Обновлённые', value: 'updated_at' }
      ],
      // платформа и категория - независимые фильтры, их можно сочетать (например «Anal» + BongaCams)
      platforms: [
        { title: 'Все', slug: '' },
        { title: 'BongaCams', slug: 'bongacams' },
        { title: 'Chaturbate', slug: 'chaturbate' },
        { title: 'Stripchat', slug: 'stripchat' },
        { title: 'Cam4', slug: 'cam4' },
        { title: 'CamSoda', slug: 'camsoda' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'amateur' },
        { title: 'Anal', slug: 'anal' },
        { title: 'Analtoys', slug: 'analtoys' },
        { title: 'Ass', slug: 'ass' },
        { title: 'Ass to mouth', slug: 'asstomouth' },
        { title: 'At work', slug: 'atwork' },
        { title: 'BDSM', slug: 'bdsm' },
        { title: 'Big ass', slug: 'bigass' },
        { title: 'Big boobs', slug: 'bigboobs' },
        { title: 'Big tits', slug: 'bigtits' },
        { title: 'Blowjob', slug: 'blowjob' },
        { title: 'Boobs', slug: 'boobs' },
        { title: 'C2C', slug: 'c2c' },
        { title: 'Car', slug: 'car' },
        { title: 'Corrida', slug: 'corrida' },
        { title: 'Cosplay', slug: 'cosplay' },
        { title: 'Couple', slug: 'couple' },
        { title: 'Coño', slug: 'coño' },
        { title: 'Culo', slug: 'culo' },
        { title: 'Cum', slug: 'cum' },
        { title: 'Cumshow', slug: 'cumshow' },
        { title: 'Cute', slug: 'cute' },
        { title: 'Deep throat', slug: 'deepthroat' },
        { title: 'Dildo', slug: 'dildo' },
        { title: 'Dirty', slug: 'dirty' },
        { title: 'Domi', slug: 'domi' },
        { title: 'Exhib', slug: 'exhib' },
        { title: 'Exib', slug: 'exib' },
        { title: 'Feet', slug: 'feet' },
        { title: 'Femdom', slug: 'femdom' },
        { title: 'Fica', slug: 'fica' },
        { title: 'Figa', slug: 'figa' },
        { title: 'Fist', slug: 'fist' },
        { title: 'Fisting', slug: 'fisting' },
        { title: 'French', slug: 'french' },
        { title: 'Fuck', slug: 'fuck' },
        { title: 'Fuckmachine', slug: 'fuckmachine' },
        { title: 'Gamer', slug: 'gamer' },
        { title: 'Guapa', slug: 'guapa' },
        { title: 'Hairy', slug: 'hairy' },
        { title: 'Italiana', slug: 'italiana' },
        { title: 'Latina', slug: 'latina' },
        { title: 'Lesbian', slug: 'lesbian' },
        { title: 'Live touch', slug: 'livetouch' },
        { title: 'Lovense', slug: 'lovense' },
        { title: 'Lush', slug: 'lush' },
        { title: 'Lushon', slug: 'lushon' },
        { title: 'Masturbation', slug: 'masturbation' },
        { title: 'Milf', slug: 'milf' },
        { title: 'Milk', slug: 'milk' },
        { title: 'Naked', slug: 'naked' },
        { title: 'Natural', slug: 'natural' },
        { title: 'Orgasm', slug: 'orgasm' },
        { title: 'Orgy', slug: 'orgy' },
        { title: 'Outdoor', slug: 'outdoor' },
        { title: 'Outside', slug: 'outside' },
        { title: 'Pee', slug: 'pee' },
        { title: 'Piedi', slug: 'piedi' },
        { title: 'Pompino', slug: 'pompino' },
        { title: 'Pornstar', slug: 'pornstar' },
        { title: 'Public', slug: 'public' },
        { title: 'Pussy', slug: 'pussy' },
        { title: 'PVT', slug: 'pvt' },
        { title: 'Roll the dice', slug: 'rollthedice' },
        { title: 'Schoolgirl', slug: 'schoolgirl' },
        { title: 'Sexy', slug: 'sexy' },
        { title: 'Shy', slug: 'shy' },
        { title: 'Skype', slug: 'skype' },
        { title: 'Small tits', slug: 'smalltits' },
        { title: 'Smoke', slug: 'smoke' },
        { title: 'Spanking', slug: 'frencspanking' },
        { title: 'Squirt', slug: 'squirt' },
        { title: 'Strapon', slug: 'strapon' },
        { title: 'Striptease', slug: 'striptease' },
        { title: 'Suck', slug: 'suck' },
        { title: 'Swinging', slug: 'swinging' },
        { title: 'Taboo', slug: 'taboo' },
        { title: 'Teen', slug: 'teen' },
        { title: 'Tette', slug: 'tette' },
        { title: 'Threesome', slug: 'threesome' },
        { title: 'Tits', slug: 'tits' },
        { title: 'Young', slug: 'young' }
      ],
      cursors: {},
      cleanTitle: function (t) {
        return String(t || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();
      },
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var q = String(params.search || '').trim();
        var cat = params.cat || '';
        var plat = params.plat || '';
        var sort = params.sort || 'created_at';
        var key = [q, cat, plat, sort].join('|') || 'all';
        if (page === 1) self.cursors[key] = {};
        var cursor = '';
        if (page > 1) {
          cursor = (self.cursors[key] || {})[page - 1] || '';
          if (!cursor) { error(); return; }
        }

        function mapVideo(v) {
          var ip = v.image_poster || {};
          return {
            name: self.cleanTitle(v.title) || v.model || 'Видео',
            picture: ip.link_medium || ip.link_thumb || ip.link_direct || '',
            video: self.baseUrl + '/' + v.video_id + '/' + (v.slug || ''),
            time: v.duration_seconds ? formatDuration(v.duration_seconds) : '',
            needParse: true,
            source: 'onscreens',
            bookmark: {}
          };
        }
        function makeCursor(last) {
          try { return window.btoa(last.created_at + '|' + last.video_id); } catch (e) { return ''; }
        }
        // платформа есть в конце заголовка записи: «... 11/30/2026, 20:40:34 - bongacams»
        function matchPlat(v) {
          return String(v.title || '').toLowerCase().slice(-40).indexOf(plat) !== -1;
        }
        function finish(list, next) {
          if (!list.length) { error(); return; }
          (self.cursors[key] = self.cursors[key] || {})[page] = next;
          // Lampa читает total_pages только из первого ответа, поэтому ставим запас; конец ленты - когда курсора нет
          success({ results: Utils.fixList(list), collection: true, total_pages: next ? 1000 : page });
        }

        // 1) поиск по тексту: enhanced-search (+ платформа как тег)
        if (q) {
          var surl = self.baseUrl + '/v1/enhanced-search?q=' + encodeURIComponent(q) +
            '&limit=' + self.perPage + '&sort=' + encodeURIComponent(sort);
          if (plat) surl += '&tags=' + encodeURIComponent(plat);
          if (cursor) surl += '&cursor=' + encodeURIComponent(cursor);
          fetchJson(surl, function (json) {
            var vids = json && json.success && json.videos;
            if (!vids || !vids.length) { error(); return; }
            var list = [];
            vids.forEach(function (v) {
              if (!v || !v.video_id || v.published === false) return;
              list.push(mapVideo(v));
            });
            var last = vids[vids.length - 1];
            finish(list, json.cursor || json.next_cursor || (last && last.created_at && last.video_id ? makeCursor(last) : ''));
          }, error, { 'Accept': 'application/json' });
          return;
        }

        // 2) без текста: лента тега /v1/tag/<slug>. Категория главнее; если выбрана и платформа - берём ленту
        //    категории и оставляем записи этой платформы (дозагружаем следующие порции, пока не наберётся страница)
        var tag = cat || plat;
        var filterPlat = cat && plat;
        var want = filterPlat ? self.perPage : 24;
        var collected = [];
        var guard = 0;

        function pull(cur) {
          var u = tag
            ? self.baseUrl + '/v1/tag/' + encodeURIComponent(tag) + '?limit=24&cursor=' + encodeURIComponent(cur)
            : self.baseUrl + '/v1/enhanced-search?q=cam&limit=' + self.perPage + '&sort=' + encodeURIComponent(sort) +
              (cur ? '&cursor=' + encodeURIComponent(cur) : '');
          fetchJson(u, function (json) {
            var vids = json && json.success && json.videos;
            if (!vids || !vids.length) { finish(collected, ''); return; }
            vids.forEach(function (v) {
              if (!v || !v.video_id || v.published === false) return;
              if (filterPlat && !matchPlat(v)) return;
              collected.push(mapVideo(v));
            });
            var last = vids[vids.length - 1];
            var next = json.cursor || json.next_cursor || (last && last.created_at && last.video_id ? makeCursor(last) : '');
            guard++;
            if (next && collected.length < want && filterPlat && guard < 8) { pull(next); return; }
            finish(collected, next);
          }, function () {
            if (collected.length) finish(collected, ''); else error();
          }, { 'Accept': 'application/json' });
        }
        pull(cursor);
      },

      // ---- VOE: расшифровка JSON с источниками ----
      rot13: function (str) {
        return str.replace(/[a-zA-Z]/g, function (c) {
          var b = c <= 'Z' ? 65 : 97;
          return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b);
        });
      },
      voeDecode: function (enc) {
        try {
          var v = this.rot13(String(enc));
          ['@$', '^^', '~@', '%?', '*~', '!!', '#&'].forEach(function (pt) { v = v.split(pt).join(''); });
          v = v.replace(/_/g, '');
          var pad = function (x) { while (x.length % 4) x += '='; return x; };
          var a = atob(pad(v)), shifted = '';
          for (var i = 0; i < a.length; i++) shifted += String.fromCharCode(a.charCodeAt(i) - 3);
          var rev = shifted.split('').reverse().join('');
          return JSON.parse(atob(pad(rev)));
        } catch (e) { return null; }
      },
      // эмбед -> объект { source, fallback:[{file,label}] }; редиректы voe.sx -> зеркало идут через JS в странице
      resolveEmbed: function (url, depth, ok, fail) {
        var self = this;
        if (depth > 3) { fail('Слишком много редиректов плеера'); return; }
        fetchText(url, function (html) {
          html = html || '';
          // DoodStream (playmata.com и др. зеркала): /pass_md5/<hash>/<token> -> база + 10 случайных символов + ?token&expiry
          var pm = /\/pass_md5\/[^'"\s)]+/.exec(html);
          if (pm) {
            var origin = /^(https?:\/\/[^\/]+)/i.exec(url)[1];
            var dtoken = pm[0].split('/').pop();
            fetchText(origin + pm[0], function (base) {
              base = String(base || '').trim();
              if (base === 'RELOAD') { self.resolveEmbed(url, depth + 1, ok, fail); return; }
              if (!/^https?:\/\//i.test(base)) { fail('Dood: пустой ответ pass_md5'); return; }
              var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', rnd = '';
              for (var i = 0; i < 10; i++) rnd += chars.charAt(Math.floor(Math.random() * chars.length));
              ok({ fallback: [{ file: base + rnd + '?token=' + dtoken + '&expiry=' + Date.now(), type: 'mp4' }], playHeaders: { 'Referer': origin + '/', 'Origin': origin } });
            }, function () { fail('Dood: не получен pass_md5'); },
            { 'Accept': '*/*', 'Referer': url, 'X-Requested-With': 'XMLHttpRequest' });
            return;
          }
          var m = /<script[^>]*type="application\/json"[^>]*>\s*(\[[\s\S]*?\])\s*<\/script>/i.exec(html);
          if (m) {
            var arr = null;
            try { arr = JSON.parse(m[1]); } catch (e) { }
            var data = arr && arr[0] ? self.voeDecode(arr[0]) : null;
            if (data && (data.source || (data.fallback && data.fallback.length))) { ok(data); return; }
          }
          var rd = /window\.location\.href\s*=\s*['"](https?:\/\/[^'"]+)['"]/.exec(html) ||
            /http-equiv=["']refresh["'][^>]*url=(https?:\/\/[^"'>\s]+)/i.exec(html);
          if (rd && rd[1] !== url) { self.resolveEmbed(rd[1], depth + 1, ok, fail); return; }
          var hls = /(https?:\\?\/\\?\/[^"'\s\\]+(?:\\\/[^"'\s]*)*\.m3u8[^"'\s]*)/.exec(html);
          if (hls) { ok({ source: hls[1].replace(/\\\//g, '/') }); return; }
          fail('Не удалось получить ссылку из плеера (VOE)');
        }, function () { fail('Плеер недоступен'); }, { 'Accept': 'text/html,*/*' });
      },
      getVideoUrl: function (element, success, error) {
        var self = this;
        fetchText(element.video, function (html) {
          html = html || '';
          var m = /data-embed-src="([^"]+)"/.exec(html) ||
            /property="og:video"[^>]*content="([^"]+)"/.exec(html) ||
            /content="([^"]+)"[^>]*property="og:video"/.exec(html) ||
            /"embedUrl":"([^"]+)"/.exec(html);
          if (!m) { error('Плеер на странице не найден'); return; }
          var embed = m[1].replace(/&amp;/g, '&').replace(/\\\//g, '/');
          if (!/voe\.sx|\/[ed]\/[a-z0-9]+/i.test(embed)) { error('Неподдерживаемый хост видео'); return; }
          self.resolveEmbed(embed, 0, function (d) {
            var q = {}, mp4 = '';
            (d.fallback || []).forEach(function (f) {
              if (!f || !f.file) return;
              var label = (f.label ? f.label + 'p' : 'MP4') + (f.type && f.type !== 'mp4' ? ' ' + f.type : '');
              q[label] = f.file;
              if (!mp4 && /mp4/i.test(f.type || 'mp4')) mp4 = f.file;
            });
            if (d.source) q['HLS'] = d.source;
            var url = mp4 || d.source;
            if (!url) { error('Нет ссылки на видео'); return; }
            success(url, q, d.playHeaders ? { headers: d.playHeaders } : undefined);
          }, error);
        }, function () { error('Страница видео недоступна'); }, { 'Accept': 'text/html,*/*' });
      }
    },

    upornia: {
      name: 'Upornia',
      baseUrl: 'https://upornia.com',
      perPage: 60,
      sorts: [
        { title: 'Новое', value: 'latest-updates' },
        { title: 'Популярное', value: 'most-popular' },
        { title: 'По рейтингу', value: 'top-rated' },
        { title: 'Больше просмотров', value: 'most-viewed' },
        { title: 'Длинные', value: 'longest' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'HD', slug: 'hd' },
        { title: 'Big Tits', slug: 'big-tits' },
        { title: 'Brunette', slug: 'brunette' },
        { title: 'MILF', slug: 'milf' },
        { title: 'Big Cock', slug: 'big-dick' },
        { title: 'Blonde', slug: 'blonde' },
        { title: 'Big Ass', slug: 'big-butt' },
        { title: 'Anal', slug: 'anal' },
        { title: 'POV', slug: 'pov' },
        { title: 'Double Penetration', slug: 'double-penetration' }
      ],
      // videofile.php отдаёт путь в base164 (KVS): алфавит A-Za-z0-9 + '.' и ',' вместо '+' и '/', '~' вместо '=',
      // а часть латинских букв (A B C E M) подменена кириллическими
      decodePath: function (v) {
        var map = { '\u0410': 'A', '\u0412': 'B', '\u0421': 'C', '\u0415': 'E', '\u041c': 'M', '\u041d': 'H', '\u041a': 'K', '\u041e': 'O', '\u0420': 'P', '\u0422': 'T', '\u0425': 'X',
          '\u0430': 'a', '\u0441': 'c', '\u0435': 'e', '\u043e': 'o', '\u0440': 'p', '\u0445': 'x', '\u0443': 'y' };
        var s = String(v || '').replace(/[\u0400-\u04FF]/g, function (ch) { return map[ch] || ch; });
        s = s.replace(/[^A-Za-z0-9.,~]/g, '').replace(/\./g, '+').replace(/,/g, '/').replace(/~/g, '=');
        s = s.replace(/=+$/, '');
        while (s.length % 4) s += '=';
        try { return atob(s); } catch (e) { return ''; }
      },
      loadList: function (params, success, error) {
        var self = this;
        var page = params.page || 1;
        var sort = params.sort || 'latest-updates';
        var url;
        if (params.search) {
          url = this.baseUrl + '/api/videos2.php?params=86400/str/relevance/' + this.perPage + '/search..' + page + '.all..&s=' + encodeURIComponent(params.search);
        } else {
          url = this.baseUrl + '/api/json/videos2/14400/str/' + sort + '/' + this.perPage + '/' +
            (params.cat ? 'categories' : '') + '.' + (params.cat || '') + '.' + page + '.all...json';
        }
        fetchJson(url, function (json) {
          var videos = json && json.videos;
          if (!videos || !videos.length) { error(); return; }
          var list = [];
          videos.forEach(function (v) {
            if (!v || !v.video_id || v.is_private === '1') return;
            list.push({
              name: v.title || 'Видео',
              picture: v.scr || '',
              video: self.baseUrl + '/videos/' + v.video_id + '/' + (v.dir || '') + '/',
              video_id: v.video_id,
              time: v.duration || '',
              needParse: true,
              source: 'upornia',
              bookmark: {}
            });
          });
          if (!list.length) { error(); return; }
          success({
            results: Utils.fixList(list),
            collection: true,
            total_pages: Math.min(parseInt(json.pages, 10) || 100, 100)
          });
        }, error, { 'Accept': 'application/json, text/plain, */*' });
      },
      getVideoUrl: function (element, success, error) {
        var self = this;
        var id = element.video_id || ((String(element.video || '').match(/\/videos\/(\d+)/) || [])[1]);
        if (!id) { error('Нет video_id'); return; }
        fetchJson(this.baseUrl + '/api/videofile.php?video_id=' + id + '&lifetime=8640000', function (arr) {
          if (!arr || !arr.length) { error('Видео недоступно'); return; }
          var hls = {}, mp4 = {}, first = '';
          arr.forEach(function (it, i) {
            var path = self.decodePath(it && it.video_url);
            if (path.indexOf('/get_file/') !== 0) return;
            var url = self.baseUrl + path;
            var res = /(\d+)x(\d+)/.exec(String(it.resolution || it.format_title || ''));
            var label = res ? Math.min(res[1], res[2]) + 'p' : (arr.length > 1 ? 'Q' + (i + 1) : 'HD');
            hls[label + ' HLS'] = url + '&f=video.m3u8';
            mp4[label + ' MP4'] = url;
            if (!first) first = label;
          });
          if (!first) { error('Не удалось разобрать ссылку'); return; }
          var q = {};
          Object.keys(hls).forEach(function (k) { q[k] = hls[k]; });
          Object.keys(mp4).forEach(function (k) { q[k] = mp4[k]; });
          success(q[first + ' HLS'], q);
        }, function () {
          error('Ошибка получения видео Upornia');
        }, { 'Accept': 'application/json, text/plain, */*' });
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
        fetchWorkerFirst(this.buildUrl(params), function (html) {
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
        // CDN (s*.pornone.com) отдаёт mp4 только с Referer сайта, а подпись в ссылке привязана к IP того, кто открыл страницу.
        // Cloudflare шлёт 103 Early Hints, прямой запрос страницы падает, fetchText уходит на воркер -> ссылка подписана под IP воркера,
        // и с телефона даёт 403. Поэтому: прямая проверка с Referer, при отказе страница ещё раз через прокси (с тем же UA), видео - только напрямую
        var PO_REF = 'https://pornone.com/';
        var PO_HDR = { 'Referer': PO_REF, 'Origin': 'https://pornone.com' };
        try { if (xhIsAndroid() && navigator.userAgent) PO_HDR['User-Agent'] = navigator.userAgent; } catch (e) { }

        var parse = function (html) {
          var map = {};
          var seen = {};
          var fix = function (u) { return String(u).replace(/&amp;/g, '&').replace(/\\\//g, '/'); };
          // высота из имени файла (..._1920x1080_4000k.mp4) -> ярлык в стиле сайта (406 у них считается 480p)
          var labelByUrl = function (u) {
            var rm = u.match(/_(\d+)x(\d+)_/);
            if (!rm) return '480p';
            var h = Math.min(parseInt(rm[1], 10), parseInt(rm[2], 10)) || parseInt(rm[2], 10);
            return (h <= 360 ? 360 : h <= 480 ? 480 : h <= 720 ? 720 : h <= 1080 ? 1080 : 2160) + 'p';
          };
          var add = function (q, u) {
            if (!u || seen[u]) return;
            seen[u] = true;
            // два файла с одним ярлыком: второй получает суффикс, ничего не теряем
            var key = q;
            if (map[key]) key = q + ' (' + (parseInt(u.replace(/^.*_(\d+)k\.mp4.*$/, '$1'), 10) || 'alt') + 'k)';
            if (!map[key]) map[key] = u;
          };
          // 1) все <source> с label/res
          var tags = html.match(/<source\b[^>]*>/gi) || [];
          tags.forEach(function (tag) {
            var srcM = tag.match(/\bsrc="([^"]+)"/i);
            if (!srcM || !/\.mp4/i.test(srcM[1])) return;
            var labelM = tag.match(/\blabel="([^"]+)"/i);
            var resM = tag.match(/\bres="(\d+)"/i);
            var u = fix(srcM[1]);
            var raw = labelM ? labelM[1] : (resM ? resM[1] : '');
            add(raw ? (/p$/i.test(raw) ? raw : raw + 'p') : labelByUrl(u), u);
          });
          // 2) ВСЕ остальные ссылки на mp4 CDN в тексте (JSON/JS в скриптах, embed-страница, JSON-LD contentUrl): другие качества часто лежат только там
          var all = html.match(/https?:(?:\\?\/){2}[^"'\s<>]+?\.mp4[^"'\s<>\\]*/gi) || [];
          all.forEach(function (u) {
            u = fix(u);
            if (!/\/vid\d*\//i.test(u)) return;
            add(labelByUrl(u), u);
          });
          // порядок: от большего качества к меньшему
          var keys = Object.keys(map).sort(function (x, y) { return (parseInt(y, 10) || 0) - (parseInt(x, 10) || 0); });
          var ordered = {};
          keys.forEach(function (k) { ordered[k] = map[k]; });
          try { __pisiLog('[pisi] PornOne качества: ' + (keys.join(', ') || 'нет') + '; mp4-ссылок в HTML: ' + all.length + ', <source>: ' + tags.length); } catch (e) { }
          return ordered;
        };

        // лучший из найденных вариантов с низким качеством: отдаём его, только если ни один шаг не нашёл 720p+
        var fallback = null;
        var maxQ = function (m) {
          var mx = 0;
          for (var k in m) { var n = parseInt(k, 10) || 0; if (n > mx) mx = n; }
          return mx;
        };

        var finish = function (html, how, onFail) {
          var map = parse(html);
          var mainUrl = qualityDefault(map);
          var qs = Object.keys(map).join(', ') || 'нет';
          try { __pisiLog('[pisi] PornOne шаг "' + how + '": качества ' + qs); } catch (e) { }
          if (!mainUrl) { onFail('ссылка не найдена (' + how + ')'); return; }
          probeMedia(mainUrl, function (ok) {
            if (!ok) { onFail('CDN отклонил ссылку (' + how + ')'); return; }
            // у embed-страницы бывает только 480p, а на странице видео есть 1080p/720p: не останавливаемся на низком качестве
            if (maxQ(map) < 720) {
              if (!fallback || maxQ(map) > maxQ(fallback.map)) fallback = { url: mainUrl, map: map };
              onFail('только ' + qs + ' (' + how + ')');
              return;
            }
            success(mainUrl, map, { headers: PO_HDR });
          }, PO_REF);
        };

        // 1) embed-страница нативным запросом: у неё нет Link-preload, значит нет 103, и ссылка подписывается под IP телефона
        var viaEmbed = function (onFail) {
          var idm = String(element.video).match(/\/(\d+)\/?(?:[?#].*)?$/);
          if (!idm) { onFail('нет id видео'); return; }
          var embed = 'https://pornone.com/embed/' + idm[1] + '/';
          var fired = false;
          var bad = function (why) { if (fired) return; fired = true; onFail(why); };
          try {
            var req = new Lampa.Reguest();
            req.native(embed, function (res) {
              if (fired) return;
              if (res && typeof res === 'object') { try { res = JSON.stringify(res); } catch (e) { } }
              res = String(res || '');
              if (!res) { bad('embed: пустой ответ'); return; }
              fired = true;
              finish(res, 'embed напрямую', onFail);
            }, function (e) {
              var t = ''; try { t = String((e && (e.status || e.statusText || e.message || e.error)) || '') + ' ' + JSON.stringify(e); } catch (x) { }
              bad('embed: ' + t.slice(0, 60));
            }, false, { dataType: 'text', timeout: 15000, headers: { 'Referer': PO_REF, 'Accept': 'text/html,*/*;q=0.8' } });
          } catch (ex) { bad('embed: исключение'); }
        };

        // 2) страница видео через XMLHttpRequest WebView (если CORS пропускает)
        var viaXhr = function (onFail) {
          var done = false;
          var bad = function (why) { if (done) return; done = true; onFail(why); };
          try {
            var x = new XMLHttpRequest();
            x.open('GET', element.video, true);
            x.timeout = 12000;
            x.onload = function () {
              if (done) return;
              if (x.status >= 200 && x.status < 300 && x.responseText) { done = true; finish(x.responseText, 'XHR', onFail); }
              else bad('XHR: ' + x.status);
            };
            x.onerror = x.ontimeout = function () { bad('XHR: CORS/сеть'); };
            x.send();
          } catch (e) { bad('XHR: исключение'); }
        };

        // 3) старый путь через fetchText (воркер): ссылка подписана под IP воркера
        var viaWorker = function (onFail) {
          fetchWorkerFirst(element.video, function (html) {
            finish(html, 'воркер', onFail);
          }, function () {
            onFail('страница не загрузилась');
          }, { 'Referer': PO_REF });
        };

        var steps = [viaEmbed, viaXhr, viaWorker];
        var reasons = [];
        var run = function (n) {
          if (n >= steps.length) {
            try { __pisiLog('[pisi] PornOne: ' + reasons.join(' | ')); } catch (e) { }
            if (fallback) { success(fallback.url, fallback.map, { headers: PO_HDR }); return; }
            error('PornOne: ' + reasons.join('; '));
            return;
          }
          steps[n](function (why) { reasons.push(why); run(n + 1); });
        };
        run(0);
      }
    },

    ebalovo: {
      name: 'Ebalovo',
      baseUrl: 'https://mod.ebalovo.click',
      // у сайта вместо логотипа эмодзи 😈 в заголовке, фавикон по домену mod.ebalovo.click не находится
      iconHtml: '<span style="width:1.65em;height:1.65em;display:flex;align-items:center;justify-content:center;font-size:1.4em;line-height:1;">\uD83D\uDE08</span>',
      sorts: [
        { title: 'Новое', value: '' },
        { title: 'Лучшее', value: 'porno-online' }
      ],
      categories: [{ title: 'Все', slug: '' }],
      // Разделы как на странице «Категории» сайта (/search-categories/): жанры, возраст, волосы, одежда, места и т.д.
      // В меню это отдельные кнопки-разделы со стрелкой ›, внутри - подкатегории. Список зашит, отдельная загрузка не нужна
      catGroups: [
        { title: 'Порно - общие жанры', items: [
          { title: 'Русское домашнее порно', slug: 'porno/a1-russian-amateur' },
          { title: 'Видеоподкасты', slug: 'porno/videopodcasts' },
          { title: 'Анал', slug: 'porno/anal-videos' },
          { title: 'БДСМ', slug: 'porno/bdsm-porn' },
          { title: 'Вебкамера', slug: 'porno/webcam' },
          { title: 'Ганг банг', slug: 'porno/gangbang' },
          { title: 'Групповуха', slug: 'porno/group-porno' },
          { title: 'Домашнее порно', slug: 'porno/a1-amateur' },
          { title: 'Жесть', slug: 'porno/fun' },
          { title: 'ЖМЖ', slug: 'porno/a1-threesome' },
          { title: 'Кастинг', slug: 'porno/castings' },
          { title: 'Красивый секс', slug: 'porno/beautiful' },
          { title: 'Куни', slug: 'porno/cunni' },
          { title: 'Лесби', slug: 'porno/lesbi-porno' },
          { title: 'Массаж', slug: 'porno/massage' },
          { title: 'Мастурбация', slug: 'porno/b1-masturbation' },
          { title: 'МЖМ', slug: 'porno/a1-2man-woman' },
          { title: 'Минет', slug: 'porno/blowjob' },
          { title: 'Русское порно', slug: 'porno/a1-russian' },
          { title: 'Соло', slug: 'porno/b1-solo' },
          { title: 'Хардкор', slug: 'porno/rough-sex' },
          { title: 'Чешское порно', slug: 'porno/czech-porn' },
          { title: 'Эротика', slug: 'porno/a1-erotic' },
          { title: 'pov', slug: 'porno/pov' }
        ] },
        { title: 'Возраст', items: [
          { title: 'Зрелые', slug: 'porno/milfs' },
          { title: 'Зрелые с молодыми', slug: 'porno/old-and-young' },
          { title: 'Молодые', slug: 'porno/teen' },
          { title: 'Студенты', slug: 'porno/students' }
        ] },
        { title: 'Волосы', items: [
          { title: 'Блондинки', slug: 'porno/blonde' },
          { title: 'Брюнетки', slug: 'porno/a1-brunette' },
          { title: 'Рыжие', slug: 'porno/a1-redhead' },
          { title: 'Длинные волосы', slug: 'porno/long-hair' },
          { title: 'Короткие волосы', slug: 'porno/short-hair' },
          { title: 'Косички', slug: 'porno/braids' }
        ] },
        { title: 'Кто он', items: [
          { title: 'Босс', slug: 'porno/boss' },
          { title: 'Гинеколог', slug: 'porno/gyno' },
          { title: 'Доктор', slug: 'porno/doctor' },
          { title: 'Куколд', slug: 'porno/cuckold' },
          { title: 'Тренер', slug: 'porno/couch-porn' },
          { title: 'Учитель', slug: 'porno/teacher' }
        ] },
        { title: 'Кто она', items: [
          { title: 'Индианка', slug: 'porno/indianka' },
          { title: 'Азиатка', slug: 'porno/asian-porno' },
          { title: 'Горничная', slug: 'porno/maid' },
          { title: 'Госпожа', slug: 'porno/mistress' },
          { title: 'Мачеха', slug: 'porno/a1-stepmom' },
          { title: 'Медсестра', slug: 'porno/nurse' },
          { title: 'Няня', slug: 'porno/babysitter' },
          { title: 'Латина', slug: 'porno/latina-sex' },
          { title: 'Невеста', slug: 'porno/bride' },
          { title: 'Секретарша', slug: 'porno/secretary-porn' },
          { title: 'Секс с бывшей', slug: 'porno/exgfs' },
          { title: 'Секс-рабыня', slug: 'porno/slave' },
          { title: 'Студентка', slug: 'porno/schoolgirls' },
          { title: 'Стюардесса', slug: 'porno/styuardessa' },
          { title: 'Учительница', slug: 'porno/teacher-milf' },
          { title: 'Черлидерша', slug: 'porno/cheerleaders' }
        ] },
        { title: 'Места', items: [
          { title: 'Бассейн', slug: 'porno/pool' },
          { title: 'Ванна', slug: 'porno/bathroom' },
          { title: 'Диван', slug: 'porno/a1-sofa' },
          { title: 'Клуб', slug: 'porno/club' },
          { title: 'Кухня', slug: 'porno/kitchen' },
          { title: 'Машина, в такси', slug: 'porno/car-porn' },
          { title: 'На пляже', slug: 'porno/beach' },
          { title: 'На природе', slug: 'porno/outdoor-sex' },
          { title: 'На столе', slug: 'porno/table' },
          { title: 'Общага', slug: 'porno/dorm-porn' },
          { title: 'Офис', slug: 'porno/office-sex' },
          { title: 'Под водой', slug: 'porno/underwater' },
          { title: 'Спальня', slug: 'porno/bedroom' },
          { title: 'Спортзал', slug: 'porno/gym-porn' }
        ] },
        { title: 'Особенности тела', items: [
          { title: 'Большие жопы', slug: 'porno/big-ass' },
          { title: 'Большие сиськи', slug: 'porno/big-tits' },
          { title: 'Большие члены', slug: 'porno/big-cock' },
          { title: 'Большой чёрный член', slug: 'porno/bbc' },
          { title: 'Бритые письки', slug: 'porno/shaved-pussy' },
          { title: 'Волосатая пизда', slug: 'porno/hairy' },
          { title: 'Гибкие', slug: 'porno/flexible' },
          { title: 'Загорелые', slug: 'porno/tanned' },
          { title: 'Интимные стрижки', slug: 'porno/intimate-haircut' },
          { title: 'Красивая грудь', slug: 'porno/nice-tits-porn' },
          { title: 'Красивые', slug: 'porno/a1-babe' },
          { title: 'Маленькие сиськи', slug: 'porno/a1-small-boobs' },
          { title: 'Красивые попки', slug: 'porno/ass' },
          { title: 'Натуральные сиськи', slug: 'porno/a1-natural-tits' },
          { title: 'Некрасивая грудь', slug: 'porno/ugly-tits' },
          { title: 'Силиконовые сиськи', slug: 'porno/silicone-tits' },
          { title: 'Толстые', slug: 'porno/big' },
          { title: 'Худые', slug: 'porno/skinny-porn' }
        ] },
        { title: 'Стили, позы и прочее', items: [
          { title: 'Ебля', slug: 'porno/eblya' },
          { title: 'Трах', slug: 'porno/trah' },
          { title: 'Двойное проникновение', slug: 'porno/double-penetration' },
          { title: 'Дрочит парню', slug: 'porno/handjob' },
          { title: 'Из жопы в рот', slug: 'porno/ass-to-mouth' },
          { title: 'Крупным планом', slug: 'porno/closeup' },
          { title: 'Лижет попу', slug: 'porno/ass-licking-porn' },
          { title: 'Между сисек', slug: 'porno/tits-fuck' },
          { title: 'Наездница', slug: 'porno/cowgirl' },
          { title: 'Оргазмы', slug: 'porno/a1-orgasm' },
          { title: 'Поза 69', slug: 'porno/69' },
          { title: 'Раком', slug: 'porno/doggy-style' },
          { title: 'Сквирт', slug: 'porno/squirting' },
          { title: 'Стриптиз', slug: 'porno/strip' }
        ] },
        { title: 'Одежда', items: [
          { title: 'CFNM', slug: 'porno/cfnm' },
          { title: 'В майке', slug: 'porno/shirt' },
          { title: 'В масле', slug: 'porno/oiled' },
          { title: 'В очках', slug: 'porno/glasses' },
          { title: 'Гольфы', slug: 'porno/knee-socks' },
          { title: 'Красивое бельё', slug: 'porno/lingerie' },
          { title: 'Латекс', slug: 'porno/latex' },
          { title: 'На каблуках', slug: 'porno/heels' },
          { title: 'Чулки', slug: 'porno/stockings' }
        ] },
        { title: 'Ситуация', items: [
          { title: 'Измена', slug: 'porno/cheating' },
          { title: 'Курит', slug: 'porno/kurit' },
          { title: 'В презервативе', slug: 'porno/condom' },
          { title: 'Евро', slug: 'porno/a1-europe' },
          { title: 'Йога', slug: 'porno/yoga-porn' },
          { title: 'Межрассовое', slug: 'porno/interracial' },
          { title: 'На публике', slug: 'porno/a1-public' },
          { title: 'Пикап', slug: 'porno/pickups' },
          { title: 'Писает', slug: 'porno/pissing' },
          { title: 'Реслинг', slug: 'porno/wrestling' },
          { title: 'Свингеры', slug: 'porno/swingers' },
          { title: 'Учит трахаться', slug: 'porno/teaching' },
          { title: 'Член из дырки', slug: 'porno/gloryhole-porn' }
        ] },
        { title: 'Разнообразить секс', items: [
          { title: 'Анальная пробка', slug: 'porno/butt-plug-porn' },
          { title: 'Вибратор', slug: 'porno/vibrator' },
          { title: 'Дилдо', slug: 'porno/dildo' },
          { title: 'Кляп в рот', slug: 'porno/gag' },
          { title: 'Наручники', slug: 'porno/handcuffs' },
          { title: 'Плётка', slug: 'porno/whip' },
          { title: 'Секс-игрушки', slug: 'porno/a1-sex-toys' },
          { title: 'Секс-машина', slug: 'porno/a1-sex-machines' },
          { title: 'Страпон', slug: 'porno/strapon' }
        ] },
        { title: 'Увлечения', items: [
          { title: 'Экстра', slug: 'porno/ekstra' },
          { title: 'Футанари', slug: 'porno/futanari' },
          { title: 'Анальная дыра', slug: 'porno/gape' },
          { title: 'Бондаж', slug: 'porno/bondage' },
          { title: 'Женское доминирование', slug: 'porno/female-domination' },
          { title: 'Подчинение', slug: 'porno/submission' },
          { title: 'Фистинг', slug: 'porno/fisting' },
          { title: 'Футфетиш', slug: 'porno/foot-fetish' }
        ] },
        { title: 'С неграми', items: [
          { title: 'Негритянки', slug: 'porno/black-girl' },
          { title: 'Негры с блондинками', slug: 'porno/blacks-on-blondes' },
          { title: 'Негры', slug: 'porno/black' }
        ] },
        { title: 'Со спермой', items: [
          { title: 'Буккаке', slug: 'porno/bukkake' },
          { title: 'Глотает сперму', slug: 'porno/cum-swallow' },
          { title: 'Сперма вытекает', slug: 'porno/creampie' },
          { title: 'Сперма на груди', slug: 'porno/cum-on-tits' },
          { title: 'Сперма на лице', slug: 'porno/facial' },
          { title: 'Сперма на ногах', slug: 'porno/sperma-na-nogah' },
          { title: 'Сперма на пизде', slug: 'porno/cum-on-pussy' },
          { title: 'Сперма на попе', slug: 'porno/cum-on-ass' }
        ] }
      ],
      buildUrl: function (params, alt) {
        var base = 'https://mod.ebalovo.click';
        var page = params.page || 1;
        var tail = page > 1 ? page + '/' : '';
        if (params.search) {
          var q = String(params.search).replace(/^\s+|\s+$/g, '');
          // основной вариант - как у формы сайта (/search/%QUERY%/), запасной - /search/?q=
          if (alt) return base + '/search/?q=' + encodeURIComponent(q) + (page > 1 ? '&page=' + page : '');
          return base + '/search/' + encodeURIComponent(q) + '/' + tail;
        }
        if (params.cat) return base + '/' + params.cat + '/' + tail;
        if (params.sort) return base + '/' + params.sort + '/' + tail;
        return base + '/' + tail;
      },
      parseList: function (html) {
        var base = 'https://mod.ebalovo.click';
        var abs = function (u) {
          u = String(u || '');
          if (!u) return '';
          if (u.indexOf('//') === 0) return 'https:' + u;
          if (u.indexOf('http') === 0) return u;
          return base + (u.charAt(0) === '/' ? '' : '/') + u;
        };
        var doc = new DOMParser().parseFromString(html, 'text/html');
        // на главной два списка («новое» и «смотрят сейчас») - берём только первый, где есть карточки
        var boxes = doc.querySelectorAll('.list-videos');
        var box = null;
        for (var b = 0; b < boxes.length; b++) {
          if (boxes[b].querySelector('a[data-id]')) { box = boxes[b]; break; }
        }
        if (!box) return [];
        var items = box.querySelectorAll('a[data-id]');
        var list = [];
        var seen = {};
        for (var i = 0; i < items.length; i++) {
          var a = items[i];
          var href = a.getAttribute('href') || '';
          if (!href || seen[href]) continue;
          seen[href] = true;
          var img = a.querySelector('img.thumb') || a.querySelector('img');
          var pic = img ? (img.getAttribute('src') || '') : '';
          if (!pic || /load\.png/.test(pic)) pic = img ? (img.getAttribute('data-srcset') || img.getAttribute('data-src') || '') : '';
          pic = abs(String(pic).split(/\s+/)[0]);
          var titleEl = a.querySelector('.item-title');
          var title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '') : '';
          if (!title && img) title = img.getAttribute('alt') || '';
          title = title.replace(/\.$/, '');
          // data-eb="29:41;21 543;75;1;4" - первое поле длительность
          var eb = String(a.getAttribute('data-eb') || '').split(';')[0];
          var dur = /^\d+(:\d+){1,2}$/.test(eb) ? eb : '';
          if (!pic) continue;
          list.push({
            name: title || 'Видео',
            picture: pic,
            video: abs(href),
            time: dur,
            needParse: true,
            source: 'ebalovo',
            bookmark: {}
          });
        }
        return list;
      },
      loadList: function (params, success, error) {
        var self = this;
        var go = function (alt) {
          var retry = function () {
            if (params.search && !alt) go(true);
            else error();
          };
          fetchWorkerFirst(self.buildUrl(params, alt), function (html) {
            try {
              var list = self.parseList(html);
              if (list.length) {
                success({
                  results: Utils.fixList(list),
                  collection: true,
                  total_pages: 100
                });
              } else {
                retry();
              }
            } catch (e) {
              retry();
            }
          }, retry);
        };
        go(false);
      },
      getVideoUrl: function (element, success, error) {
        var base = 'https://mod.ebalovo.click';
        var page = element.video;
        var route = 'напрямую';
        var cookie = '';
        var ua = '';
        try { if (navigator.userAgent) ua = navigator.userAgent; } catch (e) { }
        // UA из реального HAR (мобильный Chrome): у WebView в UA есть «; wv» и «lampa_client», сайт может отдавать на такой UA 404
        var CH_UA = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36';
        var log = function (t) { try { __pisiLog('[pisi] Ebalovo: ' + t); } catch (e) { } };

        // Set-Cookie из ответа страницы (нативный запрос сам cookie не хранит, а ссылка на видео может проверять сессию)
        var cookiesFrom = function (h) {
          var jar = {}, order = [];
          var push = function (v) {
            if (v === null || v === undefined) return;
            if (Array.isArray(v)) { v.forEach(push); return; }
            String(v).split(/,(?=\s*[^;,\s]+=)/).forEach(function (c) {
              var kv = c.split(';')[0].replace(/^\s+|\s+$/g, '');
              var i = kv.indexOf('=');
              if (i > 0) { var n = kv.slice(0, i); if (!(n in jar)) order.push(n); jar[n] = kv.slice(i + 1); }
            });
          };
          if (Array.isArray(h)) h.forEach(function (x) { if (x && /^set-cookie2?$/i.test(x.name || x.key || '')) push(x.value); });
          else if (h && typeof h === 'object') Object.keys(h).forEach(function (k) { if (/^set-cookie2?$/i.test(k)) push(h[k]); });
          return order.map(function (n) { return n + '=' + jar[n]; }).join('; ');
        };

        var parse = function (html) {
          var grab = function (key) {
            var m = String(html).match(new RegExp('\\b' + key + '\\s*:\\s*[\'"]([^\'"]*)[\'"]'));
            return m ? m[1].replace(/&amp;/g, '&').replace(/\\\//g, '/') : '';
          };
          // плеер сайта дописывает &rnd=<rnd со страницы><3 цифры>, например rnd=1796382731 + 490
          var pageRnd = grab('rnd');
          var ms = new Date().getTime() % 1000;
          var rnd = pageRnd ? pageRnd + ('00' + ms).slice(-3) : String(new Date().getTime());
          var map = {};
          var add = function (label, u) {
            if (!u || u.indexOf('http') !== 0) return;
            label = String(label || '').replace(/^\s+|\s+$/g, '');
            if (/^\d+$/.test(label)) label += 'p';
            if (!label) label = '480p';
            var key = label;
            var n = 2;
            while (map[key]) key = label + ' (' + (n++) + ')';
            map[key] = u + (u.indexOf('?') > -1 ? '&' : '?') + 'rnd=' + rnd;
          };
          // KVS: video_url (+_text) - основное качество, video_alt_url, video_alt_url2... - остальные
          var postfix = grab('postfix').match(/(\d+p)/);
          add(grab('video_url_text') || (postfix ? postfix[1] : ''), grab('video_url'));
          var sfx = ['', '2', '3', '4', '5'];
          for (var i = 0; i < sfx.length; i++) {
            add(grab('video_alt_url' + sfx[i] + '_text'), grab('video_alt_url' + sfx[i]));
          }
          // от большего качества к меньшему: qualityDefault при отсутствии точного совпадения берёт ближайшее
          var keys = Object.keys(map).sort(function (x, y) { return (parseInt(y, 10) || 0) - (parseInt(x, 10) || 0); });
          var ordered = {};
          keys.forEach(function (k) { ordered[k] = map[k]; });
          return ordered;
        };

        // проба как у плеера: нативный запрос с телефона (Range), с заголовками-кандидатами, кратко возвращает код ответа
        var probe = function (url, hdr, done) {
          var fin = false;
          var end = function (ok, code) { if (!fin) { fin = true; done(ok, code); } };
          try {
            var req = new Lampa.Reguest();
            setTimeout(function () { end(true, 'таймаут'); }, 8000);
            req.native(url, function () { end(true, 'ok'); }, function (e) {
              var t = '';
              try { t = String((e && (e.status || e.statusText || e.message || e.error)) || '') + ' ' + JSON.stringify(e); } catch (x) { }
              var m = t.match(/\b(403|404|410|5\d\d)\b/);
              end(!m, m ? m[1] : 'сбой');
            }, false, { dataType: 'text', timeout: 8000, headers: hdr });
          } catch (ex) { end(true, 'исключение'); }
        };

        var finish = function (html) {
          var map = parse(html);
          var keys = Object.keys(map);
          log('качества: ' + (keys.join(', ') || 'нет') + '; страница: ' + route + '; cookie: ' + (cookie ? cookie.split('; ').map(function (c) { return c.split('=')[0]; }).join(',') : 'нет'));
          var mainUrl = qualityDefault(map);
          if (!mainUrl) { error('Ссылка на видео Ebalovo не найдена'); return; }
          // порядок проб: выбранное качество, затем остальные от лучшего
          var order = [];
          keys.forEach(function (k) { if (map[k] === mainUrl) order.unshift(k); else order.push(k); });
          // кандидаты: Chrome-UA как в браузере (Referer = страница видео, затем корень сайта), затем родной UA WebView.
          // Cookie - если страница их выдала
          var variants = [
            { name: 'chrome/page', ua: CH_UA, ref: page },
            { name: 'chrome/base', ua: CH_UA, ref: base + '/' },
            { name: 'webview/page', ua: ua, ref: page }
          ];
          var attempts = [];
          variants.forEach(function (v) { attempts.push({ q: order[0], v: v }); });
          if (order[1]) attempts.push({ q: order[1], v: variants[0] });
          var results = [];
          var ai = 0;
          var next = function () {
            if (ai >= attempts.length) {
              log('пробы: ' + results.join(' | '));
              error('Ebalovo: сервер отклонил ссылку (' + results.join(', ') + '; страница: ' + route + ')');
              return;
            }
            var at = attempts[ai++], q = at.q, v = at.v;
            var hdr = { 'Range': 'bytes=0-1', 'Referer': v.ref, 'Accept': '*/*', 'Accept-Language': 'ru-RU,ru;q=0.7' };
            if (v.ua) hdr['User-Agent'] = v.ua;
            if (cookie) hdr['Cookie'] = cookie;
            probe(map[q], hdr, function (ok, code) {
              results.push(q + '/' + v.name + ':' + code);
              if (ok) {
                log('ссылка принята (' + q + ', ' + v.name + '); пробы: ' + results.join(' | '));
                var play = { 'Referer': v.ref };
                if (v.ua) play['User-Agent'] = v.ua;
                if (cookie) play['Cookie'] = cookie;
                // принятое качество ставим первым, чтобы плеер взял именно его
                var ordered = {};
                ordered[q] = map[q];
                keys.forEach(function (k) { if (k !== q) ordered[k] = map[k]; });
                success(map[q], ordered, { headers: play });
                return;
              }
              next();
            });
          };
          next();
        };

        // страница видео: напрямую с телефона (ссылка подписывается под его IP и UA), воркер - только запасной путь
        var hdr0 = { 'Referer': base + '/', 'Accept': 'text/html,*/*;q=0.8', 'Accept-Language': 'ru-RU,ru;q=0.7', 'User-Agent': CH_UA };
        var fired = false;
        var viaFetch = function () {
          route = 'fetchText/воркер';
          fetchText(page, function (html) { finish(html); }, function () { error('Ошибка загрузки страницы'); });
        };
        try {
          var req = new Lampa.Reguest();
          req.native(page, function (res) {
            if (fired) return;
            var body = res;
            if (typeof res === 'string' && /^\s*\{\s*"(?:headers|body|status)"/.test(res.slice(0, 40))) {
              try { res = JSON.parse(res); } catch (e) { }
            }
            if (res && typeof res === 'object' && res.body !== undefined) {
              body = res.body;
              cookie = cookiesFrom(res.headers);
            }
            if (body && typeof body === 'object') { try { body = JSON.stringify(body); } catch (e) { } }
            body = String(body || '');
            fired = true;
            if (body.indexOf('video_url') === -1) { cookie = ''; viaFetch(); return; }
            finish(body);
          }, function () {
            if (fired) return;
            fired = true;
            viaFetch();
          }, false, { dataType: 'text', timeout: 15000, returnHeaders: true, headers: hdr0 });
        } catch (ex) {
          if (!fired) { fired = true; viaFetch(); }
        }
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
      _searchBase: {},
      // страницы: /videocat/<cat>/p2/, главная - /videocat/p2/, поиск - /videocat/tag/<слово>/p2/
      buildUrl: function (params) {
        var base = 'https://vps402.strip2.co/';
        var page = parseInt(params.page, 10) || 1;
        if (params.search) {
          var q = String(params.search).replace(/^\s+|\s+$/g, '');
          var sb = this._searchBase[q.toLowerCase()] || (base + 'videocat/tag/' + this.tagSlug(q) + '/');
          return page > 1 ? sb + 'p' + page + '/' : sb;
        }
        if (params.cat) {
          var cat = String(params.cat).replace(/\?.*$/, '').replace(/^\/+/, '');
          if (cat.charAt(cat.length - 1) !== '/') cat += '/';
          return base + cat + (page > 1 ? 'p' + page + '/' : '');
        }
        return page > 1 ? base + 'videocat/p' + page + '/' : base;
      },
      tagSlug: function (q) {
        return String(q).toLowerCase().replace(/^\s+|\s+$/g, '').replace(/[^a-z0-9\u0400-\u04ff]+/g, '-').replace(/^-+|-+$/g, '');
      },
      absUrl: function (u) {
        u = String(u || '').replace(/^\s+|\s+$/g, '');
        if (!u || u.indexOf('data:') === 0) return '';
        if (u.indexOf('//') === 0) return 'https:' + u;
        if (u.indexOf('http') !== 0) return 'https://vps402.strip2.co' + (u.charAt(0) === '/' ? '' : '/') + u;
        return u;
      },
      parseList: function (html) {
        var self = this;
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var items = doc.querySelectorAll('.tiled_item, .js-file_item');
        var list = [], seen = {};
        for (var i = 0; i < items.length; i++) {
          var item = items[i];
          var link = item.querySelector('a[href*="/video/"]');
          var img = item.querySelector('img');
          if (!link || !img) continue;
          var href = link.getAttribute('href') || '';
          if (!href || href.indexOf('/upload') !== -1 || href.indexOf('/download') !== -1) continue;
          var videoUrl = self.absUrl(href);
          var key = (videoUrl.match(/\/video\/(\d+)/) || [])[1] || videoUrl;
          if (seen[key]) continue;
          seen[key] = true;

          // у плиток вне экрана в src стоит заглушка data:image, настоящая ссылка в data-s (lazy-load)
          var pic = self.absUrl(img.getAttribute('data-s') || img.getAttribute('data-src') || img.getAttribute('data-original'));
          if (!pic) pic = self.absUrl(img.getAttribute('src'));
          if (!pic) {
            var ss = (img.getAttribute('srcset') || '').split(',')[0].replace(/^\s+|\s+$/g, '').split(/\s+/)[0];
            pic = self.absUrl(ss);
          }

          // alt в разделах - общий заголовок категории, настоящее название в подписи плитки
          var tEl = item.querySelector('.tile_descr_2l a, .tile_descr_2l');
          var title = (tEl ? tEl.textContent : '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
          if (!title) title = (img.getAttribute('alt') || img.getAttribute('aria-label') || 'Видео').replace(/^\s+|\s+$/g, '');

          var previewUrl = '';
          var vt = img.getAttribute('data-vt');
          if (vt) {
            try {
              var vtArr = JSON.parse(vt);
              if (Array.isArray(vtArr) && vtArr.length) {
                var pv = vtArr[vtArr.length - 1] || vtArr[0];
                previewUrl = (pv && pv.src) || '';
              }
            } catch (e) { }
          }
          var dEl = item.querySelector('.fd');
          var dur = dEl ? dEl.textContent.replace(/\s+/g, '') : '';

          list.push({
            name: title,
            picture: pic,
            preview: previewUrl,
            video: videoUrl,
            time: dur,
            needParse: true,
            source: 'strip2',
            bookmark: {}
          });
        }
        var pgn = doc.querySelector('.pgn');
        var total = pgn ? parseInt(pgn.getAttribute('data-total'), 10) : 0;
        var pgnUrl = pgn ? (pgn.getAttribute('data-url') || '') : '';
        return { list: list, total: total || 0, base: pgnUrl };
      },
      loadCategories: function () {
        var self = this;
        if (self._catsLoaded) return;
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
              var slug = h.replace(/^https?:\/\/[^/]+\//, '').replace(/\?.*$/, '');
              if (!slug || slug.indexOf('videocat/categories') !== -1 || slug.indexOf('videocat/tag/') !== -1 || seen[slug]) continue;
              var nameEl = a.querySelector('[itemprop="name"], .t');
              var title = (nameEl ? nameEl.textContent : a.textContent || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
              if (!title) continue;
              seen[slug] = true;
              dynCats.push({ title: title, slug: slug });
            }
            if (dynCats.length > 5) self.categories = dynCats;
          } catch (e) { self._catsLoaded = false; }
        }, function () { self._catsLoaded = false; });
      },
      loadList: function (params, success, error) {
        var self = this;
        self.loadCategories();

        var done = function (html, isSearch, q) {
          try {
            var r = self.parseList(html);
            if (!r.list.length) return false;
            if (isSearch && r.base) self._searchBase[q.toLowerCase()] = r.base;
            success({
              results: Utils.fixList(r.list),
              collection: true,
              total_pages: r.total || (params.search ? 1 : 100)
            });
            return true;
          } catch (e) { return false; }
        };

        // поиск сайта: POST на главную с полем q, сервер редиректит на /videocat/tag/<слово>/
        if (params.search && (parseInt(params.page, 10) || 1) === 1) {
          var q = String(params.search).replace(/^\s+|\s+$/g, '');
          var viaTag = function () {
            fetchText(self.buildUrl(params), function (html) {
              if (!done(html, true, q)) error();
            }, error);
          };
          try {
            var req = new Lampa.Reguest();
            req.native('https://vps402.strip2.co/', function (html) {
              if (typeof html !== 'string' || !done(html, true, q)) viaTag();
            }, function () { viaTag(); },
              'Lt=42&from=main_top&CK=1&q=' + encodeURIComponent(q) + '&cfms=' + encodeURIComponent('Найти'),
              { dataType: 'text', timeout: 25000, headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'Referer': 'https://vps402.strip2.co/' } });
          } catch (e) { viaTag(); }
          return;
        }

        fetchText(this.buildUrl(params), function (html) {
          if (!done(html, !!params.search, String(params.search || '').replace(/^\s+|\s+$/g, ''))) error();
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = {};
          // плеер хранит все качества в data-sources: [{link, res}]
          try {
            var m = html.match(/data-sources=(?:'([^']+)'|"([^"]+)")/);
            if (m) {
              var raw = (m[1] || m[2]).replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\\\//g, '/');
              var arr = JSON.parse(raw);
              arr.sort(function (x, y) { return (x.res || 0) - (y.res || 0); });
              for (var i = 0; i < arr.length; i++) {
                if (arr[i] && arr[i].link) qualityMap[(arr[i].res || 'MP4') + (arr[i].res ? 'p' : '')] = arr[i].link;
              }
            }
          } catch (e) { }
          if (!Object.keys(qualityMap).length) {
            var resByIdx = { 0: '240p', 1: '360p', 2: '480p', 3: '720p', 4: '1080p' };
            var mp4s = html.replace(/\\\//g, '/').match(/https?:\/\/[^"'\s\\&<>]+\/x\d\/[^"'\s\\&<>]*file\.mp4/g) || [];
            mp4s.forEach(function (u) {
              if (u.indexOf('teaser') !== -1 || u.indexOf('/video/download/') !== -1) return;
              var xi = (u.match(/\/x(\d)\//) || [])[1];
              qualityMap[resByIdx[xi] || 'MP4'] = u;
            });
          }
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
    },

    spankbang: {
      name: 'SpankBang',
      baseUrl: 'https://spankbang.party',
      sorts: [
        { title: 'Новое', value: 'new_videos' },
        { title: 'Тренды', value: 'trending_videos' },
        { title: 'Популярное за месяц', value: 'most_popular' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Amateur', slug: 'amateur' },
        { title: 'Anal', slug: 'anal' },
        { title: 'Asian', slug: 'asian' },
        { title: 'Big Tits', slug: 'big+tits' },
        { title: 'Blowjob', slug: 'blowjob' },
        { title: 'Creampie', slug: 'creampie' },
        { title: 'Lesbian', slug: 'lesbian' },
        { title: 'MILF', slug: 'milf' },
        { title: 'Russian', slug: 'russian' },
        { title: 'Teen', slug: 'teen' },
        { title: 'Threesome', slug: 'threesome' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var base = 'https://spankbang.party/';
        var pg = page > 1 ? page + '/' : '';
        if (params.search) {
          return base + 's/' + encodeURIComponent(params.search).replace(/%20/g, '+') + '/' + pg;
        }
        if (params.cat) {
          return base + 's/' + params.cat + '/' + pg;
        }
        if (params.sort === 'trending_videos') return base + 'trending_videos/' + pg;
        if (params.sort === 'most_popular') return base + 'most_popular/' + pg + '?p=m';
        return base + 'new_videos/' + pg;
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('[data-testid="video-item"], .js-video-item');
            var list = [];
            var seen = {};

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a[href*="/video/"]');
              var img = item.querySelector('img');
              if (!link || !img) continue;

              var href = link.getAttribute('href') || '';
              if (!href || seen[href]) continue;
              seen[href] = true;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://spankbang.party' + href;
              var pic = img.getAttribute('src') || img.getAttribute('data-src') || '';
              if (pic.indexOf('//') === 0) pic = 'https:' + pic;
              pic = pic.replace('/w:300/', '/w:500/');

              var srcEl = item.querySelector('video source');
              var previewUrl = srcEl ? (srcEl.getAttribute('data-src') || srcEl.getAttribute('src') || '') : '';
              if (previewUrl.indexOf('//') === 0) previewUrl = 'https:' + previewUrl;

              var durEl = item.querySelector('[data-testid="video-item-length"]');
              var titleEl = item.querySelector('p a[title], a[title][href*="/video/"]');
              var title = ((titleEl && titleEl.getAttribute('title')) || img.getAttribute('alt') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: durEl ? durEl.textContent.replace(/\s+/g, ' ').trim() : '',
                preview: previewUrl,
                needParse: true,
                source: 'spankbang',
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
          var block = html.match(/var\s+stream_data\s*=\s*(\{[\s\S]*?\});/);
          var data = block ? block[1] : html;

          function first(key) {
            var m = data.match(new RegExp("['\"]" + key + "['\"]\\s*:\\s*\\[\\s*['\"]([^'\"]+)['\"]"));
            return m ? m[1].replace(/\\\//g, '/').replace(/&amp;/g, '&') : '';
          }

          var mp4Map = {};
          [['4k', '2160p'], ['1080p', '1080p'], ['720p', '720p'], ['480p', '480p'], ['320p', '320p'], ['240p', '240p']].forEach(function (q) {
            var u = first(q[0]);
            if (u) mp4Map[q[1]] = u;
          });
          var hls = first('m3u8');

          var qualityMap = {};
          var mainUrl = '';
          if (preferMp4() && Object.keys(mp4Map).length) {
            for (var k in mp4Map) qualityMap[k] = mp4Map[k];
            if (hls) qualityMap['HLS'] = hls;
            mainUrl = qualityDefault(mp4Map);
          } else if (hls) {
            qualityMap['HLS'] = hls;
            for (var k2 in mp4Map) qualityMap[k2] = mp4Map[k2];
            mainUrl = hls;
          } else {
            for (var k3 in mp4Map) qualityMap[k3] = mp4Map[k3];
            mainUrl = qualityDefault(mp4Map);
          }

          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео SpankBang не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    youjizz: {
      name: 'YouJizz',
      baseUrl: 'https://www.youjizz.com',
      sorts: [
        { title: 'Новое', value: 'newest-clips' },
        { title: 'Популярное', value: 'most-popular' },
        { title: 'Тренды', value: 'trending' },
        { title: 'Лучший рейтинг', value: 'top-rated' },
        { title: 'Лучшее за месяц', value: 'top-rated-month' },
        { title: 'Лучшее за неделю', value: 'top-rated-week' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Anal', slug: 'anal' },
        { title: 'Asian', slug: 'asian' },
        { title: 'BBC', slug: 'bbc' },
        { title: 'Big Tits', slug: 'big-tits' },
        { title: 'Brunette', slug: 'brunette' },
        { title: 'Casting', slug: 'casting' },
        { title: 'Creampie', slug: 'creampie' },
        { title: 'Cuckold', slug: 'cuckold' },
        { title: 'Interracial', slug: 'interracial' },
        { title: 'Japanese', slug: 'japanese' },
        { title: 'Compilation', slug: 'compilation' }
      ],
      buildUrl: function (params) {
        var page = params.page || 1;
        var base = 'https://www.youjizz.com/';
        if (params.search) {
          var q = encodeURIComponent(String(params.search).trim().replace(/\s+/g, '-'));
          return base + 'search/' + q + '-' + page + '.html';
        }
        if (params.cat) {
          return base + 'categories/' + params.cat + '-' + page + '.html';
        }
        return base + (params.sort || 'newest-clips') + '/' + page + '.html';
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            var parser = new DOMParser();
            var doc = parser.parseFromString(html, 'text/html');
            var items = doc.querySelectorAll('.video-thumb');
            var list = [];
            var seen = {};

            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              var link = item.querySelector('a.frame[href*="/videos/"], a[href*="/videos/"]');
              var img = item.querySelector('img');
              if (!link || !img) continue;

              var href = link.getAttribute('href') || '';
              if (!href || seen[href]) continue;
              seen[href] = true;

              var videoUrl = href.indexOf('http') === 0 ? href : 'https://www.youjizz.com' + href;
              var pic = img.getAttribute('data-original') || img.getAttribute('src') || '';
              if (pic.indexOf('//') === 0) pic = 'https:' + pic;
              if (pic.indexOf('spacer.gif') !== -1) continue;

              var previewUrl = (link.getAttribute('data-clip') || '').replace(/&amp;/g, '&');
              if (previewUrl.indexOf('//') === 0) previewUrl = 'https:' + previewUrl;

              var titleEl = item.querySelector('.video-title a');
              var durEl = item.querySelector('.time');
              var title = ((titleEl && titleEl.textContent) || img.getAttribute('alt') || 'Видео').trim();

              list.push({
                name: title,
                picture: pic,
                video: videoUrl,
                time: durEl ? durEl.textContent.replace(/[\s ]+/g, ' ').trim() : '',
                preview: previewUrl,
                needParse: true,
                source: 'youjizz',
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
          var m = html.match(/var\s+dataEncodings\s*=\s*(\[[\s\S]*?\]);/);
          var encs = null;
          try { encs = m ? JSON.parse(m[1]) : null; } catch (e) { }
          if (!encs || !encs.length) {
            error('Потоки YouJizz не найдены');
            return;
          }

          function fix(u) {
            u = String(u || '').replace(/&amp;/g, '&');
            return u.indexOf('//') === 0 ? 'https:' + u : u;
          }

          var mp4Map = {};
          var hls = '';
          encs.forEach(function (e) {
            if (!e || !e.filename) return;
            var isHls = e.filename.indexOf('_hls') !== -1;
            if (isHls) {
              if (String(e.quality) === 'Auto') hls = fix(e.filename);
            } else {
              mp4Map[String(e.quality).replace(/p$/, '') + 'p'] = fix(e.filename);
            }
          });

          // от высокого качества к низкому
          var sortedKeys = Object.keys(mp4Map).sort(function (a, b) { return parseInt(b, 10) - parseInt(a, 10); });
          var sortedMp4 = {};
          sortedKeys.forEach(function (k) { sortedMp4[k] = mp4Map[k]; });

          var qualityMap = {};
          var mainUrl = '';
          if (preferMp4() && sortedKeys.length) {
            for (var k in sortedMp4) qualityMap[k] = sortedMp4[k];
            if (hls) qualityMap['HLS'] = hls;
            mainUrl = qualityDefault(sortedMp4);
          } else if (hls) {
            qualityMap['HLS'] = hls;
            for (var k2 in sortedMp4) qualityMap[k2] = sortedMp4[k2];
            mainUrl = hls;
          } else {
            for (var k3 in sortedMp4) qualityMap[k3] = sortedMp4[k3];
            mainUrl = qualityDefault(sortedMp4);
          }

          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео YouJizz не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    vtrahe: {
      name: 'Vtrahe',
      baseUrl: 'https://m.vtrahexxx.net',
      sorts: [
        { title: 'Новое', value: 'new' },
        { title: 'Рейтинговое', value: 'top' },
        { title: 'Популярное', value: 'popular' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Азиатки', slug: 'aziatki' },
        { title: 'Анал', slug: 'anal' },
        { title: 'БДСМ', slug: 'bdsm' },
        { title: 'Блондинки', slug: 'blondinki' },
        { title: 'Большие дойки', slug: 'bolshiye-doyki' },
        { title: 'Большие попки', slug: 'bolshiye-popki' },
        { title: 'Большие члены', slug: 'bolshiye-chleny' },
        { title: 'Брюнетки', slug: 'bryunetki' },
        { title: 'В ванной', slug: 'v-vannoy' },
        { title: 'В латексе', slug: 'v-latekse' },
        { title: 'В лосинах', slug: 'v-losinakh' },
        { title: 'В машине', slug: 'v-mashine' },
        { title: 'В офисе', slug: 'v-ofise' },
        { title: 'В чулках', slug: 'v-chulkakh' },
        { title: 'Волосатые', slug: 'volosatyye' },
        { title: 'Групповое', slug: 'gruppovoye' },
        { title: 'Двойное проникновение', slug: 'dvoynoye-proniknoveniye' },
        { title: 'Домашнее', slug: 'domashneye' },
        { title: 'Доминирование', slug: 'dominirovaniye' },
        { title: 'Дрочка', slug: 'drochka' },
        { title: 'Жены', slug: 'zheny' },
        { title: 'Жесткое', slug: 'zhestkoye' },
        { title: 'Зрелые', slug: 'zrelyye' },
        { title: 'Измена', slug: 'izmena' },
        { title: 'Кастинг', slug: 'kasting' },
        { title: 'Красотки', slug: 'krasotki' },
        { title: 'Крупным планом', slug: 'krupnym-planom' },
        { title: 'Лесбиянки', slug: 'lesbiyanki' },
        { title: 'Мамки', slug: 'mamki' },
        { title: 'Массаж', slug: 'massazh' },
        { title: 'Мастурбация', slug: 'masturbatsiya' },
        { title: 'МЖМ', slug: 'mzhm' },
        { title: 'Минет', slug: 'minet' },
        { title: 'Молодые', slug: 'molodyye' },
        { title: 'Мулатки', slug: 'mulatki' },
        { title: 'На природе', slug: 'na-prirode' },
        { title: 'На публике', slug: 'na-publike' },
        { title: 'Негры', slug: 'negry' },
        { title: 'Нежное', slug: 'nezhnoye' },
        { title: 'Оргазмы', slug: 'orgazmy' },
        { title: 'Оргии', slug: 'orgii' },
        { title: 'От первого лица', slug: 'ot-pervogo-litsa' },
        { title: 'Пародии', slug: 'parodii' },
        { title: 'Пикап', slug: 'pikap' },
        { title: 'Премиум', slug: 'premium' },
        { title: 'Пьяные', slug: 'pyanyye' },
        { title: 'Раком', slug: 'rakom' },
        { title: 'Русское', slug: 'russkoye' },
        { title: 'Рыжие', slug: 'ryzhiye' },
        { title: 'Свингеры', slug: 'svingery' },
        { title: 'Секретарши', slug: 'sekretarshi' },
        { title: 'Секс игрушки', slug: 'seks-igrushki' },
        { title: 'Сперма', slug: 'sperma' },
        { title: 'Спящие', slug: 'spyashchiye' },
        { title: 'Страпон', slug: 'strapon' },
        { title: 'Студенты', slug: 'studenty' },
        { title: 'Татуированные', slug: 'tatuirovannyy' },
        { title: 'Толстушки', slug: 'tolstushki' },
        { title: 'Фистинг', slug: 'fisting' },
        { title: 'Худые', slug: 'khudyye' },
        { title: 'Японки', slug: 'yaponki' },
        { title: 'Brazzers', slug: 'brazzers' },
        { title: 'Full HD', slug: 'porno-hd' }
      ],
      buildUrl: function (params) {
        return dleBuildUrl('https://m.vtrahexxx.net', params, { top: 'top', popular: 'most-popular' });
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            wrapList(previewCardsList(html, 'https://m.vtrahexxx.net', '/movie/', 'vtrahe'), params, success, error);
          } catch (e) {
            error();
          }
        }, error);
      },
      // Ссылка на mp4 собирается из data-атрибутов плеера так же, как это делает jqry.js сайта
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var tag = html.match(/<div[^>]+id="player"[^>]*>/i);
          if (!tag) { error('Плеер Vtrahe не найден'); return; }
          var attr = function (n) {
            var m = tag[0].match(new RegExp(n + '="([^"]*)"'));
            return m ? m[1] : '';
          };
          var id = attr('data-id');
          var n = attr('data-n');
          var q = attr('data-q');
          if (!id || !n || !q) { error('Данные плеера Vtrahe не найдены'); return; }

          var loc = 'https://v' + n + '.cdnde.com/x' + n + '/';
          var qualityMap = {};
          q.split(',').forEach(function (item) {
            var a = item.split(';');
            if (a.length < 6) return;
            var prefix = a[0] === '720p' ? '' : '_' + a[0];
            if (prefix === '_2160p') prefix = '_4k';
            qualityMap[a[0]] = loc + 'upload' + a[5] + '/' + id + '/' + id + prefix + '.mp4?time=' + a[4];
          });

          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Vtrahe не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    lenporno: {
      name: 'Lenporno',
      baseUrl: 'https://my.lenporno.live',
      sorts: [
        { title: 'Новое', value: 'new' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'best' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Азиатское', slug: 'aziatskoye' },
        { title: 'Анальное', slug: 'analnoye' },
        { title: 'БДСМ', slug: 'bdsm' },
        { title: 'Блондинки', slug: 'blondinki' },
        { title: 'Большие дойки', slug: 'bolshiye-dojki' },
        { title: 'Большие попки', slug: 'bolshiye-popki' },
        { title: 'Большие члены', slug: 'bolshiye-chleny' },
        { title: 'Брюнетки', slug: 'bryunetki' },
        { title: 'В ванной', slug: 'v-vannoy' },
        { title: 'В латексе', slug: 'v-latekse' },
        { title: 'В лосинах', slug: 'v-losinakh' },
        { title: 'В машине', slug: 'v-mashine' },
        { title: 'В офисе', slug: 'v-ofise' },
        { title: 'В чулках', slug: 'v-chulkakh' },
        { title: 'Волосатые', slug: 'volosatyye' },
        { title: 'Групповое', slug: 'gruppovoye' },
        { title: 'Двойное проникновение', slug: 'dvoynoye-proniknoveniye' },
        { title: 'Домашнее', slug: 'domashneye' },
        { title: 'Доминирование', slug: 'dominirovaniye' },
        { title: 'Дрочка', slug: 'drochka' },
        { title: 'Жены', slug: 'gheny' },
        { title: 'Жесткое', slug: 'zhestkoye' },
        { title: 'Зрелые', slug: 'zrelyye' },
        { title: 'Измена', slug: 'izmena' },
        { title: 'Кастинг', slug: 'kasting' },
        { title: 'Красотки', slug: 'krasotki' },
        { title: 'Крупным планом', slug: 'krupnym-planom' },
        { title: 'Лесбиянки', slug: 'lesbiyanki' },
        { title: 'Мамки', slug: 'mamki' },
        { title: 'Массаж', slug: 'massazh' },
        { title: 'Мастурбация', slug: 'masturbatsiya' },
        { title: 'МЖМ', slug: 'mzhm' },
        { title: 'Минет', slug: 'minet' },
        { title: 'Молодые', slug: 'molodyye' },
        { title: 'Мулатки', slug: 'mulatki' },
        { title: 'На природе', slug: 'na-prirode' },
        { title: 'На публике', slug: 'na-publike' },
        { title: 'Негры', slug: 'blacked' },
        { title: 'Нежное', slug: 'nezhnoye' },
        { title: 'Оргазмы', slug: 'orgazmy' },
        { title: 'Оргии', slug: 'orgii' },
        { title: 'От первого лица', slug: 'ot-pervogo-litsa' },
        { title: 'Пародии', slug: 'parodii' },
        { title: 'Пикап', slug: 'pikap' },
        { title: 'Премиум', slug: 'premium' },
        { title: 'Пьяные', slug: 'pyanyye' },
        { title: 'Раком', slug: 'rakom' },
        { title: 'Русское', slug: 'russkoye' },
        { title: 'Рыжие', slug: 'ryzhiye' },
        { title: 'Свингеры', slug: 'svingery' },
        { title: 'Секретарши', slug: 'sekretarshi' },
        { title: 'Секс игрушки', slug: 'seks-igrushki' },
        { title: 'Сперма', slug: 'sperma' },
        { title: 'Спящие', slug: 'spyashchiye' },
        { title: 'Страпон', slug: 'strapon' },
        { title: 'Студенты', slug: 'studenty' },
        { title: 'Татуированные', slug: 'tatuirovannyye' },
        { title: 'Толстушки', slug: 'tolstushki' },
        { title: 'Фистинг', slug: 'fisting' },
        { title: 'Худые', slug: 'khudyye' },
        { title: 'Японское', slug: 'yaponskoye' },
        { title: 'Brazzers', slug: 'brazzers' },
        { title: 'Full HD', slug: 'full-hd' }
      ],
      buildUrl: function (params) {
        return dleBuildUrl('https://my.lenporno.live', params, { popular: 'most-popular', best: 'the-best' });
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            wrapList(previewCardsList(html, 'https://my.lenporno.live', '/video/', 'lenporno'), params, success, error);
          } catch (e) {
            error();
          }
        }, error);
      },
      // Качества лежат в Playerjs: file:"[240p] url,[360p] url,..."
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var f = html.match(/Playerjs\s*\([\s\S]*?file\s*:\s*"([^"]+)"/);
          if (!f) { error('Плеер Lenporno не найден'); return; }
          var qualityMap = {};
          var re = /\[([^\]]+)\]\s*(https?:[^,"\s]+)/g;
          var m;
          while ((m = re.exec(f[1])) !== null) {
            qualityMap[m[1]] = m[2];
          }
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Lenporno не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    ebasos: {
      name: 'Ebasos',
      baseUrl: 'https://mod.ebasos.org',
      sorts: [
        { title: 'Новое', value: 'latest' },
        { title: 'Лучшее', value: 'top' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'HD', slug: 'categories/hd' },
        { title: 'Азиатки', slug: 'categories/aziatki' },
        { title: 'Анал', slug: 'categories/anal' },
        { title: 'Блондинки', slug: 'categories/blondinki' },
        { title: 'Большие сиськи', slug: 'categories/bolshie-siski' },
        { title: 'Большие члены', slug: 'categories/chleny-bolshie' },
        { title: 'Волосатые', slug: 'categories/volosatye' },
        { title: 'Глубокая глотка', slug: 'categories/glubokaya-glotka' },
        { title: 'Групповое', slug: 'categories/gruppovoe' },
        { title: 'Девушка с девушкой', slug: 'categories/lesbos' },
        { title: 'Зрелые', slug: 'categories/zrelye' },
        { title: 'Инцест порно', slug: 'categories/incest-porno' },
        { title: 'Кастинг', slug: 'categories/kasting' },
        { title: 'Кремпай', slug: 'categories/krempay' },
        { title: 'Любительское', slug: 'categories/lyubitelskoe' },
        { title: 'Межрасовое', slug: 'categories/mejrasovoe' },
        { title: 'Минет', slug: 'categories/minet' },
        { title: 'Молодые', slug: 'categories/molodenkie' },
        { title: 'Ретро порно', slug: 'categories/istoricheskoe' },
        { title: 'Русское порно', slug: 'categories/ruporno' },
        { title: 'Толстые', slug: 'categories/tolstye' }
      ],
      buildUrl: function (params) {
        return kvsBuildUrl('https://mod.ebasos.org', params, { top: 'top-rated' });
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            wrapList(kvsItemsList(html, 'https://mod.ebasos.org', '/videos/', 'ebasos'), params, success, error);
          } catch (e) {
            error();
          }
        }, error);
      },
      // Страница видео содержит iframe с embed на pornuxaxa.com, а в нём KVS-плеер с flashvars
      getVideoUrl: function (element, success, error) {
        var finish = function (html, base) {
          var qualityMap = kvsQualities(html, base);
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео Ebasos не найдена');
        };
        fetchText(element.video, function (html) {
          var fr = html.match(/<iframe[^>]+src="([^"]*\/embed\/[^"]*)"/i);
          if (!fr) { finish(html, 'https://mod.ebasos.org'); return; }
          var embed = absUrl(fr[1], 'https://mod.ebasos.org');
          fetchText(embed, function (ehtml) {
            finish(ehtml, embed);
          }, function () {
            error('Ошибка загрузки плеера');
          }, { 'Referer': 'https://mod.ebasos.org/' });
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    xxxperevod: {
      name: 'XXXPerevod',
      baseUrl: 'https://xxxperevod.icu',
      sorts: [
        { title: 'Новое', value: 'latest' },
        { title: 'Популярное', value: 'popular' },
        { title: 'Лучшее', value: 'top' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Домашнее', slug: 'categories/homemade' },
        { title: 'Мастурбация', slug: 'categories/masturbation' },
        { title: 'Минет', slug: 'categories/blowjob' },
        { title: 'Межрасовое', slug: 'categories/interracial' },
        { title: 'Лесбиянки', slug: 'categories/lesbian' },
        { title: 'Азиатки', slug: 'categories/asian' },
        { title: 'Большие члены', slug: 'categories/big-dicks' },
        { title: 'Маленькая грудь', slug: 'categories/small-tits' },
        { title: 'Большие сиськи', slug: 'categories/big-tits' },
        { title: 'HD', slug: 'categories/hd' }
      ],
      buildUrl: function (params) {
        return kvsBuildUrl('https://xxxperevod.icu', params, { popular: 'most-popular', top: 'top-rated', latest: 'latest-updates' });
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            wrapList(kvsItemsList(html, 'https://xxxperevod.icu', '/video/', 'xxxperevod'), params, success, error);
          } catch (e) {
            error();
          }
        }, error);
      },
      getVideoUrl: function (element, success, error) {
        fetchText(element.video, function (html) {
          var qualityMap = kvsQualities(html, 'https://xxxperevod.icu');
          var mainUrl = qualityDefault(qualityMap);
          if (mainUrl) success(mainUrl, qualityMap);
          else error('Ссылка на видео XXXPerevod не найдена');
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    },

    // SxyPrn: список (30 карточек на страницу, смещение в URL), поиск через /<запрос>.html, видео из data-vnfo
    sxyprn: {
      name: 'SxyPrn',
      baseUrl: 'https://sxyprn.com',
      sorts: [
        { title: 'Оргазмик', value: 'orgasm' },
        { title: 'Просматриваемые', value: 'views' },
        { title: 'Просматриваемые за день', value: 'views_day' },
        { title: 'Просматриваемые за месяц', value: 'views_month' },
        { title: 'Просматриваемые за год', value: 'views_year' },
        { title: 'Новое', value: 'latest' }
      ],
      categories: [
        { title: 'Все', slug: '' },
        { title: 'Анал', slug: 'Anal' },
        { title: 'Большие сиськи', slug: 'BigTits' },
        { title: 'Лесбиянки', slug: 'Lesbian' },
        { title: 'Милфы', slug: 'MILF' },
        { title: 'От первого лица', slug: 'POV' },
        { title: 'Молодые', slug: 'Teens' },
        { title: 'Чёрные', slug: 'Black' },
        { title: 'Кастинг', slug: 'Casting' },
        { title: 'Немецкое', slug: 'German' },
        { title: 'Арт-порно', slug: 'ArtPorn' },
        { title: 'Тройничок', slug: 'ThreeSome' },
        { title: 'Двойное проникновение', slug: 'Double' },
        { title: 'Гэнгбэнг', slug: 'GangBang' },
        { title: 'Публично', slug: 'Public' },
        { title: 'Латинки', slug: 'Latina' },
        { title: 'Азиатки', slug: 'Asian' },
        { title: 'Массаж', slug: 'Massage' },
        { title: 'Минет', slug: 'BlowJob' },
        { title: 'Оргия', slug: 'Orgy' },
        { title: 'Соло', slug: 'Solo' },
        { title: 'Куколд', slug: 'Cuckold' },
        { title: 'Групповое', slug: 'Group' },
        { title: 'Свингеры вчетвером', slug: 'FourSome' },
        { title: 'Чулки', slug: 'Stocking' },
        { title: 'Фут-фетиш', slug: 'FootFetish' },
        { title: 'Футджоб', slug: 'FootJob' },
        { title: 'В масле', slug: 'Oiled' },
        { title: 'Зрелые', slug: 'Mature' },
        { title: 'Рыжие', slug: 'RedHead' },
        { title: 'Фистинг', slug: 'Fisting' },
        { title: 'Сквирт', slug: 'Squirt' },
        { title: 'Любительское', slug: 'Amateur' },
        { title: 'Межрасовое', slug: 'Interracial' },
        { title: 'На лицо', slug: 'Facial' },
        { title: 'Ролевые игры', slug: 'RolePlay' },
        { title: 'Кремпай', slug: 'Creampie' },
        { title: 'Индийское', slug: 'Indian' },
        { title: 'Пис', slug: 'Piss' },
        { title: 'Татуировки', slug: 'Tatto' },
        { title: 'Чулки (Stockings)', slug: 'Stockings' },
        { title: 'Глубокая глотка', slug: 'DeepThroat' },
        { title: 'ATM', slug: 'ATM' },
        { title: 'Большие попки', slug: 'BigAss' },
        { title: 'DAP', slug: 'DAP' },
        { title: 'Хардкор', slug: 'Hardcore' },
        { title: 'Бельё', slug: 'Lingerie' },
        { title: 'Старый и молодая', slug: 'OldYoung' },
        { title: 'Блондинки', slug: 'Blonde' }
      ],
      buildUrl: function (params) {
        var base = 'https://sxyprn.com';
        var off = ((parseInt(params.page, 10) || 1) - 1) * 30;
        var sort = params.sort || 'orgasm';
        var sm = sort === 'orgasm' ? 'orgasmic' : (sort === 'latest' ? 'latest' : 'views');
        var tag = params.search ? String(params.search).replace(/^\s+|\s+$/g, '').replace(/\s+/g, '-') : params.cat;
        // у тегов смещение идёт параметром page (шаг 30), как в ссылке сайта /Tag.html?page=0&sm=latest
        if (tag) return base + '/' + encodeURIComponent(tag) + '.html?' + (off ? 'page=' + off + '&' : '') + 'sm=' + sm;
        if (sort === 'orgasm') return base + '/orgasm/' + off;
        if (sort === 'latest') return base + '/blog/all/' + off + '.html';
        var p = sort === 'views_day' ? 'day' : (sort === 'views_month' ? 'month' : (sort === 'views_year' ? 'year' : ''));
        return base + '/popular/top-viewed.html' + (off ? '/' + off : '') + (p ? '?p=' + p : '');
      },
      parseCards: function (html) {
        var base = 'https://sxyprn.com';
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var links = doc.querySelectorAll('a[href*="/post/"]');
        var list = [], seen = {};
        for (var i = 0; i < links.length; i++) {
          var a = links[i];
          var m = /\/post\/([0-9a-f]+)\.html/i.exec(a.getAttribute('href') || '');
          if (!m || seen[m[1]]) continue;
          var img = a.querySelector('img');
          if (!img) continue;
          seen[m[1]] = true;
          var pic = img.getAttribute('data-src') || img.getAttribute('src') || '';
          var title = '';
          var tEl = a.querySelector('.post_el_small_mob_title');
          if (tEl) {
            // внутри <b class="post_b_text_el"> лежат метка NEW и рекламные ссылки на сторонние плееры
            var c = tEl.cloneNode(true);
            var bs = c.querySelectorAll('b');
            for (var j = 0; j < bs.length; j++) bs[j].parentNode.removeChild(bs[j]);
            title = c.textContent || '';
          } else {
            title = a.getAttribute('title') || '';
          }
          title = title.replace(/https?:\/\/\S+/gi, ' ')
            .replace(/(\s*#[^\s#]+)+\s*$/, '')
            .replace(/#/g, '')
            .replace(/\s+/g, ' ')
            .replace(/^[\s\-|:]+|[\s\-|:]+$/g, '')
            .slice(0, 200);
          list.push({
            name: title || 'Видео',
            picture: absUrl(pic, base),
            video: base + '/post/' + m[1] + '.html',
            time: '',
            needParse: true,
            source: 'sxyprn',
            bookmark: {}
          });
        }
        return list;
      },
      loadList: function (params, success, error) {
        fetchText(this.buildUrl(params), function (html) {
          try {
            // поиск сайта листается так же, как теги (?page=смещение), поэтому не передаём search в wrapList: он ставит total_pages = 1
            wrapList(Sources.sxyprn.parseCards(html), { page: params.page }, success, error);
          } catch (e) {
            error();
          }
        }, error);
      },
      // Ссылка на видео в странице лежит в data-vnfo, а плеер сайта (main2.js, getvsrc) перед использованием её пересчитывает:
      // /cdn/ -> /cdn8/<base64(сумма6-хост-сумма7)>/, а сегмент [5] (время) уменьшается на сумму цифр сегментов [6] и [7].
      // Дальше сайт отвечает 302 на CDN trafficdeposit.com, плеер идёт по редиректу сам
      getVideoUrl: function (element, success, error) {
        var base = 'https://sxyprn.com';
        var digits = function (s) {
          var d = String(s).replace(/[^0-9]/g, ''), n = 0;
          for (var i = 0; i < d.length; i++) n += parseInt(d.charAt(i), 10);
          return n;
        };
        var idm = /\/post\/([0-9a-f]+)\.html/i.exec(element.video || '');
        fetchText(element.video, function (html) {
          var m = /data-vnfo='([^']*)'/.exec(html) || /data-vnfo="([^"]*)"/.exec(html);
          var info = null;
          if (m) {
            try { info = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&')); } catch (e) { }
          }
          var src = '';
          if (info) {
            src = (idm && info[idm[1]]) || info[Object.keys(info)[0]] || '';
          }
          if (!src) { error('Видео размещено на стороннем плеере, на самом сайте файла нет'); return; }
          var t = String(src).split('/');
          if (t.length < 8) { error('Ссылка на видео SxyPrn в неожиданном формате'); return; }
          var s6 = digits(t[6]), s7 = digits(t[7]);
          var tok = btoa(s6 + '-sxyprn.com-' + s7).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '.');
          t[1] += '8/' + tok;
          t[5] = String((parseInt(t[5], 10) || 0) - (s6 + s7));
          success(base + t.join('/'), {}, { headers: { 'Referer': element.video } });
        }, function () {
          error('Ошибка загрузки страницы');
        });
      }
    }
  };

  // ============================================
  // API ПРОСЛОЙКА
  // ============================================

  // Ко всем источникам подмешиваем видео-превью, найденное в HTML карточек
  Object.keys(Sources).forEach(function (key) {
    var src = Sources[key];
    if (!src || typeof src.loadList !== 'function' || src._previewWrapped) return;
    var orig = src.loadList;
    src._previewWrapped = true;
    src.loadList = function (params, success, error) {
      return orig.call(this, params, function (json) {
        try { if (json && json.results) enrichPreviews(json.results); } catch (e) { }
        success(json);
      }, error);
    };
  });

  // ===== Полные списки категорий =====
  // В источниках зашито лишь по 5-17 категорий. Здесь подгружаем полный список со страницы категорий сайта.
  // Формат ссылок определяется автоматически: ищем на странице ссылки на уже известные категории,
  // берём их префикс и забираем все ссылки такого же вида. Результат кэшируется на 7 дней.
  // Если что-то не вышло - остаётся зашитый список.
  var CATS_TTL = 7 * 24 * 3600 * 1000;
  var CATS_BAD = /^(login|signin|signup|register|contact|contacts|dmca|2257|terms|privacy|tags|tag|categories|category|cats|pornstars|pornstar|models|channels|channel|videos|video|search|new|newest|popular|top|best|latest|live|premium|about|help|blog|sitemap|support|faq|upload|community|favorites|history|gay|trans|shemale|hd|vr|photos|gifs|playlists|users|user|members|studios|home|index|cams|games|dating|ru|en|de|fr|es|it|pt|nl|pl|jp)$/i;

  var CatsConfig = {
    eporner: { pages: ['https://www.eporner.com/cats/'] },
    xvideos: { pages: ['https://www.xvideos.com/', 'https://www.xvideos.com/tags'] },
    redtube: { pages: ['https://www.redtube.com/categories'] },
    youporn: { pages: ['https://www.youporn.com/categories/'] },
    xgroovy: { pages: ['https://xgroovy.com/categories/'] },
    porntrex: { pages: ['https://www.porntrex.com/categories/'] },
    xxxi: { pages: ['https://xxxi.porn/categories/'] },
    porno365: { pages: ['http://7porno365.fun/categories/', 'http://7porno365.fun/'] },
    rusuchka: { pages: ['https://rusuchka.com/kategorii/', 'https://rusuchka.com/'] },
    porno666: { pages: ['https://porno666.link/categories/'] },
    tnaflix: { pages: ['https://www.tnaflix.com/categories', 'https://www.tnaflix.com/'] },
    pornone: { pages: ['https://pornone.com/categories/', 'https://pornone.com/'] },
    rule34video: { pages: ['https://rule34video.com/categories/'] },
    rule34gen: { pages: ['https://rule34gen.com/categories/'] },
    wowxxx: { pages: ['https://www.wowxxx.to/categories/'] },
    rusoska: { pages: ['https://m.rusoska.live/categories/'] },
    ebasos: { pages: ['https://mod.ebasos.org/categories/'] },
    xxxperevod: { pages: ['https://xxxperevod.icu/categories/'] },
    spankbang: { pages: ['https://spankbang.party/categories', 'https://spankbang.party/'] },
    youjizz: {
      pages: ['https://www.youjizz.com/categories.html', 'https://www.youjizz.com/categories/', 'https://www.youjizz.com/'],
      seg: function (s) { return s.replace(/-1\.html$/, ''); }
    }
  };

  function catPath(href) {
    if (!href) return '';
    href = String(href).replace(/[#?].*$/, '').replace(/^(https?:)?\/\/[^\/]+/i, '');
    return href.charAt(0) === '/' ? href : '';
  }

  function parseCategories(html, src, cfg) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var anchors = doc.querySelectorAll('a[href]');
    var norm = cfg.seg || function (s) { return s; };
    var known = (src.categories || []).filter(function (c) { return c.slug; }).map(function (c) {
      var clean = c.slug.replace(/\/+$/, '');
      var i = clean.lastIndexOf('/');
      return { last: clean.slice(i + 1), pre: clean.slice(0, i + 1), trail: /\/$/.test(c.slug) ? '/' : '' };
    });

    var items = [];
    for (var i = 0; i < anchors.length; i++) {
      var p = catPath(anchors[i].getAttribute('href'));
      if (!p) continue;
      var segs = p.replace(/\/+$/, '').split('/');
      var last = norm(segs[segs.length - 1] || '');
      if (!last) continue;
      var aPre = segs.slice(0, segs.length - 1).join('/') + '/';
      items.push({ a: anchors[i], last: last, aPre: aPre });
    }

    // калибровка: какой префикс у ссылок на уже известные категории
    var votes = {};
    items.forEach(function (it) {
      for (var k = 0; k < known.length; k++) {
        if (known[k].last.toLowerCase() === it.last.toLowerCase()) {
          var key = it.aPre + '|' + known[k].pre + '|' + known[k].trail;
          votes[key] = (votes[key] || 0) + 1;
          break;
        }
      }
    });
    var bestKey = '', bestN = 0;
    Object.keys(votes).forEach(function (k) { if (votes[k] > bestN) { bestN = votes[k]; bestKey = k; } });
    if (!bestKey || bestN < 2) return [];
    var parts = bestKey.split('|');
    var aPre = parts[0], slugPre = parts[1], trail = parts[2];
    if (aPre === '/' && bestN < 3) return [];

    var out = [], seen = {};
    items.forEach(function (it) {
      if (it.aPre !== aPre) return;
      if (aPre === '/' && CATS_BAD.test(it.last)) return;
      if (!/^[a-z0-9][a-z0-9_\-+.%]*$/i.test(it.last)) return;
      var slug = slugPre + it.last + trail;
      if (seen[slug]) return;
      var a = it.a;
      var nameEl = a.querySelector('[itemprop="name"], .name, .title, .t, h2, h3, span');
      var raw = (a.getAttribute('title') || (nameEl && nameEl.textContent) || a.textContent || '');
      var title = String(raw).split('\n').map(function (x) { return x.replace(/[\s ]+/g, ' ').trim(); })
        .filter(Boolean)[0] || '';
      var img = a.querySelector('img');
      if (!title && img) title = (img.getAttribute('alt') || '').trim();
      title = title.replace(/\s+[\d.,]+\s*[KkMm]?\+?\s*(videos?|видео|клипов)?$/i, '').trim();
      if (!title || title.length > 40) return;
      if (title === title.toLowerCase()) title = title.replace(/(^|[\s\-])([a-zа-яё])/g, function (m, a, b) { return a + b.toUpperCase(); });
      seen[slug] = true;
      out.push({ title: title, slug: slug });
    });
    return out;
  }

  function applyCategories(src, list) {
    var all = (src.categories || []).filter(function (c) { return !c.slug; });
    if (!all.length) all = [{ title: 'Все', slug: '' }];
    list.sort(function (a, b) { return a.title.toLowerCase() < b.title.toLowerCase() ? -1 : (a.title.toLowerCase() > b.title.toLowerCase() ? 1 : 0); });
    src.categories = all.concat(list.slice(0, 300));
  }

  function loadCategories(key) {
    var src = Sources[key], cfg = CatsConfig[key];
    if (!src || !cfg || src._catsBusy) return;
    var cacheKey = 'pisi_cats_' + key;
    var cached = Lampa.Storage.get(cacheKey, null);
    if (cached && cached.list && cached.list.length && !src._catsFromCache) {
      applyCategories(src, cached.list.slice());
      src._catsFromCache = true;
    }
    if (cached && cached.t && Date.now() - cached.t < CATS_TTL && cached.list && cached.list.length) return;

    src._catsBusy = true;
    var baseCount = (src.categories || []).length;
    var pages = cfg.pages.slice();
    var next = function () {
      if (!pages.length) { src._catsBusy = false; return; }
      var url = pages.shift();
      fetchText(url, function (html) {
        // не вытесняем из журнала HTML списков (нужен для превью)
        for (var h = htmlLog.length - 1; h >= 0; h--) if (htmlLog[h].url === url) htmlLog.splice(h, 1);
        var list = [];
        try { list = parseCategories(html, src, cfg); } catch (e) { }
        if (list.length > 5 && list.length + 1 > baseCount) {
          applyCategories(src, list);
          try { Lampa.Storage.set(cacheKey, { t: Date.now(), list: list.slice(0, 300) }); } catch (e) { }
          src._catsBusy = false;
        } else next();
      }, function () { next(); });
    };
    next();
  }

  Object.keys(CatsConfig).forEach(function (key) {
    var src = Sources[key];
    if (!src || typeof src.loadList !== 'function' || src._catsWrapped) return;
    src._catsWrapped = true;
    var orig = src.loadList;
    src.loadList = function (params, success, error) {
      try { loadCategories(key); } catch (e) { }
      return orig.call(this, params, success, error);
    };
    try {
      var c = Lampa.Storage.get('pisi_cats_' + key, null);
      if (c && c.list && c.list.length) { applyCategories(src, c.list.slice()); src._catsFromCache = true; }
    } catch (e) { }
  });

  var DefaultSourceIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"/></svg>';
  var SourceIcons = {
    all: '<svg style="width:1.65em;height:1.65em;display:block;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    bookmarks: '<svg style="width:1.65em;height:1.65em;display:block;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    history: '<svg style="width:1.65em;height:1.65em;display:block;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    eporner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M8 9h5M8 12h4M8 15h5M8 9v6"/><polygon points="15.5 9.5 19 12 15.5 14.5" fill="currentColor" stroke="none"/></svg>',
    eporner_gay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="5"/><path d="M13.5 10.5L19 5M15 5h4v4"/></svg>',
    xvideos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6.5 8.5l4 7M10.5 8.5l-4 7M13 8.5l2.5 7 2.5-7"/></svg>',
    xvideos_gay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="14.5" r="4.5"/><path d="M12.7 11.3L18 6M14 6h4v4"/><path d="M6 7l3 3M9 7l-3 3"/></svg>',
    redtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15" fill="currentColor" stroke="none"/></svg>',
    youporn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-9.5A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 7 3c0 5-7 9.5-7 9.5z"/><polygon points="10.5 10 14.5 12 10.5 14" fill="currentColor" stroke="none"/></svg>',
    pornhub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
    xgroovy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 9l4 6M12 9l-4 6"/><path d="M15 9.5h2.5v5H15"/></svg>',
    porntrex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l2-9 6 4 6-4 2 9H4z"/><circle cx="12" cy="5" r="1.3" fill="currentColor"/></svg>',
    chaturbate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M7.5 16.5a6.5 6.5 0 0 1 0-9M16.5 7.5a6.5 6.5 0 0 1 0 9M4.5 19.5a10.5 10.5 0 0 1 0-15M19.5 4.5a10.5 10.5 0 0 1 0 15"/></svg>',
    bongacams: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 7v10h3.5a2.5 2.5 0 0 0 0-5H9m3.5 0a2.5 2.5 0 0 0 0-5H9"/></svg>',
    cam4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="M16 10l6-3v10l-6-3z"/><circle cx="9" cy="12" r="2.5"/></svg>',
    xxxi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9.5l3 5M9 9.5l-3 5M11.5 9.5l3 5M14.5 9.5l-3 5M17.5 9.5v5"/></svg>',
    porno365: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/><polygon points="10.5 12 15 14.5 10.5 17" fill="currentColor" stroke="none"/></svg>',
    rusuchka: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 3.5 5 6 5 10a5 5 0 0 1-10 0c0-2.5 1.2-4.8 3-6.5.3 1.8 1.5 2.5 2 2.5 0-2-.5-4 0-6z"/></svg>',
    porno666: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><path d="M7 7L5 3l4 2M17 7l2-4-4 2"/><polygon points="10.5 10.5 15 13 10.5 15.5" fill="currentColor" stroke="none"/></svg>',
    tnaflix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 4v16M18 4v16M2 9h4M18 9h4M2 15h4M18 15h4"/><polygon points="10 9.5 15 12 10 14.5" fill="currentColor" stroke="none"/></svg>',
    pornone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10.5 8.5l2-1v9"/></svg>',
    ebalovo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M15 8.5H9.5v7H15M9.5 12H14"/></svg>',
    strip2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 21 12 12 21 3 12 12 3"/><polygon points="10.5 9.5 15.5 12 10.5 14.5" fill="currentColor" stroke="none"/></svg>',
    rule34video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M7 12h4M9 10v4"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="17.5" cy="13" r="1" fill="currentColor"/></svg>',
    rule34gen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>'
  };

  // Кеш иконок сайтов: превращаем favicon в data: URI и держим в хранилище, чтобы в меню они не подгружались каждый раз
  var ICON_TTL = 30 * 24 * 3600 * 1000;
  var iconCache = null;

  function iconDomain(src) {
    return src && src.baseUrl ? src.baseUrl.replace(/^https?:\/\//, '').split('/')[0] : '';
  }

  function iconUrl(domain) {
    return 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=64';
  }

  function iconStore() {
    if (!iconCache) {
      try { iconCache = Lampa.Storage.get('pisi_icon_cache', {}); } catch (e) { iconCache = {}; }
      if (!iconCache || typeof iconCache !== 'object' || Array.isArray(iconCache)) iconCache = {};
    }
    return iconCache;
  }

  function cachedIcon(domain) {
    var e = iconStore()[domain];
    return e && e.u ? e.u : '';
  }

  function warmIcons() {
    var store = iconStore(), now = Date.now(), todo = [], seen = {}, i = 0, dirty = false;
    Object.keys(Sources).forEach(function (k) {
      if (Sources[k] && Sources[k].iconHtml) return;
      var d = iconDomain(Sources[k]);
      if (!d || seen[d]) return;
      seen[d] = true;
      var e = store[d];
      if (!e || !e.u || now - (e.t || 0) > ICON_TTL) todo.push(d);
    });
    if (!todo.length) return;

    function save() {
      dirty = false;
      try { Lampa.Storage.set('pisi_icon_cache', store); } catch (e) { }
    }

    function next() {
      if (i >= todo.length) { if (dirty) save(); return; }
      var d = todo[i++], img = new Image(), done = false, t = null;
      function fin() {
        if (done) return;
        done = true;
        clearTimeout(t);
        img.onload = img.onerror = null;
        if (dirty && i % 6 === 0) save();
        setTimeout(next, 200);
      }
      t = setTimeout(fin, 8000);
      img.onload = function () {
        try {
          var w = img.naturalWidth || 0, h = img.naturalHeight || 0;
          if (w && h) {
            var c = document.createElement('canvas');
            c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0);
            store[d] = { u: c.toDataURL('image/png'), t: Date.now() };
            dirty = true;
          }
        } catch (e) { }
        fin();
      };
      img.onerror = fin;
      img.crossOrigin = 'anonymous';
      img.src = iconUrl(d);
    }
    next();
  }

  function getSourceIcon(key) {
    if (SourceIcons[key] && (key === 'all' || key === 'bookmarks' || key === 'history')) {
      return SourceIcons[key];
    }
    var src = Sources[key];
    // своя иконка источника (например эмодзи сайта), если фавикон сервиса Google для домена не подходит
    if (src && src.iconHtml) return src.iconHtml;
    if (src && src.baseUrl) {
      var domain = src.baseUrl.replace(/^https?:\/\//, '').split('/')[0];
      return '<img src="' + (cachedIcon(domain) || iconUrl(domain)) + '" style="width:1.65em;height:1.65em;display:block;object-fit:contain;border-radius:0.25em;" alt="">';
    }
    return SourceIcons[key] || DefaultSourceIcon;
  }

  function getSourcesConfig() {
    var saved = Lampa.Storage.get('pisi_sources_config', []);
    var allKeys = Object.keys(Sources);
    var config = [];
    var used = {};

    if (Array.isArray(saved)) {
      saved.forEach(function (item) {
        if (item && item.key && Sources[item.key] && !used[item.key]) {
          used[item.key] = true;
          config.push({
            key: item.key,
            enabled: item.enabled !== false,
            auto: item.auto === true,
            forced: item.forced === true,
            why: item.why || ''
          });
        }
      });
    }

    allKeys.forEach(function (key, idx) {
      if (!used[key]) {
        used[key] = true;
        var item = {
          key: key,
          enabled: Lampa.Storage.field('pisi_src_' + key) !== false
        };
        // новый источник встаёт на своё место из списка по умолчанию (после ближайшего предыдущего), а не в конец
        var at = -1;
        if (Array.isArray(saved) && saved.length) {
          for (var p = idx - 1; p >= 0 && at < 0; p--) {
            for (var q = 0; q < config.length; q++) { if (config[q].key === allKeys[p]) { at = q + 1; break; } }
          }
        }
        if (at >= 0) config.splice(at, 0, item); else config.push(item);
      }
    });

    return config;
  }

  function saveSourcesConfig(config) {
    Lampa.Storage.set('pisi_sources_config', config);
  }

  // ============================================
  // АВТОПРОВЕРКА ИСТОЧНИКОВ
  // ============================================
  // Источник отключается, только если провал явный и повторный:
  //  1) список видео не отдался (ошибка/пусто/таймаут) 2 раза подряд, либо
  //  2) на всех пробных видео (минимум 2) getVideoUrl упал или CDN явно отказал (403/404/410).
  // «Не знаю» (таймаут проверки видео, сбой без кода ответа, blob:, ссылки с заголовками) источник не трогает.
  // Если упали ВСЕ источники (нет сети, VPN, DNS) - ничего не отключаем.
  // Отключённый автоматом помечен auto:true: при следующей проверке сам включится обратно, если заработал.
  // Включённый вручную (forced:true) автопроверка больше не трогает.
  var AutoCheck = (function () {
    var TTL = 6 * 3600 * 1000;
    var LIST_TRIES = 2;
    var LIST_GUARD = 130000;
    var VIDEO_GUARD = 60000;
    var RETRY_DELAY = 5000;
    var VIDEO_GAP = 1500;
    var CONCURRENCY = 3;
    var running = false;

    function enabled() {
      return Lampa.Storage.get('pisi_autocheck', true) !== false;
    }

    function offline() {
      return typeof navigator !== 'undefined' && navigator.onLine === false;
    }

    function guard(ms, start, done) {
      var fin = false, t = null;
      function end(r) {
        if (fin) return;
        fin = true;
        clearTimeout(t);
        done(r);
      }
      t = setTimeout(function () { end({ ok: false, timeout: true }); }, ms);
      try { start(end); } catch (e) { end({ ok: false }); }
    }

    function loadFirstPage(src, left, cb) {
      guard(LIST_GUARD, function (end) {
        src.loadList({ page: 1, search: '' }, function (json) {
          var r = json && json.results;
          end(r && r.length ? { ok: true, results: r } : { ok: false });
        }, function () { end({ ok: false }); });
      }, function (res) {
        if (res.ok || left <= 1) { cb(res); return; }
        setTimeout(function () { loadFirstPage(src, left - 1, cb); }, RETRY_DELAY);
      });
    }

    function pickSamples(list) {
      var out = [], i;
      for (i = 0; i < list.length && out.length < 3; i += 2) if (list[i]) out.push(list[i]);
      if (out.length < 2 && list[1]) out.push(list[1]);
      return out;
    }

    // тот же выбор ссылки, что в play(): MP4 приоритетнее HLS
    function pickUrl(url, qmap) {
      if (preferMp4() && qmap && Object.keys(qmap).length) {
        var mp4 = {}, has = false;
        for (var k in qmap) {
          if (!/\.m3u8/i.test(String(qmap[k]))) { mp4[k] = qmap[k]; has = true; }
        }
        if (has) return qualityDefault(mp4) || url;
      }
      return url;
    }

    // 'ok' | 'bad' | 'skip' (не удалось определить)
    function checkOne(src, el, cb) {
      var settled = false, t = null;
      function fin(r) {
        if (settled) return;
        settled = true;
        clearTimeout(t);
        cb(r);
      }
      t = setTimeout(function () { fin('skip'); }, VIDEO_GUARD);

      function verify(url, qmap, extra) {
        if (!url) { fin('bad'); return; }
        url = pickUrl(String(url), qmap);
        if (!/^https?:\/\//i.test(url)) { fin('ok'); return; }
        if (extra && (extra.inner || extra.headers)) { fin('ok'); return; }
        var done = function (alive) { fin(alive ? 'ok' : 'bad'); };
        if (/\.m3u8/i.test(url)) probeHls(url, done);
        else probeMedia(url, done);
      }

      try {
        if (el.needParse && src.getVideoUrl) {
          src.getVideoUrl(el, verify, function () { fin('bad'); });
        } else if (el.qualitys) {
          verify(qualityDefault(el.qualitys), el.qualitys);
        } else {
          verify(el.video, {});
        }
      } catch (e) { fin('skip'); }
    }

    // 'bad' только если плохи все пробные видео и их >= 2
    function checkVideos(src, results, done) {
      var samples = pickSamples(results), bad = 0, i = 0;
      function next() {
        if (i >= samples.length) { done(bad >= 2 && bad === samples.length ? 'bad' : 'ok'); return; }
        checkOne(src, samples[i++], function (r) {
          if (r !== 'bad') { done('ok'); return; }
          bad++;
          setTimeout(next, VIDEO_GAP);
        });
      }
      next();
    }

    function checkSource(key, cb) {
      var src = Sources[key];
      if (!src || !src.loadList) { cb({ key: key, ok: true }); return; }
      loadFirstPage(src, LIST_TRIES, function (res) {
        if (!res.ok) { cb({ key: key, ok: false, why: 'list' }); return; }
        checkVideos(src, res.results, function (verdict) {
          cb(verdict === 'bad' ? { key: key, ok: false, why: 'cdn' } : { key: key, ok: true });
        });
      });
    }

    // источники одного сайта (eporner/eporner_gay и т.п.) идут по очереди, чтобы не ловить лимиты
    function hostOf(key) {
      var m = /^https?:\/\/([^\/]+)/i.exec(String((Sources[key] && Sources[key].baseUrl) || ''));
      return m ? m[1].replace(/^www\./, '') : key;
    }

    function pool(tasks, limit, worker, done) {
      var i = 0, active = 0, finished = 0, total = tasks.length;
      if (!total) { done(); return; }
      function next() {
        while (active < limit && i < total) {
          (function (t) {
            active++;
            worker(t, function () {
              active--;
              finished++;
              if (finished === total) done(); else next();
            });
          })(tasks[i++]);
        }
      }
      next();
    }

    function names(keys) {
      return keys.map(function (k) { return Sources[k] ? Sources[k].name : k; });
    }

    function apply(keys, results, manual) {
      var failed = [], alive = [];
      keys.forEach(function (k) {
        if (!results[k]) return;
        if (results[k].ok) alive.push(k); else failed.push(k);
      });

      var outage = offline() || (keys.length >= 3 && failed.length === keys.length);
      var cfg = getSourcesConfig(), off = [], on = [];

      cfg.forEach(function (it) {
        var r = results[it.key];
        if (!r || it.forced) return;
        if (!r.ok && it.enabled && !outage) {
          it.enabled = false; it.auto = true; it.why = r.why || 'list';
          off.push(it.key);
        } else if (r.ok && !it.enabled && it.auto) {
          it.enabled = true; it.auto = false; it.why = '';
          on.push(it.key);
        }
      });

      if (off.length || on.length) saveSourcesConfig(cfg);
      if (!outage) Lampa.Storage.set('pisi_autocheck_ts', Date.now());

      if (outage) {
        if (manual) Lampa.Noty.show('Проверка прервана: похоже, нет сети или не работает ничего. Источники не тронуты');
        return;
      }
      if (off.length) {
        Lampa.Noty.show('Автопроверка: отключено ' + names(off).join(', ') + '. Вернуть: Настройки - Редактировать источники');
      } else if (manual) {
        var still = failed.filter(function (k) { return off.indexOf(k) < 0; });
        Lampa.Noty.show(still.length
          ? 'Проверка завершена. Не отвечают (уже отключены): ' + names(still).join(', ')
          : 'Проверка завершена: все источники работают');
      }
      if (on.length) Lampa.Noty.show('Автопроверка: снова работают ' + names(on).join(', ') + ', включены обратно');
    }

    function run(opts) {
      opts = opts || {};
      if (running) {
        if (opts.manual) Lampa.Noty.show('Проверка источников уже идёт');
        return;
      }
      if (offline()) {
        if (opts.manual) Lampa.Noty.show('Нет сети: проверка отложена');
        return;
      }

      var keys = [];
      getSourcesConfig().forEach(function (it) {
        if (it.forced) return;
        if (it.enabled || it.auto) keys.push(it.key);
      });
      if (!keys.length) return;

      running = true;
      if (opts.manual) Lampa.Noty.show('Проверяю источники: ' + keys.length + '. Это займёт до пары минут');

      var groups = {}, order = [], results = {};
      keys.forEach(function (k) {
        var h = hostOf(k);
        if (!groups[h]) { groups[h] = []; order.push(h); }
        groups[h].push(k);
      });

      pool(order, CONCURRENCY, function (h, next) {
        var list = groups[h], i = 0;
        (function one() {
          if (i >= list.length) { next(); return; }
          checkSource(list[i++], function (r) {
            results[r.key] = r;
            setTimeout(one, VIDEO_GAP);
          });
        })();
      }, function () {
        running = false;
        try { apply(keys, results, opts.manual); } catch (e) { }
      });
    }

    function schedule() {
      if (!enabled()) return;
      var last = parseInt(Lampa.Storage.get('pisi_autocheck_ts', 0), 10) || 0;
      if (Date.now() - last < TTL) return;
      setTimeout(function () { if (enabled()) run({}); }, 15000);
    }

    return { run: run, schedule: schedule, enabled: enabled };
  })();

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

      var favs = [{
        title: 'Закладки',
        sourceKey: 'bookmarks',
        playlist_url: 'bookmarks',
        icon: getSourceIcon('bookmarks'),
        template: 'selectbox_icon'
      }, {
        title: 'История',
        sourceKey: 'history',
        playlist_url: 'history',
        icon: getSourceIcon('history'),
        template: 'selectbox_icon'
      }];
      // настройка «Закладки и история в начале списка»: по умолчанию они в конце
      if (Lampa.Storage.get('pisi_favs_first', false) === true) list = favs.concat(list);
      else list = list.concat(favs);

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
                plat: currentParams.plat || '',
                search: currentParams.search || '',
                title: src.name + ' - ' + s.title
              }
            };
          })
        });
      }

      // «Платформа» и «Категории» - независимые фильтры, выбор одного сохраняется при смене другого
      var catTitle = function (catSlug, platSlug) {
        var parts = [];
        (src.categories || []).forEach(function (c) { if (catSlug && c.slug === catSlug) parts.push(c.title); });
        (function walk(list) {
          (list || []).forEach(function (c) {
            if (c.items) walk(c.items);
            else if (catSlug && c.slug === catSlug) parts.push(c.title);
          });
        })(src.catGroups);
        (src.platforms || []).forEach(function (c) { if (platSlug && c.slug === platSlug) parts.push(c.title); });
        return src.name + (parts.length ? ' - ' + parts.join(' + ') : '');
      };

      if (src.platforms && src.platforms.length) {
        menu.push({
          title: src.platformsTitle || 'Платформа',
          submenu: src.platforms.map(function (c) {
            return {
              title: c.title,
              selected: (currentParams.plat || '') === c.slug,
              params: {
                sourceKey: sourceKey,
                cat: currentParams.cat || '',
                plat: c.slug,
                sort: currentParams.sort || '',
                search: '',
                title: catTitle(currentParams.cat, c.slug)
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
                plat: currentParams.plat || '',
                sort: currentParams.sort || '',
                search: '',
                title: src.platforms ? catTitle(c.slug, currentParams.plat) : src.name + (c.slug ? ' - ' + c.title : '')
              }
            };
          })
        });
      }

      // Группы категорий (например «Фетиши и кинки») - отдельные кнопки, внутри могут быть подгруппы
      if (src.catGroups && src.catGroups.length) {
        // Разделы (группы) помечены стрелкой › и подписью, чтобы было видно: это не конечная категория, а список подкатегорий.
        // crumb - путь «Категории › Раздел › Подраздел» для заголовка списка внутри
        var build = function (list, path) {
          return list.map(function (c) {
            if (c.items) {
              var crumb = path + ' › ' + c.title;
              return {
                title: c.title + ' ›',
                subtitle: 'Раздел категорий · ' + countLeaves(c.items),
                crumb: crumb,
                submenu: build(c.items, crumb)
              };
            }
            return {
              title: c.title,
              selected: currentParams.cat === c.slug,
              params: {
                sourceKey: sourceKey,
                cat: c.slug,
                plat: currentParams.plat || '',
                sort: currentParams.sort || '',
                search: '',
                title: catTitle(c.slug, currentParams.plat)
              }
            };
          });
        };
        var countLeaves = function (items) {
          var n = 0;
          items.forEach(function (c) { n += c.items ? countLeaves(c.items) : 1; });
          return n;
        };
        src.catGroups.forEach(function (g) {
          var crumb = 'Категории › ' + g.title;
          menu.push({
            title: g.title + ' ›',
            subtitle: 'Раздел категорий · ' + countLeaves(g.items),
            crumb: crumb,
            submenu: build(g.items, crumb)
          });
        });
      }

      return menu;
    };

    this.view = function (params, success, error) {
      var key = params.sourceKey || params.url;

      if (key === 'bookmarks') {
        var bookmarks = Lampa.Storage.get('pisi_bookmarks_list', []);
        var bmResults = Utils.bookmarksView(bookmarks, params.folder);
        Utils.fixCards(bmResults);
        success({
          results: Utils.fixList(bmResults),
          collection: true,
          total_pages: 1,
          pisi_empty: !bookmarks.length,
          pisi_folder_view: !!params.folder
        });
        return;
      }

      if (key === 'history') {
        var history = Lampa.Storage.get('pisi_history_list', []);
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
        try { json.menu = _this.buildFilterMenu(key, params); } catch (e) { json.menu = []; try { console.error('pisi menu', e); } catch (x) { } }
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
      var bookmarks = Lampa.Storage.get('pisi_bookmarks_list', []);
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
        purgeFromFolders(element);
      }
      Lampa.Storage.set('pisi_bookmarks_list', bookmarks);
      if (call) call(true);
    };

    this.history = function (element, call) {
      var history = Lampa.Storage.get('pisi_history_list', []);
      history = history.filter(function (h) {
        return h.video !== element.video;
      });
      Lampa.Storage.set('pisi_history_list', history);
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
        component: 'pisi_view_' + Defined.use_api,
        page: 2
      });
    };

    comp.onAppend = function (line) {
      line.onAppend = function (card) {
        attachImageRetry(card, card.data);
        Utils.bindPreview(card, card.data);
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
        Utils.applyGrid(comp.render().find('.category-full'));

        if (object.sourceKey === 'bookmarks') {
          if (data.pisi_empty) Lampa.Noty.show('Удерживайте ОК на видео для добавления в закладки или в папку.', { time: 8000 });
          else if (data.pisi_folder_view && !data.results.length) Lampa.Noty.show('Папка пуста. Удерживайте ОК на видео в закладках и отметьте эту папку.', { time: 8000 });
        }
      }, this.empty.bind(this));
    };

    // Пустой результат/ошибка: показываем «Здесь пусто», но фильтр (поиск, категории, сортировка) остаётся доступным
    comp.empty = function (er) {
      var _this = this;
      try { menuItems = Api.buildFilterMenu(object.sourceKey || object.url, object); } catch (e) { menuItems = []; }
      var descr = typeof er === 'string' ? er : (object.search
        ? 'Ничего не найдено по запросу «' + object.search + '»'
        : Lampa.Lang.translate('empty_text_two'));
      if (menuItems && menuItems.length) descr += '\nНажмите вправо - поиск и фильтры';
      var empty = new Lampa.Empty({ descr: descr });
      Lampa.Activity.all().forEach(function (active) {
        if (_this.activity === active.activity) {
          active.activity.render().find('.activity__body > div')[0].appendChild(empty.render(true));
        }
      });
      this.start = function () {
        Lampa.Controller.add('content', {
          invisible: true,
          toggle: function () { Lampa.Controller.clear(); },
          left: function () { Lampa.Controller.toggle('menu'); },
          right: function () { comp.filter(); },
          enter: function () { comp.filter(); },
          up: function () { Lampa.Controller.toggle('head'); },
          back: function () { Lampa.Activity.backward(); }
        });
        Lampa.Controller.toggle('content');
      };
      this.activity.loader(false);
      this.activity.toggle();
    };

    comp.nextPageReuest = function (obj, resolve, reject) {
      Api.view(obj, resolve.bind(this), reject.bind(this));
    };

    comp.cardRender = function (obj, element, card) {
      if (element && (element.pisi_folder || element.pisi_folder_new)) {
        if (String(element.picture || '').indexOf('data:') !== 0) attachImageRetry(card, element);
        Utils.folderCardRender(card, element);
        return;
      }
      attachImageRetry(card, element);
      if (object.sourceKey === 'bookmarks' || object.sourceKey === 'history') addSourceBadge(card, element);
      if (object.sourceKey === 'bookmarks') trackRoom(card, element);
      card.onMenu = function (target, card_data) {
        return Utils.menu(target, card_data, object.sourceKey === 'bookmarks' ? Utils.refreshBookmarks : null);
      };

      card.onEnter = function () {
        Utils.hidePreview();
        if (element && element.pisi_model) {
          Lampa.Activity.push({
            title: (Sources[element.source] ? Sources[element.source].name : '') + ' - ' + element.name,
            url: element.source,
            sourceKey: element.source,
            cat: 'model/' + element.pisi_model,
            plat: '',
            sort: '',
            search: '',
            component: 'pisi_view_' + Defined.use_api,
            page: 1
          });
          return;
        }
        if (object.sourceKey === 'bookmarks' && roomKnownOffline(element)) {
          Lampa.Noty.show('Комната оффлайн или в привате');
          return;
        }
        Utils.play(element);
      };

      Utils.bindPreview(card, element);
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
              value: object.search || Lampa.Storage.get('pisi_last_search', '') || '',
              free: true,
              nosave: true
            }, function (value) {
              $('body').removeClass('ambience--enable');
              Lampa.Controller.toggle('content');

              if (value) {
                Lampa.Storage.set('pisi_last_search', value);
                Lampa.Activity.push({
                  url: searchItem.sourceKey,
                  sourceKey: searchItem.sourceKey,
                  search: value,
                  plat: object.plat || '',
                  title: Sources[searchItem.sourceKey].name + ' - ' + value,
                  component: 'pisi_view_' + Defined.use_api,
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
            var showSub = function (title, list, back) {
              Lampa.Select.show({
                title: title,
                items: list,
                onBack: back,
                onSelect: function (b) {
                  if (b.submenu) {
                    showSub(b.crumb || b.title, b.submenu, function () { showSub(title, list, back); });
                    return;
                  }
                  var p = b.params;
                  Lampa.Activity.push({
                    title: p.title,
                    url: p.sourceKey,
                    sourceKey: p.sourceKey,
                    cat: p.cat,
                    plat: p.plat,
                    sort: p.sort,
                    search: p.search,
                    component: 'pisi_view_' + Defined.use_api,
                    page: 1
                  });
                }
              });
            };
            showSub(a.crumb || a.title, a.submenu, function () { comp.filter(); });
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
    title: 'Клубничка 18+',
    search: function (params, oncomplite) {
      if (Lampa.Storage.get('pisi_parental_enabled', false) === true && !parentalUnlocked) {
        oncomplite([]);
        return;
      }
      Api.search(params, function (items) {
        decorateSearchItems(items);
        oncomplite(items);
      }, function () {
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
        component: 'pisi_view_' + Defined.use_api,
        page: 2
      });
    },
    onSelect: function (params) {
      Utils.play(params.element);
    },
    // Старые сборки Lampa вызывают onAppend; в новых он не вызывается (там работает params у элементов, см. decorateSearchItems)
    onAppend: function (card) {
      card.render().addClass('card--collection');
      var setMenu = function () {
        card.onMenu = function (target, card_data) {
          searchMenu(target, card_data || card.data);
        };
      };
      setMenu();
      setTimeout(setMenu, 0);
    }
  };

  // Пункты нашего раздела в меню лонгтапа: заголовок «Клубничка 18+», чекбокс «Закладки», при необходимости «Удалить из истории»
  function buildSearchMenuItems(card_data, after) {
    var items = [
      { title: 'Клубничка 18+', separator: true },
      {
        title: 'Закладки',
        checkbox: true,
        checked: isBookmarked(card_data),
        onCheck: function () {
          var was = isBookmarked(card_data);
          Api.bookmark(card_data, !was, function () {
            Lampa.Noty.show(was ? 'Удалено из закладок' : 'Добавлено в закладки');
          });
        }
      }
    ];
    items.push({ title: 'Папки', separator: true });
    folderCheckItems(card_data, null).forEach(function (it) { items.push(it); });
    var searchBack = currentController();
    items.push({
      title: 'Новая папка',
      onSelect: function () {
        promptNewFolder(searchBack, function (f) {
          if (!f) return;
          if (!isBookmarked(card_data)) Api.bookmark(card_data, true);
          setInFolder(f.id, card_data, true);
          Lampa.Noty.show('Папка создана, видео добавлено');
        });
      }
    });
    if (card_data.history_uid) {
      items.push({
        title: 'Удалить из истории',
        onSelect: function () {
          Api.history(card_data, function () {
            Lampa.Noty.show('Удалено из истории');
          });
          if (after) after();
        }
      });
    }
    return items;
  }

  // Новая Lampa: стиль карточки и содержимое меню задаются через element.params.
  // style 'collection' = горизонтальная карточка (как у подборок); emit.onMenu получает массив меню и правится на месте,
  // поэтому нативный блок «Избранное/Статус» (он пишет в избранное Lampa) заменяем нашим разделом.
  // Только для результатов поиска Клубнички - остальные карточки Lampa не затрагиваются
  function decorateSearchItems(groups) {
    (groups || []).forEach(function (group) {
      (group && group.results || []).forEach(function (el) {
        el.params = el.params || {};
        el.params.style = { name: 'collection' };
        el.params.emit = {
          onMenu: function (menu, html, data) {
            var card_data = data || el;
            menu.length = 0;
            buildSearchMenuItems(card_data).forEach(function (it) { menu.push(it); });
          }
        };
      });
    });
  }

  // Запасное меню для старых сборок Lampa (через card.onMenu)
  function searchMenu(target, card_data) {
    if (!card_data) return;
    var controller = Lampa.Controller.enabled().name;
    var back = function () { Lampa.Controller.toggle(controller); };
    Lampa.Select.show({
      title: 'Действие',
      items: buildSearchMenuItems(card_data, back),
      onBack: back
    });
  }


  function startPlugin() {
    window['plugin_pisi_' + Defined.use_api + '_ready'] = true;

    Lampa.Component.add('pisi_' + Defined.use_api, Sisi);
    Lampa.Component.add('pisi_view_' + Defined.use_api, View);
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
          if (activi && activi.component !== 'pisi_view_' + Defined.use_api) {
            button.hide();
            activi = false;
          }
        }, 1000);

        if (e.type === 'start' && e.component === 'pisi_view_' + Defined.use_api) {
          button.show();
          activi = e.object;
        }
      });
    }

    function addSettings() {
      if (window.pisi_add_param_ready) return;
      window.pisi_add_param_ready = true;

      var iconSvg = PLUGIN_ICON;

      Lampa.SettingsApi.addComponent({
        component: 'pisi',
        name: Lampa.Lang.translate('pisi_name'),
        icon: iconSvg
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_preview',
          type: 'trigger',
          "default": true
        },
        field: {
          name: 'Предпросмотр',
          description: 'Показывать видео-превью при наведении на карточку'
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_cols',
          type: 'select',
          values: {
            '0': 'Авто (по умолчанию Lampa)',
            '2': '2 в ряд',
            '3': '3 в ряд',
            '4': '4 в ряд',
            '5': '5 в ряд',
            '6': '6 в ряд'
          },
          "default": '3'
        },
        field: {
          name: 'Карточек в ряд',
          description: 'Размер карточек в списках: ширина экрана делится поровну, без промежутков'
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_favs_first',
          type: 'trigger',
          "default": false
        },
        field: {
          name: 'Закладки и история в начале списка',
          description: 'Вкл: «Закладки» и «История» стоят в списке источников первыми. Выкл: в конце. Применяется при следующем открытии списка'
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_bookmarks_auto',
          type: 'select',
          values: {
            'off': 'Выкл (плоский список)',
            'type': 'Трансляции и видео',
            'source': 'Трансляции и по сайтам'
          },
          "default": 'source'
        },
        field: {
          name: 'Автогруппировка закладок',
          description: 'Закладки вне ваших папок раскладываются по авто-папкам. Папка «Все закладки» показывает всё'
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_history',
          type: 'trigger',
          "default": true
        },
        field: {
          name: 'История',
          description: 'Сохранять историю просмотров локально'
        }
      });

      function ensureEditorStyles() {
        if (typeof document === 'undefined' || !document.head || document.getElementById('pisi-editor-style')) return;
        var st = document.createElement('style');
        st.id = 'pisi-editor-style';
        st.textContent =
          '.pisi-edit-list { display: flex; flex-direction: column; gap: 0.25em; }' +
          '.pisi-edit-row { display: flex; align-items: center; padding: 0.55em 0.9em; border-radius: 0.5em; transition: opacity 0.2s; }' +
          '.pisi-edit-row:nth-child(even) { background: rgba(255, 255, 255, 0.06); }' +
          '.pisi-edit-row.is-disabled { opacity: 0.45; }' +
          '.pisi-edit-ico { width: 1.75em; height: 1.75em; margin-right: 0.8em; display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #fff; opacity: 0.9; }' +
          '.pisi-edit-ico svg { width: 100%; height: 100%; display: block; }' +
          '.pisi-edit-title { flex: 1; font-size: 1.15em; padding-right: 1em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
          '.pisi-edit-actions { display: flex; align-items: center; gap: 0.35em; }' +
          '.pisi-edit-btn { width: 2.5em; height: 2.5em; display: flex; align-items: center; justify-content: center; border-radius: 0.45em; cursor: pointer; flex-shrink: 0; }' +
          '.pisi-edit-btn.focus, .pisi-edit-btn:hover { background: #fff; color: #000; }' +
          '.pisi-edit-box { width: 1.25em; height: 1.25em; border: 2px solid currentColor; border-radius: 0.28em; display: flex; align-items: center; justify-content: center; box-sizing: border-box; }' +
          '.pisi-edit-box svg { display: none; width: 0.85em; height: 0.85em; }' +
          '.pisi-edit-btn.active .pisi-edit-box svg { display: block; }';
        document.head.appendChild(st);
      }

      function openSourcesEditor() {
        ensureEditorStyles();
        var config = getSourcesConfig();
        var list = $('<div class="pisi-edit-list"></div>');

        var arrowUpSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
        var arrowDownSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
        var checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

        function renderRows(focusKey, focusRole) {
          list.empty();
          var focusTarget = null;

          config.forEach(function (item, index) {
            var src = Sources[item.key];
            if (!src) return;

            var row = $('<div class="pisi-edit-row' + (item.enabled ? '' : ' is-disabled') + '"></div>');
            var ico = $('<div class="pisi-edit-ico">' + getSourceIcon(item.key) + '</div>');
            var autoNote = function () { return item.auto ? ' - ' + (item.why === 'cdn' ? 'видео не воспроизводится' : 'не отвечает') : ''; };
            var title = $('<div class="pisi-edit-title"></div>').text(src.name + autoNote());
            var actions = $('<div class="pisi-edit-actions"></div>');
            var upBtn = $('<div class="pisi-edit-btn selector">' + arrowUpSvg + '</div>');
            var downBtn = $('<div class="pisi-edit-btn selector">' + arrowDownSvg + '</div>');
            var checkBtn = $('<div class="pisi-edit-btn selector' + (item.enabled ? ' active' : '') + '"><div class="pisi-edit-box">' + checkSvg + '</div></div>');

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
              if (item.enabled) {
                if (item.auto) item.forced = true;
                item.auto = false;
                item.why = '';
              } else {
                item.auto = false;
                item.forced = false;
                item.why = '';
              }
              title.text(src.name + autoNote());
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
        component: 'pisi',
        param: {
          name: 'pisi_sources_edit',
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

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_autocheck',
          type: 'trigger',
          "default": true
        },
        field: {
          name: 'Автопроверка источников',
          description: 'При запуске проверяет, отдаёт ли сайт список и играет ли видео. Нерабочие источники отключаются сами, включить обратно можно вручную'
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_autocheck_run',
          type: 'button'
        },
        field: {
          name: 'Проверить источники сейчас',
          description: 'Запустить проверку вручную и показать, что не отвечает'
        },
        onChange: function () {
          AutoCheck.run({ manual: true });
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
        var enabled = Lampa.Storage.get('pisi_parental_enabled', false) === true;
        setParamValue(parentalItemEl, enabled ? 'Да' : 'Нет');
      }

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_parental_enabled',
          type: 'button',
          "default": false
        },
        field: {
          name: 'Родительский контроль',
          description: 'Запрашивать пароль при входе в «Клубничку»'
        },
        onRender: function (item) {
          parentalItemEl = item;
          updateParentalLabel();
        },
        onChange: function () {
          var isEnabled = Lampa.Storage.get('pisi_parental_enabled', false) === true;
          if (!isEnabled) {
            Lampa.Storage.set('pisi_parental_enabled', true);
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
              Lampa.Storage.set('pisi_parental_enabled', false);
              updateParentalLabel();
              Lampa.Noty.show('Родительский контроль отключён');
            } else if (entered !== undefined && entered !== '') {
              Lampa.Noty.show('Неверный пароль');
            }
          });
        }
      });

      Lampa.SettingsApi.addParam({
        component: 'pisi',
        param: {
          name: 'pisi_parental_pin',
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
                Lampa.Storage.set('pisi_parental_pin', String(newPin).trim());
                Lampa.Noty.show('Пароль обновлён');
              }
            });
          };

          if (Lampa.Storage.get('pisi_parental_enabled', false) === true) {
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
        component: 'pisi',
        param: {
          name: 'pisi_prefer_mp4',
          type: 'trigger',
          "default": true
        },
        field: {
          name: 'Предпочитать MP4 вместо HLS',
          description: 'MP4 играет во встроенном плеере без CORS. HLS остаётся в списке качеств'
        }
      });

    }

    function add() {
      var button = $('<li class="menu__item selector" data-action="pisi">' +
        '<div class="menu__ico">' +
        PLUGIN_ICON + '</div>' +
        '<div class="menu__text">' + Lampa.Lang.translate('pisi_name') + '</div>' +
        '</li>');

      function checkSisiParental(onSuccess) {
        if (Lampa.Storage.get('pisi_parental_enabled', false) !== true || parentalUnlocked) {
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
                      component: 'pisi_view_' + Defined.use_api,
                      page: 1
                    });
                  } else {
                    Lampa.Activity.push({
                      url: '',
                      title: Lampa.Lang.translate('pisi_name'),
                      component: 'pisi_' + Defined.use_api,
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
      try { AutoCheck.schedule(); } catch (e) { }
      setTimeout(function () { try { warmIcons(); } catch (e) { } }, 3000);
      try {
        Lampa.Storage.listener.follow('change', function (e) {
          if (e && e.name === 'pisi_cols') Utils.refreshGrid();
        });
      } catch (e) { }
    }

    if (window.appready) init();
    else {
      Lampa.Listener.follow('app', function (e) {
        if (e.type === 'ready') init();
      });
    }
  }

  if (!window['plugin_pisi_' + Defined.use_api + '_ready']) {
    startPlugin();
  }
})();
