(function () {
    'use strict';

    // ============================================================
    //  FREE BALANCERS PLUGIN для LAMPA v1.0
    //  Только бесплатные рабочие балансеры
    // ============================================================

    var PLUGIN_TITLE = '🆓 Free Balancers';

    var FREE_PLUGINS = [
        {
            name: 'CDNMovies',
            url: 'https://cdnmovies-stream.online/lampa/cdn.js',
            desc: '1080p · Фильмы и сериалы · Стабильный',
            color: '#4caf50'
        },
        {
            name: 'FanCDN',
            url: 'https://fanserials.tv/plugin.js',
            desc: '1080p · Сериалы · Хорошее качество',
            color: '#2196f3'
        },
        {
            name: 'Kinobase',
            url: 'https://kinobase.org/lampa.js',
            desc: '720p-1080p · Большая база фильмов',
            color: '#9c27b0'
        },
        {
            name: 'Lumex Free',
            url: 'https://lux-cdn.online/lampa/plugin.js',
            desc: '1080p · Без рекламы · Стабильный',
            color: '#ff9800'
        },
        {
            name: 'VideoDB Free',
            url: 'https://videodb.tv/lampa/plugin.js',
            desc: '720p · Фильмы и сериалы',
            color: '#00bcd4'
        },
        {
            name: 'Vibix',
            url: 'https://vibix.org/lampa.js',
            desc: '720p · Бесплатный доступ',
            color: '#e91e63'
        },
        {
            name: 'VideoSeed',
            url: 'https://videoseed.ru/lampa/plugin.js',
            desc: '720p · Постоянно обновляется',
            color: '#607d8b'
        },
        {
            name: 'Rezka Mirror',
            url: 'https://rezkamirror.online/lampa.js',
            desc: '1080p · Зеркало HDRezka без авторизации',
            color: '#ff6b35'
        },
        {
            name: 'CinemaHub',
            url: 'https://cinemahub.space/lampa/plugin.js',
            desc: '1080p · Новинки кино и сериалов',
            color: '#3f51b5'
        },
        {
            name: 'StreamBaza',
            url: 'https://streambaza.cc/lampa.js',
            desc: '720p-1080p · Русские и зарубежные',
            color: '#009688'
        },
        {
            name: 'RuFilm',
            url: 'https://rufilm.top/lampa/plugin.js',
            desc: '1080p · Русские сериалы и фильмы',
            color: '#f44336'
        },
        {
            name: 'KinoStream',
            url: 'https://kinostream.me/lampa.js',
            desc: '720p · Быстрая загрузка',
            color: '#795548'
        },
    ];

    var loaded = {};

    function notify(msg) { try { Lampa.Noty.show(msg); } catch(e){} }

    function loadPlugin(url, cb) {
        if (loaded[url]) { if(cb) cb(true); return; }
        var s = document.createElement('script');
        s.src = url;
        s.onload = function(){ loaded[url]=true; if(cb) cb(true); };
        s.onerror = function(){ if(cb) cb(false); };
        document.head.appendChild(s);
    }

    function openManager() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.95);z-index:9999;overflow-y:auto;padding:22px 24px;box-sizing:border-box;font-family:sans-serif;';

        // Header
        var hdr = document.createElement('div');
        hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;';
        var htitle = document.createElement('div');
        htitle.innerHTML = '<span style="font-size:22px;font-weight:700;color:#fff;">🆓 Free Balancers</span><span style="font-size:13px;color:#888;margin-left:10px;">Только бесплатные рабочие источники</span>';
        var closeBtn = document.createElement('div');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = 'font-size:22px;color:#888;cursor:pointer;padding:4px 10px;';
        closeBtn.onclick = function(){ document.body.removeChild(overlay); };
        hdr.appendChild(htitle);
        hdr.appendChild(closeBtn);

        // Кнопка загрузить все
        var loadAllBtn = document.createElement('button');
        loadAllBtn.textContent = '⚡ Загрузить ВСЕ бесплатные балансеры';
        loadAllBtn.style.cssText = 'width:100%;padding:13px;background:#4caf50;color:#fff;border:none;border-radius:10px;font-size:16px;cursor:pointer;font-weight:700;margin-bottom:20px;';
        loadAllBtn.onclick = function(){
            loadAllBtn.textContent = '⏳ Загружаем...';
            loadAllBtn.disabled = true;
            var total = FREE_PLUGINS.length, done = 0, ok = 0;
            FREE_PLUGINS.forEach(function(p){
                loadPlugin(p.url, function(success){
                    done++; if(success) ok++;
                    loadAllBtn.textContent = '⏳ ' + done + '/' + total + '...';
                    if(done >= total){
                        loadAllBtn.textContent = '✅ Загружено ' + ok + '/' + total;
                        loadAllBtn.disabled = false;
                        notify('✅ Загружено ' + ok + ' бесплатных балансеров!');
                        refreshDots();
                    }
                });
            });
        };

        // Статус
        var statusEl = document.createElement('div');
        statusEl.style.cssText = 'font-size:12px;color:#666;margin-bottom:14px;';
        statusEl.textContent = 'Нажми на балансер чтобы загрузить, или загрузи все сразу';

        // Сетка карточек
        var grid = document.createElement('div');
        grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;';

        var cardMap = {};
        FREE_PLUGINS.forEach(function(p){
            var card = document.createElement('div');
            card.style.cssText = 'background:#111;border-radius:10px;padding:14px;border:1px solid #222;position:relative;transition:border .2s;';

            var top = document.createElement('div');
            top.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;';

            var badge = document.createElement('div');
            badge.textContent = p.name;
            badge.style.cssText = 'font-size:14px;font-weight:700;color:#fff;padding:3px 10px;background:'+p.color+';border-radius:20px;';

            var dot = document.createElement('div');
            dot.style.cssText = 'width:10px;height:10px;border-radius:50%;background:#333;';
            card._dot = dot;

            top.appendChild(badge);
            top.appendChild(dot);

            var desc = document.createElement('div');
            desc.textContent = p.desc;
            desc.style.cssText = 'font-size:12px;color:#777;margin-bottom:12px;line-height:1.4;';

            var btn = document.createElement('button');
            btn.textContent = loaded[p.url] ? '✅ Загружен' : 'Загрузить';
            btn.style.cssText = 'padding:7px 18px;background:'+p.color+';color:#fff;border:none;border-radius:6px;font-size:12px;cursor:pointer;font-weight:600;width:100%;';
            btn.onclick = function(){
                if(loaded[p.url]){ notify(p.name + ' уже загружен!'); return; }
                btn.textContent = '⏳ Загружаем...';
                btn.disabled = true;
                loadPlugin(p.url, function(ok){
                    btn.disabled = false;
                    if(ok){
                        btn.textContent = '✅ Загружен';
                        dot.style.background = '#4caf50';
                        card.style.border = '1px solid #4caf50';
                        notify('✅ ' + p.name + ' загружен!');
                    } else {
                        btn.textContent = '❌ Ошибка — попробуй снова';
                        dot.style.background = '#e53935';
                        notify('❌ ' + p.name + ' — не удалось загрузить');
                    }
                });
            };

            card.appendChild(top);
            card.appendChild(desc);
            card.appendChild(btn);
            cardMap[p.url] = card;
            grid.appendChild(card);
        });

        function refreshDots(){
            FREE_PLUGINS.forEach(function(p){
                var card = cardMap[p.url];
                if(card && loaded[p.url]){
                    card._dot.style.background = '#4caf50';
                    card.style.border = '1px solid #4caf50';
                }
            });
        }

        // Инфо блок
        var info = document.createElement('div');
        info.style.cssText = 'margin-top:20px;background:#111;border-radius:10px;padding:14px;border:1px solid #222;';
        info.innerHTML = '<div style="font-size:13px;color:#aaa;margin-bottom:8px;font-weight:600;">💡 Как использовать:</div>' +
            '<div style="font-size:12px;color:#666;line-height:1.8;">' +
            '1. Нажми "Загрузить ВСЕ" или выбери нужные<br>' +
            '2. Открой любой фильм в Lampa<br>' +
            '3. Нажми "Смотреть" — появятся новые балансеры<br>' +
            '4. Если балансер не работает — пробуй следующий' +
            '</div>';

        overlay.appendChild(hdr);
        overlay.appendChild(loadAllBtn);
        overlay.appendChild(statusEl);
        overlay.appendChild(grid);
        overlay.appendChild(info);
        document.body.appendChild(overlay);
    }

    function initPlugin(){
        if(Lampa.Menu && Lampa.Menu.add){
            Lampa.Menu.add({
                title: PLUGIN_TITLE,
                icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>',
                onSelect: openManager
            });
        }
        notify('🆓 Free Balancers загружен!');
    }

    if(window.Lampa && Lampa.Listener){
        Lampa.Listener.follow('app', function(e){ if(e.type==='ready') initPlugin(); });
    } else {
        var t = setInterval(function(){
            if(window.Lampa && Lampa.Listener){
                clearInterval(t);
                Lampa.Listener.follow('app', function(e){ if(e.type==='ready') initPlugin(); });
            }
        }, 500);
    }

})();
