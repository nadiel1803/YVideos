/* admin.js - very small local admin that edits database.json in memory.
Note: saving to the local file requires a backend. This demo only updates UI and offers a 'download JSON' button.
If you connect Firebase, replace load/save with Firestore calls.
*/
(async function(){
  const db = await loadDB();
  const itemsWrap = document.getElementById('items');
  const form = document.getElementById('upload-form');

  function refreshList(){
    itemsWrap.innerHTML = '';
    (db.videos||[]).forEach(v=>{
      const el = document.createElement('div');
      el.className='card';
      el.style.display='flex';
      el.style.justifyContent='space-between';
      el.style.alignItems='center';
      el.style.padding='8px';
      el.innerHTML = `<div style="display:flex;gap:12px;align-items:center"><img src="${v.thumb}" style="width:80px;height:48px;object-fit:cover"/><div><strong>${v.title}</strong><div style="font-size:13px;color:#bdbdbd">${v.category}</div></div></div>
        <div>
          <button class="btn" data-id="${v.id}" data-action="edit">Editar</button>
          <button class="btn" data-id="${v.id}" data-action="del">Excluir</button>
        </div>`;
      itemsWrap.appendChild(el);
    });
  }
  refreshList();

  itemsWrap.addEventListener('click', (e)=>{
    const b = e.target.closest('button');
    if(!b) return;
    const id = b.dataset.id;
    const action = b.dataset.action;
    if(action==='del'){
      const idx = db.videos.findIndex(x=>x.id===id);
      if(idx>-1) db.videos.splice(idx,1);
      refreshList();
    }else if(action==='edit'){
      const v = db.videos.find(x=>x.id===id);
      if(!v) return;
      document.getElementById('title').value = v.title;
      document.getElementById('desc').value = v.description;
      document.getElementById('cat').value = v.category;
      document.getElementById('date').value = v.uploadDate;
      document.getElementById('videoUrl').value = v.videoUrl;
      document.getElementById('thumbUrl').value = v.thumb;
    }
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const id = 'vid-' + Math.random().toString(36).slice(2,9);
    const vobj = {
      id,
      title: document.getElementById('title').value,
      description: document.getElementById('desc').value,
      category: document.getElementById('cat').value || 'Geral',
      uploadDate: document.getElementById('date').value || new Date().toISOString().slice(0,10),
      videoUrl: document.getElementById('videoUrl').value || 'assets/videos/sample.mp4',
      thumb: document.getElementById('thumbUrl').value || 'assets/thumbnails/sample.jpg'
    };
    db.videos.push(vobj);
    refreshList();
    alert('Item adicionado na memória. Faça download do JSON pela opção abaixo para salvar localmente.');
  });

  // download current JSON
  const dlBtn = document.createElement('a');
  dlBtn.className='btn';
  dlBtn.style.marginTop='12px';
  dlBtn.textContent = 'Download database.json';
  dlBtn.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(db, null, 2));
  dlBtn.download = 'database.json';
  document.body.appendChild(dlBtn);
})();
