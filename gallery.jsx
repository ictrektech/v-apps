import React,{useState} from 'react'
import {createPortal} from 'react-dom'
import {createRoot} from 'react-dom/client'
import {SegmentedControl} from 'glisse'
const shared=[
 ['agent-mail','邮箱','在邮箱里读信，回到对话起草回复','打开收件箱，搜索往来邮件，边看列表边读正文。授权后，可以让 Agent 提炼邮件要点、起草回复，核对收件人和内容后再发送。'],
 ['agent-control','桌面控制','用语音或文字告诉 Agent 怎么操作','在 MiniSkydive 和 Freefall 之间切换，分别选择视觉模型和语音识别服务。启动控制后，屏幕内容会发送给所选模型。按 Esc 可中断任务。'],
 ['agent-hosts','多主机管理','在多台 VOS 主机间查找应用和模型','添加多台 VOS 主机，一眼查看连接状态。搜索应用或模型，展开对应主机查看列表，再让 Agent 诊断服务异常，确认后执行修复。'],
]

const desktop=[
 ['code-chat','ViviCode','ViviCode · 编程、办公与任务自动化','在 ViviCode 里，你可以让 Agent 阅读项目代码、实现功能、排查错误，也可以用插件处理表格、撰写报告和制作演示文稿，或设置定时任务。连接 VOS 后，还能调用主机上的模型和应用，检查设备状态并协助修复故障。','请检查这台 VOS 设备的推理服务，列出正在运行的模型和显存占用。只做诊断，不修改配置。'],
 ['chamber-chat','ViviChamber','ViviChamber · 多项目与多智能体工作区','在 ViviChamber 里，你可以按项目管理对话，选择模型和智能体来编写代码、审查改动、检索资料和整理文档。连接 VOS 后，还能调用主机上的模型和应用，管理设备并排查故障。','请从 VOS 知识库中查找上周的项目会议记录，整理待办事项、负责人和截止日期，并附上原文引用。'],
 ['pi-workspace','ViviPI','ViviPI · 项目开发与桌面操作','在同一工作区管理项目、切换模型，用插件扩展工作流。打开 MiniSkydive，可以用语音描述屏幕上的任务。连接 VOS 后，输入 / 选择主机或应用技能，调用模型、诊断服务，并逐项确认修复操作。','请检查 VOS 主机上的 OCR 服务，列出已部署的模型、运行节点和连接异常。先给出修复建议，等我确认后再操作。'],
]
const platform=[
 ['harness','智能体工作台','v-harness · 让智能体接手重复工作','在自己的 VOS 账户下配置模型、插件和定时任务。以自媒体工作台为例，把灵感交给助手整理成稿，再安排发布日程。还可以通过 IM 机器人接收任务，使用 MCP 连接器调用工具。'],
 ['office','文档办公','V-Office · 从模板开始办公','在浏览器中选择 Word、Excel 或 PowerPoint 模板，编辑报告、数据表和演示文稿。也可以打开已有文件，直接在 VOS 中预览和修改。'],
 ['hybrag','知识问答','HybRAG · 从回答回到原始资料','把文档和会议转写稿导入知识库。提问后查看引用段落，点击音频引用即可回听对应的录音。'],
 ['voice','语音处理','V-Voice · 从录音到文字和配音','上传音频生成转写稿，或选择音色把文字合成为语音。也可以打开实时对话，用中文或英文直接交流。'],
 ['note','个人笔记','V-Note · 整理项目资料','导入 Office 文档和 PDF，按笔记本归档。用标签和搜索找回资料，在编辑器里继续整理表格与项目记录。'],
 ['studio','图像生成','Image Studio · 同一条提示词，两种生成效果','并排比较生成结果，对照模型、采样步数和随机种子，找到适合的图像设置。'],
 ['meeting','离线会议','Meeting · 在本地整理会议记录','录制会议或上传音视频。在本机配置好转写和纪要模型后，即可离线生成带时间轴的文字稿、会议纪要和思维导图。'],
 ['track','人形轨迹','Person Track · 跨摄像机回看行人轨迹','在支持的算能 BM1688 设备上接入 VMS 相机，按规则关联各相机的行人轨迹，通过事件和视频回看经过的区域。下图为流程示意。'],
 ['inference','模型推理','V-Scheduler · 部署和管理推理服务','选择模型和计算节点，启动推理服务供 VOS 应用调用。在部署列表中查看运行状态、健康检查结果和失败原因。'],
 ['scheduler','权重管理','V-Scheduler · 管理本地模型权重','从模型仓库拉取权重或导入压缩包，跟踪下载进度。查看已就绪的模型、文件大小和共享路径，再选择需要部署的权重。'],
 ['gitea','代码托管','Gitea · 在 VOS 上协作开发','用组织和仓库管理项目，提交代码、跟踪问题并评审合并请求。在组织或仓库设置中配置 Actions，交给自托管运行器执行。'],
 ['garm','自动构建','GARM · 管理自托管运行器','连接 Gitea，将组织或仓库注册到 GARM，创建运行器池。提交代码触发 Actions 后，在运行器列表查看实例状态。']
]
const translations = {
 'agent-mail':['Mail','Read a message and draft a reply','Search your inbox and read a message alongside the conversation list. With your permission, the agent can summarize key points and draft a reply. Review the recipients and text before sending.'],
 'agent-control':['Desktop control','Guide your desktop by voice or text','Choose MiniSkydive or Freefall and set a vision model and speech recognition service for each. When control starts, the selected model receives screen images. Press Esc to interrupt a task.'],
 'agent-hosts':['VOS hosts','Find apps and models across VOS hosts','Check which hosts are connected, search for an app or model, and expand a host to see what’s available. Ask the agent to diagnose a service issue and review the proposed fix before approving it.'],
 'code-chat':['ViviCode','ViviCode · Coding, documents and automation','Ask ViviCode to read your codebase, implement features and debug issues. Use plugins to work with spreadsheets, write reports and create presentations, or schedule recurring tasks. Connect to VOS to run models, call apps, check device health and troubleshoot problems.','Check the inference services on this VOS device. List running models and GPU memory usage without changing any settings.'],
 'pi-workspace':['ViviPI','ViviPI · Projects and desktop control','Manage projects, switch models and extend workflows with plugins. Open MiniSkydive to give voice instructions about what’s on screen. After connecting to VOS, type / to select a host or app skill, use models, diagnose services and approve repairs individually.','Check the OCR service on my VOS host. List the deployed models, execution nodes and any connection issues. Suggest fixes and wait for my approval before making changes.'],
 'chamber-chat':['ViviChamber','ViviChamber · A workspace for projects and agents','Organize conversations by project in ViviChamber. Choose models and agents to write code, review changes, research topics and organize documents. Connect to VOS to run models, call apps, manage devices and troubleshoot issues.','Find last week’s project meeting notes in the VOS knowledge base. List action items, owners and deadlines with references to the original notes.'],
 harness:['AI agents','v-harness · Automate recurring work','Configure models, plugins and scheduled tasks under your VOS account. In the creator workspace, turn ideas into drafts and plan a publishing schedule. Receive tasks through messaging bots and connect tools via MCP.'],
 office:['Office','V-Office · Start with a template','Choose a Word, Excel or PowerPoint template in your browser to create reports, spreadsheets and slides. Preview and edit existing files directly in VOS.'],
 hybrag:['Knowledge','HybRAG · Trace answers to their sources','Import documents and meeting transcripts into a knowledge base. Read the cited passages or follow an audio citation to replay the relevant recording.'],
 voice:['Speech','V-Voice · Transcribe and narrate','Upload audio for transcription or choose a voice to read text aloud. Start a live conversation in English or Chinese.'],
 note:['Notes','V-Note · Organize project materials','Import Office documents and PDFs into notebooks. Find them with tags and search, then edit tables and project notes.'],
 studio:['Images','Image Studio · Choose an image model','Browse local and connected models by capability. Generate images from a prompt, then compare results side by side with their sampling steps and seeds.'],
 meeting:['Meetings','Meeting · Process meetings offline','Record a meeting or upload audio or video. With local transcription and summarization models configured, generate timestamped transcripts, minutes and mind maps offline.'],
 track:['Tracking','Person Track · Review movement across cameras','Connect VMS cameras on supported Sophon BM1688 hardware. Match tracks across cameras using rules, then review events and footage. The diagram illustrates the workflow.'],
 inference:['Inference','V-Scheduler · Manage inference services','Check which inference services are online, select a compute node and start a model for VOS apps. Review health checks and failures in the deployment list.'],
 scheduler:['Weights','V-Scheduler · Manage local model weights','Download weights from a model repository or import an archive. Track progress, check file sizes and shared paths, then select weights for deployment.'],
 gitea:['Git hosting','Gitea · Collaborate on code in VOS','Manage projects in organizations and repositories, commit code, track issues and review pull requests. Configure Actions to run on self-hosted runners.'],
 garm:['CI runners','GARM · Manage self-hosted runners','Connect Gitea, register an organization or repository and create a runner pool. Monitor runners as commits trigger Actions workflows.']
}
const chapters = {
 ViviPI:['doxcnUICtX51P5HghD3zoSlxDJe','doxcnOxgMbZWTv2EIYEuagqoC8g'],
 ViviCode:['doxcn0Q8q2lNl1rc49Hz9dL2Std','doxcnFW9lHGJ5HVLFWz76jtogfh'],
 ViviChamber:['doxcnuKf6BpLXCYyVcNlNbTPkhb','doxcnwEtTvkJ1IkEGv3g2Dx5Zkc']
}
function GuideLink({name,en}){
 const lang=Number(en)
 const manual=document.querySelectorAll('#manual .actions a')[lang].href
 const label=window.vaiLocales[document.documentElement.lang].instructions
 const mail=document.querySelector('#manual a[href^="mailto:"]')
 return <span className="guide-actions"><a className="guide-link" href={manual+'#'+chapters[name][lang]} target="_blank" rel="noopener" aria-label={name+' '+label}>{label} ↗</a><a className="guide-link" href={mail.href}>{mail.textContent}</a></span>
}
function Gallery({items,en}){
 const isPlatform=items===platform
 const isShared=items===shared
 const locale=document.documentElement.lang
 const t=window.vaiLocales[locale]
 const group=isShared?t.shared:isPlatform?t.platform:document.querySelector('#apps h2').textContent
 const apps=t.items?items.map(([id])=>[id,...t.items[id]]):en?items.map(([id])=>[id,...translations[id]]):items
 const lightbox=React.useRef(null)
 const [key,set]=useState(apps[0][0])
 const pi=key==='pi-workspace'
 const folder=locale==='zh-CN'||key==='gitea'?'':t.screens?.includes(key)?locale+'/':'en/'
 const src=key==='track'?(locale==='zh-CN'?'track.svg':'track-'+locale+'.svg'):folder+key+'.webp'+(items===desktop?'?v=20':key==='inference'?'?v=18':'')
 const [,name,title,body,prompt]=apps.find(([id])=>id===key)
 const alt=isShared?'ViviPI · '+name:title
 return <>
 {isPlatform ? <div className="scenes" role="group" aria-label={group}>
 {apps.map(([id,label,title])=><button key={id} aria-pressed={key===id} onClick={()=>set(id)}>{label}<span>{title.split(' · ')[0]}</span></button>)}
 </div> : <SegmentedControl style={{"--lg-tab-width":"clamp(84px, 30vw, 130px)"}} aria-label={group} size={matchMedia("(max-width: 600px)").matches?"sm":"lg"} value={key} onValueChange={set} items={apps.map(([value,label])=>({value,label}))}/>}
 <h3>{title}</h3><p>{body}{items===desktop && <> <GuideLink name={name} en={en}/></>}</p>
 {prompt && <blockquote>
   <span className="example-label">{t.example} · {pi ? t.ocr : key==='code-chat' ? t.check : t.notes}</span>
   <strong>{pi?'/ V-Scheduler':key==='code-chat'?'@ V-Scheduler':'@ HybRAG'}</strong>{prompt}</blockquote>}
 <button className="shot" aria-label={t.enlarge+' '+alt} onClick={()=>lightbox.current.showModal()}><img key={key} src={src} alt={alt}/></button>
 <div className="zoom">{isShared && <span>ViviPI · {t.sample}</span>}<button onClick={()=>lightbox.current.showModal()}>{t.fullscreen}</button><a href={src} target="_blank" rel="noopener">{t.original}</a></div>
 <dialog ref={lightbox} aria-label={name} onClick={e=>e.currentTarget.close()}><button aria-label={t.close}>×</button><img src={src} alt={alt}/></dialog></>
}

const sharedRoot=createRoot(document.querySelector('#shared'))
const clientsRoot=createRoot(document.querySelector('#gallery'))
const appsRoot=createRoot(document.querySelector('#platform'))
function renderGalleries(){
 const en=!document.documentElement.lang.startsWith('zh')
 sharedRoot.render(<Gallery items={shared} en={en}/>)
 clientsRoot.render(<>
   <Gallery items={desktop} en={en}/>
   {Object.keys(chapters).map(name=>createPortal(<GuideLink name={name} en={en}/>,document.querySelector('#'+name+' .guide-slot'),name))}
 </>)
 appsRoot.render(<Gallery items={platform} en={en}/>)
}
window.addEventListener('vai-language',renderGalleries)
renderGalleries()
