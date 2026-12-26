(() => {
  'use strict';
  const key='prism-board-v1', statuses=['Planning','In progress','Complete'], colors=['violet','coral','teal','amber'];
  const samples=[
    {id:'sample-1',name:'Aurora Interface',description:'Explore a fresh visual system for a digital product.',status:'In progress',progress:65,color:'violet'},
    {id:'sample-2',name:'Canvas Identity',description:'Collect references and define a colorful brand direction.',status:'Planning',progress:20,color:'coral'},
    {id:'sample-3',name:'Motion Library',description:'A collection of reusable interface motion studies.',status:'Complete',progress:100,color:'teal'}
  ];
  const $=s=>document.querySelector(s), dialog=$('#editor'), form=$('#project-form'), field=n=>form.elements.namedItem(n);
  let items,filter='All',editing=null,noticeTimer;
  try {
    const saved=localStorage.getItem(key), parsed=saved?JSON.parse(saved):null;
    items=Array.isArray(parsed)?parsed.filter(p=>p && typeof p.id==='string' && typeof p.name==='string' && statuses.includes(p.status) && colors.includes(p.color) && Number.isFinite(p.progress) && p.progress>=0 && p.progress<=100):samples.map(p=>({...p}));
  } catch { items=samples.map(p=>({...p})); }
  function notify(message){ $('#notice').textContent=message; clearTimeout(noticeTimer); noticeTimer=setTimeout(()=>$('#notice').textContent='',2800); }
  function save(){ try{localStorage.setItem(key,JSON.stringify(items));return true;}catch{notify('Storage unavailable. Changes last for this session.');return false;} }
  function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
  function artwork(index){
    const shapes=[
      '<g transform="translate(130 63) rotate(-17)"><ellipse rx="46" ry="18" fill="#7455ce"/><ellipse rx="46" ry="18" cy="-8" fill="#9a81ed"/><ellipse rx="28" ry="11" cy="-8" fill="#d8c8ff"/><ellipse rx="12" ry="5" cy="-8" fill="#8063d7"/></g><circle cx="180" cy="35" r="7" fill="#f3eaff"/>',
      '<g transform="translate(130 62) rotate(-22)"><rect x="-38" y="-31" width="55" height="55" rx="12" fill="#e67583"/><rect x="-12" y="-17" width="50" height="50" rx="12" fill="#ffbfc1"/><path d="M-24-15h25M-24-6h18" stroke="#ffe7dc" stroke-width="3" stroke-linecap="round"/></g>',
      '<g transform="translate(130 62)"><path d="M0-35 40-13 0 10-40-13Z" fill="#b5f9e7"/><path d="M-40-13 0 10 0 39-40 16Z" fill="#41a9b5"/><path d="M0 10 40-13 40 16 0 39Z" fill="#218eab"/><path d="M0-35 40-13 0 10-40-13Z" fill="none" stroke="#e1fff2" stroke-width="2"/></g>',
      '<g transform="translate(130 62) rotate(15)"><path d="M0-38 34 24-34 24Z" fill="#e6994c"/><path d="M0-38 0 10-34 24Z" fill="#ffe5a0"/><path d="M0 10 34 24-34 24Z" fill="#f5ad60"/></g>'
    ];
    return '<svg viewBox="0 0 260 126" aria-hidden="true"><g stroke="#fff" stroke-opacity=".32" fill="none"><path d="M0 25H260M0 50H260M0 75H260M0 100H260M25 0V126M50 0V126M75 0V126M100 0V126M125 0V126M150 0V126M175 0V126M200 0V126M225 0V126M250 0V126"/><ellipse cx="130" cy="63" rx="77" ry="27" transform="rotate(-18 130 63)" stroke-dasharray="3 4"/></g><g fill="#fff" opacity=".8"><circle cx="48" cy="36" r="3"/><circle cx="207" cy="87" r="3"/></g>'+shapes[index%shapes.length]+'</svg>';
  }
  function render(){
    $('#total').textContent=items.length; $('#planning').textContent=items.filter(p=>p.status==='Planning').length;
    $('#progress').textContent=items.filter(p=>p.status==='In progress').length; $('#complete').textContent=items.filter(p=>p.status==='Complete').length;
    document.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active&&b.classList.contains('nav'));b.classList.toggle('selected',active&&b.classList.contains('chip'));b.setAttribute('aria-pressed',String(active));});
    const query=$('#search').value.trim().toLowerCase(), visible=items.filter(p=>(filter==='All'||p.status===filter)&&(p.name+' '+(p.description||'')).toLowerCase().includes(query));
    const cards=$('#cards');cards.replaceChildren();
    visible.forEach(p=>{
      const card=node('article','card'),art=node('div','art '+p.color);art.innerHTML=artwork(colors.indexOf(p.color));
      const body=node('div','card-body'),badge=node('span','status '+p.status.toLowerCase().replaceAll(' ','-'),p.status);
      body.append(badge,node('h3','',p.name),node('p','',p.description||'No description yet.'));
      const bottom=node('div','card-bottom'),label=node('div','progress-label');label.append(node('span','','Progress'),node('span','',p.progress+'%'));
      const track=node('div','track'),bar=node('div','bar');track.setAttribute('role','progressbar');track.setAttribute('aria-label','Project progress');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');track.setAttribute('aria-valuenow',String(p.progress));bar.style.width=p.progress+'%';track.append(bar);
      const edit=node('button','edit','Edit project');edit.type='button';edit.addEventListener('click',()=>openEditor(p.id));
      bottom.append(label,track,edit);body.append(bottom);card.append(art,body);cards.append(card);
    });
    $('#empty').hidden=visible.length>0;
  }
  function openEditor(id=null){
    editing=id;const p=items.find(x=>x.id===id);form.reset();$('#editor-title').textContent=p?'Edit project':'New project';$('#delete-project').hidden=!p;
    if(p)for(const n of ['name','description','status','progress','color'])field(n).value=p[n]??'';
    $('#progress-value').textContent=field('progress').value+'%';dialog.showModal();field('name').focus();
  }
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;render();}));
  $('#search').addEventListener('input',render);$('#new-project').addEventListener('click',()=>openEditor());$('#close-editor').addEventListener('click',()=>dialog.close());
  field('progress').addEventListener('input',()=>{const n=Number(field('progress').value);$('#progress-value').textContent=n+'%';if(n<100&&field('status').value==='Complete')field('status').value='In progress';if(n===100)field('status').value='Complete';});
  field('status').addEventListener('change',()=>{if(field('status').value==='Complete')field('progress').value=100;else if(Number(field('progress').value)===100)field('progress').value=95;$('#progress-value').textContent=field('progress').value+'%';});
  form.addEventListener('submit',e=>{e.preventDefault();const name=field('name').value.trim();if(!name){field('name').focus();return;}
    const p={id:editing||(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),name,description:field('description').value.trim(),status:field('status').value,progress:Number(field('progress').value),color:field('color').value};
    if(editing)items=items.map(x=>x.id===editing?p:x);else items.unshift(p);const saved=save();dialog.close();filter='All';$('#search').value='';render();if(saved)notify('Project saved');
  });
  $('#delete-project').addEventListener('click',()=>{if(!editing||!confirm('Delete this project from this device?'))return;items=items.filter(p=>p.id!==editing);const saved=save();dialog.close();render();if(saved)notify('Project deleted');});
  render();
})();
