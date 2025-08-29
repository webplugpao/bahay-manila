fetch('data/menu.json')
  .then(r=>r.json())
  .then(data=>{
    const root=document.getElementById('menu-sections');
    if(!root) return;
    data.sections.forEach(sec=>{
      const wrap=document.createElement('section');
      wrap.className='menu-section';
      wrap.innerHTML=`<h2>${sec.title}</h2>`;
      const items=document.createElement('div');
      items.className='menu-items';
      sec.items.forEach(it=>{
        const row=document.createElement('div');
        row.className='menu-item';
        const badges=(it.tags||[]).map(t=>`<span class="tag ${t.toLowerCase()==='spicy'?'hot':''}">${t}</span>`).join(' ');
        row.innerHTML=`
          <div>
            <div class="name">${it.name}</div>
            <div class="muted">${it.desc||''}</div>
            <div class="badges">${badges}</div>
          </div>
          <div class="price">$${it.price}</div>`;
        items.appendChild(row);
      });
      wrap.appendChild(items);
      root.appendChild(wrap);
    });
  });
