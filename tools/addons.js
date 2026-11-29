/* ===== Ajouts communs aux trois styles (ajoutés à la fin du code par tools/build.mjs) ===== */

/* ---------- sens charge/décharge automatique ----------
   Pour une batterie à un seul capteur de puissance, sans réglage « inversée » :
   si le niveau % monte alors que la puissance indique une décharge (ou l'inverse) 3 fois de suite,
   le sens est corrigé et mémorisé dans le navigateur (par batterie). */
function __autoOK(u) {
  if (!u || __C.auto_sign === false || __C.invert_bat || u.pin || u.pout || u.pw2) return false;
  if (u.auto !== undefined) return !!u.auto;
  // batterie trouvée par la détection automatique (aucune batterie dans l'éditeur)
  return !(Array.isArray(__C.batteries) && __C.batteries.some(b => b && b.level));
}
function __calK(u, k, st) {
  try {
    if (!__autoOK(u)) return k;
    const C = __calK.c || (__calK.c = (() => { try { return JSON.parse(localStorage.getItem('rx-bcal') || '{}') || {} } catch (e) { return {} } })());
    const S = __calK.s || (__calK.s = {});
    const lv = parseFloat((st[u.lvl] || {}).state), raw = rd(st, u.pw);
    if (!isFinite(lv)) return C[u.lvl] || k;
    const s = S[u.lvl] || (S[u.lvl] = { l: lv, sc: 0 });
    if (Math.abs(raw) > 150 && Math.abs(lv - s.l) >= 1) {
      s.sc += Math.sign(raw) * Math.sign(lv - s.l); s.l = lv;
      if (Math.abs(s.sc) >= 3 && !C[u.lvl]) { C[u.lvl] = s.sc > 0 ? 1 : -1; try { localStorage.setItem('rx-bcal', JSON.stringify(C)) } catch (e) {} }
    } else if (Math.abs(lv - s.l) >= 1) s.l = lv;
    return C[u.lvl] || k;
  } catch (e) { return k }
}

/* ---------- module Caméras ----------
   Éléments affichés > Caméras : bouton 📷 dans la barre du bas.
   cameras : liste d'entités camera.* (vide = toutes, 6 maximum) ; cameras_path : lien vers un autre tableau de bord. */
(function () {
  try {
    const M = __C.modules || {};
    if (!M.cameras) return;
    const W = (__card.ownerDocument && __card.ownerDocument.defaultView) || globalThis;
    const LIST = (Array.isArray(__C.cameras) ? __C.cameras : (__C.cameras ? [__C.cameras] : []))
      .map(c => typeof c === 'string' ? c : (c && c.entity)).filter(c => /^camera\./.test(c || ''));
    const PATH = String(__C.cameras_path || '').trim();
    const ask = document.querySelector('.nv[data-n="ask"]');
    if (!ask || document.getElementById('camNv')) return;
    const nv = document.createElement('div');
    nv.className = 'nv'; nv.id = 'camNv'; nv.setAttribute('data-n', 'cam');
    nv.style.cssText = 'left:1130px;width:200px';
    nv.innerHTML = '<svg class="si" viewBox="0 0 24 24" style="color:#5fe6ff"><path d="M3.5 7.5h3l1.6-2.2h7.8l1.6 2.2h3v11h-17z"/><circle cx="12" cy="13" r="3.6"/></svg> Caméras';
    ask.parentNode.insertBefore(nv, ask);
    // barre resserrée pour laisser la place au bouton (les pastilles à droite ne bougent pas)
    const POS = { home: [40, 150], menu: [190, 265], hist: [455, 180], set: [635, 180], stat: [815, 150], cam: [965, 175], ask: [1140, 515] };
    ask.parentNode.querySelectorAll('.nv[data-n]').forEach(e => { const q = POS[e.getAttribute('data-n')]; if (q) { e.style.left = q[0] + 'px'; e.style.width = q[1] + 'px' } });
    // menu ☰ (toutes les vues) : entrée « 📷 Caméras » en premier
    const hb = document.getElementById('hamb'), hm = document.getElementById('hmenu');
    if (hb && hm) hb.addEventListener('click', () => { try {
      if (hm.style.display !== 'flex' || hm.querySelector('[data-cam]')) return;
      const ref = hm.querySelector('button'), d = document.createElement('button');
      d.setAttribute('data-cam', '1'); d.textContent = '📷 Caméras';
      if (ref) d.style.cssText = ref.style.cssText; d.style.borderColor = '#7fe6ff'; d.style.background = '#0b3a4a';
      d.addEventListener('click', e => { e.stopPropagation(); hm.style.display = 'none'; open() });
      hm.insertBefore(d, hm.firstChild);
    } catch (e) {} });

    const H = () => __card._hass;
    const ids = () => { const h = H(); if (!h || !h.states) return LIST; if (LIST.length) return LIST.filter(i => h.states[i]); return Object.keys(h.states).filter(i => i.indexOf('camera.') === 0).sort().slice(0, 6); };
    const name = i => { const h = H(), s = h && h.states && h.states[i]; return (s && s.attributes && s.attributes.friendly_name) || i.replace('camera.', '').replace(/_/g, ' '); };
    const url = (i, t) => { const h = H(), s = h && h.states && h.states[i], p = s && s.attributes && s.attributes.entity_picture; if (!p) return ''; const u = p + (p.indexOf('?') >= 0 ? '&' : '?') + '_=' + t; return h.hassUrl ? h.hassUrl(u) : u; };
    const more = i => __card.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: i } }));

    let P = null, timer = 0;
    // flux en direct (MJPEG de Home Assistant : marche avec toutes les caméras), sinon image rafraîchie
    const live = i => { const h = H(), s = h && h.states && h.states[i], tk = s && s.attributes && s.attributes.access_token; if (!tk) return ''; const u = '/api/camera_proxy_stream/' + i + '?token=' + tk; return h.hassUrl ? h.hassUrl(u) : u; };
    function close() { if (P) { P.style.display = 'none'; P.querySelectorAll('.camC img').forEach(im => { im.onerror = null; im.removeAttribute('src') }); const g = P.querySelector('.camG'); if (g) g.innerHTML = ''; } clearInterval(timer); timer = 0; }
    function refresh() {
      if (!P || P.style.display === 'none') return;
      const t = Date.now();
      P.querySelectorAll('.camC').forEach(c => {
        const i = c.getAttribute('data-id'), im = c.querySelector('img'); if (!im || !im._snap || im._busy) return;
        const u = url(i, t); if (!u) { c.classList.add('off'); return; }
        im._busy = true; const n = new Image();
        n.onload = () => { im.src = n.src; im._busy = false; c.classList.remove('off') };
        n.onerror = () => { im._busy = false; c.classList.add('off') };
        n.src = u;
      });
    }
    function open() {
      if (PATH && !LIST.length) { try { W.history.pushState(null, '', PATH); W.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })) } catch (e) {} return; }
      const st = document.getElementById('stage'); if (!st) return;
      if (!P) {
        P = document.createElement('div'); P.id = 'camP';
        P.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;z-index:2147480000;display:none;padding:0;background:rgba(4,10,24,.96);font-family:Inter,Roboto,sans-serif;color:#eaf6ff;pointer-events:auto';
        const css = document.createElement('style');
        css.textContent = '#camP .camH{position:absolute!important;left:30px;right:140px;top:24px;height:50px;display:flex;align-items:center;justify-content:space-between}#camP h2{margin:0;font:800 30px Inter,Roboto,sans-serif;letter-spacing:.12em;color:#7fe6ff}' +
          '#camP .camB{font:800 17px Inter,Roboto,sans-serif;color:#eaf6ff;background:rgba(20,60,110,.8);border:1px solid rgba(120,200,255,.6);border-radius:12px;padding:10px 18px;cursor:pointer;margin-left:10px}' +
          '#camP .camG{position:absolute!important;left:30px;right:30px;top:92px;bottom:26px;display:grid;gap:16px}#camP .camC{position:relative;border-radius:16px;overflow:hidden;background:#0b1626;border:1px solid rgba(120,200,255,.35);cursor:pointer;min-height:0;min-width:0}' +
          '#camP .camC img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;background:#000}#camP .camC span{position:absolute;left:12px;bottom:10px;font:800 18px Inter,Roboto,sans-serif;padding:5px 12px;border-radius:10px;background:rgba(0,0,0,.55)}' +
          '#camP .camC.off:after{content:"Caméra indisponible";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 20px Inter,Roboto,sans-serif;color:#8fa8c8}#camP .camE{font:600 20px Inter,Roboto,sans-serif;color:#9fb8d8;padding:30px}';
        P.appendChild(css);
        P.insertAdjacentHTML('beforeend', '<div class="camH"><h2>📷 CAMÉRAS</h2><div>' + (PATH ? '<button class="camB" data-c="path">↗ Tableau caméras</button>' : '') + '<button class="camB" data-c="close">✖ FERMER</button></div></div><div class="camG"></div>');
        P.addEventListener('click', e => {
          e.stopPropagation();
          const b = e.target.closest && e.target.closest('[data-c],.camC'); if (!b) return;
          const c = b.getAttribute('data-c');
          if (c === 'close') close();
          else if (c === 'path') { close(); try { W.history.pushState(null, '', PATH); W.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })) } catch (x) {} }
          else if (b.classList.contains('camC')) more(b.getAttribute('data-id'));
        });
        st.appendChild(P);
      }
      const L = ids(), g = P.querySelector('.camG');
      const cols = L.length <= 1 ? 1 : L.length <= 4 ? 2 : 3, rows = Math.max(1, Math.ceil(L.length / cols));
      g.style.gridTemplateColumns = 'repeat(' + cols + ',minmax(0,1fr))'; g.style.gridTemplateRows = 'repeat(' + rows + ',minmax(0,1fr))';
      g.innerHTML = L.length ? '' : '<div class="camE">Aucune caméra trouvée. Choisissez-les dans l’éditeur : Éléments affichés › Caméras.</div>';
      L.forEach(i => {
        const c = document.createElement('div'); c.className = 'camC'; c.setAttribute('data-id', i);
        const im = document.createElement('img'), u = live(i);
        im.onload = () => c.classList.remove('off');
        im.onerror = () => { im.onerror = null; im._snap = true; im._busy = false; refresh(); };
        if (u) im.src = u; else im._snap = true;
        c.appendChild(im);
        const n = document.createElement('span'); n.textContent = name(i); c.appendChild(n);
        g.appendChild(c);
      });
      P.style.display = 'block'; refresh(); clearInterval(timer); timer = setInterval(refresh, 2000);
    }
    nv.addEventListener('click', e => { e.stopPropagation(); open() });
  } catch (e) { console.error('caméras', e) }
})();
