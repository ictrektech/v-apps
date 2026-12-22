;(() => {
 const endings=['-mac-arm64.dmg','-mac-x64.dmg','-win-x64.exe','_pull.tar']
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
   app.querySelectorAll('div a').forEach((link,i)=>{
     const filename=(i===3?vosId+'_':app.id+'-')+version+endings[i]
     const asset=release.assets.find(a=>a.name===filename &&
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
