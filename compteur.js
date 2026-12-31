// Compteur de visites GoatCounter, sans script tiers ni cookie : une requête par page ouverte (paramètres : https://www.goatcounter.com/help/pixel).
// Seulement à l'adresse publique ; un échec (hors ligne, bloqueur) est sans effet. « skipgc » est la clé d'exclusion de GoatCounter.
(() => {
  const lire = () => { try { return localStorage.getItem('skipgc') === 't'; } catch (e) { return false; } };
  const ecrire = v => { try { if (v) localStorage.setItem('skipgc', 't'); else localStorage.removeItem('skipgc'); } catch (e) { /* stockage bloqué */ } };
  const page = location.pathname.startsWith('/videos') ? ['/vitrine-videos', 'Vitrine : les vidéos'] : ['/vitrine', 'Vitrine : accueil'];
  if (!lire() && !navigator.webdriver && location.hostname === 'tontondeco-plongee.fr' && window.top === window) {
    let d = ''; try { if (document.referrer && new URL(document.referrer).host !== location.host) d = document.referrer; } catch (e) { /* provenance illisible */ }
    const q = new URLSearchParams({ p: page[0], t: page[1], r: d, rnd: Math.random().toString(36).slice(2, 7) });
    const envoyer = () => { try { navigator.sendBeacon('https://tonton-deco.goatcounter.com/count?' + q); } catch (e) { /* sans effet */ } };
    // Page préchargée par le navigateur : comptée seulement quand elle est vraiment affichée.
    if (document.visibilityState === 'visible') envoyer(); else document.addEventListener('visibilitychange', envoyer, { once: true });
  }
  const b = document.getElementById('nocount'), t = document.getElementById('nocount-s');
  if (!b) return;
  const montrer = () => { b.textContent = lire() ? 'Compter à nouveau mes visites' : 'Ne pas compter mes visites sur cet appareil'; t.textContent = lire() ? '✓ Vos visites ne sont pas comptées ici.' : ''; };
  b.onclick = () => { ecrire(!lire()); montrer(); };
  montrer();
})();
