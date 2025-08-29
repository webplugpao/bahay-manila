(function(){
  const key='theme';
  const btn=document.getElementById('theme-toggle');
  const apply=(m)=>{ m==='dark' ? document.body.classList.add('dark') : document.body.classList.remove('dark'); };
  let pref=localStorage.getItem(key)||'';
  if(!pref){ pref=window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  apply(pref);
  if(btn){
    btn.addEventListener('click',()=>{
      pref=document.body.classList.toggle('dark')?'dark':'light';
      localStorage.setItem(key,pref);
    });
  }
})();
