(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const hideLoader = () => { const loader=$('.preloader'); if(loader) setTimeout(()=>loader.classList.add('done'),350); };
  if(document.readyState==='complete') hideLoader(); else window.addEventListener('load',hideLoader,{once:true});
  // Responsive navigation
  const toggle=$('.menu-toggle'), nav=$('.main-nav');
  if(toggle && nav){
    const setMenuOpen=open=>{
      nav.classList.toggle('open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
      document.body.classList.toggle('nav-open',open);
    };
    toggle.addEventListener('click',()=>setMenuOpen(toggle.getAttribute('aria-expanded')!=='true'));
    $$('.main-nav a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape' && nav.classList.contains('open')){
        setMenuOpen(false);
        toggle.focus();
      }
    });
  }
  // Collection filtering and search
  const cards=$$('.collection-card'), filters=$$('.filter-btn'), search=$('#modelSearch'), empty=$('#emptyState');
  let active='all';
  const update=()=>{let shown=0;const term=(search?.value||'').trim().toLowerCase();cards.forEach(card=>{const matchCat=active==='all'||card.dataset.category===active;const matchText=(card.dataset.name||'').includes(term);const visible=matchCat&&matchText;card.hidden=!visible;if(visible)shown++;});if(empty)empty.hidden=shown!==0;};
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');active=btn.dataset.filter;update();}));if(search)search.addEventListener('input',update);
  // Model detail page uses the car query string; all data stays local.
  const models={
    red:{name:'RED CHROME',category:'HYPERCAR SERIES',edition:'RC—01',finish:'CHROME RED',image:'assets/images/red-chrome.jpg',description:'A vivid red finish with a sculpted silhouette and unmistakable presence. Red Chrome brings a bold, confident character to the TOYRACER lineup.'},
    black:{name:'BLACK BEAST 63',category:'TRACK SERIES',edition:'BB—63',finish:'MATTE BLACK / RED',image:'assets/images/black-beast.jpg',description:'Stealth-inspired bodywork, sharp lines and a striking racing identity. Black Beast 63 is made for a miniature machine with a track-first attitude.'},
    white:{name:'WHITE APEX',category:'GRAND TOURER',edition:'WA—03',finish:'PEARL WHITE',image:'assets/images/white-apex.jpg',description:'Clean pearl-white styling balanced with a confident performance stance. White Apex brings a refined grand-touring feel to the collection.'},
    silver:{name:'SILVER GT',category:'HYPERCAR SERIES',edition:'SG—04',finish:'METALLIC SILVER',image:'assets/images/silver-gt.jpg',description:'A refined silver finish, muscular proportions and modern grand-touring character. Silver GT completes the lineup with understated presence.'}
  };
  if(document.body.dataset.page==='model'){
    const key=new URLSearchParams(location.search).get('car')||'red';const m=models[key]||models.red;
    const set=(id,value)=>{const el=$(id);if(el)el.textContent=value;};
    set('#crumbName',m.name);set('#modelCategory',m.category);set('#modelEdition',m.edition);set('#modelFinish',m.finish);set('#modelDescription',m.description);
    const title=$('#modelName');if(title){const parts=m.name.split(' ');title.innerHTML=parts.slice(0,-1).join(' ')+'<br><em>'+parts.at(-1)+'.</em>';}
    const img=$('#modelImage');if(img){img.src=m.image;img.alt=m.name+' miniature supercar';}document.title=m.name+' — TOYRACER';
  }
  // Contact demo: validates and opens a prefilled email draft; no data is stored.
  const form=$('#contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const subject=encodeURIComponent('TOYRACER enquiry — '+data.get('topic'));const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nTopic: '+data.get('topic')+'\n\n'+data.get('message'));const note=$('#formNote');if(note){note.textContent='Your email app should open with the message prepared. If it does not, copy your message and contact the site owner.';note.className='form-note success';}location.href='mailto:hello@toyracer.example?subject='+subject+'&body='+body;});
})();
