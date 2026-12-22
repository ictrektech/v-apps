const platforms = [
 ['macOS · Apple 芯片','-mac-arm64.dmg'],['macOS · Intel','-mac-x64.dmg'],
 ['Windows · x64','-win-x64.exe'],['VOS 应用包','_pull.tar']
]
const platformIds = {
 'v-harness': [0,1,2,3],
 ViviCode: [0,1,2,3],
 ViviChamber: [0,1,2,3],
 ViviPI: [0,1,2]
}
function labelFor(i) {
 const t=window.vaiLocales[document.documentElement.lang]
 return ['macOS · '+t.apple,'macOS · Intel','Windows · x64',t.package][i]
}
function labelLink(link,i){
 link.textContent=labelFor(i)
 if(link.hasAttribute('href')) link.append(' ↓')
 else {
   const note=document.createElement('small')
   note.textContent=window.vaiLocales[document.documentElement.lang].missing
   link.append(note)
 }
}
window.addEventListener('vai-language',()=>{
 document.querySelectorAll('#download article div').forEach(box=>{
   box.querySelectorAll('a').forEach((link,i)=>{ labelLink(link,platformIds[box.parentElement.id][i]) })
 })
})
function update(name, release) {
 const box=document.getElementById(name)
 const links=platformIds[name].map(i=>{
   const [,end]=platforms[i]
   const version=release.tag_name.replace(/^v/,'')
   const expected=i===3?'v-harness_'+version+end:'v-harness-'+version+end
   const asset=release.assets.find(a=>name==='v-harness'?a.name===expected:a.name.endsWith(end))
   const a=document.createElement('a')
   if(asset?.browser_download_url?.startsWith('https://github.com/ictrektech/'+name+'/releases/download/')){
     a.href=asset.browser_download_url
   }else if(name==='v-harness') a.setAttribute('aria-disabled','true')
   else throw Error('Missing asset')
   labelLink(a,i)
   return a
 })
 box.querySelector('small').textContent=release.tag_name
 box.querySelector('div').replaceChildren(...links)
}
for(const name of Object.keys(snapshot)){
 update(name,snapshot[name])
 fetch('https://api.github.com/repos/ictrektech/'+name+'/releases/latest')
 .then(r=>{if(!r.ok) throw Error('Release unavailable');return r.json()}).then(data=>update(name,data)).catch(()=>{})
}
