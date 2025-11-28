/* player.js - loads a single video page based on URL param id */
(function(){
  function q(name){ const params = new URLSearchParams(location.search); return params.get(name); }
  const id = q('id');
  if(!id) return;
  loadDB().then(db=>{
    const vid = (db.videos||[]).find(v=>v.id===id);
    if(!vid) return;
    document.getElementById('page-title').textContent = vid.title;
    document.getElementById('title').textContent = vid.title;
    document.getElementById('desc').textContent = vid.description;
    document.getElementById('category').textContent = vid.category;
    document.getElementById('date').textContent = vid.uploadDate;

    const wrap = document.getElementById('player-wrap');
    const videoEl = document.createElement('video');
    videoEl.setAttribute('controls','');
    videoEl.setAttribute('playsinline','');
    videoEl.style.width='100%';
    const src = document.createElement('source');
    src.src = vid.videoUrl;
    src.type = 'video/mp4';
    videoEl.appendChild(src);
    wrap.innerHTML='';
    wrap.appendChild(videoEl);
    // related
    const relatedWrap = document.getElementById('related');
    const related = (db.videos||[]).filter(v=>v.category===vid.category && v.id!==vid.id).slice(0,6);
    if(related.length){
      const row = document.createElement('div'); row.className='row';
      row.innerHTML = `<h3>Relacionados</h3>`;
      const car = document.createElement('div'); car.className='carousel';
      related.forEach(v=>{
        const c = document.createElement('div'); c.className='card';
        c.innerHTML = `<img src="${v.thumb}" /><div class="meta"><strong>${v.title}</strong></div>`;
        c.onclick = ()=> location.href = 'video.html?id='+encodeURIComponent(v.id);
        car.appendChild(c);
      });
      row.appendChild(car);
      relatedWrap.appendChild(row);
    }
  });
})();
