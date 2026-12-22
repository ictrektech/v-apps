const platforms = [
 ['macOS · Apple 芯片','-mac-arm64.dmg'],['macOS · Intel','-mac-x64.dmg'],
 ['Windows · x64','-win-x64.exe'],['VOS 应用包','_pull.tar']
]
function labelFor(i) {
 const t=window.vaiLocales[document.documentElement.lang]
 return ['macOS · '+t.apple,'macOS · Intel','Windows · x64',t.package][i]+' ↓'
}
window.addEventListener('vai-language',()=>{
 document.querySelectorAll('#download article div').forEach(box=>{
   box.querySelectorAll('a').forEach((link,i)=>{ link.textContent=labelFor(i) })
 })
})
function update(name, release) {
 const box=document.getElementById(name)
 const available=name==="ViviPI"?platforms.slice(0,3):platforms
 const links=available.map(([,end],i)=>{
   const asset=release.assets.find(a=>a.name.endsWith(end))
   if(!asset || !asset.browser_download_url.startsWith('https://github.com/ictrektech/'+name+'/releases/download/')) throw Error('Missing asset')
   const a=document.createElement('a')
   a.href=asset.browser_download_url
   a.textContent=labelFor(i)
   return a
 })
 box.querySelector('small').textContent=release.tag_name
 box.querySelector('div').replaceChildren(...links)
}
for(const name of Object.keys(snapshot)){
 update(name,snapshot[name])
 fetch('https://api.github.com/repos/ictrektech/'+name+'/releases/latest')
 .then(r=>r.json()).then(data=>update(name,data)).catch(()=>{})
}
