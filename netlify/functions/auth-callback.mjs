// GitHub user OAuth. Only the portfolio owner may write, only on the canonical site.
import {randomBytes,createHash,createCipheriv,createDecipheriv} from 'node:crypto'
import matter from 'gray-matter'
import {marked} from 'marked'
const origin='https://vijaypratap.com', callback=origin+'/.netlify/functions/auth-callback'
const repo='/repos/github-deep/vijay-portfolio-temp', folder='src/content/portfolio/'
const categories=['writings','films','data-science','cycling','books','road-to-wisdom','posters']
const entry=/^([a-z0-9][a-z0-9_-]*)\/([a-zA-Z0-9_-]+)\.md$/
const random=()=>randomBytes(32).toString('base64url')
function requireThat(ok,msg='Invalid request',status=400){if(!ok)throw Object.assign(new Error(msg),{safe:true,status})}
function seal(obj,key,purpose,seconds){
 const iv=randomBytes(12), cipher=createCipheriv('aes-256-gcm',key,iv)
 cipher.setAAD(Buffer.from(purpose))
 const bytes=cipher.update(JSON.stringify({...obj,until:Date.now()+seconds*1000}))
 return Buffer.concat([iv,bytes,cipher.final(),cipher.getAuthTag()]).toString('base64url')
}
function unseal(value,key,purpose){
 try{
 const b=Buffer.from(value,'base64url'), d=createDecipheriv('aes-256-gcm',key,b.subarray(0,12))
 d.setAAD(Buffer.from(purpose));d.setAuthTag(b.subarray(-16))
 const data=JSON.parse(Buffer.concat([d.update(b.subarray(12,-16)),d.final()]).toString())
 if(data.until>Date.now())return data
 }catch{}
 return null
}
function postData(raw){
 requireThat(/^---\r?\n/.test(raw),'Unsupported front matter')
 return matter(raw,{engines:{javascript:{parse(){throw Error()}}}})
}
export default async function handler(req){
 const headers=new Headers({'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"})
 const json=(obj,status=200)=>Response.json(obj,{headers,status})
 const redirect=to=>{headers.set('Location',to);return new Response(null,{status:303,headers})}
 const url=new URL(req.url), q=url.searchParams, action=q.get('action')
 const client_id=process.env.GITHUB_CLIENT_ID,client_secret=process.env.GITHUB_CLIENT_SECRET
 if(url.origin!==origin||!client_id||!client_secret)return json({error:'Sign-in is available only on the configured production site.'},503)
 const key=createHash('sha256').update('vp-editor-v1:'+client_secret).digest()
 const cookie=(name,value,seconds)=>headers.append('Set-Cookie','__Host-vp-'+name+'='+value+'; Max-Age='+seconds+'; Path=/; Secure; HttpOnly; SameSite=Lax')
 const get=name=>unseal((req.headers.get('cookie')||'').split(/; */).find(x=>x.startsWith('__Host-vp-'+name+'='))?.split('=')[1],key,name)
 const checkPost=()=>requireThat(req.method==='POST'&&req.headers.get('origin')===origin&&req.headers.get('content-type')==='application/json','Request refused',403)
 async function gh(token,path,method='GET',data){
 const res=await fetch('https://api.github.com'+path,{method,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','User-Agent':'Vijay-Pratap-Editor','Content-Type':'application/json'},redirect:'error',body:data?JSON.stringify(data):undefined})
 requireThat(res.ok,res.status===401?'Sign in again.':res.status===422?'Could not save. Refresh the post list and check for newer changes.':'GitHub could not complete the request ('+res.status+').',res.status)
 return res.json()
 }
 async function owner(token){
 const user=await gh(token,'/user')
 requireThat(user.login==='github-deep','Only the site owner can use this editor.',403)
 const info=await gh(token,repo)
 requireThat(info.owner.id===user.id&&info.permissions?.push,'Check the app installation and repository permissions.',403)
 return user.id
 }
 try{
 if(req.method==='GET'&&action==='login'){
 const state=random(),verifier=random()
 cookie('flow',seal({state,verifier},key,'flow',600),600)
 return redirect('https://github.com/login/oauth/authorize?'+new URLSearchParams({client_id,redirect_uri:callback,state,code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256',allow_signup:'false'}))
 }
 if(req.method==='GET'&&!action){
 const flow=get('flow')
 cookie('flow','',0)
 requireThat(flow&&q.get('state')===flow.state&&q.get('code'),'Login expired or cancelled. Return to /admin/ and try again.',403)
 const exchange=await fetch('https://github.com/login/oauth/access_token',{method:'POST',redirect:'error',headers:{Accept:'application/json'},body:new URLSearchParams({client_id,client_secret,code:q.get('code'),code_verifier:flow.verifier,redirect_uri:callback})})
 const result=await exchange.json()
 requireThat(exchange.ok&&result.access_token,'GitHub login failed. Check the production client settings.',403)
 const uid=await owner(result.access_token),ttl=Math.min(14400,result.expires_in||14400)
 cookie('session',seal({uid,token:result.access_token},key,'session',ttl),ttl)
 return redirect(origin+'/admin/')
 }
 checkPost()
 if(action==='logout'){cookie('session','',0);return json({ok:true})}
 const session=get('session')
 requireThat(session,'Sign in again.',401)
 const {token,uid}=session
 requireThat(await owner(token)===uid,'Account changed.',403)
 if(action==='session')return json({ok:true})
 const input=await req.json()
 const api=(path,...args)=>gh(token,repo+path,...args)
 const head=await api('/git/commits/'+(await api('/git/ref/heads/main')).object.sha)
 const tree=await api('/git/trees/'+head.tree.sha+'?recursive=1')
 requireThat(!tree.truncated,'Repository listing incomplete.',409)
 const posts=tree.tree.filter(t=>t.type==='blob'&&t.path.startsWith(folder)&&entry.test(t.path.slice(folder.length)))
 if(action==='list')return json(posts.map(t=>t.path.slice(folder.length)))
 const existing=!!input.path
 let path=input.path
 if(!existing){
 requireThat(action==='publish'&&/^[a-z0-9][a-z0-9-]{0,99}$/.test(input.slug||''),'Choose a URL using letters, numbers and hyphens.')
 path=input.slug+'/index.md'
 requireThat(!posts.some(t=>t.path.startsWith(folder+input.slug+'/')),'URL already taken. Choose another.',409)
 }
 const file=posts.find(t=>t.path===folder+path)
 requireThat(!existing||file,'Post missing. Open it again.',409)
 const directory=folder+path.split('/')[0]+'/'
 const blob=async sha=>Buffer.from((await api('/git/blobs/'+sha)).content,'base64')
 const original=file?postData((await blob(file.sha)).toString()):{data:{},content:''}
 const meta={...original.data}
 if(action==='read'){
 let cover=''
 if(meta.thumbnail){
 const pic=tree.tree.find(t=>t.path===directory+meta.thumbnail.replace(/^\.\//,''))
 if(pic&&pic.size<2300000)cover='data:image/'+(pic.path.toLowerCase().endsWith('png')?'png':pic.path.toLowerCase().endsWith('webp')?'webp':'jpeg')+';base64,'+(await blob(pic.sha)).toString('base64')
 }
 const raw=original.content.trim(),wp=raw.startsWith('<div class="wp-article">')
 const sourceMode=!wp||/<(style|iframe)\b|:::|!\[[^\]]*\]\(\.\//i.test(raw)
 return json({path,sha:file.sha,title:meta.title,date:new Date(meta.date).toISOString().slice(0,10),category:categories.indexOf(meta.category),desc:meta.logline||'',tags:meta.tags,summary:meta.description,cover,hasCover:!!meta.thumbnail,body:wp?raw.replace(/^<div class="wp-article">/,'').replace(/<\/div>$/,''):marked.parse(raw),source:sourceMode?original.content:null})
 }
 requireThat(action==='publish'&&(!file||input.sha===file.sha),'Post has changed. Reopen the latest version before editing.',409)
 const {title,date,desc,body,tags,category,summary}=input
 requireThat(typeof title==='string'&&title.trim()&&title.length<300&&typeof desc==='string'&&desc.trim().split(/\s+/).length<40&&typeof body==='string'&&body.trim()&&Array.isArray(tags)&&tags.every(t=>typeof t==='string')&&Number.isInteger(category)&&categories[category],'Check the title, category, logline and body.')
 requireThat(/^\d{4}-\d\d-\d\d$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date,'Check the date.')
 Object.assign(meta,{title:title.trim(),date,description:summary?.trim()||desc.trim()||title.trim(),tags,category:categories[category],draft:false})
 if(desc.trim())meta.logline=desc.trim();else delete meta.logline
 const changes=[]
 async function photo(uri,cover){
 const m=/^data:image\/(webp|png|jpeg);base64,([a-zA-Z0-9+/]+=*)$/.exec(uri)
 requireThat(m,'Use a WebP, JPEG or PNG image.')
 const bytes=Buffer.from(m[2],'base64')
 requireThat(bytes.length<2200000&&bytes.length>12,'Choose a smaller image.')
 const name='vp-'+createHash('sha256').update(bytes).digest('hex').slice(0,24)+'.'+m[1]
 const location=(cover?directory:'public/archive/')+name
 if(!changes.some(t=>t.path===location)&&!tree.tree.some(t=>t.path===location)){
 const {sha}=await api('/git/blobs','POST',{content:m[2],encoding:'base64'})
 changes.push({path:location,mode:'100644',type:'blob',sha})
 }
 return cover?'./'+name:'/archive/'+name
 }
 if(input.coverChanged){if(input.cover)meta.thumbnail=await photo(input.cover,true);else delete meta.thumbnail}
 let content=body
 if(file&&!input.bodyChanged)content=original.content
 else{
 requireThat(!/<\/?(?:script|object|embed|base|form|svg|math|link|meta)\b|\son\w+\s*=|javascript\s*:|\bsrcdoc\s*=/i.test(body),'Unsupported HTML. Remove active content.')
 for(const m of body.matchAll(/src="(data:image\/[^"]+)"/g))content=content.replace(m[0],'src="'+await photo(m[1],false)+'"')
 if(!input.sourceMode)content='<div class="wp-article">'+content.replace(/\n\s*\n/g,'\n')+'</div>'
 }
 const markdown=matter.stringify({content,data:{}},meta)
 changes.push({path:folder+path,mode:'100644',type:'blob',content:markdown})
 const next=await api('/git/trees','POST',{base_tree:head.tree.sha,tree:changes})
 requireThat(next.sha!==head.tree.sha,'No changes to publish.',409)
 const commit=await api('/git/commits','POST',{message:(file?'Update ':'Publish ')+meta.title,tree:next.sha,parents:[head.sha]})
 await api('/git/refs/heads/main','PATCH',{sha:commit.sha,force:false})
 return json({path,commit:commit.sha})
 }catch(e){return json({error:e.safe?e.message:'Request failed. Check GitHub and the Netlify function logs.'},e.safe?e.status:502)}
}
