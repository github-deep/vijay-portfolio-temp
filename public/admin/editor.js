if (window.top !== window.self) throw new Error("Open the editor in its own tab.")
const $=id=>document.getElementById(id),body=$('article'),title=$('heading'),key='vp-editor-local-2'
let drafts={},id,cover,dirty=false,timer,range,inline
try{drafts=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
function tell(s){$('notice').textContent=s;$('notice').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('notice').hidden=true,3200)}
function words(s){return s.trim().split(/\s+/).filter(Boolean).length}
function sync(edit=true){if(edit){dirty=true;$('status').textContent='Unsaved changes'}
let n=words(sourceMode?$('raw').value:body.innerText),l=words($('desc').value);$('count').textContent=n+' words  ·  '+Math.max(1,Math.ceil(n/210))+' min read';$('meta').textContent=$('category').value+'   /   '+($('date').value?new Date($('date').value+'T12:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'Undated');$('limit').textContent=l+' / 39 words';$('limit').className=l>39?'accent':''}
function showPic(){let p=$('pic');p.hidden=$('remove').hidden=!cover;if(cover)p.src=cover;else p.removeAttribute('src');$('replace').textContent=cover?'Change image':'Add cover'}
function openPost(a,k){closeColours();saved=null;if(dirty&&!confirm('Discard unsaved edits and switch posts?'))return;id=k;title.textContent=a.title;body.innerHTML=clean(a.body);cover=a.cover||'';
 postPath=a.path||'';sha=a.sha||'';sourceMode=a.source!=null;$('raw').value=a.source||'';$('rawPanel').hidden=!sourceMode;body.hidden=sourceMode;document.querySelector('nav').hidden=sourceMode;
 $('tags').value=(a.tags||[]).join(', ');$('summary').value=a.summary||'';$('slug').value=a.slug||postPath.split('/')[0];$('slug').disabled=!!postPath;
 coverChanged=!!a.coverChanged;bodyChanged=!!a.bodyChanged;
 showPic();for(let f of ['desc','date','category'])$(f).value=a[f];dirty=false;range=null;$('list').close();$('status').textContent=k?'Saved locally':'Local copy';sync(false);scrollTo(0,0)}
$('fresh').onclick=()=>{openPost({title:'',body:'',desc:'',date:new Date().toLocaleDateString('sv-SE'),category:'Stories',cover:''});title.focus()}
document.execCommand('defaultParagraphSeparator',false,'p');document.querySelector('main').oninput=()=>sync()
for(let el of [body,title])el.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}
body.ondrop=e=>e.preventDefault()
document.querySelectorAll('[data-c]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{body.focus();let c=b.dataset.c;if(['blockquote','h2'].includes(c))document.execCommand('formatBlock',false,document.queryCommandValue('formatBlock')==c?'p':c);else document.execCommand(c);sync()}})
let saved=null,mode='ink'
const colours={ink:['#ffffff','#ffa77e','#ff8585','#ffd975','#a8e5aa','#81dce0','#92bfff','#cfadff','#ffa8d2'],high:['#544f48','#794021','#762b39','#705309','#205738','#15525c','#243f74','#503379','#6b3054']}
function remember(){const sel=getSelection();if(sel.rangeCount&&body.contains(sel.getRangeAt(0).commonAncestorContainer))saved=sel.getRangeAt(0).cloneRange()}
document.addEventListener('selectionchange',remember)
function closeColours(){$('palette').hidden=true;for(const k of ['ink','high'])$(k).setAttribute('aria-expanded','false')}
function paint(value){
 if(!saved||saved.collapsed||!body.contains(saved.commonAncestorContainer)){tell('Select words in the article first.');return}
 const r=saved.cloneRange();body.focus();const sel=getSelection();sel.removeAllRanges();sel.addRange(r)
 document.execCommand('styleWithCSS',false,true)
 const ok=document.execCommand(mode==='ink'?'foreColor':'hiliteColor',false,value)
 document.execCommand('styleWithCSS',false,false)
 if(ok){bodyChanged=true;sync();remember();closeColours()}else tell('This browser could not apply the colour.')
}
for(const k of ['ink','high']){
 $(k).onmousedown=e=>{remember();e.preventDefault()}
 $(k).onclick=()=>{
 if(mode===k&&!$('palette').hidden){closeColours();return}
 closeColours();mode=k;$('palette').hidden=false;$(k).setAttribute('aria-expanded','true')
 $('kind').textContent=k==='ink'?'Text colour':'Highlight colour'
 $('clearTone').textContent=k==='ink'?'Default white':'Remove highlight'
 $('custom').value=colours[k][k==='ink'?1:3]
 $('tones').replaceChildren()
 colours[k].forEach((v,i)=>{let b=document.createElement('button');b.style.backgroundColor=v;b.title=['Neutral','Orange','Red','Gold','Green','Teal','Blue','Purple','Pink'][i];b.setAttribute('aria-label',b.title);b.onmousedown=e=>e.preventDefault();b.onclick=()=>paint(v);$('tones').append(b)})
 }}
$('shut').onclick=closeColours
$('apply').onclick=()=>paint($('custom').value)
$('clearTone').onclick=()=>paint(mode==='ink'?'#ffffff':'transparent')
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeColours()})
$('insert').onclick=()=>{inline=true;let s=getSelection();range=s.rangeCount&&body.contains(s.getRangeAt(0).commonAncestorContainer)?s.getRangeAt(0).cloneRange():null;$('file').click()}
$('replace').onclick=()=>{inline=false;$('file').click()};$('remove').onclick=()=>{cover='';coverChanged=true;showPic();sync()}
$('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value='';try{let i=await createImageBitmap(f),c=document.createElement('canvas'),r=Math.min(1,1500/Math.max(i.width,i.height));c.width=i.width*r;c.height=i.height*r;c.getContext('2d').drawImage(i,0,0,c.width,c.height);let url=c.toDataURL('image/webp',.86);if(inline){body.focus();let s=getSelection();if(!range){range=document.createRange();range.selectNodeContents(body);range.collapse(false)}s.removeAllRanges();s.addRange(range);document.execCommand('insertImage',false,url);bodyChanged=true}else{cover=url;coverChanged=true;showPic()}sync()}catch{tell('Try a JPEG, PNG or WebP photo.')}}
$('save').onclick=()=>{let k=id||Date.now(),d={...drafts,[k]:snapshot()};try{localStorage.setItem(key,JSON.stringify(d));id=k;drafts=d;dirty=false;$('status').textContent='Saved locally';tell('Draft saved in My posts')}catch{tell('Unable to save locally. Download a reading copy instead.')}}
function render(){let h=document.createElement('h1'),m=$('meta').cloneNode(true),r=body.cloneNode(true);m.removeAttribute('id');m.className='accent';r.hidden=false;if(sourceMode)r.innerHTML=clean(marked.parse($('raw').value));r.id='read';r.removeAttribute('contenteditable');h.textContent=title.innerText||'Untitled';$('paper').replaceChildren(m,h,r)}
$('preview').onclick=()=>{render();$('message').textContent=demo?'Preview mode · Publishing disabled':postPath?'Review changes before updating the live post.':'Review before publishing to vijaypratap.com.';$('publish').disabled=demo;$('publish').textContent=demo?'Preview only':postPath?'Update live post':'Publish';$('viewer').showModal();$('viewer').scrollTop=0}
$('mobile').onclick=()=>{$('mobile').textContent=$('viewer').classList.toggle('mobile')?'Full width':'Phone width'}
$('download').onclick=()=>{render();let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>',document.querySelector('style').textContent,'body{max-width:720px;margin:auto;padding:5%}</style>',$('paper').innerHTML],{type:'text/html'}));a.download=(title.innerText.trim()||'Story')+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=''}}
const demo=location.origin!=='https://vijaypratap.com'
let sha='',postPath='',sourceMode=false,bodyChanged=false,coverChanged=false,examples=[],paths=[],busy=false
function clean(s){return DOMPurify.sanitize(s,{ALLOWED_TAGS:'p div span strong em i b blockquote ol ul li pre code mark h1 h2 h3 figure figcaption img a hr br sub sup u s'.split(' '),ALLOWED_ATTR:['alt','src','href','title','style','loading','decoding'],ALLOW_DATA_ATTR:false})}
function snapshot(){return {title:title.innerText.trim(),source:sourceMode?$('raw').value:null,body:clean(body.innerHTML),cover,desc:$('desc').value,date:$('date').value,category:$('category').value,summary:$('summary').value,tags:$('tags').value.split(',').map(t=>t.trim()).filter(Boolean),path:postPath,sha,slug:$('slug').value,bodyChanged,coverChanged}}
body.addEventListener('input',()=>bodyChanged=true)
$('raw').oninput=()=>bodyChanged=true
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
async function api(action,data={}){
 const payload=JSON.stringify(data)
 if(new Blob([payload]).size>4100000)throw Error('This post exceeds 4 MB. Reduce the size or number of photos.')
 const r=await fetch('/.netlify/functions/auth-callback?action='+action,{method:'POST',headers:{'Content-Type':'application/json'},body:payload,cache:'no-store'})
 const o=await r.json().catch(()=>({error:'Could not reach the editor service.'}))
 if(!r.ok||o.error)throw Error(o.error||'Check your connection and try again.')
 return o
}
function showList(){
 let c=$('choices');c.replaceChildren()
 const term=$('search').value.trim().toLowerCase()
 for(const [label,items] of [['Browser drafts',Object.entries(drafts).reverse()],[demo?'Example posts':'Published articles',demo?examples.map(x=>[null,x]):paths.map(path=>[null,{path,title:path.split('/')[0].replaceAll('-',' ')}])]]){
 const matches=items.filter(([,x])=>x.title.toLowerCase().includes(term));let h=document.createElement('p');h.className='accent';h.textContent=label+' · '+matches.length;c.append(h)
 for(const [k,a] of matches){
 let row=document.createElement('div'),b=document.createElement('button');b.textContent=a.title||'Untitled'
 b.onclick=async()=>{if(k||demo)return openPost(a,k)
 if(busy)return;busy=true;b.textContent='Opening…'
 try{let x=await api('read',{path:a.path});x.category=$('category').options[x.category].textContent;openPost(x)}catch(e){b.textContent=e.message;return}finally{busy=false}
 b.textContent=a.title}
 row.append(b)
 if(k){row.className='row';let del=document.createElement('button');del.textContent='Delete';del.onclick=()=>{if(confirm('Delete this browser draft?')){delete drafts[k];localStorage.setItem(key,JSON.stringify(drafts));if(String(id)===k){id=null;sync()}showList()}};row.append(del)}
 c.append(row)
 }
 }
}
$('search').oninput=showList
$('browse').onclick=async()=>{$('search').value='';$('list').showModal();showList();if(!demo){try{paths=(await api('list')).sort().reverse();showList()}catch(e){let p=document.createElement('p');p.textContent=e.message;$('choices').prepend(p)}}}
$('exit').onclick=async()=>{if(dirty&&!confirm('Sign out without saving this edit?'))return;try{await api('logout');dirty=false;location.replace('/admin/')}catch(e){tell(e.message)}}
$('viewer').addEventListener('cancel',e=>{if(busy)e.preventDefault()})
$('publish').onclick=async()=>{
 if(demo||busy)return
 const a=snapshot(),msg=$('message')
 a.category=$('category').selectedIndex
 a.slug=a.slug.trim()||a.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,100)
 a.sourceMode=sourceMode
 if(sourceMode)a.body=a.source
 delete a.source
 if(!a.coverChanged)a.cover=''
 if(!a.title||!(sourceMode?a.body.trim():body.innerText.trim())||!a.date||(!a.path&&!a.desc.trim())||words(a.desc)>39){msg.textContent='Check title, date and article. New posts need a logline under 40 words.';return}
 if(!a.path&&!/^[a-z0-9][a-z0-9-]{0,99}$/.test(a.slug)){msg.textContent='Enter a URL ending using lowercase English letters, digits and hyphens.';return}
 if(!confirm('Publish “'+a.title+'” to the public GitHub repository and start a live deployment?'))return
 const lock=v=>document.querySelectorAll('#viewer button').forEach(b=>b.disabled=v)
 busy=true;lock(true);msg.textContent='Saving to GitHub…'
 try{
 const res=await api('publish',a)
 dirty=false;postPath=res.path;sha='published';$('slug').disabled=true;$('slug').value=postPath.split('/')[0]
 if(id){delete drafts[id];id=null;try{localStorage.setItem(key,JSON.stringify(drafts))}catch{}}
 $('status').textContent='Saved to GitHub'
 msg.textContent='Saved to main. Check Netlify for deployment status. '
 const link=document.createElement('a');link.href='https://app.netlify.com/projects/bejewelled-tulumba-49c257/deploys';link.target='_blank';link.rel='noopener';link.textContent='View deploys';msg.append(link)
 try{let x=await api('read',{path:postPath});x.category=$('category').options[x.category].textContent;openPost(x)}catch{msg.append(' Reopen the article before editing again.')}
 }catch(e){msg.textContent=e.message+' Check My posts before retrying.'}
 finally{busy=false;lock(false);$('viewer').scrollTop=0}
}
async function start(){
 try{
 if(demo){examples=await (await fetch('./examples.json')).json();$('exit').hidden=true;document.querySelector('header small').textContent='Preview · Local only';openPost(examples[0])}
 else{await api('session');$('fresh').click()}
 $('welcome').hidden=true;$('desk').hidden=false;sync(false)
 if(!demo)$('browse').click()
 }catch(e){$('hint').textContent=e.message;$('signin').hidden=demo}
}
start()
