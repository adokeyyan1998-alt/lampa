(function () {
    'use strict';

    // ============================================================
    //  MEGA PLUGIN для LAMPA v3.0
    //  Подключает все рабочие плагины + доп. источники
    // ============================================================

    // --- Список рабочих плагинов которые грузятся автоматически --
    var ONLINE_PLUGINS = [
        {
            name: 'Online Mod',
            url: 'https://nb557.github.io/plugins/online_mod.js',
            desc: 'HDRezka, Fan Serials, RedHeadSound, Lumex, Collaps, Filmix'
        },
        {
            name: 'Online Stream',
            url: 'http://arkmv.ru/vod',
            desc: 'VideoCDN, Filmix, HDVB, Kinotochka, Redheadsound'
        },
        {
            name: 'BWA Prestige',
            url: 'https://bwa.to/plugins/prestige.js',
            desc: 'Rezka, JinxEM, Mirage, VideoCDN, HDVB, IRemux, Filmix, VideoHUB'
        },
        {
            name: 'BWA Cloud',
            url: 'https://bwa.to/o',
            desc: 'VideoCDN, Filmix, JinxEM, Mirage, HDVB, Collaps, KinoPub'
        },
        {
            name: 'Stream 2',
            url: 'http://llpp.in/v/vod.js',
            desc: 'Filmix RC, VideoCDN, HDVB, Kinotochka, VideoDB, Redheadsound'
        },
        {
            name: 'MODS',
            url: 'http://lampa.stream/modss',
            desc: 'Lumex, Filmix, Collaps + балансеры (VIP для 4K)'
        },
        {
            name: 'Free',
            url: 'https://nb557.github.io/plugins/free.js',
            desc: 'Бесплатный доступ к онлайн-кинотеатрам'
        },
        {
            name: '4K Sources',
            url: 'https://num.jac-red.ru/plugin/nmprs.js',
            desc: 'Источники с поддержкой 4K фильмов и сериалов'
        },
    ];

    // --- Дополнительные утилиты ----------------------------------
    var EXTRA_PLUGINS = [
        {
            name: 'TMDB Proxy',
            url: 'http://cub.red/plugin/tmdb-proxy',
            desc: 'Постеры и инфо о фильмах'
        },
        {
            name: 'Кинопоиск рейтинг',
            url: 'https://and7ey.github.io/lampa/kinopoisk_rating.js',
            desc: 'Импорт оценок с Кинопоиска'
        },
        {
            name: 'Anti-DMCA',
            url: 'https://levende.github.io/lampa-plugins/anti-dmca.js',
            desc: 'Защита от блокировок'
        },
        {
            name: 'Balancer Sanitizer',
            url: 'https://levende.github.io/lampa-plugins/balancer-sanitizer.js',
            desc: 'Удаляет нерабочие балансеры'
        },
        {
            name: 'IPTV каналы',
            url: 'https://plugin.rootu.top/tv.js',
            desc: 'M3U плейлисты IPTV'
        },
        {
            name: 'ТВ Архив СНГ',
            url: 'https://bywolf88.github.io/lampa-plugins/cinemabywolf.js',
            desc: 'Каналы стран СНГ'
        },
        {
            name: 'TorrServer парсер',
            url: 'http://cub.red/plugin/etor',
            desc: 'Парсер TorrServer для торрентов'
        },
        {
            name: 'Отзывы',
            url: 'http://skaztv.online/o.js',
            desc: 'Отзывы и рецензии на фильмы'
        },
    ];

    // ---- Состояние ----------------------------------------------
    var loadedPlugins = {};

    // ---- Загрузка плагина по URL --------------------------------
    function loadPlugin(url, cb) {
        if (loadedPlugins[url]) {
            if (cb) cb(true);
            return;
        }
        var script = document.createElement('script');
        script.src = url;
        script.onload = function () {
            loadedPlugins[url] = true;
            if (cb) cb(true);
        };
        script.onerror = function () {
            if (cb) cb(false);
        };
        document.head.appendChild(script);
    }

    function notify(msg) {
        try { Lampa.Noty.show(msg); } catch (e) {}
    }

    // ---- Цвета --------------------------------------------------
    var COLORS = {
        green:  '#4caf50',
        red:    '#e53935',
        blue:   '#2196f3',
        orange: '#ff9800',
        purple: '#9c27b0',
        teal:   '#009688',
    };

    // ---- Главный экран ------------------------------------------
    function openManager() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.95);z-index:9999;overflow-y:auto;padding:22px 24px;box-sizing:border-box;font-family:sans-serif;';

        // Header
        var hdr = document.createElement('div');
        hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;';
        var htitle = document.createElement('div');
        htitle.innerHTML = '<span style="font-size:22px;font-weight:700;color:#fff;">Mega Plugin</span> <span style="font-size:13px;color:#888;margin-left:8px;">v3.0 — все источники в одном</span>';
        var closeBtn = document.createElement('div');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = 'font-size:22px;color:#888;cursor:pointer;padding:4px 10px;line-height:1;';
        closeBtn.onclick = function () { document.body.removeChild(overlay); };
        hdr.appendChild(htitle);
        hdr.appendChild(closeBtn);

        // Кнопка "Загрузить всё"
        var loadAllBtn = document.createElement('button');
        loadAllBtn.textContent = '⚡ Загрузить ВСЕ онлайн-плагины';
        loadAllBtn.style.cssText = 'width:100%;padding:13px;background:#e50914;color:#fff;border:none;border-radius:10px;font-size:16px;cursor:pointer;font-weight:700;margin-bottom:20px;';
        loadAllBtn.onclick = function () {
            loadAllBtn.textContent = '⏳ Загружаем...';
            loadAllBtn.disabled = true;
            var total = ONLINE_PLUGINS.length, done = 0, ok = 0;
            ONLINE_PLUGINS.forEach(function (p) {
                loadPlugin(p.url, function (success) {
                    done++;
                    if (success) ok++;
                    loadAllBtn.textContent = '⏳ Загружаем ' + done + '/' + total + '...';
                    if (done >= total) {
                        loadAllBtn.textContent = '✅ Загружено ' + ok + '/' + total + ' плагинов!';
                        loadAllBtn.disabled = false;
                        notify('✅ Загружено ' + ok + ' онлайн-плагинов!');
                        refreshStatuses();
                    }
                });
            });
        };

        // Секция онлайн плагинов
        var sec1 = makeSectionTitle('🎬 Онлайн-плагины (рабочие, бесплатно)');

        var grid1 = document.createElement('div');
        grid1.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px;margin-bottom:22px;';

        var cardEls = {};
        ONLINE_PLUGINS.forEach(function (p) {
            var card = makePluginCard(p, COLORS.blue, function () {
                loadPlugin(p.url, function (ok) {
                    updateCardStatus(cardEls[p.url], ok);
                    notify(ok ? '✅ ' + p.name + ' загружен!' : '❌ ' + p.name + ' — ошибка загрузки');
                });
            });
            cardEls[p.url] = card;
            grid1.appendChild(card);
        });

        // Секция утилит
        var sec2 = makeSectionTitle('🛠 Утилиты и дополнения');
        var grid2 = document.createElement('div');
        grid2.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px;margin-bottom:22px;';

        var cardEls2 = {};
        EXTRA_PLUGINS.forEach(function (p) {
            var card = makePluginCard(p, COLORS.teal, function () {
                loadPlugin(p.url, function (ok) {
                    updateCardStatus(cardEls2[p.url], ok);
                    notify(ok ? '✅ ' + p.name + ' загружен!' : '❌ ' + p.name + ' — ошибка');
                });
            });
            cardEls2[p.url] = card;
            grid2.appendChild(card);
        });

        // Секция быстрых ссылок
        var sec3 = makeSectionTitle('📋 Скопировать ссылку для установки вручную');
        var linksList = document.createElement('div');
        linksList.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin-bottom:22px;';
        ONLINE_PLUGINS.concat(EXTRA_PLUGINS).forEach(function (p) {
            var row = document.createElement('div');
            row.style.cssText = 'display:flex;align-items:center;gap:10px;background:#111;border-radius:8px;padding:8px 12px;';
            var name = document.createElement('div');
            name.textContent = p.name;
            name.style.cssText = 'color:#ccc;font-size:12px;min-width:130px;';
            var url = document.createElement('div');
            url.textContent = p.url;
            url.style.cssText = 'color:#888;font-size:11px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:monospace;';
            var copyBtn = document.createElement('div');
            copyBtn.textContent = 'Копировать';
            copyBtn.style.cssText = 'font-size:11px;color:#fff;background:#333;padding:4px 10px;border-radius:6px;cursor:pointer;flex-shrink:0;';
            copyBtn.onclick = function () {
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(p.url).then(function () {
                        copyBtn.textContent = '✅ Скопировано!';
                        setTimeout(function () { copyBtn.textContent = 'Копировать'; }, 2000);
                    });
                } else {
                    var ta = document.createElement('textarea');
                    ta.value = p.url;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                    copyBtn.textContent = '✅ Скопировано!';
                    setTimeout(function () { copyBtn.textContent = 'Копировать'; }, 2000);
                }
            };
            row.appendChild(name);
            row.appendChild(url);
            row.appendChild(copyBtn);
            linksList.appendChild(row);
        });

        function refreshStatuses() {
            Object.keys(cardEls).forEach(function (url) {
                if (loadedPlugins[url]) updateCardStatus(cardEls[url], true);
            });
            Object.keys(cardEls2).forEach(function (url) {
                if (loadedPlugins[url]) updateCardStatus(cardEls2[url], true);
            });
        }

        overlay.appendChild(hdr);
        overlay.appendChild(loadAllBtn);
        overlay.appendChild(sec1);
        overlay.appendChild(grid1);
        overlay.appendChild(sec2);
        overlay.appendChild(grid2);
        overlay.appendChild(sec3);
        overlay.appendChild(linksList);
        document.body.appendChild(overlay);
    }

    // ---- Карточка плагина ---------------------------------------
    function makePluginCard(plugin, color, onLoad) {
        var card = document.createElement('div');
        card.style.cssText = 'background:#111;border-radius:10px;padding:12px 14px;border:1px solid #222;position:relative;';

        var top = document.createElement('div');
        top.style.cssText = 'display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:6px;';

        var nameEl = document.createElement('div');
        nameEl.textContent = plugin.name;
        nameEl.style.cssText = 'font-size:14px;font-weight:600;color:#fff;';

        var statusDot = document.createElement('div');
        statusDot.style.cssText = 'width:10px;height:10px;border-radius:50%;background:#444;flex-shrink:0;margin-top:3px;';
        card._statusDot = statusDot;

        top.appendChild(nameEl);
        top.appendChild(statusDot);

        var desc = document.createElement('div');
        desc.textContent = plugin.desc;
        desc.style.cssText = 'font-size:11px;color:#666;margin-bottom:10px;line-height:1.4;';

        var btn = document.createElement('button');
        btn.textContent = 'Загрузить';
        btn.style.cssText = 'padding:6px 16px;background:'+color+';color:#fff;border:none;border-radius:6px;font-size:12px;cursor:pointer;font-weight:600;';
        btn.onclick = function () {
            btn.textContent = '⏳...';
            btn.disabled = true;
            onLoad();
            setTimeout(function () {
                btn.textContent = loadedPlugins[plugin.url] ? '✅ Загружен' : 'Загрузить';
                btn.disabled = false;
            }, 3000);
        };

        card.appendChild(top);
        card.appendChild(desc);
        card.appendChild(btn);
        return card;
    }

    function updateCardStatus(card, ok) {
        if (card && card._statusDot) {
            card._statusDot.style.background = ok ? '#4caf50' : '#e53935';
        }
    }

    function makeSectionTitle(text) {
        var el = document.createElement('div');
        el.textContent = text;
        el.style.cssText = 'font-size:14px;font-weight:700;color:#aaa;margin-bottom:10px;letter-spacing:.5px;text-transform:uppercase;';
        return el;
    }

    // ---- Авто-загрузка основных плагинов при старте -------------
    function autoLoad() {
        // Грузим Online Mod и BWA автоматически при старте
        [ONLINE_PLUGINS[0], ONLINE_PLUGINS[2]].forEach(function (p) {
            loadPlugin(p.url, function (ok) {
                if (ok) loadedPlugins[p.url] = true;
            });
        });
    }

    // ---- Регистрация в меню Lampa -------------------------------
    function initPlugin() {
        if (Lampa.Menu && Lampa.Menu.add) {
            Lampa.Menu.add({
                title: '⚡ Mega Plugin',
                icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
                onSelect: openManager
            });
        }

        autoLoad();
        notify('⚡ Mega Plugin загружен! Открой меню → Mega Plugin');
    }

    // ---- Запуск -------------------------------------------------
    if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') initPlugin();
        });
    } else {
        var t = setInterval(function () {
            if (window.Lampa && Lampa.Listener) {
                clearInterval(t);
                Lampa.Listener.follow('app', function (e) {
                    if (e.type === 'ready') initPlugin();
                });
            }
        }, 500);
    }

})();
