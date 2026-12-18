import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {SegmentedControl} from 'glisse'
const desktop=[
 ['vivicode-market','ViviCode','给开发任务配上合适的工具','在插件市场启用 PDF、表格或演示文稿工具，在项目中让 AI 协助编写代码、整理数据和生成文档。'],
 ['vivichamber-workspace','ViviChamber','从项目开始一次对话','打开工作区，选择模型和智能体，描述任务，在同一窗口跟进执行过程。'],
]
const platform=[
 ['studio','图像生成','Image Studio · 同一条提示词，两种生成效果','并排比较生成结果，对照模型、采样步数和随机种子，找到适合的图像设置。'],
 ['scheduler','模型部署','V-Scheduler · 部署本地模型','在 VOS 中拉取模型权重，查看下载状态，再选择计算节点部署推理服务。']
]
function Gallery({apps,group}){
 const lightbox=React.useRef(null)
 const [key,set]=useState(apps[0][0])
 const [,name,title,body]=apps.find(([id])=>id===key)
 return <>
 <SegmentedControl aria-label={group} size={matchMedia("(max-width: 600px)").matches?"sm":"lg"} value={key} onValueChange={set} items={apps.map(([value,label])=>({value,label}))}/>
 <h3>{title}</h3><p>{body}</p>
 <button className="shot" aria-label={'放大 '+name+' 界面'} onClick={()=>lightbox.current.showModal()}><img key={key} src={key+'.webp'} alt={name+' 应用界面'}/></button>
 <div className="zoom"><button onClick={()=>lightbox.current.showModal()}>全屏预览</button><a href={key+'.webp'} target="_blank" rel="noopener">查看原图 ↗</a></div>
 <dialog ref={lightbox} aria-label={name} onClick={e=>e.currentTarget.close()}><button aria-label="关闭">×</button><img src={key+'.webp'} alt={name+' 应用界面'}/></dialog></>
}
createRoot(document.querySelector('#gallery')).render(<Gallery apps={desktop} group="桌面客户端"/>)
createRoot(document.querySelector("#platform")).render(<Gallery apps={platform} group="VAI Apps 平台能力"/>)
