/* app.js - controls homepage rendering, search, categories, and banner */
(async function init(){
  const db = await loadDB();
  const videos = db.videos || [];
  const listsWrap = document.getElementById('lists');
  const categoriesWrap = document.getElementById('categories');
  const searchInput = document.getElementById('search');

  // build categories
  const cats = [...new Set(videos.map(v=>v.category))];
  cats.unshift('Todos');
  cats.forEach(c=>{
    const b = document.createElement('button');
    b.className='btn';
    b.textContent=c;
    b.onclick = ()=>renderLists(c);
    categoriesWrap.appendChild(b);
  });

  // banner default
  const bannerTitle = document.getElementById('banner-title');
  const bannerDesc = document.getElementById('banner-desc');
  const watchBtn = document.getElementById('watch-btn');

  function setBanner(video){
    const banner = document.getElementById('banner');
    banner.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.0), rgba(0,0,0,0.8)), url('${video.thumb}')`;
    bannerTitle.textContent = video.title;
    bannerDesc.textContent = video.description;
    watchBtn.href = 'video.html?id=' + encodeURIComponent(video.id);
  }

  if(videos[0]) setBanner(videos[0]);

  function makeCard(v){
    const c = document.createElement('div'); c.className='card';
    c.innerHTML = `<img src="${v.thumb}" alt="${v.title}" />
      <div class="meta"><strong>${v.title}</strong><div style="font-size:13px;color:#bdbdbd">${v.category}</div></div>`;
    c.onclick = ()=> location.href = 'video.html?id='+encodeURIComponent(v.id);
    return c;
  }

  function renderLists(filter='Todos', query=''){
    listsWrap.innerHTML = '';
    const grouped = {};
    for(const v of videos){
      if(filter!=='Todos' && v.category!==filter) continue;
      if(query && !(v.title.toLowerCase().includes(query) || v.description.toLowerCase().includes(query))) continue;
      (grouped[v.category] = grouped[v.category]||[]).push(v);
    }
    for(const cat in grouped){
      const row = document.createElement('div'); row.className='row';
      row.innerHTML = `<h3>${cat}</h3>`;
      const car = document.createElement('div'); car.className='carousel';
      grouped[cat].forEach(v=> car.appendChild(makeCard(v)));
      row.appendChild(car);
      listsWrap.appendChild(row);
    }
  }

  renderLists();

  searchInput.addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    if(!q) renderLists();
    else renderLists('Todos', q);
  });
})();
