import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {SegmentedControl} from 'glisse'
const apps=[
 ['code','ViviCode','把想法画成流程图','在对话中生成白板，选中图形继续提问，和 AI 一起梳理代码逻辑。'],
 ['chamber','ViviChamber','从项目开始一次对话','打开工作区，选择模型和智能体，描述任务，在同一窗口跟进执行过程。'],
 ['scheduler','V-Scheduler','让应用用上本地模型','在 VOS 中拉取模型权重，查看下载状态，再选择计算节点部署推理服务。']
]
function Gallery(){
 const [key,set]=useState('code')
 const [,name,title,body]=apps.find(([id])=>id===key)
 return <>
 <SegmentedControl aria-label="应用预览" size="lg" value={key} onValueChange={set} items={apps.map(([value,label])=>({value,label}))}/>
 <h3>{title}</h3><p>{body}</p>
 <button className="shot" aria-label={'放大 '+name+' 界面'} onClick={()=>document.querySelector('dialog').showModal()}><img key={key} src={key+'.webp'} alt={name+' 应用界面'}/><span>⤢</span></button>
 <dialog aria-label={name} onClick={e=>e.currentTarget.close()}><button aria-label="关闭">×</button><img src={key+'.webp'} alt={name+' 应用界面'}/></dialog></>
}
createRoot(document.querySelector('#gallery')).render(<Gallery/>)
