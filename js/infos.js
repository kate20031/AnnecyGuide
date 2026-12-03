/* Affichage des thèmes « USMB · Vie étudiante » et « Logement » à partir de data/infos-data.js.
   Tout est visible d'un coup d'œil : chiffres clés, étapes numérotées, listes,
   et des questions qui s'ouvrent au clic seulement pour ce qui est important. */
(function() {
    var I = window.INFOS;
    if (!I) return;
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

    function ic(n) { return n ? '<i class="ti ti-' + esc(n) + ' g-ic" aria-hidden="true"></i>' : ''; }
    function stats(s) {
        return '<div class="g-stats">' + s.map(function(x) {
            return '<div class="g-stat">' + ic(x[2]) + '<b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>';
        }).join('') + '</div>';
    }
    function steps(s) {
        return '<ol class="g-steps">' + s.map(function(x) {
            return '<li><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></li>';
        }).join('') + '</ol>';
    }
    function list(s) {
        return '<ul class="g-list">' + s.map(function(x) {
            return '<li>' + ic(x.i) + '<div><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></div></li>';
        }).join('') + '</ul>';
    }
    function faq(s) {
        return '<div class="g-faq">' + s.map(function(x) {
            return '<details><summary>' + ic(x.i) + esc(x.q) + '</summary><div class="g-ans">' +
                x.a.map(function(p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></details>';
        }).join('') + '</div>';
    }
    function sources(s) {
        return '<p class="info-src"><span>Sources :</span> ' + s.map(function(x) {
            return '<a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>';
        }).join(' · ') + '</p>';
    }

    /* Grande photo en haut de la rubrique, comme dans « Manger sans se ruiner » */
    function banner(s) {
        var b = s.banner;
        return '<div class="banner" role="img" aria-label="' + esc(b.caption) + '" style="background-image:url(' + b.img + ');background-position:' + (b.pos || 'center') + '">' +
            (b.credit ? '<a class="banner-credit" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.caption) + ' · Photo : ' + esc(b.credit) + '</a>' : '') +
            '<div class="banner-txt"><h2>' + esc(s.title) + '</h2>' + (s.sub ? '<p>' + esc(s.sub) + '</p>' : '') + '</div></div>';
    }

    /* ---------- blocs des nouvelles rubriques (dans l'ordre de « blocks ») ---------- */
    function linkBtns(ls) {
        return ls && ls.length ? '<div class="g-links">' + ls.map(function(l) {
            return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' <i class="ti ti-external-link" aria-hidden="true"></i></a>';
        }).join('') + '</div>' : '';
    }
    function head(b) { return b.h ? '<h3 class="g-h">' + esc(b.h) + '</h3>' : ''; }

    /* ---------- Plan cliquable + visionneuse (bloc « plan ») : CSS injecté ici, rien à toucher dans index.html ---------- */
    (function() {
        if (document.getElementById('plan-css')) return;
        var st = document.createElement('style'); st.id = 'plan-css';
        st.textContent =
            '.g-plan{all:unset;box-sizing:border-box;cursor:zoom-in;display:block;position:relative;width:100%;border:1px solid var(--edge);border-radius:16px;overflow:hidden;background:var(--card-2);box-shadow:var(--shadow-hi);transition:transform .15s,box-shadow .15s}' +
            '.g-plan:hover{transform:translateY(-3px);box-shadow:0 0 0 1px rgba(255,255,255,.35),0 0 34px rgba(139,92,246,.45),0 16px 36px rgba(0,0,0,.6)}' +
            '.g-plan:focus-visible{outline:3px solid var(--violet-2);outline-offset:3px}' +
            '.g-plan-img{display:block;width:100%;height:clamp(220px,38vw,380px);object-fit:cover;object-position:center;background:#fff}' +
            '.g-plan.noimg .g-plan-img{display:none}' +
            '.g-plan-miss{display:none;padding:48px 20px;text-align:center;color:var(--soft);font-style:italic;border-bottom:1px dashed var(--edge)}' +
            '.g-plan.noimg .g-plan-miss{display:block}' +
            '.g-plan-cap{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 16px;border-top:1px solid var(--line)}' +
            '.g-plan-cap b{display:block;font:800 17px var(--f-head);color:#fff}' +
            '.g-plan-cap span.d{display:block;font-size:14px;color:var(--soft)}' +
            '.g-plan-btn{font:700 13.5px var(--f-head);background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;border-radius:999px;padding:7px 14px;box-shadow:0 0 18px rgba(139,92,246,.4);white-space:nowrap}' +
            '.g-plans{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}' +
            '.g-plans .g-plan-img{height:clamp(180px,26vw,260px)}' +
            '.g-plans-main{grid-template-columns:1fr}' +
            '.g-plans-main .g-plan-img{height:clamp(260px,46vw,520px)}' +
            '.g-plans-toggle{font:700 14px var(--f-head);color:#fff;background:rgba(255,255,255,.05);border:1px solid var(--edge-hi);border-radius:999px;padding:8px 16px;cursor:pointer;margin:14px 0}' +
            '.g-plans-toggle:hover{background:rgba(139,92,246,.3)}' +
            '.g-plans-extra{margin-bottom:6px}' +
            '.g-plan-credit{display:block;font-size:12.5px;color:var(--soft);margin:6px 2px 0}' +
            '#plan-dialog{border:1px solid var(--edge);border-radius:18px;padding:0;width:min(1280px,calc(100vw - 16px));height:calc(100dvh - 16px);max-width:none;max-height:none;background:var(--card);color:var(--ink);box-shadow:0 0 0 1px var(--edge),0 0 60px rgba(139,92,246,.25),0 30px 80px rgba(0,0,0,.7);overflow:hidden}' +
            '#plan-dialog[open]{display:flex;flex-direction:column}' +
            '#plan-dialog::backdrop{background:rgba(6,4,12,.8);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
            '.plan-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--line)}' +
            '.plan-bar h3{font:800 18px var(--f-head);color:#fff;margin:0}' +
            '.plan-tools{display:flex;gap:8px;flex-wrap:wrap}' +
            '.plan-tools button,.plan-tools a{font:700 13.5px var(--f-head);color:#fff;text-decoration:none;background:rgba(255,255,255,.06);border:1px solid var(--edge);border-radius:999px;padding:6px 13px;cursor:pointer}' +
            '.plan-tools button:hover,.plan-tools a:hover{background:rgba(139,92,246,.3)}' +
            '.plan-tools .close{background:rgba(12,10,18,.8);border-color:rgba(255,255,255,.25)}' +
            '.plan-view{flex:1;min-height:0;position:relative;overflow:hidden;background:#fff;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}' +
            '.plan-view.drag{cursor:grabbing}' +
            '.plan-view img{position:absolute;left:0;top:0;max-width:none;max-height:none;transform-origin:0 0;pointer-events:none;-webkit-user-drag:none}' +
            '.plan-foot{padding:8px 14px;font-size:12.5px;color:var(--soft);border-top:1px solid var(--line)}';
        document.head.appendChild(st);
    })();
    var planDlg = null;
    function openPlan(d) {
        if (!planDlg) {
            planDlg = document.createElement('dialog'); planDlg.id = 'plan-dialog'; planDlg.setAttribute('aria-label', 'Plan');
            planDlg.innerHTML = '<div class="plan-bar"><h3></h3><div class="plan-tools">' +
                '<button type="button" data-z="-">− Réduire</button><button type="button" data-z="+">+ Zoomer</button><button type="button" data-z="0">Recentrer</button>' +
                '<a class="plan-open" target="_blank" rel="noopener">Ouvrir l’image</a><a class="plan-pdf" target="_blank" rel="noopener" hidden>PDF</a>' +
                '<button type="button" class="close">Fermer</button></div></div>' +
                '<div class="plan-view"><img alt="" draggable="false"></div><div class="plan-foot"></div>';
            document.body.appendChild(planDlg);
            var view = planDlg.querySelector('.plan-view'), img = view.querySelector('img');
            var S = { s: 1, x: 0, y: 0, fit: 1, nw: 0, nh: 0 };
            function apply() { img.style.transform = 'translate(' + S.x + 'px,' + S.y + 'px) scale(' + S.s + ')'; }
            function clamp() {
                var vw = view.clientWidth, vh = view.clientHeight, iw = S.nw * S.s, ih = S.nh * S.s;
                S.x = iw <= vw ? (vw - iw) / 2 : Math.min(0, Math.max(vw - iw, S.x));
                S.y = ih <= vh ? (vh - ih) / 2 : Math.min(0, Math.max(vh - ih, S.y));
            }
            function zoomAt(f, cx, cy) {
                var ns = Math.max(S.fit, Math.min(Math.max(S.fit * 12, 2), S.s * f)), k = ns / S.s;
                S.x = cx - (cx - S.x) * k; S.y = cy - (cy - S.y) * k; S.s = ns; clamp(); apply();
            }
            function fit() {
                if (!S.nw) return;
                S.fit = Math.min(view.clientWidth / S.nw, view.clientHeight / S.nh);
                S.s = S.fit; S.x = 0; S.y = 0; clamp(); apply();
            }
            function loaded() {
                if (!img.naturalWidth) return;
                S.nw = img.naturalWidth; S.nh = img.naturalHeight;
                img.style.width = S.nw + 'px'; img.style.height = S.nh + 'px';
                fit();
            }
            img.addEventListener('load', loaded);
            planDlg._load = function(src) {
                S.nw = 0; img.removeAttribute('src'); img.src = src;
                if (img.complete && img.naturalWidth) loaded();
            };
            planDlg.querySelector('.close').addEventListener('click', function() { planDlg.close(); });
            planDlg.addEventListener('click', function(e) { if (e.target === planDlg) planDlg.close(); });
            planDlg.querySelectorAll('[data-z]').forEach(function(b) {
                b.addEventListener('click', function() {
                    if (b.dataset.z === '0') return fit();
                    zoomAt(b.dataset.z === '+' ? 1.6 : 1 / 1.6, view.clientWidth / 2, view.clientHeight / 2);
                });
            });
            /* Souris : molette = zoom vers le curseur, glisser = déplacer, double-clic = zoom ; tactile : un doigt = déplacer, deux doigts = zoom */
            view.addEventListener('wheel', function(e) {
                e.preventDefault();
                var r = view.getBoundingClientRect(), dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
                zoomAt(Math.exp(-dy * 0.002), e.clientX - r.left, e.clientY - r.top);
            }, { passive: false });
            var ptrs = {}, lastDist = 0;
            view.addEventListener('pointerdown', function(e) {
                if (e.button > 0) return;
                try { view.setPointerCapture(e.pointerId); } catch (x) { }
                ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; lastDist = 0; view.classList.add('drag');
            });
            view.addEventListener('pointermove', function(e) {
                var p = ptrs[e.pointerId]; if (!p) return;
                var dx = e.clientX - p.x, dy = e.clientY - p.y;
                ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
                var ids = Object.keys(ptrs);
                if (ids.length === 1) { S.x += dx; S.y += dy; clamp(); apply(); }
                else {
                    var a = ptrs[ids[0]], b = ptrs[ids[1]], r = view.getBoundingClientRect(), dist = Math.hypot(a.x - b.x, a.y - b.y);
                    if (lastDist) zoomAt(dist / lastDist, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
                    lastDist = dist;
                }
            });
            function up(e) { delete ptrs[e.pointerId]; lastDist = 0; if (!Object.keys(ptrs).length) view.classList.remove('drag'); }
            view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
            view.addEventListener('dblclick', function(e) {
                var r = view.getBoundingClientRect();
                if (S.s > S.fit * 1.2) fit(); else zoomAt(3, e.clientX - r.left, e.clientY - r.top);
            });
            window.addEventListener('resize', function() {
                if (!planDlg.open || !S.nw) return;
                var was = S.s <= S.fit * 1.001;
                S.fit = Math.min(view.clientWidth / S.nw, view.clientHeight / S.nh);
                if (was) fit(); else { S.s = Math.max(S.s, S.fit); clamp(); apply(); }
            });
        }
        planDlg.querySelector('h3').textContent = d.title || 'Plan';
        planDlg.querySelector('.plan-view img').alt = d.title || '';
        planDlg.querySelector('.plan-open').href = d.img;
        var pdf = planDlg.querySelector('.plan-pdf'); if (d.pdf) { pdf.href = d.pdf; pdf.hidden = false; } else pdf.hidden = true;
        planDlg.querySelector('.plan-foot').textContent = (d.credit ? 'Source : ' + d.credit + ' · ' : '') + 'Molette pour zoomer · glisse pour déplacer · double-clic pour agrandir.';
        if (planDlg.showModal) planDlg.showModal(); else planDlg.setAttribute('open', '');
        planDlg._load(d.img);
    }
    document.addEventListener('click', function(e) {
        var t = e.target.closest && e.target.closest('.g-plans-toggle');
        if (t) {
            var box = t.nextElementSibling, open = box.hidden;
            box.hidden = !open; t.setAttribute('aria-expanded', open ? 'true' : 'false');
            t.textContent = open ? t.dataset.close : t.dataset.open;
            return;
        }
        var b = e.target.closest && e.target.closest('.g-plan');
        if (!b) return;
        openPlan({ img: b.dataset.img, title: b.dataset.title, credit: b.dataset.credit, pdf: b.dataset.pdf });
    });
    document.addEventListener('error', function(e) {
        var t = e.target;
        if (t && t.classList && t.classList.contains('g-plan-img')) t.closest('.g-plan').classList.add('noimg');
    }, true);
    (function() {
        if (document.getElementById('vid-css')) return;
        var st = document.createElement('style'); st.id = 'vid-css';
        st.textContent = '.g-video{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;border:1px solid var(--edge);background:#000}.g-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.g-photo{margin:0}.g-photo img{display:block;width:100%;max-height:420px;object-fit:cover;border-radius:14px;border:1px solid var(--edge)}.g-photo figcaption{font-size:13.5px;color:var(--soft);margin-top:6px}.g-photo.noimg{display:none}.g-photo-grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}.g-photo-grid .g-photo img{max-height:none;object-fit:contain;background:#fff}';
        document.head.appendChild(st);
    })();
    var checkId = 0;
    var BLOCK = {
        video: function(b) {
            if (b.yt) return '<div>' + head(b) + '<div class="g-video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(b.yt) + '" title="' + esc(b.title || 'Vidéo') + '" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
                (b.caption ? '<p class="info-src">' + esc(b.caption) + '</p>' : '') + '</div>';
            return '<div>' + head(b) + (b.links ? '<div class="g-links">' + b.links.map(function(l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener"><i class="ti ti-player-play"></i>' + esc(l[0]) + '</a>'; }).join('') + '</div>' : '') + '</div>';
        },
        photos: function(b) {
            return '<div>' + head(b) + (b.grid ? '<div class="g-photo-grid">' : '') + b.items.map(function(x) {
                return '<figure class="g-photo"><img src="' + esc(x.img) + '" alt="' + esc(x.caption) + '" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')">' +
                    '<figcaption>' + esc(x.caption) + (x.credit ? ' · Photo : ' + (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.credit) + '</a>' : esc(x.credit)) : '') + '</figcaption></figure>';
            }).join('') + (b.grid ? '</div>' : '') + '</div>';
        },
        plan: function(b) {
            function card(x) {
                return '<div class="g-plan-wrap"><button type="button" class="g-plan" data-img="' + esc(x.img) + '" data-title="' + esc(x.title) + '" data-credit="' + esc(x.credit || b.credit || '') + '" data-pdf="' + esc(x.pdf || '') + '" aria-label="Agrandir : ' + esc(x.title) + '">' +
                    '<img class="g-plan-img" src="' + esc(x.img) + '" alt="' + esc(x.title) + '" loading="lazy">' +
                    '<span class="g-plan-miss">Plan à ajouter : ' + esc(x.img) + '</span>' +
                    '<span class="g-plan-cap"><span><b>' + esc(x.title) + '</b>' + (x.d ? '<span class="d">' + esc(x.d) + '</span>' : '') + '</span><span class="g-plan-btn">Agrandir</span></span></button></div>';
            }
            var items = b.items || [b];
            var main = items.filter(function(x) { return x.main; }), extra = items.filter(function(x) { return !x.main; });
            if (!main.length) { main = items; extra = []; }
            var openL = 'Voir les autres plans (' + extra.length + ')', closeL = 'Masquer les autres plans';
            return '<div>' + head(b) + '<div class="g-plans g-plans-main">' + main.map(card).join('') + '</div>' +
                (extra.length ? '<button type="button" class="g-plans-toggle" aria-expanded="false" data-open="' + esc(openL) + '" data-close="' + esc(closeL) + '">' + esc(openL) + '</button>' +
                    '<div class="g-plans g-plans-extra" hidden>' + extra.map(card).join('') + '</div>' : '') +
                (b.credit ? '<span class="g-plan-credit">Source : ' + esc(b.credit) + '</span>' : '') + '</div>';
        },
        stats: function(b) { return stats(b.items); },
        list: function(b) { return head(b) + list(b.items); },
        paras: function(b) { return b.items.map(function(p) { return '<p class="g-p">' + esc(p) + '</p>'; }).join(''); },
        tip: function(b) { return '<div class="tip"><b>' + esc(b.label || 'À savoir') + '</b><p>' + esc(b.text) + '</p></div>'; },
        facts: function(b) { return '<dl class="act-facts">' + b.items.map(function(f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>'; },
        bullets: function(b) {
            return '<div class="g-box' + (b.warn ? ' warn-box' : '') + '">' + head(b) + '<ul class="clean">' + b.items.map(function(x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
                (b.after ? '<p class="g-after">' + esc(b.after) + '</p>' : '') + '</div>';
        },
        linkrow: function(b) { return '<div>' + head(b) + linkBtns(b.links) + '</div>'; },
        links: function(b) {
            return head(b) + '<div class="g-cards">' + b.items.map(function(x) {
                return '<div class="g-card"><div class="g-card-h">' + ic(x.i) + '<b>' + esc(x.t) + '</b></div>' +
                    (x.d || []).map(function(p) { return '<p>' + esc(p) + '</p>'; }).join('') + linkBtns(x.links) + '</div>';
            }).join('') + '</div>';
        },
        steps: function(b) {
            return head(b) + '<ol class="g-steps">' + b.items.map(function(x) {
                return '<li><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span>' + linkBtns(x.links) + '</li>';
            }).join('') + '</ol>';
        },
        dos: function(b) {
            return head(b) + '<ul class="g-dos">' + b.items.map(function(x) {
                return '<li class="' + (x.ok ? 'do' : 'dont') + '">' + ic(x.i) + '<div><span class="g-badge">' + (x.ok ? 'À faire' : 'À éviter') + '</span>' +
                    '<b>' + esc(x.n) + '. ' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></div></li>';
            }).join('') + '</ul>';
        },
        parts: function(b) {
            return '<div class="g-parts">' + b.items.map(function(x, i) {
                return '<article class="g-part"><div class="g-card-h">' + ic(x.i) + '<b>' + (i + 1) + '. ' + esc(x.t) + '</b></div>' +
                    '<p>' + esc(x.d) + '</p><ul class="clean">' + x.list.map(function(l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
                    (x.remember ? '<p class="g-remember"><b>À retenir :</b> ' + esc(x.remember) + '</p>' : '') + '</article>';
            }).join('') + '</div>';
        },
        checklist: function(b) {
            return '<ul class="g-check" data-key="' + esc(b.key) + '">' + b.items.map(function(x, i) {
                var id = 'chk-' + (++checkId);
                return '<li><input type="checkbox" id="' + id + '" data-i="' + i + '"><label for="' + id + '">' + esc(x) + '</label></li>';
            }).join('') + '</ul>';
        }
    };
    function blocks(bs) { return (bs || []).map(function(b) { return BLOCK[b.type] ? BLOCK[b.type](b) : ''; }).join(''); }

    /* Liste à cocher : mémorisée sur cet appareil seulement (si le navigateur le permet) */
    function initChecklists(root) {
        root.querySelectorAll('.g-check').forEach(function(ul) {
            var k = 'petit-annecien-check-' + ul.dataset.key, saved = [];
            try { saved = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { }
            ul.querySelectorAll('input').forEach(function(cb) {
                cb.checked = saved.indexOf(+cb.dataset.i) >= 0;
                cb.addEventListener('change', function() {
                    var on = [].filter.call(ul.querySelectorAll('input'), function(c) { return c.checked; }).map(function(c) { return +c.dataset.i; });
                    try { localStorage.setItem(k, JSON.stringify(on)); } catch (e) { }
                });
            });
        });
    }

    function render(sections) {
        return function(bodies) {
            sections.forEach(function(s) {
                var el = bodies[s.id];
                if (!el) return;
                var h = el.parentNode.querySelector(':scope > h2');
                if (h) { h.textContent = s.title; h.hidden = !!s.banner; }
                if (s.banner) el.parentNode.classList.add('with-banner');
                el.innerHTML = '<div class="guide">' + (s.banner ? banner(s) :
                    (s.sub ? '<p class="sub">' + esc(s.sub) + '</p>' : '')) +
                    (s.stats ? stats(s.stats) : '') +
                    (s.steps ? steps(s.steps) : '') +
                    (s.list ? list(s.list) : '') +
                    (s.faq ? faq(s.faq) : '') +
                    blocks(s.blocks) +
                    (s.note ? '<p class="sec-note">' + esc(s.note) + '</p>' : '') +
                    (s.sources ? sources(s.sources) : '') + '</div>';
                initChecklists(el);
            });
        };
    }

    window.renderUsmb = render(I.usmb);
    window.renderLogement = render(I.logement);
    window.renderVelo = render(I.velo || []);
    window.renderTransports = render(I.transports || []);
})();