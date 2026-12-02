/* מנהרת הזמן: הודעת פרטיות קטנה שצפה בתחתית המסך עד שבוחרים.
   "מאשר/ת הכול": אישור מדיניות הפרטיות + הפיקסל של מטא (רק בדף שהגדיר TT_PIXEL, כלומר המנהרה הראשית).
   "רק מה שהכרחי": אישור מדיניות הפרטיות בלבד, בלי פיקסל.
   הבחירה נשמרת בדפדפן בלבד. אפשר לשנות אותה מדף מדיניות הפרטיות. */
(function(){
  var KEY = 'ttPrivacyOk', ADS = 'ttAds', VER = '2026-12-02b';
  function get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function set(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  function ok(){ return get(KEY) === VER; }
  window.ttPrivacyOk = ok;
  window.ttPrivacyAsk = function(){ var b = document.getElementById('ttPrivacy'); if (b){ b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); try { b.querySelector('button').focus(); } catch(e){} } };
  window.ttPrivacyReset = function(){ try { localStorage.removeItem(KEY); localStorage.removeItem(ADS); } catch(e){} };

  function loadPixel(){
    var id = window.TT_PIXEL; if (!id || window.fbq) return;
    /* Meta Pixel, standard snippet */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', id); fbq('track', 'PageView');
  }
  if (ok()){ if (get(ADS) === 'yes') loadPixel(); return; }

  var css = document.createElement('style');
  css.textContent = '#ttPrivacy{position:fixed;z-index:60;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);width:min(680px,calc(100% - 24px));direction:rtl;'
    + 'display:flex;gap:14px;align-items:center;padding:12px 16px;border-radius:14px;border:1px solid rgba(232,185,74,.7);'
    + 'background:linear-gradient(180deg,rgba(34,22,8,.96),rgba(16,10,4,.97));color:#f7efdc;font:400 14px/1.5 Heebo,"Segoe UI",Arial,sans-serif;'
    + 'box-shadow:0 10px 30px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,227,161,.15)}'
    + '#ttPrivacy p{margin:0;flex:1}#ttPrivacy a{color:#ffe3a1;font-weight:700}'
    + '#ttPrivacy .btns{display:flex;gap:8px;flex:none}'
    + '#ttPrivacy button{cursor:pointer;font:800 15px Heebo,Arial,sans-serif;min-height:44px;padding:8px 16px;border-radius:999px}'
    + '#ttPrivacy .all{color:#3a2200;border:1px solid #b9821f;background:linear-gradient(180deg,#ffe3a1,#e8b94a 55%,#b9821f)}'
    + '#ttPrivacy .need{color:#ffe3a1;border:1px solid rgba(232,185,74,.7);background:transparent}'
    + '#ttPrivacy button:focus-visible,#ttPrivacy a:focus-visible{outline:2px solid #ffe3a1;outline-offset:3px}'
    + '#ttPrivacy.nudge{animation:ttNudge .5s 2}@keyframes ttNudge{0%,100%{transform:translateX(-50%)}25%{transform:translateX(calc(-50% - 6px))}75%{transform:translateX(calc(-50% + 6px))}}'
    + '@media (max-width:560px){#ttPrivacy{flex-direction:column;align-items:stretch;text-align:center}#ttPrivacy .btns{justify-content:center}}'
    + '@media (prefers-reduced-motion:reduce){#ttPrivacy.nudge{animation:none}}';
  document.head.appendChild(css);
  var box = document.createElement('div'); box.id = 'ttPrivacy'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'פרטיות');
  var p = document.createElement('p');
  p.appendChild(document.createTextNode('האתר שומר בדפדפן רק את מה שצריך כדי לעבוד. אם תאשרו הכול, נשתמש גם בפיקסל של מטא כדי למדוד את הפרסום של האתר. כדי להעלות אירוע או לפתוח מרחב זמן צריך לאשר את '));
  var a = document.createElement('a'); a.href = 'privacy.html'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'מדיניות הפרטיות'; p.appendChild(a);
  p.appendChild(document.createTextNode('.'));
  var btns = document.createElement('div'); btns.className = 'btns';
  function choose(ads){ set(KEY, VER); set(ADS, ads ? 'yes' : 'no'); box.remove(); if (ads) loadPixel(); document.dispatchEvent(new Event('ttprivacyok')); }
  var all = document.createElement('button'); all.type = 'button'; all.className = 'all'; all.textContent = 'מאשר/ת הכול';
  all.addEventListener('click', function(){ choose(true); });
  var need = document.createElement('button'); need.type = 'button'; need.className = 'need'; need.textContent = 'רק מה שהכרחי';
  need.addEventListener('click', function(){ choose(false); });
  btns.appendChild(all); btns.appendChild(need);
  box.appendChild(p); box.appendChild(btns);
  var add = function(){ document.body.appendChild(box); };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
