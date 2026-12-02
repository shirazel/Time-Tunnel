/* מנהרת הזמן: הודעת פרטיות קטנה שצפה בתחתית המסך עד שמאשרים אותה. שומרת את האישור בדפדפן בלבד. */
(function(){
  var KEY = 'ttPrivacyOk', VER = '2026-12-02';
  function ok(){ try { return localStorage.getItem(KEY) === VER; } catch(e){ return false; } }
  window.ttPrivacyOk = ok;
  window.ttPrivacyAsk = function(){ var b = document.getElementById('ttPrivacy'); if (b){ b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); try { b.querySelector('button').focus(); } catch(e){} } };
  if (ok()) return;
  var css = document.createElement('style');
  css.textContent = '#ttPrivacy{position:fixed;z-index:60;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);width:min(620px,calc(100% - 24px));direction:rtl;'
    + 'display:flex;gap:14px;align-items:center;padding:12px 16px;border-radius:14px;border:1px solid rgba(232,185,74,.7);'
    + 'background:linear-gradient(180deg,rgba(34,22,8,.96),rgba(16,10,4,.97));color:#f7efdc;font:400 14px/1.5 Heebo,"Segoe UI",Arial,sans-serif;'
    + 'box-shadow:0 10px 30px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,227,161,.15)}'
    + '#ttPrivacy p{margin:0;flex:1}#ttPrivacy a{color:#ffe3a1;font-weight:700}'
    + '#ttPrivacy button{flex:none;cursor:pointer;font:800 15px Heebo,Arial,sans-serif;color:#3a2200;min-height:44px;padding:8px 18px;border-radius:999px;border:1px solid #b9821f;background:linear-gradient(180deg,#ffe3a1,#e8b94a 55%,#b9821f)}'
    + '#ttPrivacy button:focus-visible,#ttPrivacy a:focus-visible{outline:2px solid #ffe3a1;outline-offset:3px}'
    + '#ttPrivacy.nudge{animation:ttNudge .5s 2}@keyframes ttNudge{0%,100%{transform:translateX(-50%)}25%{transform:translateX(calc(-50% - 6px))}75%{transform:translateX(calc(-50% + 6px))}}'
    + '@media (max-width:520px){#ttPrivacy{flex-direction:column;align-items:stretch;text-align:center}}'
    + '@media (prefers-reduced-motion:reduce){#ttPrivacy.nudge{animation:none}}';
  document.head.appendChild(css);
  var box = document.createElement('div'); box.id = 'ttPrivacy'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'פרטיות');
  var p = document.createElement('p');
  p.appendChild(document.createTextNode('האתר לא משתמש בעוגיות מעקב או פרסום. הוא שומר בדפדפן רק את מה שצריך כדי לעבוד. כדי להעלות אירוע או לפתוח מרחב זמן, אשרו את '));
  var a = document.createElement('a'); a.href = 'privacy.html'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'מדיניות הפרטיות'; p.appendChild(a);
  p.appendChild(document.createTextNode('.'));
  var b = document.createElement('button'); b.type = 'button'; b.textContent = 'קראתי ומאשר/ת';
  b.addEventListener('click', function(){ try { localStorage.setItem(KEY, VER); } catch(e){} box.remove(); document.dispatchEvent(new Event('ttprivacyok')); });
  box.appendChild(p); box.appendChild(b);
  var add = function(){ document.body.appendChild(box); };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
