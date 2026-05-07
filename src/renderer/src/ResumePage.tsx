import { useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  Eye,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  PlayCircle,
  Rocket,
  Video,
  Wrench,
  X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import avatarOrbAsset from "./assets/cyber/avatar-orb.png";
import "./resume-page.css";

const resumePdfHref = new URL("./assets/static/files/zhang-yuanbo-resume.pdf", import.meta.url).href;
const resumePdfFileName = "张远博简历.pdf";
const contactPhone = "17564138094";
const profileOverviewHref = getAppRouteHref("profile");
const aiComicConsoleGithubHref = "https://github.com/guawuchang07-dotcom/ai-comic-production-console";
const automationDemoVideoHref = new URL("./assets/static/media/automation/boss-job-assistant-web.mp4", import.meta.url).href;
const consoleScreenshots = [
  {
    title: "项目创建",
    description: "小说输入、项目风格、比例、生成模式和状态概览。",
    src: new URL("./assets/static/media/console/console-project-create.png", import.meta.url).href
  },
  {
    title: "资产确认",
    description: "人物/场景资产卡、参考图候选和人工确认流程。",
    src: new URL("./assets/static/media/console/console-assets.png", import.meta.url).href
  },
  {
    title: "任务执行",
    description: "视频任务、参考图路径、生成结果和运行日志复盘。",
    src: new URL("./assets/static/media/console/console-tasks.png", import.meta.url).href
  }
];

function getAppRouteHref(route = ""): string {
  const basePath = window.location.pathname
    .replace(/\/(?:resume|profile)\/?$/, "/")
    .replace(/\/index\.html$/, "/");
  const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
  return `${normalizedBase}${route}`;
}

type CapabilityGroup = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  items: string[];
};

type ProjectItem = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  focus: string;
  summary: string;
  background: string;
  responsibilities: string[];
  tools?: string[];
  platforms?: string[];
  values: string[];
  proof?: string[];
  metrics?: Array<{
    value: string;
    label: string;
    note?: string;
  }>;
};

type ToolGroup = {
  title: string;
  subtitle: string;
  tools: string[];
};

type DirectorWork = {
  title: string;
  type: string;
  description: string;
  role: string[];
  tools: string[];
  status: string;
  duration: string;
  videoSrc: string;
  posterSrc: string;
};

const targetKeywords = ["AI内容运营", "AIGC项目执行", "AI工作流落地", "AI内容生产", "Vibe Coding", "AIGC视频项目运营"];

const targetIndustries = ["AI应用公司", "AIGC内容公司", "短视频 / 内容平台", "AI工具团队", "AI视频团队", "AI Agent / 工作流团队"];

const capabilityGroups: CapabilityGroup[] = [
  {
    icon: Eye,
    title: "内容洞察",
    subtitle: "Content & Platform",
    items: ["短视频平台趋势判断", "爆款内容拆解", "账号运营经验", "选题与内容结构优化"]
  },
  {
    icon: Bot,
    title: "AI生产",
    subtitle: "AI Production",
    items: ["AIGC视频生产", "脚本 / 分镜 / 提示词设计", "生图 / 生视频流程理解", "批量化内容产出"]
  },
  {
    icon: Wrench,
    title: "AI工具协作",
    subtitle: "Vibe Coding & Automation",
    items: ["Codex / Cursor 协作开发", "Tabbit 浏览器自动化", "Coze 虚拟机流程验证", "GitHub 开源工具组合"]
  }
];

const projects: ProjectItem[] = [
  {
    icon: Video,
    title: "AI漫剧自动化生产控制台",
    subtitle: "Vibe Coding & AIGC Workflow",
    focus: "AI协作开发与生产流程自动化",
    summary: "通过 Codex / Cursor 等 AI 编程工具，独立搭建小说到 AI 视频任务的本地生产控制台，覆盖 Agent 分析、资产确认、提示词生成、Dreamina CLI 调用、状态回写和候选视频复盘。",
    background:
      "围绕 AI 漫剧生产中重复、不可控、难复盘的问题，以 Vibe Coding 方式把小说分析、人物/场景资产、参考图、视频任务和真实生成记录整合进一个可操作的本地控制台。",
    responsibilities: [
      "负责需求拆解、流程设计、页面结构、状态字段和验收标准定义",
      "通过 Codex / Cursor 进行 Vibe Coding，把想法拆成可运行的本地工具",
      "接入并调试 Agent API 生成人物卡、场景卡和视频提示词",
      "实现多人物参考图、场景参考图选择和图片编号规则同步",
      "实现 dry-run / live-run 分支、submit_id、失败原因和状态回写",
      "结合 Tabbit、Coze、GitHub 开源项目等工具探索自动化任务执行方式",
      "实现同一视频任务的多候选版本管理，避免重复生成覆盖旧结果"
    ],
    tools: ["Codex", "Cursor", "Tabbit", "Coze", "OpenClaw", "Hermes", "GitHub 开源项目", "Agent API", "Dreamina CLI", "JSON 状态文件"],
    proof: [
      "已实现项目创建、资产确认、任务执行三段式本地控制台",
      "已接入真实 Dreamina CLI 生图 / 生视频链路，并保留 dry-run 保护",
      "已支持多人物参考图、场景参考图、视频候选版本和 status.json 状态回写"
    ],
    values: [
      "把零散 AI 生成流程沉淀为可操作的生产工具",
      "通过人工资产确认降低角色和场景不一致风险",
      "通过状态回写和失败记录提升真实生成可复盘性",
      "通过候选视频管理支持低成本多版本对比"
    ],
    metrics: [
      { value: "3页", label: "核心控制台", note: "项目 / 资产 / 任务" },
      { value: "8+", label: "自动化脚本", note: "分析、提示词、CLI、状态" },
      { value: "CLI", label: "真实生成链路", note: "Dreamina dry-run / live-run" },
      { value: "多候选", label: "视频复盘", note: "同任务多版本管理" }
    ]
  },
  {
    icon: BarChart3,
    title: "短视频账号内容运营",
    subtitle: "Short Video Content Operations",
    focus: "多平台内容测试与复盘",
    summary: "围绕小红书、抖音、YouTube 持续测试选题、标题、封面和内容结构，用数据反馈优化内容方向。",
    background: "基于多平台内容发布经验，持续测试不同内容方向、标题、封面、选题和视频结构。",
    responsibilities: ["短视频内容创作", "选题策划与脚本组织", "标题 / 封面 / 内容结构测试", "平台数据观察", "内容方向迭代", "多平台发布与复盘"],
    platforms: ["小红书", "抖音", "YouTube", "TikTok"],
    proof: ["小红书近 30 日浏览量 7 万+", "抖音内容浏览量破百万，累计点赞约 1.2 万", "YouTube 浏览量 5 万+"],
    values: ["积累多平台内容判断和运营经验", "能够结合数据反馈调整选题与结构", "对短视频内容节奏和爆款结构有实操理解"],
    metrics: [
      { value: "百万+", label: "全网内容总览", note: "抖音内容浏览破百万" },
      { value: "7万+", label: "小红书近 30 日浏览", note: "短周期内容验证" },
      { value: "1.2万+", label: "累计点赞", note: "抖音互动数据" },
      { value: "5万+", label: "YouTube 浏览", note: "跨平台分发经验" }
    ]
  }
];

const directorWorks: DirectorWork[] = [
  {
    title: "核动力马",
    type: "AIGC Comic Drama",
    description: "负责视觉设定、镜头节奏和提示词迭代，完成具有强世界观包装的 AI 漫剧片段。",
    role: ["创意设定", "分镜设计", "镜头提示词", "剪辑节奏"],
    tools: ["ChatGPT", "Claude", "即梦", "Seedance", "剪映"],
    status: "精选片段预览",
    duration: "精选 00:24",
    videoSrc: new URL("./assets/static/media/director/nuclear-horse.mp4", import.meta.url).href,
    posterSrc: new URL("./assets/static/media/director/nuclear-horse.jpg", import.meta.url).href
  },
  {
    title: "圣子归来",
    type: "AI Narrative Video",
    description: "围绕人物登场、剧情冲突和氛围镜头组织片段，提升叙事连贯性和短剧观看节奏。",
    role: ["剧情拆解", "分镜脚本", "生图 / 生视频", "镜头衔接"],
    tools: ["Claude", "即梦", "Seedance", "CapCut"],
    status: "精选片段预览",
    duration: "精选 00:23",
    videoSrc: new URL("./assets/static/media/director/saint-returns.mp4", import.meta.url).href,
    posterSrc: new URL("./assets/static/media/director/saint-returns.jpg", import.meta.url).href
  },
  {
    title: "真人demo",
    type: "AI Live-action Demo",
    description: "以真人影像质感为目标，测试 AI 视频的镜头调度、画面筛选和后期包装流程。",
    role: ["风格设定", "提示词优化", "画面筛选", "后期包装"],
    tools: ["ChatGPT", "Seedance", "剪映"],
    status: "精选片段预览",
    duration: "精选 00:19",
    videoSrc: new URL("./assets/static/media/director/live-action-demo.mp4", import.meta.url).href,
    posterSrc: new URL("./assets/static/media/director/live-action-demo.jpg", import.meta.url).href
  }
];

const toolGroups: ToolGroup[] = [
  { title: "AI 协作 / Vibe Coding", subtitle: "把需求拆成可运行工具、流程规则和自动化任务", tools: ["Codex", "Cursor", "Claude", "ChatGPT"] },
  { title: "网页与虚拟机自动化", subtitle: "用于页面操作、流程验证和重复任务辅助", tools: ["Tabbit", "Coze 虚拟机", "OpenClaw", "Hermes", "GitHub 开源项目"] },
  { title: "AIGC 视频 / 图像工具", subtitle: "用于生图、生视频和提示词迭代", tools: ["即梦", "Seedance", "Midjourney", "ComfyUI"] },
  { title: "内容生产 / 剪辑工具", subtitle: "完成剪辑、包装和成片交付", tools: ["剪映", "CapCut"] },
  { title: "文档 / 平台经验", subtitle: "沉淀流程、复盘记录、内容发布和数据反馈", tools: ["飞书", "Notion", "Excel", "抖音", "小红书", "YouTube", "TikTok"] }
];

const workflowSteps = ["选题判断", "脚本拆解", "分镜规划", "提示词规范", "生图 / 生视频", "剪辑交付", "数据复盘"];

const consoleEvidenceSteps = [
  {
    step: "01",
    title: "项目创建",
    label: "小说输入 / 风格配置",
    description: "上传或粘贴小说，设置视频风格、比例、生成模式和音频策略。"
  },
  {
    step: "02",
    title: "资产确认",
    label: "人物 / 场景 / 参考图",
    description: "Agent 生成设定卡后，人工编辑、上传、重生并选择参考图。"
  },
  {
    step: "03",
    title: "任务执行",
    label: "提示词 / 多参考图",
    description: "按单条视频任务选择多人物与场景图，同步图片编号和最终提示词。"
  },
  {
    step: "04",
    title: "复盘留痕",
    label: "候选视频 / 状态回写",
    description: "记录 submit_id、输出路径、失败原因，并保留同任务多版本候选。"
  }
];

const consoleImplementationProof = ["Vibe Coding 协作开发", "真实接入 Dreamina CLI", "支持 dry-run 成本保护", "Agent 生成设定卡与提示词", "status.json 全流程状态回写", "多人物参考图编号同步", "视频候选版本管理"];

function SectionKicker({ index, label }: { index: string; label: string }): JSX.Element {
  return (
    <div className="resume-section-kicker">
      <span>{index}</span>
      <strong>{label}</strong>
    </div>
  );
}

function InfoPill({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }): JSX.Element {
  return (
    <div className="resume-info-pill">
      <Icon size={16} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function CapabilityCard({
  group,
  index,
  onAutomationDemo
}: {
  group: CapabilityGroup;
  index: number;
  onAutomationDemo: () => void;
}): JSX.Element {
  const Icon = group.icon;
  const shouldShowAutomationDemo = group.title === "AI工具协作";
  return (
    <article className="resume-capability-card">
      <div className="resume-card-index">0{index + 1}</div>
      <div className="resume-capability-head">
        <span>
          <Icon size={22} aria-hidden="true" />
        </span>
        <div>
          <h3>{group.title}</h3>
          <p>{group.subtitle}</p>
        </div>
      </div>
      <ul>
        {group.items.map((item) => (
          <li className={shouldShowAutomationDemo && item.includes("Tabbit") ? "has-demo-action" : undefined} key={item}>
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{item}</span>
            {shouldShowAutomationDemo && item.includes("Tabbit") && (
              <button className="resume-capability-demo-button" type="button" onClick={onAutomationDemo}>
                查看演示
              </button>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }): JSX.Element {
  const Icon = project.icon;
  const isConsoleProject = index === 0;
  return (
    <article className="resume-project-card">
      <div className="resume-project-topline">
        <div className="resume-project-marker">PROJECT 0{index + 1}</div>
        <span>{project.focus}</span>
      </div>
      <div className="resume-project-head">
        <span>
          <Icon size={24} aria-hidden="true" />
        </span>
        <div>
          <h3>{project.title}</h3>
          <p>{project.subtitle}</p>
        </div>
      </div>

      <div className="resume-project-summary">
        <strong>CASE SUMMARY</strong>
        <p>{project.summary}</p>
      </div>

      {project.metrics && (
        <div className="resume-project-metrics" aria-label={`${project.title}关键指标`}>
          {project.metrics.map((metric) => (
            <div className="resume-project-metric" key={`${metric.value}-${metric.label}`}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              {metric.note && <p>{metric.note}</p>}
            </div>
          ))}
        </div>
      )}

      {isConsoleProject && (
        <div className="resume-console-showcase" aria-label="AI漫剧自动化生产控制台系统证据">
          <div className="resume-console-showcase-head">
            <span>PRODUCT EVIDENCE</span>
            <strong>从小说到视频任务的本地生产控制台</strong>
            <p>这部分展示的是工具落地能力，不是单纯的 AIGC 作品展示。</p>
            <div className="resume-console-links" aria-label="AI漫剧自动化生产控制台公开链接">
              <a href={aiComicConsoleGithubHref} target="_blank" rel="noreferrer">
                查看 GitHub 仓库
              </a>
              <span>公开版本已脱敏，保留 AI 协作开发、Agent 规则和 Dreamina CLI 工作流结构</span>
            </div>
          </div>
          <div className="resume-console-flow">
            {consoleEvidenceSteps.map((item) => (
              <article className="resume-console-flow-card" key={item.step}>
                <span>{item.step}</span>
                <strong>{item.title}</strong>
                <em>{item.label}</em>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="resume-console-proof-strip">
            {consoleImplementationProof.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="resume-console-screenshots" aria-label="AI漫剧自动化控制台界面截图">
            <div className="resume-console-screenshots-head">
              <span>CONSOLE SCREENS</span>
              <strong>平台界面截图</strong>
            </div>
            <div className="resume-console-screenshot-grid">
              {consoleScreenshots.map((shot) => (
                <figure className="resume-console-screenshot-card" key={shot.title}>
                  <img src={shot.src} alt={`AI漫剧自动化控制台 - ${shot.title}`} loading="lazy" />
                  <figcaption>
                    <strong>{shot.title}</strong>
                    <span>{shot.description}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}

      <p className="resume-project-background">{project.background}</p>

      <div className="resume-project-grid">
        <div className="resume-project-detail-block">
          <h4>我负责什么</h4>
          <ul>
            {project.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="resume-project-detail-block is-value">
          <h4>结果 / 价值</h4>
          <ul>
            {project.values.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {(project.tools || project.platforms || project.proof) && (
        <div className="resume-project-evidence">
          {project.tools && (
            <div>
              <h4>使用工具</h4>
              <div className="resume-mini-tags">
                {project.tools.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          )}
          {project.platforms && (
            <div>
              <h4>平台经验</h4>
              <div className="resume-mini-tags">
                {project.platforms.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          )}
          {project.proof && (
            <div className="resume-proof-list">
              <h4>已有数据</h4>
              {project.proof.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function DirectorWorkCard({
  work,
  index,
  onPlay
}: {
  work: DirectorWork;
  index: number;
  onPlay: (work: DirectorWork) => void;
}): JSX.Element {
  return (
    <article className="resume-director-card">
      <div className="resume-director-preview">
        <button
          className="resume-director-preview-button"
          type="button"
          onClick={() => onPlay(work)}
          aria-label={"播放 " + work.title + " 精选片段"}
        >
          <img className="resume-director-poster" src={work.posterSrc} alt={work.title + "视频封面"} loading="lazy" />
          <span className="resume-director-video-badge" aria-hidden="true">
            <span>WORK 0{index + 1}</span>
            <strong>{work.duration}</strong>
          </span>
          <span className="resume-director-play-mark" aria-hidden="true">
            <PlayCircle size={34} />
            <span>播放精选片段</span>
          </span>
        </button>
      </div>
      <div className="resume-director-card-copy">
        <div className="resume-director-card-head">
          <span>{work.status}</span>
          <h3>{work.title}</h3>
          <p>{work.description}</p>
        </div>

        <div className="resume-director-card-grid">
          <div>
            <h4>我负责</h4>
            <div className="resume-mini-tags">
              {work.role.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
          <div>
            <h4>使用工具</h4>
            <div className="resume-mini-tags">
              {work.tools.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ResumePage(): JSX.Element {
  const [activeDirectorWork, setActiveDirectorWork] = useState<DirectorWork | null>(null);
  const [automationDemoOpen, setAutomationDemoOpen] = useState(false);

  function downloadResumeFile(): void {
    const link = document.createElement("a");
    link.href = resumePdfHref;
    link.download = resumePdfFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function showContactPhone(): void {
    window.alert(`联系方式：${contactPhone}`);
  }

  return (
    <main className="resume-page" aria-label="张远博个人简历">
      <div className="resume-bg-grid" aria-hidden="true" />
      <div className="resume-bg-lines" aria-hidden="true" />
      <div className="resume-bg-glow resume-bg-glow-cyan" aria-hidden="true" />
      <div className="resume-bg-glow resume-bg-glow-purple" aria-hidden="true" />
      <div className="resume-side-hud resume-side-hud-left" aria-hidden="true">
        <span>PROFILE</span>
        <span>WORKFLOW</span>
        <span>MEDIA</span>
        <i className="resume-side-sweep" />
        <i className="resume-side-node resume-side-node-a" />
        <i className="resume-side-node resume-side-node-b" />
        <div className="resume-side-module resume-side-module-a">
          <b>DATA STREAM</b>
          <em />
        </div>
        <div className="resume-side-module resume-side-module-b">
          <b>PROFILE TRACE</b>
          <em />
        </div>
      </div>
      <div className="resume-side-hud resume-side-hud-right" aria-hidden="true">
        <span>AI OPS</span>
        <span>AIGC</span>
        <span>DELIVERY</span>
        <i className="resume-side-sweep" />
        <i className="resume-side-node resume-side-node-a" />
        <i className="resume-side-node resume-side-node-b" />
        <div className="resume-side-module resume-side-module-a">
          <b>CONTENT OPS</b>
          <em />
        </div>
        <div className="resume-side-module resume-side-module-b">
          <b>DELIVERY BUS</b>
          <em />
        </div>
      </div>

      <nav className="resume-nav" aria-label="简历导航">
        <a className="resume-back-link" href={profileOverviewHref} aria-label="返回候选人档案总览">
          <ArrowLeft size={15} aria-hidden="true" />
          返回总览
        </a>
        <div className="resume-nav-brand">
          <span>CANDIDATE RESUME</span>
          <strong>READING TERMINAL</strong>
        </div>
        <button className="resume-nav-contact" type="button" onClick={showContactPhone}>
          <Mail size={14} aria-hidden="true" />
          联系我
        </button>
      </nav>

      <section className="resume-hero resume-screen" aria-labelledby="resume-hero-title">
        <div className="resume-hero-copy">
          <SectionKicker index="01" label="Candidate Positioning" />
          <h1 id="resume-hero-title">张远博</h1>
          <h2>AI内容运营 / AI落地</h2>
          <p className="resume-hero-statement">
            懂内容生产、懂短视频平台，正在用 AI 工具提升内容生产效率和批量化交付能力的 AI 内容运营 / AI 落地型候选人。
          </p>

          <div className="resume-info-grid" aria-label="基础信息">
            <InfoPill icon={Mail} label="邮箱" value="1425514532@qq.com" />
            <InfoPill icon={MapPin} label="所在地" value="中国 · 杭州" />
            <InfoPill icon={Clock} label="到岗时间" value="随时" />
          </div>

          <div className="resume-hero-actions">
            <button type="button" onClick={showContactPhone}>
              <MessageSquare size={16} aria-hidden="true" />
              联系我
            </button>
            <a href="#resume-projects">
              <Briefcase size={16} aria-hidden="true" />
              查看项目
            </a>
            <button type="button" onClick={downloadResumeFile}>
              <Download size={16} aria-hidden="true" />
              下载简历
            </button>
          </div>
        </div>

        <aside className="resume-hero-card" aria-label="候选人身份档案">
          <div className="resume-card-label">IDENTITY FILE · ZYB-2025-0426</div>
          <div className="resume-avatar-shell">
            <img src={avatarOrbAsset} alt="张远博头像" />
          </div>
          <div className="resume-profile-lines">
            <span>ROLE FOCUS</span>
            <strong>AI内容运营 / AI落地</strong>
            <p>不是资深 AI 产品经理，也不是高级工程师。定位是能把内容经验、AI 工具和生产流程连接起来的落地型候选人。</p>
          </div>
          <div className="resume-keyword-cloud">
            {targetKeywords.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </div>
        </aside>
      </section>

      <section className="resume-screen resume-about" aria-labelledby="resume-about-title">
        <div className="resume-section-copy">
          <SectionKicker index="02" label="About Me" />
          <h2 id="resume-about-title">关于我</h2>
          <p>
            我是一名具备 AIGC 视频项目实战经验的内容创作者，长期关注短视频内容生产、AI 工具落地和自动化工作流搭建。我的优势在于把内容判断、平台运营经验和 AI 工具结合起来，推动选题、脚本、分镜、提示词、生图、生视频到剪辑交付的生产链路落地。
          </p>
          <p>
            当前持续使用 Codex、Cursor、Claude、ChatGPT、即梦、Seedance 等工具，提高内容生产效率和批量化交付能力。
          </p>
        </div>

        <div className="resume-workflow-panel" aria-label="内容生产工作流">
          <div className="resume-panel-head">
            <Layers size={18} aria-hidden="true" />
            <span>CONTENT TO AI WORKFLOW</span>
          </div>
          <div className="resume-workflow-track">
            {workflowSteps.map((step, index) => (
              <div className="resume-workflow-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-screen resume-capabilities" aria-labelledby="resume-capability-title">
        <div className="resume-section-header">
          <SectionKicker index="03" label="Core Competencies" />
          <h2 id="resume-capability-title">核心能力</h2>
          <p>能力围绕内容判断、AI 生产和流程落地展开，重点服务内容效率、交付稳定性和复盘迭代。</p>
        </div>
        <div className="resume-capability-grid">
          {capabilityGroups.map((group, index) => (
            <CapabilityCard group={group} index={index} onAutomationDemo={() => setAutomationDemoOpen(true)} key={group.title} />
          ))}
        </div>
      </section>

      <section className="resume-screen resume-ai-extension" aria-labelledby="resume-ai-extension-title">
        <div className="resume-section-header">
          <SectionKicker index="04" label="AI Tool Expansion" />
          <h2 id="resume-ai-extension-title">AI 工具能力扩展案例</h2>
          <p>深入研究 OpenClaw、Hermes、小龙虾等 AI Agent 工具的插件生态、能力边界和适用场景，能够按任务需求组合工具并验证自动化流程。</p>
        </div>
        <div className="resume-ai-extension-grid">
          <article className="resume-ai-extension-card">
            <div className="resume-ai-extension-number">01</div>
            <h3>AI Agent 工具研究</h3>
            <p>持续研究 OpenClaw、Hermes、小龙虾等 AI Agent 工具，理解它们在插件扩展、网页任务、文件处理和本地工作流中的适用边界。</p>
            <div className="resume-ai-extension-tags">
              <span>OpenClaw</span>
              <span>Hermes</span>
              <span>小龙虾</span>
              <span>GitHub 开源项目</span>
            </div>
          </article>
          <article className="resume-ai-extension-card">
            <div className="resume-ai-extension-number">02</div>
            <h3>能力验证流程</h3>
            <p>从实际任务需求出发，筛选 GitHub 开源项目和插件能力，进行安装配置、功能测试和适配性判断，避免只停留在工具收藏层面。</p>
            <ul>
              <li>查找和筛选可用开源项目</li>
              <li>安装、配置并验证插件能力</li>
              <li>记录可用场景、限制和失败点</li>
            </ul>
          </article>
          <article className="resume-ai-extension-card">
            <div className="resume-ai-extension-number">03</div>
            <h3>工具组合判断</h3>
            <p>能够根据任务类型判断适合使用 Codex / Cursor、Tabbit、Coze、OpenClaw、Hermes 或 GitHub 开源项目中的哪类能力完成验证。</p>
            <ul>
              <li>网页自动化与表单流程</li>
              <li>Agent 协作与任务拆解</li>
              <li>本地工具增强与能力补齐</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="resume-screen resume-projects" id="resume-projects" aria-labelledby="resume-project-title">
        <div className="resume-section-header">
          <SectionKicker index="04" label="Project Experience" />
          <h2 id="resume-project-title">项目经历</h2>
          <p>重点展示 AI 工具协作、AIGC 内容生产和自动化流程落地能力，覆盖需求拆解、工具组合、状态复盘和内容交付。</p>
        </div>
        <div className="resume-project-list">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </section>

      <section className="resume-screen resume-director" aria-labelledby="resume-director-title">
        <div className="resume-section-header">
          <SectionKicker index="05" label="AI Video Direction" />
          <h2 id="resume-director-title">AI导演作品集</h2>
          <p>
            精选 3 个 AI 导演 / AIGC 漫剧作品，呈现内容理解、分镜设计、提示词优化、视频生成与剪辑交付能力。
          </p>
        </div>

        <div className="resume-director-stage">
          <div className="resume-director-intro">
            <span>DIRECTOR WORKFLOW</span>
            <h3>
              <span>从创意到镜头</span>
              <span>到 AI 视频交付</span>
            </h3>
            <p>
              参与创意构思、分镜设计、提示词设计、画面生成、镜头衔接和后期剪辑，沉淀可复用的 AI 视频生产流程。
            </p>
          </div>

          <div className="resume-director-grid">
            {directorWorks.map((work, index) => (
              <DirectorWorkCard work={work} index={index} onPlay={setActiveDirectorWork} key={work.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="resume-screen resume-tools" aria-labelledby="resume-tools-title">
        <div className="resume-section-copy">
          <SectionKicker index="06" label="Tools & Platform" />
          <h2 id="resume-tools-title">工具能力</h2>
          <p>
            工具能力服务于内容生产、流程规范和批量化交付，不以全栈开发能力作为定位。
          </p>
        </div>
        <div className="resume-tool-matrix">
          {toolGroups.map((group) => (
            <article className="resume-tool-group" key={group.title}>
              <div>
                <Cpu size={17} aria-hidden="true" />
                <h3>{group.title}</h3>
              </div>
              <p>{group.subtitle}</p>
              <div className="resume-tool-tags">
                {group.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-screen resume-target" aria-labelledby="resume-target-title">
        <div className="resume-section-header">
          <SectionKicker index="07" label="Target Teams" />
          <h2 id="resume-target-title">适配团队</h2>
          <p>更适合内容生产、AI 视频、AI 工具和工作流落地方向的团队。</p>
        </div>
        <div className="resume-target-grid">
          {targetIndustries.map((industry) => (
            <div className="resume-target-card" key={industry}>
              <Rocket size={18} aria-hidden="true" />
              <span>{industry}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-screen resume-contact" aria-labelledby="resume-contact-title">
        <div className="resume-contact-card">
          <SectionKicker index="08" label="Get In Touch" />
          <h2 id="resume-contact-title">联系方式</h2>
          <p>如果团队需要 AI 内容运营、AIGC 项目执行或 AI 工作流落地方向的候选人，可以通过联系方式联系。</p>

          <div className="resume-contact-grid">
            <InfoPill icon={Mail} label="邮箱" value="1425514532@qq.com" />
            <InfoPill icon={MapPin} label="所在地" value="中国 · 杭州" />
            <InfoPill icon={Clock} label="到岗时间" value="随时" />
          </div>

          <div className="resume-contact-actions">
            <button type="button" onClick={showContactPhone}>
              <Mail size={16} aria-hidden="true" />
              联系我
            </button>
            <a href={profileOverviewHref}>
              <ArrowLeft size={16} aria-hidden="true" />
              返回总览
            </a>
          </div>
        </div>
      </section>

      <footer className="resume-footer">
        <span>CANDIDATE PORTAL · LONG RESUME MODULE · v2.0.26</span>
      </footer>
      {activeDirectorWork && (
        <div
          className="resume-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeDirectorWork.title + "精选片段"}
          onClick={() => setActiveDirectorWork(null)}
        >
          <div className="resume-video-modal-panel" onClick={(event) => event.stopPropagation()}>
            <div className="resume-video-modal-head">
              <div>
                <span>{activeDirectorWork.type}</span>
                <h3>{activeDirectorWork.title}</h3>
                <p>{activeDirectorWork.duration} · {activeDirectorWork.status}</p>
              </div>
              <button type="button" onClick={() => setActiveDirectorWork(null)} aria-label="关闭视频预览">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <video className="resume-video-modal-player" controls autoPlay playsInline poster={activeDirectorWork.posterSrc}>
              <source src={activeDirectorWork.videoSrc} type="video/mp4" />
              当前浏览器不支持视频播放。
            </video>
          </div>
        </div>
      )}
      {automationDemoOpen && (
        <div
          className="resume-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="AI 自动化能力演示"
          onClick={() => setAutomationDemoOpen(false)}
        >
          <div className="resume-video-modal-panel" onClick={(event) => event.stopPropagation()}>
            <div className="resume-video-modal-head">
              <div>
                <span>AI AUTOMATION PROOF</span>
                <h3>网页任务自动化演示</h3>
                <p>Tabbit 浏览器与 AI Agent 辅助岗位筛选、收藏标记和流程状态记录</p>
              </div>
              <button type="button" onClick={() => setAutomationDemoOpen(false)} aria-label="关闭演示">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            {automationDemoVideoHref ? (
              <video className="resume-video-modal-player" src={automationDemoVideoHref} controls preload="metadata" />
            ) : (
              <div className="resume-automation-placeholder">
                <strong>视频待接入</strong>
                <p>把录制好的演示视频发给我后，我会接入到这里。</p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
