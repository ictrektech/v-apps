import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {SegmentedControl} from 'glisse'
const desktop=[
 ['vivicode-market','ViviCode','给开发任务配上合适的工具','在插件市场启用 PDF、表格或演示文稿工具，在项目中让 AI 协助编写代码、整理数据和生成文档。'],
 ['vivichamber-workspace','ViviChamber','从项目开始一次对话','打开工作区，选择模型和智能体，描述任务，在同一窗口跟进执行过程。'],
]
const platform=[
 ['hybrag','知识问答','HybRAG · 从回答回到原始资料','把文档和会议转写稿导入知识库。提问后查看引用段落，点击音频引用即可回听对应的录音。'],
 ['voice','语音处理','V-Voice · 从录音到文字和配音','上传音频生成转写稿，或选择音色把文字合成为语音。也可以打开实时对话，用中文或英文直接交流。'],
 ['note','个人笔记','V-Note · 整理项目资料','导入 Office 文档和 PDF，按笔记本归档。用标签和搜索找回资料，在编辑器里继续整理表格与项目记录。'],
 ['studio','图像生成','Image Studio · 同一条提示词，两种生成效果','并排比较生成结果，对照模型、采样步数和随机种子，找到适合的图像设置。'],
 ['scheduler','模型部署','V-Scheduler · 部署本地模型','在 VOS 中拉取模型权重，查看下载状态，再选择计算节点部署推理服务。']
]
function Gallery({apps,group}){
 const lightbox=React.useRef(null)
 const [key,set]=useState(apps[0][0])
 const [,name,title,body]=apps.find(([id])=>id===key)
 return <>
 {apps===platform ? <div className="scenes" role="group" aria-label={group}>
 {apps.map(([id,label,title])=><button key={id} aria-pressed={key===id} onClick={()=>set(id)}>{label}<span>{title.split(' · ')[0]}</span></button>)}
 </div> : <SegmentedControl aria-label={group} size={matchMedia("(max-width: 600px)").matches?"sm":"lg"} value={key} onValueChange={set} items={apps.map(([value,label])=>({value,label}))}/>}
 <h3>{title}</h3><p>{body}</p>
 <button className="shot" aria-label={'放大 '+name+' 界面'} onClick={()=>lightbox.current.showModal()}><img key={key} src={key+'.webp'} alt={name+' 应用界面'}/></button>
 <div className="zoom"><button onClick={()=>lightbox.current.showModal()}>全屏预览</button><a href={key+'.webp'} target="_blank" rel="noopener">查看原图 ↗</a></div>
 <dialog ref={lightbox} aria-label={name} onClick={e=>e.currentTarget.close()}><button aria-label="关闭">×</button><img src={key+'.webp'} alt={name+' 应用界面'}/></dialog></>
}
createRoot(document.querySelector('#gallery')).render(<Gallery apps={desktop} group="桌面客户端"/>)
createRoot(document.querySelector("#platform")).render(<Gallery apps={platform} group="VAI Apps 平台能力"/>)
