(function () {
    'use strict';

    // Фильтр TMDB для Lampa
    // - скрывать не вышедшие
    // - скрывать с рейтингом ниже выбранного
    // - скрывать с количеством оценок ниже выбранного
    // Код написан на ES5 (работает на старых Chromium / webOS)

    var COMPONENT = 'tmdb_filter';

    var RATING_VALUES = {
        '0': 'Не скрывать',
        '4': 'ниже 4.0',
        '5': 'ниже 5.0',
        '5.5': 'ниже 5.5',
        '6': 'ниже 6.0',
        '6.5': 'ниже 6.5',
        '7': 'ниже 7.0',
        '7.5': 'ниже 7.5',
        '8': 'ниже 8.0'
    };

    var VOTES_VALUES = {
        '0': 'Не скрывать',
        '10': 'меньше 10',
        '50': 'меньше 50',
        '100': 'меньше 100',
        '250': 'меньше 250',
        '500': 'меньше 500',
        '1000': 'меньше 1000',
        '2500': 'меньше 2500',
        '5000': 'меньше 5000'
    };

    function getSettings() {
        return {
            unreleased: Lampa.Storage.get('tmdb_filter_unreleased', false) === true ||
                Lampa.Storage.get('tmdb_filter_unreleased', false) === 'true',
            rating: parseFloat(Lampa.Storage.get('tmdb_filter_rating', '0')) || 0,
            votes: parseInt(Lampa.Storage.get('tmdb_filter_votes', '0'), 10) || 0
        };
    }

    function todayString() {
        var d = new Date();
        var m = d.getMonth() + 1;
        var day = d.getDate();
        return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
    }

    function isMediaItem(item) {
        if (!item || typeof item !== 'object') return false;
        if (item.media_type === 'person') return false;
        return item.vote_average !== undefined || item.release_date !== undefined || item.first_air_date !== undefined;
    }

    function shouldHide(item, s, today) {
        if (!isMediaItem(item)) return false;

        var date = item.release_date || item.first_air_date || '';
        var votes = item.vote_count || 0;
        var rating = item.vote_average || 0;

        if (s.unreleased) {
            if (date) {
                if (date > today) return true;
            } else if (!votes) {
                return true;
            }
        }

        if (s.rating > 0 && rating < s.rating) return true;
        if (s.votes > 0 && votes < s.votes) return true;

        return false;
    }

    function filterJSON(json) {
        if (!json || !json.results || Object.prototype.toString.call(json.results) !== '[object Array]') return json;

        var s = getSettings();
        if (!s.unreleased && !s.rating && !s.votes) return json;

        var today = todayString();
        var out = [];

        for (var i = 0; i < json.results.length; i++) {
            if (!shouldHide(json.results[i], s, today)) out.push(json.results[i]);
        }

        json.results = out;
        return json;
    }

    function isTmdbUrl(url) {
        if (!url || typeof url !== 'string') return false;
        if (url.indexOf('themoviedb.org') > -1) return true;
        return /\/3\/(discover|trending|movie|tv|search|keyword|collection|company|network|list)/.test(url);
    }

    function hookAjax() {
        if (!window.$ || !$.ajaxPrefilter) return;

        $.ajaxPrefilter(function (options) {
            if (!isTmdbUrl(options.url)) return;

            var original = options.dataFilter;

            options.dataFilter = function (data, type) {
                if (original) data = original(data, type);

                try {
                    if (typeof data === 'string') {
                        var json = JSON.parse(data);
                        return JSON.stringify(filterJSON(json));
                    }
                    if (data && typeof data === 'object') return filterJSON(data);
                } catch (e) {}

                return data;
            };
        });
    }

    function hookListener() {
        // запасной вариант для версий Lampa, где есть это событие
        try {
            Lampa.Listener.follow('request_secuses', function (e) {
                if (e && e.data && e.params && isTmdbUrl(e.params.url)) filterJSON(e.data);
            });
        } catch (e) {}
    }

    function addSettings() {
        Lampa.SettingsApi.addComponent({
            component: COMPONENT,
            name: 'Фильтр TMDB',
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>'
        });

        Lampa.SettingsApi.addParam({
            component: COMPONENT,
            param: {
                name: 'tmdb_filter_unreleased',
                type: 'trigger',
                default: false
            },
            field: {
                name: 'Скрывать не вышедшие',
                description: 'Фильмы и сериалы с датой выхода в будущем'
            }
        });

        Lampa.SettingsApi.addParam({
            component: COMPONENT,
            param: {
                name: 'tmdb_filter_rating',
                type: 'select',
                values: RATING_VALUES,
                default: '0'
            },
            field: {
                name: 'Скрывать с рейтингом',
                description: 'Скрыть карточки с рейтингом TMDB ниже выбранного'
            }
        });

        Lampa.SettingsApi.addParam({
            component: COMPONENT,
            param: {
                name: 'tmdb_filter_votes',
                type: 'select',
                values: VOTES_VALUES,
                default: '0'
            },
            field: {
                name: 'Скрывать с количеством оценок',
                description: 'Скрыть карточки, у которых оценок меньше выбранного. Изменения применятся после обновления страницы'
            }
        });
    }

    function start() {
        if (window.tmdb_filter_plugin) return;
        window.tmdb_filter_plugin = true;

        addSettings();
        hookAjax();
        hookListener();
    }

    if (window.appready) start();
    else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') start();
        });
    }
})();
