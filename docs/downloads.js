;(() => {
 const mobile=document.querySelector('#connect')
 const hint=mobile.querySelector('.desktop-link')
 const title=document.querySelector('#download h2')
 function syncHint(){
   const show=mobile.getBoundingClientRect().top <= innerHeight*.35 && title.getBoundingClientRect().top > innerHeight-32
   hint.classList.toggle('is-visible',show)
 }
 window.addEventListener('scroll',syncHint,{passive:true})
 window.addEventListener('resize',syncHint)
 window.addEventListener('vai-language',syncHint)
 syncHint()

 const endings={mac:'-mac-arm64.dmg',windows:'-win-x64.exe',vos:'_pull.tar'}
 const apps=document.querySelectorAll('#download article')
 async function refresh(app){
   const repo='ictrektech/'+app.id
   const response=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{cache:'no-store'})
   // Keep the embedded direct links on network errors or API rate limits.
   if(!response.ok && response.status!==404) return
   const release=response.ok?await response.json():{tag_name:'',assets:[]}
   if(!Array.isArray(release.assets)||typeof release.tag_name!=='string') return
   const prefix='https://github.com/'+repo+'/releases/download/'+release.tag_name+'/'
   const version=release.tag_name.replace(/^v/,'')
   const vosId={ViviCode:'zcode',ViviChamber:'openchamber'}[app.id] || app.id
   app.querySelectorAll('a[data-platform]').forEach(link=>{
     const platform=link.dataset.platform
     const isVos=platform==='vos'
     const names=app.id==='v-harness'?['ViviHarness','v-harness']:app.id==='ViviPI'?['ViviPi','ViviPI']:[isVos?vosId:app.id]
     const filenames=names.map(name=>name+(isVos?'_':'-')+version+endings[platform])
     const asset=release.assets.find(a=>filenames.includes(a.name) &&
       a.browser_download_url.startsWith(prefix) && (!a.state || a.state==='uploaded'))
     if(asset){
       link.href=asset.browser_download_url
       link.removeAttribute('aria-disabled')
     }else{
       link.removeAttribute('href')
       link.setAttribute('aria-disabled','true')
     }
   })
   app.querySelector('h3 small').textContent=release.tag_name
 }
 apps.forEach(app=>refresh(app).catch(()=>{}))
})()
