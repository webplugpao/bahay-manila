// Generic Modals
function openModal(mod){mod.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeModal(mod){mod.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.addEventListener('click',(e)=>{
  const t=e.target;
  if(t.closest('[data-modal-open]')){
    const sel=t.closest('[data-modal-open]').getAttribute('data-modal-target');
    const mod=document.querySelector(sel);
    if(mod) openModal(mod);
  }
  if(t.closest('[data-modal-close]')){
    const mod=t.closest('.modal');
    if(mod) closeModal(mod);
  }
  if(t.classList.contains('modal-backdrop')){
    closeModal(t.parentElement);
  }
});

// Filipino Promo Popup (first visit per 24h)
(function(){
  const key='promo_seen_at';
  const now=Date.now();
  const last=Number(localStorage.getItem(key)||0);
  if(now-last>24*60*60*1000){
    const el=document.createElement('div');
    el.className='modal';
    el.id='promo';
    el.setAttribute('aria-hidden','false');
    el.innerHTML=`<div class="modal-backdrop" data-modal-close></div>
      <div class="modal-content"><button class="modal-close" data-modal-close aria-label="Close">×</button>
        <h3>🍧 Halo-Halo Happy Hour</h3>
        <p>Buy 1 get 1 half off • Weekdays 2–5pm. Show this popup to redeem.</p>
        <button class="btn primary" data-modal-close>Tara na!</button>
      </div>`;
    document.body.appendChild(el);
    localStorage.setItem(key,String(now));
  }
})();

// Gallery Lightbox
(function(){
  document.querySelectorAll('[data-lightbox]')
    .forEach(a=>a.addEventListener('click',e=>{
      e.preventDefault();
      const src=a.getAttribute('href');
      const m=document.createElement('div');
      m.className='modal lightbox';
      m.setAttribute('aria-hidden','false');
      m.innerHTML=`<div class="modal-backdrop" data-modal-close></div>
        <div class="modal-content">
          <button class="modal-close" data-modal-close aria-label="Close">×</button>
          <img src="${src}" alt="Preview">
        </div>`;
      document.body.appendChild(m);
    }));
})();
