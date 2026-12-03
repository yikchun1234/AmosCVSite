/* ============================================================
   PORTFOLIO_OS — app logic
   ALL CONTENT lives in DATA. Edit here to update the site.
   ============================================================ */
const DATA = {
  meta:{ name:"TAN YIK CHUN", years:"12", uptime:"99.9", projects:"12", domains:"4" },

  i18n:{
    "hud.brand":["AMOS.TAN","AMOS.TAN"],
    "hud.sub":["PORTFOLIO_OS","PORTFOLIO_OS"],
    "hero.eyebrow":["SYSTEM ONLINE · AVAILABLE FOR OPPORTUNITIES","系统在线 · 开放新机会"],
    "hero.intro":[
      "Hey — I'm Amos. A builder at heart, driven by curiosity and the rush of turning hard problems into things that just work. I love the web, and I love what AI makes possible — that's where I want to be. Give me a challenge and I'll find a way through.",
      "你好，我是 Amos。骨子里是个创造者 —— 被好奇心驱动，也享受把难题变成简单好用之物的那种快感。我热爱网页，也热爱 AI 带来的无限可能 —— 那是我最想投入的方向。给我一个挑战，我总能找到出路。"
    ],
    "hero.explore":["EXPLORE SYSTEM","探索系统"],
    "hero.contact":["INITIATE CONTACT","发起联系"],
    "hero.readout":["LIVE TELEMETRY","实时遥测"],
    "hero.location":["BASE","驻地"],
    "hero.focus":["FOCUS","领域"],
    "hero.status":["STATUS","状态"],
    "hero.statusVal":["ACCEPTING WORK","接受工作邀约"],
    "hero.scroll":["SCROLL TO TRACE SIGNAL","向下滚动追踪信号"],
    "sec.experienceKicker":["CAREER LOG // TIMELINE","职业日志 // 时间线"],
    "sec.experience":["EXPERIENCE","工作经历"],
    "sec.projectsKicker":["SHIPPED ARTIFACTS // SELECTED","已交付作品 // 精选"],
    "sec.projects":["PROJECTS","项目"],
    "sec.skillsKicker":["CAPABILITY MATRIX // LOADOUT","能力矩阵 // 装备"],
    "sec.skills":["SKILL MATRIX","技能矩阵"],
    "sec.aboutKicker":["OPERATOR PROFILE // BRIEF","操作员档案 // 简介"],
    "sec.about":["ABOUT","关于我"],
    "sec.contactKicker":["OPEN CHANNEL // UPLINK READY","通道开启 // 链路就绪"],
    "skills.radar":["PROFICIENCY SCAN","熟练度扫描"],
    "about.text":[
      "I'm a data engineer turned <em>AI implementation strategist</em>. My work lives at the seam between data, systems and intelligence — designing ETL pipelines, keeping mission-critical SQL environments healthy, and building company-wide AI platforms with LLMs and agents. I care about reliability, clean architecture, and AI that actually ships.",
      "我从数据工程师成长为 <em>AI 落地策略师</em>。我的工作位于数据、系统与智能的交界处 —— 设计 ETL 管道、维护关键 SQL 环境、用大模型与智能体构建全公司级 AI 平台。我在意可靠性、干净的架构，以及真正能上线的 AI。"
    ],
    "about.quote":[
      "“Looking forward to be part of a dynamic, challenging environment where I can fully utilize my skills and acknowledge learnt.”",
      "“期待加入充满活力、富有挑战的环境，充分发挥我的技能并持续学习成长。”"
    ],
    "stat.years":["YEARS IN THE FIELD","行业年限"],
    "stat.uptime":["SYSTEM UPTIME","系统在线率"],
    "stat.projects":["PROJECTS SHIPPED","交付项目"],
    "stat.domains":["DOMAINS MASTERED","涉足领域"],
    "edu.title":["EDUCATION","教育经历"],
    "cert.title":["LICENSES & CERTIFICATIONS","证书与认证"],
    "lang.title":["LANGUAGES","语言能力"],
    "contact.title":["LET'S BUILD<br><span class='hl'>SOMETHING.</span>","一起创造<br><span class='hl'>点什么。</span>"],
    "contact.sub":[
      "Open to AI implementation, data engineering and platform roles — or a good conversation about putting AI to work. My inbox is a direct line.",
      "开放 AI 落地、数据工程与平台方向的机会，也欢迎聊聊如何让 AI 真正产生价值。我的收件箱是直通线路。"
    ],
    "contact.copy":["COPY EMAIL","复制邮箱"],
    "footer.built":["BUILT WITH CURIOSITY & TOO MUCH COFFEE","由好奇心与过量咖啡驱动"],
    "cmd.placeholder":["type a command or jump to section...","输入命令或跳转区块..."],
  },

  nav:[
    {id:"home",en:"BOOT",zh:"首页"},
    {id:"experience",en:"LOGS",zh:"经历"},
    {id:"projects",en:"BUILDS",zh:"项目"},
    {id:"skills",en:"STACK",zh:"技能"},
    {id:"about",en:"PROFILE",zh:"关于"},
    {id:"contact",en:"UPLINK",zh:"联系"},
  ],

  roles:[
    {en:"I BUILD WHAT'S NEXT", zh:"我，创造下一个可能"},
    {en:"DATA INTO REAL IMPACT", zh:"让数据变成真实价值"},
    {en:"AI THAT ACTUALLY WORKS", zh:"让 AI 真正落地见效"},
    {en:"12 YEARS, STILL BUILDING", zh:"十二年，仍在构建"}
  ],

  experience:[
    {
      date:{en:"AUG 2026",zh:"2026年8月"}, to:{en:"PRESENT",zh:"至今"},
      role:{en:"AI Implementation Strategist",zh:"AI 落地策略师"},
      org:{en:"SF Express Malaysia",zh:"顺丰速运 马来西亚"},
      points:[
        {en:"Leading <b>AI implementation</b> across operations — LLM-based agents, AI for knowledge work and <b>AI-powered development</b> workflows.",zh:"主导运营侧的 <b>AI 落地</b> —— 基于大模型的智能体、AI 知识工作与 <b>AI 辅助开发</b>流程。"},
        {en:"Built the <b>Company-Wide Intelligent Executive Dashboard Platform</b> — AI-driven operations analytics with FastAPI, BI and data visualization.",zh:"构建 <b>全公司智能经营看板平台</b> —— 基于 FastAPI、BI 与数据可视化的 AI 驱动运营分析。"},
        {en:"Applied <b>AI prompting</b>, web scraping and AI model analysis to ship real solutions; earned multiple SF Express AI certifications.",zh:"运用 <b>AI 提示工程</b>、网页抓取与模型分析交付真实方案，并取得多项顺丰 AI 认证。"},
      ],
      tags:["LLM","AI Agents","FastAPI","AI Prompting","Business Intelligence","Web Scraping"]
    },
    {
      date:{en:"OCT 2025",zh:"2025年10月"}, to:{en:"PRESENT",zh:"至今"},
      role:{en:"Senior Data Engineer",zh:"高级数据工程师"},
      org:{en:"SF Express Malaysia",zh:"顺丰速运 马来西亚"},
      points:[
        {en:"Designed and optimised <b>ETL pipelines</b> with Visual Studio and <b>SSIS</b>; own SQL Server administration and database maintenance.",zh:"使用 Visual Studio 与 <b>SSIS</b> 设计并优化 <b>ETL 管道</b>，负责 SQL Server 管理与数据库维护。"},
        {en:"Deployed on <b>Alibaba Cloud</b>; safeguard availability through continuous monitoring, stress testing and leading <b>data migrations</b>.",zh:"部署于 <b>阿里云</b>，通过持续监控、压力测试与主导 <b>数据迁移</b>保障高可用。"},
        {en:"Applied <b>AI-assisted prompting</b> to accelerate code generation, and support the team as AV operator.",zh:"运用 <b>AI 提示工程</b>加速代码生成，并兼任团队视听技术支持。"},
      ],
      tags:["SSIS","SQL Server","ETL","Alibaba Cloud","Data Migration"]
    },
    {
      date:{en:"NOV 2023",zh:"2023年11月"}, to:{en:"OCT 2025",zh:"2025年10月"},
      role:{en:"Senior Data Engineer",zh:"高级数据工程师"},
      org:{en:"Sense Embroidery Sdn Bhd",zh:"Sense Embroidery 有限公司"},
      points:[
        {en:"Built a cloud database layer on <b>AWS + MySQL</b>; owned ERD design, relationships and query tuning to centralise scattered sources.",zh:"基于 <b>AWS + MySQL</b> 构建云数据库层，负责 ERD 设计、表关系与查询调优，整合分散数据源。"},
        {en:"Delivered BI dashboards in <b>Looker Studio</b> and <b>Power BI</b> covering ads, customer profiling and SEO — lifting marketing ROI.",zh:"使用 <b>Looker Studio</b> 与 <b>Power BI</b> 交付广告、客户画像与 SEO 仪表板，提升营销投资回报。"},
        {en:"Automated workflows in <b>HubSpot</b> and <b>Power Automate</b>, integrating Facebook / WhatsApp and scraping leads for sales.",zh:"在 <b>HubSpot</b> 与 <b>Power Automate</b> 搭建自动化流程，集成 Facebook / WhatsApp 并为销售抓取线索。"},
      ],
      tags:["AWS","MySQL","Power BI","Looker Studio","HubSpot","Power Automate"]
    },
    {
      date:{en:"OCT 2014",zh:"2014年10月"}, to:{en:"NOV 2023",zh:"2023年11月"},
      role:{en:"Database Administrator",zh:"数据库管理员"},
      org:{en:"Map Information Solutions Sdn Bhd",zh:"Map Information Solutions 有限公司"},
      points:[
        {en:"Managed core databases — <b>IBM DB2, Oracle, SQL Server, PostGIS</b> — for MAXIS and MCMC at <b>99.9% uptime</b>, leading seamless migrations.",zh:"为 MAXIS、MCMC 管理 <b>IBM DB2、Oracle、SQL Server、PostGIS</b> 核心数据库，保持 <b>99.9% 在线率</b>并主导无缝迁移。"},
        {en:"Core developer on GIS applications for JUPEM — fibre network tagging and spatial processing in <b>C#, Java and JS</b>.",zh:"作为 JUPEM GIS 应用核心开发者，使用 <b>C#、Java 与 JS</b> 实现光纤网络标注与空间数据处理。"},
        {en:"Full-stack delivery across front-end and back-end (<b>PHP / Java / C#</b>), plus deployment on Windows Server and Ubuntu.",zh:"覆盖前后端全栈交付（<b>PHP / Java / C#</b>），并在 Windows Server 与 Ubuntu 环境部署。"},
      ],
      tags:["DB2","Oracle","PostGIS","C#","Java","GIS","CCNA"]
    },
    {
      date:{en:"FEB 2014",zh:"2014年2月"}, to:{en:"JUL 2014",zh:"2014年7月"},
      role:{en:"Developer Intern",zh:"开发实习生"},
      org:{en:"Demgr Solution Sdn Bhd",zh:"Demgr Solution 有限公司"},
      points:[
        {en:"Built modules for POS and delivery systems in <b>C#, JavaScript, PHP, HTML/CSS</b>; shipped features and fixed bugs alongside senior devs.",zh:"使用 <b>C#、JavaScript、PHP、HTML/CSS</b> 开发 POS 与配送系统模块，与资深开发者一起交付功能并修复缺陷。"},
      ],
      tags:["C#","JavaScript","PHP","POS"]
    }
  ],

  projects:[
    {
      id:"01", status:{en:"ACTIVE",zh:"进行中"},
      title:{en:"Intelligent Executive Dashboard Platform",zh:"智能经营看板平台"},
      desc:{en:"Company-wide AI-driven operations analytics — FastAPI, LLM, BI and data visualization for real-time decisions.",zh:"全公司级 AI 驱动运营分析 —— 融合 FastAPI、大模型、BI 与数据可视化，支撑实时决策。"},
      tags:["AI Platform","FastAPI","LLM","BI"],
      link:"https://www.linkedin.com/in/yik-chun-tan-7219332b1/", linkLabel:"LINKEDIN"
    },
    {
      id:"02", status:{en:"ACTIVE",zh:"进行中"},
      title:{en:"Loot Game Radar",zh:"白嫖雷达"},
      desc:{en:"Tracks free game giveaways across Steam, Epic and GOG. Multi-language, theme switching and a personal loot library.",zh:"追踪 Steam、Epic、GOG 等平台的免费游戏领取。支持多语言、主题切换与个人游戏库。"},
      tags:["Web App","API","i18n"],
      link:"https://github.com/yikchun1234/loot-game-radar", linkLabel:"GITHUB"
    },
    {
      id:"03", status:{en:"ACTIVE",zh:"进行中"},
      title:{en:"Mahjong & Lami Score Tracker",zh:"麻将与拉米计分器"},
      desc:{en:"Score and payment tracking for Mahjong and Lami, with intuitive transfer flows and error-proof logic.",zh:"麻将与拉米游戏的计分与支付追踪，提供直观转账流程与防呆逻辑。"},
      tags:["JavaScript","Logic Design","PWA"],
      link:"https://github.com/yikchun1234/mahjonglamitracker", linkLabel:"GITHUB"
    },
    {
      id:"04", status:{en:"BUILT",zh:"已构建"},
      title:{en:"This Portfolio — PORTFOLIO_OS",zh:"本站 — PORTFOLIO_OS"},
      desc:{en:"An interactive mission-control portfolio built word-by-word by a cursor swarm. Live telemetry, command palette, zero dependencies.",zh:"交互式任务控制台作品集，文字由光标群逐字构建。实时遥测、命令面板、零依赖。"},
      tags:["Vanilla JS","Canvas","Design"],
      link:"https://github.com/yikchun1234/AmosCVSite", linkLabel:"SOURCE"
    },
    {
      id:"05", status:{en:"ACTIVE",zh:"进行中"},
      title:{en:"Pickleball Point Counter",zh:"匹克球计分器"},
      desc:{en:"A beautifully minimal, zero-build Pickleball scoreboard. A single HTML file that runs entirely in the browser with offline PWA support — standard, 14-point and custom rally scoring with a visual timeline and voice announcements.",zh:"极简、零构建的匹克球计分板。单一 HTML 文件，完全在浏览器运行并支持离线 PWA —— 支持标准、14 分与自定义回合计分，带可视化时间线与语音报分。"},
      tags:["HTML","JavaScript","PWA"],
      link:"https://github.com/yikchun1234/pickleball-point-counter", linkLabel:"GITHUB"
    },
    {
      id:"06", status:{en:"ACTIVE",zh:"进行中"},
      title:{en:"Pickleball DUPR Fair Scheduler",zh:"匹克球 DUPR 公平赛程编排"},
      desc:{en:"An AI-powered web app that generates fair Round Robin pickleball schedules from DUPR ratings — balancing matchups instantly for event organisers.",zh:"基于 AI 的网页应用，根据 DUPR 评分生成公平的循环赛赛程 —— 为赛事组织者即时平衡对阵。"},
      tags:["AI","HTML","Scheduling"],
      link:"https://github.com/yikchun1234/pickleball-dupr-fair-scheduler", linkLabel:"GITHUB"
    },
    {
      id:"07", status:{en:"ACTIVE",zh:"进行中"},
      title:{en:"SQL Server Health Monitor",zh:"SQL Server 健康监控面板"},
      desc:{en:"A lightweight, zero-footprint read-only dashboard for real-time SQL Server health, active query analysis and security validation — no agents, no installs.",zh:"轻量、零占用的只读仪表板，实时监控 SQL Server 健康状态、活动查询分析与安全校验 —— 无需代理或安装。"},
      tags:["Python","HTML","SQL Server","Monitoring"],
      link:"https://github.com/yikchun1234/lite_db_health_monitor_mssql", linkLabel:"GITHUB"
    },
    {
      id:"08", status:{en:"BUILT",zh:"已构建"},
      title:{en:"Dynamic Puzzle Game — Remastered",zh:"动态解谜游戏 — 重制版"},
      desc:{en:"A single-file browser puzzle game with multiple selectable challenge levels and a God Mode level selector.",zh:"单文件浏览器解谜游戏，包含多个可选挑战关卡与 God Mode 关卡选择器。"},
      tags:["HTML","Game","Logic"],
      link:"https://github.com/yikchun1234/challengergame", linkLabel:"GITHUB"
    },
    {
      id:"09", status:{en:"PRIVATE",zh:"私人项目"}, private:true,
      title:{en:"Obsidian Vault — AI Knowledge Base",zh:"Obsidian 知识库 — AI 驱动"},
      desc:{en:"A personal knowledge base powered by Obsidian + AI. Flat-index design for one-step lookup, Dataview auto-views, and automated GitHub sync — the AI reads one file and finds any note instantly.",zh:"由 Obsidian + AI 驱动的个人知识库。扁平索引一步到位、Dataview 自动视图与 GitHub 自动同步 —— AI 读一个文件即可瞬时找到任意笔记。"},
      tags:["Obsidian","AI","Dataview","Sync"]
    },
    {
      id:"10", status:{en:"PRIVATE",zh:"私人项目"}, private:true,
      title:{en:"Wedding Blessing Wall",zh:"婚礼祝福墙"},
      desc:{en:"Guest photo & message wall for a banquet LED screen: QR upload, auto-play display, admin moderation and CSV/ZIP export. Cloudflare Workers + R2 + Turnstile.",zh:"婚宴大屏宾客照片与祝福墙：扫码上传、自动轮播展示、后台审核与 CSV/ZIP 导出。基于 Cloudflare Workers + R2 + Turnstile。"},
      tags:["Cloudflare","R2","Full Stack"]
    },
    {
      id:"11", status:{en:"PRIVATE",zh:"私人项目"}, private:true,
      title:{en:"AI Assistant Web",zh:"AI 助手网页"},
      desc:{en:"A full-featured AI assistant on Cloudflare Workers AI. Password-protected chat where the AI reads files, runs Python and controls a browser — all in real time.",zh:"基于 Cloudflare Workers AI 的全功能助手。密码保护的对话中，AI 可实时读文件、运行 Python 并操控浏览器。"},
      tags:["Cloudflare","LLM","Agents"]
    },
    {
      id:"12", status:{en:"PRIVATE",zh:"私人项目"}, private:true,
      title:{en:"Wedding Invitations",zh:"婚礼请柬"},
      desc:{en:"20 unique, data-driven wedding invitation themes with scroll animations, opening ceremonies and real-time content from Cloudflare D1.",zh:"20 套数据驱动的婚礼请柬主题，含滚动动画、开场仪式与来自 Cloudflare D1 的实时内容。"},
      tags:["Cloudflare D1","Animation","Web"]
    },
    {
      id:"13", status:{en:"PRIVATE",zh:"私人项目"}, private:true,
      title:{en:"SQL Code Library",zh:"SQL 代码库"},
      desc:{en:"A curated library of production SQL scripts and queries from real database work (MAPINFO & SF systems) — tuning, migration and reporting patterns.",zh:"来自真实数据库工作（MAPINFO 与 SF 系统）的生产级 SQL 脚本与查询合集 —— 涵盖调优、迁移与报表模式。"},
      tags:["SQL Server","Data","Queries"]
    },
    {
      id:"14", status:{en:"PRIVATE",zh:"私人项目"}, private:true,
      title:{en:"Cloud Sync API",zh:"云同步 API"},
      desc:{en:"A lightweight, secure, ephemeral sync backend on Cloudflare Workers + D1. Transfers data across devices using temporary 5-digit PINs — no accounts, no traces.",zh:"基于 Cloudflare Workers + D1 的轻量、安全、临时同步后端。用 5 位临时 PIN 跨设备传输数据 —— 无需账号、不留痕迹。"},
      tags:["Cloudflare","D1","API","Security"]
    }
  ],

  skills:[
    {name:{en:"Databases & Data Engineering",zh:"数据库与数据工程"},items:["Databases","MS SQL Server","SSIS","ETL","SQL Tuning","Data Migration","MySQL","IBM DB2","Oracle","PostGIS","AWS DB"]},
    {name:{en:"AI & Programming",zh:"AI 与编程"},items:["AI Implementation","Large Language Models (LLM)","AI Agents","AI Models Analysis","AI for Operations","AI for Knowledge Work","AI Prompting","Web Scraping","AI-Powered Development","FastAPI","C#","Java","JavaScript","PHP"]},
    {name:{en:"Analytics & Platform",zh:"分析与平台"},items:["Business Intelligence (BI)","Data Visualization","Power BI","Looker Studio","Alibaba Cloud","AWS","Cybersecurity","Visual Studio"]},
    {name:{en:"Systems & Automation",zh:"系统与自动化"},items:["Windows Server","Ubuntu","HubSpot","Power Automate","CCNA","AV Operations"]}
  ],

  radar:[
    {label:"SQL / Data",v:95},{label:"ETL / Pipelines",v:90},{label:"AI / LLM",v:85},
    {label:"Architecture",v:82},{label:"Cloud",v:76},{label:"BI / Visual",v:84}
  ],

  stats:[
    {num:"12",suffix:"+",key:"stat.years"},
    {num:"99.9",suffix:"%",key:"stat.uptime"},
    {num:"12",suffix:"+",key:"stat.projects"},
    {num:"4",suffix:"",key:"stat.domains"}
  ],

  education:[
    {en:"BSc Information System Engineering",zh:"信息系统工程学士",metaEn:"Campbell University · Sep 2012 – Oct 2014",metaZh:"Campbell 大学 · 2012年9月 – 2014年10月"},
    {en:"Diploma, Computer Science / IT (Information System Engineering)",zh:"计算机科学／信息技术文凭（信息系统工程）",metaEn:"TAR UMT · Apr 2010 – Sep 2012",metaZh:"拉曼理工大学 · 2010年4月 – 2012年9月"},
    {en:"Science Stream",zh:"理科班",metaEn:"SMK Cheras Jaya · Jan 2005 – Dec 2010",metaZh:"SMK Cheras Jaya 中学 · 2005年1月 – 2010年12月"},
    {en:"Primary School",zh:"小学",metaEn:"SJK (C) Balakong · Jan 1999 – Dec 2005",metaZh:"巴生港华小 · 1999年1月 – 2005年12月"}
  ],

  certifications:[
    {en:"中阶认证证书 · 丰芒星·AI办公训练营中阶认证",zh:"中阶认证证书 · 丰芒星·AI办公训练营中阶认证",issuer:"S.F. EXPRESS CO. LTD",date:"Sep 2026",id:"FMC20269"},
    {en:"初阶认证证书 · 丰芒星·AI办公训练营初阶认证",zh:"初阶认证证书 · 丰芒星·AI办公训练营初阶认证",issuer:"S.F. EXPRESS CO. LTD",date:"Sep 2026",id:"FMC20269"},
    {en:"中阶领慧智造者",zh:"中阶领慧智造者",issuer:"S.F. EXPRESS CO. LTD",date:"Aug 2026",id:"01452153"},
    {en:"Claude Code in Action",zh:"Claude Code in Action",issuer:"Anthropic",date:"Jul 2026",id:"kejdtqhvwh92",url:"https://www.anthropic.com"},
    {en:"Claude Platform 101",zh:"Claude 平台 101",issuer:"Anthropic",date:"Jul 2026",id:"da39o4qr9tva",url:"https://www.anthropic.com"},
    {en:"Introduction to A.I and Practical Prompting with ChatGPT",zh:"人工智能导论与 ChatGPT 实用提示工程",issuer:"S.F. EXPRESS CO. LTD",date:"Dec 2025",id:"01452153"},
    {en:"Claude Code 101",zh:"Claude Code 101",issuer:"Anthropic",date:"Jul 2026",id:"dnehbrhx2ayq",url:"https://www.anthropic.com"},
    {en:"Introduction to Claude Cowork",zh:"Claude Cowork 入门",issuer:"Anthropic",date:"Jul 2026",id:"9gwvi8npzjpv",url:"https://www.anthropic.com"},
    {en:"Claude 101",zh:"Claude 101",issuer:"Anthropic",date:"Jul 2026",id:"b6466wnbp8qv",url:"https://www.anthropic.com"}
  ],

  languages:[
    {en:"Chinese (Mandarin / Cantonese)",zh:"中文（普通话 / 粤语）",v:95},
    {en:"English",zh:"英语",v:82},
    {en:"Malay",zh:"马来语",v:70}
  ],

  contact:{
    email:"yikchun1234@gmail.com",
    links:[
      {label:"LINKEDIN",url:"https://www.linkedin.com/in/yik-chun-tan-7219332b1/"},
      {label:"GITHUB",url:"https://github.com/yikchun1234"},
      {label:"EMAIL",url:"mailto:yikchun1234@gmail.com"},
      {label:"WHATSAPP",url:"https://wa.me/60146413102"}
    ],
    terminal:{en:"connection established — ready when you are.",zh:"连接已建立 —— 随时待命。"}
  },

  commands:[
    {id:"home",icon:"◈",en:"Boot",zh:"首页",desc:"00 / BOOT"},
    {id:"experience",icon:"◷",en:"Experience",zh:"工作经历",desc:"01 / LOGS"},
    {id:"projects",icon:"◇",en:"Projects",zh:"项目",desc:"02 / BUILDS"},
    {id:"skills",icon:"⌗",en:"Skill Matrix",zh:"技能矩阵",desc:"03 / STACK"},
    {id:"about",icon:"◉",en:"About",zh:"关于",desc:"04 / PROFILE"},
    {id:"contact",icon:"↗",en:"Contact",zh:"联系",desc:"05 / UPLINK"},
    {id:"link:linkedin",icon:"⌘",en:"Open LinkedIn",zh:"打开 LinkedIn",desc:"external"},
    {id:"link:github",icon:"⌘",en:"Open GitHub",zh:"打开 GitHub",desc:"external"},
    {id:"action:copy",icon:"⧉",en:"Copy email",zh:"复制邮箱",desc:"clipboard"},
  ]
};

/* ============================================================
   State + helpers
   ============================================================ */
let LANG = localStorage.getItem('po-lang') || 'en';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
const pick = (obj)=> obj[LANG==='zh'?'zh':'en'] ?? obj.en;
const esc = (s)=>String(s);

/* ============================================================
   i18n
   ============================================================ */
function applyI18n(){
  $$('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    const pair = DATA.i18n[key];
    if(!pair) return;
    el.innerHTML = pair[LANG==='zh'?1:0];
  });
  $$('.lang-btn').forEach(b=>b.classList.toggle('is-active',b.dataset.lang===LANG));
  document.documentElement.lang = LANG==='zh'?'zh-CN':'en';
  localStorage.setItem('po-lang',LANG);
}

/* ============================================================
   Renderers
   ============================================================ */
function renderNav(){
  const hudNav = $('#hud-nav'); const rail = $('#rail');
  hudNav.innerHTML = DATA.nav.map(n=>`<button data-scroll="${n.id}">${pick({en:n.en,zh:n.zh})}</button>`).join('');
  rail.innerHTML = DATA.nav.map(n=>`<button data-scroll="${n.id}"><span class="rail-label">${pick({en:n.en,zh:n.zh})}</span><span class="rail-dot"></span></button>`).join('');
}

function renderTimeline(){
  $('#timeline').innerHTML = DATA.experience.map(e=>`
    <div class="tl-item">
      <div class="tl-node"></div>
      <div class="tl-date"><b>${pick(e.date)}</b>${pick(e.to)}</div>
      <div class="tl-body">
        <h3 class="tl-role">${pick(e.role)}</h3>
        <div class="tl-org">${pick(e.org)} <span>// ${pick(e.date)} — ${pick(e.to)}</span></div>
        <ul class="tl-points">${e.points.map(p=>`<li>${pick(p)}</li>`).join('')}</ul>
        <div class="tl-tags">${e.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>`).join('');
  $('#exp-count').textContent = `${DATA.experience.length} ${LANG==='zh'?'个岗位':'ROLES'} / ${DATA.meta.years}+ YRS`;
}

function renderProjects(){
  $('#projects-grid').innerHTML = DATA.projects.map(p=>`
    <article class="proj">
      <div class="proj-top"><span>${p.id} / ${LANG==='zh'?'项目':'PROJECT'}</span>
        <span class="proj-status${p.private?' proj-status--private':''}"><i></i>${pick(p.status)}</span></div>
      <h3>${pick(p.title)}</h3>
      <p>${pick(p.desc)}</p>
      <div class="proj-foot">
        <div class="proj-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        ${p.link
          ? `<a class="proj-link" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel} <span class="arw">↗</span></a>`
          : `<span class="proj-link proj-link--locked">${LANG==='zh'?'源码私密':'SOURCE PRIVATE'} <span class="lock-ico">▣</span></span>`}
      </div>
    </article>`).join('');
  $('#proj-count').textContent = `${DATA.projects.length} ${LANG==='zh'?'个精选':'SELECTED'}`;
}

function renderSkills(){
  $('#skill-groups').innerHTML = DATA.skills.map((g,i)=>`
    <div class="skill-group">
      <div class="skill-group-head"><span class="num">0${i+1}</span><h3>${pick(g.name)}</h3><span class="rule"></span></div>
      <div class="skill-chips">${g.items.map(t=>`<span class="chip">${t}</span>`).join('')}</div>
    </div>`).join('');
  const total = DATA.skills.reduce((a,g)=>a+g.items.length,0);
  $('#skill-count').textContent = `${total} ${LANG==='zh'?'项技能':'SKILLS'}`;
  $('#radar-legend').innerHTML = DATA.radar.map(r=>`<span><i></i>${r.label}</span>`).join('');
}

function renderAbout(){
  const grid = $('#stat-grid');
  grid.innerHTML = DATA.stats.map(s=>`<div class="stat"><div class="stat-num" data-num="${s.num}">0<span class="suffix">${s.suffix}</span></div><div class="stat-label">${DATA.i18n[s.key][LANG==='zh'?1:0]}</div></div>`).join('');
  $('#edu-block').innerHTML = `<h4>${DATA.i18n['edu.title'][LANG==='zh'?1:0]}</h4>` + DATA.education.map(e=>`
    <div class="edu-item"><b>${pick(e)}</b><span>${LANG==='zh'?e.metaZh:e.metaEn}</span></div>`).join('');
  $('#lang-block').innerHTML = `<h4>${DATA.i18n['lang.title'][LANG==='zh'?1:0]}</h4>` + DATA.languages.map(l=>`
    <div class="lang-row"><span>${pick(l)}</span><div class="lang-bar"><i data-v="${l.v}"></i></div></div>`).join('');
  $('#cert-block').innerHTML = `<h4>${DATA.i18n['cert.title'][LANG==='zh'?1:0]} <span class="cert-count">${String(DATA.certifications.length).padStart(2,'0')}</span></h4>` +
    `<div class="cert-grid">` + DATA.certifications.map(c=>{
      const title=pick(c), meta=`${c.issuer} · ${c.date}` + (c.id?` · ID ${c.id}`:'');
      return `<div class="cert-item"><span class="cert-badge">◇</span><div class="cert-info"><b>${title}</b><span>${meta}</span></div></div>`;
    }).join('') + `</div>`;
  $('#terminal-text').textContent = pick(DATA.contact.terminal);
  $('#year').textContent = new Date().getFullYear();
}

function renderContact(){
  $('#contact-links').innerHTML = DATA.contact.links.map(l=>`
    <a class="clink" href="${l.url}" ${l.url.startsWith('http')?'target="_blank" rel="noopener"':''}>${l.label} <span class="arw">↗</span></a>`).join('');
}

function renderAll(){
  applyI18n(); renderNav(); renderTimeline(); renderProjects(); renderSkills(); renderAbout(); renderContact();
  setupScrollReveal();
  setupLangButtons();
}

function rebuildContent(){
  applyI18n(); renderNav(); renderTimeline(); renderProjects(); renderSkills(); renderAbout(); renderContact();
  setupScrollReveal();
  markBuildables(); requestBuildUpdate();
  if(THEME==='folio') buildFolio();
  if(THEME==='tide'){ buildTide(); Tide.watch(true); Tide.measure(); Tide.updateDepth(); }
  if(document.documentElement.classList.contains('folio-mode')||THEME==='tide') freezeBuild();
}

/* ============================================================
   Boot sequence
   ============================================================ */
function boot(){
  const lines = ['INITIALIZING SYSTEM...','LOADING CAPABILITY MATRIX...','ESTABLISHING UPLINK...','ALL SYSTEMS NOMINAL █'];
  const bar = $('#boot-bar'), lineEl = $('#boot-line'), bootEl = $('#boot');
  const finish=()=>{ bootEl.classList.add('done'); startTypewriter(); if(window.Builder) Builder.start(); };
  if(reduced){ bootEl.classList.add('done'); if(window.Builder) Builder.start(); return; }
  let i=0; const step = 420;
  const t = setInterval(()=>{
    lineEl.textContent = lines[i];
    bar.style.width = ((i+1)/lines.length*100)+'%';
    i++;
    if(i>=lines.length){
      clearInterval(t);
      setTimeout(finish, 380);
    }
  }, step);
}

/* ============================================================
   Hero typewriter + scramble
   ============================================================ */
let typeTimer;
function startTypewriter(){
  const el = $('#role-type');
  if(!el) return;
  clearTimeout(typeTimer);
  let ri=0, ci=0, phase='type'; // type -> hold -> delete -> gap -> next
  const HOLD=2800, GAP=320, TYPE=90, DEL=45;
  const tick=()=>{
    if(!el.isConnected) return;
    const word = pick(DATA.roles[ri]);
    let wait;
    if(phase==='type'){
      el.textContent = word.slice(0,++ci);
      if(ci>=word.length){ phase='hold'; wait=HOLD; }
      else wait=TYPE;
    } else if(phase==='hold'){
      el.textContent = word;
      phase='delete'; wait=DEL;
    } else if(phase==='delete'){
      el.textContent = word.slice(0,--ci);
      if(ci<=0){ phase='gap'; wait=GAP; }
      else wait=DEL;
    } else {
      ri=(ri+1)%DATA.roles.length; ci=0; phase='type'; wait=0;
    }
    typeTimer=setTimeout(tick,wait);
  };
  tick();
}
function scrambleName(){
  if(reduced) return;
  const el = $('#hero-name'); const text = el.dataset.name;
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ!<>-_\\/[]{}—=+*^?#';
  let iter=0; const total=26;
  const t=setInterval(()=>{
    el.innerHTML = text.split('').map((c,i)=> c===' ' ? ' ' : (i < iter/ total*text.length ? c : chars[Math.floor(Math.random()*chars.length)])).join('');
    iter++;
    if(iter>total){ clearInterval(t); el.textContent=text; }
  },34);
}

/* ============================================================
   Canvas: hero data-flow particles
   ============================================================ */
let heroRAF, heroW, heroH, heroDpr;
function initHeroCanvas(){
  const c = $('#hero-canvas'), ctx = c.getContext('2d');
  const resize = ()=>{
    const r=c.getBoundingClientRect(); heroDpr=Math.min(devicePixelRatio||1,2);
    heroW=r.width; heroH=r.height; c.width=heroW*heroDpr; c.height=heroH*heroDpr; ctx.setTransform(heroDpr,0,0,heroDpr,0,0);
    makeNodes();
  };
  let nodes=[];
  const makeNodes=()=>{ nodes=Array.from({length:Math.min(46,Math.floor(heroW/26))},()=>({
    x:Math.random()*heroW, y:Math.random()*heroH,
    vx:(Math.random()-.5)*.25, vy:(Math.random()-.5)*.25,
    r:Math.random()*1.6+.5, a:Math.random()*.5+.15
  })); };
  const draw=()=>{
    ctx.clearRect(0,0,heroW,heroH);
    // faint horizontal signal lines
    ctx.strokeStyle='rgba(198,255,46,.045)'; ctx.lineWidth=1;
    for(let y=heroH*0.2;y<heroH;y+=heroH*0.16){ ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(heroW,y);ctx.stroke(); }
    nodes.forEach(n=>{
      n.x+=n.vx; n.y+=n.vy;
      if(n.x<0||n.x>heroW)n.vx*=-1; if(n.y<0||n.y>heroH)n.vy*=-1;
      ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(198,255,46,${n.a})`; ctx.fill();
      // connect nearby
      nodes.forEach(m=>{ const d=Math.hypot(n.x-m.x,n.y-m.y); if(d<90&&d>0){ ctx.strokeStyle=`rgba(198,255,46,${(1-d/90)*0.06})`;ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(m.x,m.y);ctx.stroke(); } });
    });
    heroRAF=requestAnimationFrame(draw);
  };
  resize(); window.addEventListener('resize',resize);
  if(!reduced) draw(); else { /* static frame */ ctx.clearRect(0,0,heroW,heroH); }
}

/* ============================================================
   Canvas: waveform
   ============================================================ */
function initWave(){
  const c=$('#wave-canvas'),ctx=c.getContext('2d'); let w,h,dpr,phase=0;
  const resize=()=>{const r=c.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);};
  const draw=()=>{
    ctx.clearRect(0,0,w,h); phase+=reduced?0:.06;
    ctx.beginPath();
    for(let x=0;x<w;x++){
      const y=h/2 + Math.sin(x*.05+phase)*h*.18*Math.sin(phase*.4+1) + Math.sin(x*.11-phase*1.6)*h*.06;
      x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
    }
    ctx.strokeStyle='rgba(198,255,46,.9)';ctx.lineWidth=1.4;ctx.stroke();
    // grid ticks
    ctx.strokeStyle='rgba(198,255,46,.12)';
    for(let x=0;x<w;x+=20){ctx.beginPath();ctx.moveTo(x,h/2-3);ctx.lineTo(x,h/2+3);ctx.stroke();}
    if(!reduced) requestAnimationFrame(draw);
  };
  resize();window.addEventListener('resize',resize);draw();
}

/* ============================================================
   Canvas: radar
   ============================================================ */
function initRadar(){
  const c=$('#radar-canvas'),ctx=c.getContext('2d'); let size,dpr,prog=0;
  const resize=()=>{const r=c.getBoundingClientRect();size=r.width;dpr=Math.min(devicePixelRatio||1,2);c.width=size*dpr;c.height=size*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);};
  const draw=()=>{
    const cx=size/2,cy=size/2,R=size*.38;
    prog=reduced?1:Math.min(1,prog+.08);
    ctx.clearRect(0,0,size,size);
    // rings
    for(let i=1;i<=4;i++){ctx.beginPath();ctx.arc(cx,cy,R*i/4,0,Math.PI*2);ctx.strokeStyle='rgba(141,149,129,.25)';ctx.lineWidth=1;ctx.stroke();}
    const n=DATA.radar.length, ang=i=>i/n*Math.PI*2-Math.PI/2;
    // spokes
    for(let i=0;i<n;i++){ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(ang(i))*R,cy+Math.sin(ang(i))*R);ctx.strokeStyle='rgba(141,149,129,.18)';ctx.stroke();}
    // polygon
    ctx.beginPath();
    DATA.radar.forEach((r,i)=>{const rr=R*(r.v/100)*prog;const x=cx+Math.cos(ang(i))*rr,y=cy+Math.sin(ang(i))*rr;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});
    ctx.closePath();
    const accent=getComputedStyle(document.documentElement).getPropertyValue('--signal').trim()||'#c6ff2e';
    ctx.save();ctx.globalAlpha=.12;ctx.fillStyle=accent;ctx.fill();ctx.restore();
    ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.stroke();
    // dots
    DATA.radar.forEach((r,i)=>{const rr=R*(r.v/100)*prog;const x=cx+Math.cos(ang(i))*rr,y=cy+Math.sin(ang(i))*rr;ctx.beginPath();ctx.arc(x,y,2.5,0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();});
    if(prog<1) requestAnimationFrame(draw);
  };
  resize();window.addEventListener('resize',()=>{resize();prog=0;draw();});
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){draw();obs.disconnect();}})});
  obs.observe(c);
  document.addEventListener('themechange',()=>{prog=1;draw();});
}

/* ============================================================
   Scroll reveals + active section + counters + language bars
   ============================================================ */
function setupScrollReveal(){
  const obs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); }
  }),{threshold:.08});
  $$('.section,.tl-item').forEach(s=>obs.observe(s));
}
function setupGlobalScroll(){
  const spine=$('#spine-fill');
  const onScroll=()=>{
    const st=window.scrollY, sh=document.documentElement.scrollHeight-window.innerHeight;
    spine.style.height=(sh>0?(st/sh*100):0)+'%';
    let active=DATA.nav[0].id;
    $$('.section').forEach(s=>{ if(s.getBoundingClientRect().top<=window.innerHeight*.45) active=s.id; });
    $$('[data-scroll]').forEach(b=>b.classList.toggle('active',b.dataset.scroll===active));
  };
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
}
function setupCounters(){
  const obs=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target, target=parseFloat(el.dataset.num), suf=el.querySelector('.suffix').outerHTML;
    if(reduced){el.innerHTML=target+suf;return;}
    let cur=0; const dur=1100, t0=performance.now();
    const tick=t=>{const p=Math.min(1,(t-t0)/dur);const val=(1-Math.pow(1-p,3))*target;
      el.innerHTML=(Number.isInteger(target)?Math.round(val):val.toFixed(1))+suf;
      if(p<1)requestAnimationFrame(tick);};
    requestAnimationFrame(tick); obs.unobserve(el);
  }),{threshold:.5});
  $$('.stat-num').forEach(el=>obs.observe(el));
}
function setupLangBars(){
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('.lang-bar i',e.target).forEach(b=>b.style.width=b.dataset.v+'%');obs.unobserve(e.target);}}));
  obs.observe($('#lang-block'));
}
function setupChips(){
  const obs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const chips=$$('.chip',e.target);
      chips.forEach((c,i)=>setTimeout(()=>c.classList.add('in'),i*18));
      obs.unobserve(e.target);
    }
  }),{threshold:.2});
  $$('.skill-group').forEach(g=>obs.observe(g));
}

/* ============================================================
   Language toggle
   ============================================================ */
function setupLangButtons(){
  $$('.lang-btn').forEach(b=>b.addEventListener('click',()=>{
    const next=b.dataset.lang;
    if(next===LANG)return;
    LANG=next; localStorage.setItem('po-lang',LANG);
    document.documentElement.lang=LANG==='zh'?'zh-CN':'en';
    rebuildContent(); setupLangButtons();
    startTypewriter(); setupCounters(); setupLangBars();
    renderPalette();
    renderThemeMenu(); updateThemeTrigger();
  }));
}

/* ============================================================
   Theme system — SIGNAL / FOLIO / TIDE
   Switching re-plays the entrance for what is on screen and keeps
   everything else solid, so a switch can never leave a blank page.
   ============================================================ */
const THEMES=[
  {id:'signal',en:'SIGNAL',zh:'信号台',descEn:'mission control · cursor build',descZh:'任务控制台 · 光标构建',a:'#0b0d0a',b:'#c6ff2e',ready:true},
  {id:'folio', en:'FOLIO', zh:'折页',  descEn:'paper folio · page turn',      descZh:'纸本画册 · 翻页阅读',a:'#f4f0e6',b:'#d6482f',ready:true},
  {id:'tide',  en:'TIDE',  zh:'潮汐',  descEn:'deep water · dive + ripples',  descZh:'深海下潜 · 涟漪与深度',a:'#04101a',b:'#ff7a59',ready:true}
];
let THEME='signal', replayTimer=0;
const themeById=id=>THEMES.find(t=>t.id===id&&t.ready)||THEMES[0];
const themeLabel=t=>(LANG==='zh'?t.zh:t.en);

function sectionIndexAt(y){
  const pages=$$('main > section'); let best=0,bestD=Infinity;
  pages.forEach((p,k)=>{
    const r=p.getBoundingClientRect(), top=r.top+y, h=r.height;
    const d=(y>=top&&y<top+h)?0:Math.min(Math.abs(y-top),Math.abs(y-(top+h)));
    if(d<bestD){ bestD=d; best=k; }
  });
  return best;
}

function applyTheme(id,{replay=true}={}){
  const t=themeById(id);
  const idx=sectionIndexAt(scrollY||0);  // must be read before data-theme flips the layout
  THEME=t.id;
  document.documentElement.setAttribute('data-theme',t.id);
  try{ localStorage.setItem('po-theme',t.id); }catch(e){}
  updateThemeTrigger(); renderThemeMenu();
  if(t.id==='folio'){ Tide.leave(); Folio.enter(replay,idx); }
  else if(t.id==='tide'){ Folio.leave(); if(!$$('#tide-root .t-zone').length) buildTide(); Tide.enter(replay); }
  else { Folio.leave(); Tide.leave(); if(replay) replayEntrance(); }
  document.dispatchEvent(new CustomEvent('themechange',{detail:{theme:t.id}}));
}

function updateThemeTrigger(){
  const t=themeById(THEME), label=$('#theme-label'), sw=$('#theme-swatch'), live=$('#theme-live');
  if(label) label.textContent=themeLabel(t);
  if(sw){ sw.style.setProperty('--sw-a',t.a); sw.style.setProperty('--sw-b',t.b); }
  if(live) live.textContent=themeLabel(t)+(LANG==='zh'?' 主题已启用':' theme active');
  $('#theme-trigger')?.setAttribute('aria-label',LANG==='zh'?'主题':'Theme');
  $('#theme-menu')?.setAttribute('aria-label',LANG==='zh'?'主题':'Theme');
}

function renderThemeMenu(){
  const list=$('#theme-menu'); if(!list) return;
  list.innerHTML=THEMES.filter(t=>t.ready).map(t=>`
    <li role="none"><button class="theme-opt" role="option" data-theme-id="${t.id}" aria-selected="${t.id===THEME}">
      <span class="t-sw" style="background:linear-gradient(135deg,${t.a} 0 50%,${t.b} 50% 100%)" aria-hidden="true"></span>
      <span><span class="t-name">${t.en}</span><span class="t-zh">${t.zh} · ${LANG==='zh'?t.descZh:t.descEn}</span></span>
      <span class="t-tick" aria-hidden="true">✓</span>
    </button></li>`).join('');
  $$('.theme-opt',list).forEach(b=>b.addEventListener('click',()=>{ applyTheme(b.dataset.themeId); closeThemeMenu(); }));
}

function openThemeMenu(){
  const pick=$('#theme-pick'), btn=$('#theme-trigger'); if(!pick||!btn) return;
  pick.classList.add('open'); btn.setAttribute('aria-expanded','true');
  const first=$('.theme-opt[aria-selected="true"]')||$('.theme-opt');
  if(first) first.focus();
}
function closeThemeMenu(){
  const pick=$('#theme-pick'), btn=$('#theme-trigger'); if(!pick||!btn) return;
  pick.classList.remove('open'); btn.setAttribute('aria-expanded','false');
}

function setupTheme(){
  const btn=$('#theme-trigger'), pick=$('#theme-pick'); if(!btn||!pick) return;
  applyTheme(localStorage.getItem('po-theme')||'signal',{replay:false});
  btn.addEventListener('click',()=>{ pick.classList.contains('open')?closeThemeMenu():openThemeMenu(); });
  btn.addEventListener('keydown',e=>{ if(e.key==='ArrowDown'||e.key==='Enter'||e.key===' '){ e.preventDefault(); openThemeMenu(); } });
  document.addEventListener('click',e=>{ if(!pick.contains(e.target)) closeThemeMenu(); });
  $('#theme-menu').addEventListener('keydown',e=>{
    const items=$$('.theme-opt'); const i=items.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){ e.preventDefault(); items[(i+1)%items.length]?.focus(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); items[(i-1+items.length)%items.length]?.focus(); }
    else if(e.key==='Escape'){ e.preventDefault(); closeThemeMenu(); btn.focus(); }
  });
}

// Re-assemble what is on screen; anything else stays idle so it animates when you reach it.
function replayEntrance(){
  const B=window.Builder;
  document.querySelectorAll('.section').forEach(s=>s.classList.add('in'));
  if(!B) return;
  B.init();
  B.start();
  clearTimeout(replayTimer);
  replayTimer=setTimeout(()=>{
    const vh=innerHeight;
    B.items.forEach(it=>{
      if(it.state==='done') return;
      const r=it.el.getBoundingClientRect();
      if(r.top<vh&&r.bottom>0) B.finish(it);   // only rescue what can be seen
    });
  },2600);
}

/* ---------- FOLIO: a printed document built from DATA, not a reskin ---------- */
const FOLIO_KEYS=[
  {key:'experience',n:'02',en:'EXPERIENCE',zh:'经历'},
  {key:'projects',  n:'03',en:'PROJECTS',  zh:'项目'},
  {key:'skills',    n:'04',en:'SKILLS',    zh:'技能'},
  {key:'about',     n:'05',en:'PROFILE',   zh:'关于'},
  {key:'credentials',n:'06',en:'CREDENTIALS',zh:'认证'},
  {key:'contact',   n:'07',en:'CONTACT',   zh:'联系'}
];
/* every glyph becomes a span so the whole book reveals the same way */
function letterize(sheet){
  if(sheet.dataset.lt) return;
  sheet.dataset.lt='1';
  const cjk=/[\u3400-\u9fff\uf900-\ufaff]/;
  const nodes=[], wk=document.createTreeWalker(sheet,NodeFilter.SHOW_TEXT);
  let nd; while(nd=wk.nextNode()){ if(nd.nodeValue.trim()) nodes.push(nd); }
  let n=0;
  const mk=ch=>{ const s=document.createElement('span'); s.className='ch'; s.textContent=ch;
    s.style.setProperty('--ci',n++); return s; };
  for(const node of nodes){
    const t=node.nodeValue, frag=document.createDocumentFragment();
    let lead=node.parentElement.classList.contains('f-drop')&&!node.parentElement.querySelector('.ch');
    if(cjk.test(t)){
      for(const ch of t){
        if(/\s/.test(ch)) frag.appendChild(document.createTextNode(ch));
        else frag.appendChild(mk(ch));
      }
    }else{
      for(const part of t.split(/(\s+)/)){
        if(!part) continue;
        if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(part)); continue; }
        const wd=document.createElement('span'); wd.className='wd';
        for(const ch of part){
          if(lead){ frag.appendChild(document.createTextNode(ch)); lead=false; }
          else wd.appendChild(mk(ch));
        }
        if(wd.childNodes.length) frag.appendChild(wd);
      }
    }
    node.parentNode.replaceChild(frag,node);
  }
  // one window for the whole page, however long it is
  sheet.style.setProperty('--lt',Math.max(0.45,Math.min(12,1100/Math.max(1,n)))+'ms');
}

function buildFolio(){
  const root=document.getElementById('folio-root'); if(!root) return;
  const zh=LANG==='zh';
  const T=(en,z)=>zh?z:en;
  // DATA.i18n values are [en,zh] pairs, not {en,zh} — pick() would print undefined
  const tx=k=>{ const p=DATA.i18n[k]; return p?(p[zh?1:0]??p[0]):''; };
  const yr=new Date().getFullYear();
  const exp=DATA.experience, proj=DATA.projects, skl=DATA.skills;
  const itemCount=skl.reduce((n,g)=>n+g.items.length,0);
  const projMid=Math.ceil(proj.length/2);

  const projItem=p=>{ const url=p.link||''; const ext=url.startsWith('http')?'target="_blank" rel="noopener"':''; return `<li class="f-item">
      <div class="f-item-n">${p.id}</div>
      <div class="f-item-b">
        <h3>${pick(p.title)}</h3>
        <p>${pick(p.desc)}</p>
        <div class="f-item-m"><span>${p.tags.join(' / ')}</span>${url?`<a href="${url}" ${ext}>${p.linkLabel||'LINK'} ↗</a>`:''}</div>
      </div>
    </li>`; };

  root.innerHTML=`
  <div class="f-track" id="f-track">

    <section class="f-sheet f-cover" data-sheet="home" data-n="01">
      <div class="f-cover-kick"><span>${T('PORTFOLIO · ISSUE 01','作品集 · 第 01 期')}</span><span>${T('UPDATED','更新')} ${yr}</span></div>
      <div class="f-cover-main">
        <h1 class="f-cover-name">TAN<br>YIK<br>CHUN</h1>
        <div class="f-cover-line">${T('Data Engineer · AI Implementation','数据工程师 · AI 落地')}</div>
      </div>
      <div class="f-cover-side">
        <p class="f-cover-deck">${tx('hero.intro')}</p>
        <ol class="f-contents">
          ${FOLIO_KEYS.map(s=>`<li><button data-sheet-go="${s.key}"><b>${s.n}</b><i></i><span>${T(s.en,s.zh)}</span></button></li>`).join('')}
        </ol>
      </div>
      <div class="f-cover-foot"><span>CHERAS · SELANGOR · MY</span><span>${T('SEVEN PAGES','共七页')}</span><span>${yr}</span></div>
    </section>

    <section class="f-sheet f-spread" data-sheet="experience" data-n="02">
      <div class="f-page f-page-open">
        <div class="f-run"><b>02</b><span>${T('EXPERIENCE','经历')}</span></div>
        <h2 class="f-opener">${T('EXPERIENCE','经历')}</h2>
        <div class="f-openmeta">${exp.length} ${T('positions','段任职')} · 2014 — ${yr}</div>
        <div class="f-rule"></div>
        <div class="f-index">
          ${exp.map(e=>`<div><span>${pick(e.org)}</span><em>${pick(e.role)}</em></div>`).join('')}
        </div>
      </div>
      <div class="f-page">
        <ol class="f-records">
          ${exp.map(e=>`<li class="f-rec">
            <div class="f-rec-y">${pick(e.date)}<br><span>${pick(e.to)}</span></div>
            <div class="f-rec-b">
              <h3>${pick(e.role)}</h3>
              <div class="f-rec-o">${pick(e.org)}</div>
              <ul>${e.points.map(p=>`<li>${pick(p)}</li>`).join('')}</ul>
              <div class="f-rec-t">${e.tags.join(' · ')}</div>
            </div>
          </li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="f-sheet f-spread f-cat" data-sheet="projects" data-n="03">
      <div class="f-page">
        <div class="f-run"><b>03</b><span>${T('PROJECTS','项目')}</span></div>
        <h2 class="f-opener f-opener-sm">${T('PROJECTS','项目')}</h2>
        <div class="f-openmeta">${proj.length} ${T('entries','则')} · ${T('selected work','精选')}</div>
        <ol class="f-list">${proj.slice(0,projMid).map(projItem).join('')}</ol>
      </div>
      <div class="f-page">
        <ol class="f-list f-list-cont">${proj.slice(projMid).map(projItem).join('')}</ol>
      </div>
    </section>

    <section class="f-sheet f-skills" data-sheet="skills" data-n="04">
      <div class="f-run"><b>04</b><span>${T('SKILLS','技能')}</span></div>
      <h2 class="f-opener f-opener-sm">${T('SKILLS','技能')}</h2>
      <div class="f-openmeta">${skl.length} ${T('categories','类')} · ${itemCount} ${T('items','项')}</div>
      <div class="f-rule"></div>
      <div class="f-cats">
        ${skl.map(g=>`<div class="f-cat-blk">
          <h3>${pick(g.name)}<span>${String(g.items.length).padStart(2,'0')}</span></h3>
          <p>${g.items.join(' · ')}</p>
        </div>`).join('')}
      </div>
    </section>

    <section class="f-sheet f-spread" data-sheet="about" data-n="05">
      <div class="f-page f-page-open f-article">
        <div class="f-run"><b>05</b><span>${T('PROFILE','关于')}</span></div>
        <h2 class="f-opener f-opener-sm">${T('PROFILE','关于')}</h2>
        <div class="f-rule"></div>
        <p class="f-drop">${tx('about.text')}</p>
        <blockquote>${tx('about.quote')}</blockquote>
      </div>
      <div class="f-page">
        <div class="f-run"><span>${T('LANGUAGES','语言')}</span></div>
        <table class="f-langs">
          ${DATA.languages.map(l=>`<tr><th>${pick(l)}</th><td><i style="--v:${l.v}%"></i></td><td>${l.v}</td></tr>`).join('')}
        </table>
        <div class="f-run f-run-gap"><span>${T('EDUCATION','学历')}</span></div>
        <table class="f-edu">
          ${DATA.education.map(d=>`<tr><th>${pick(d)}</th><td>${zh?d.metaZh:d.metaEn}</td></tr>`).join('')}
        </table>
      </div>
    </section>

    <section class="f-sheet f-creds" data-sheet="credentials" data-n="06">
      <div class="f-run"><b>06</b><span>${T('CREDENTIALS','认证')} · ${DATA.certifications.length}</span></div>
      <h2 class="f-opener f-opener-sm">${T('CREDENTIALS','认证')}</h2>
      <div class="f-openmeta">${T('ISSUED BY','签发')} S.F. EXPRESS · ANTHROPIC</div>
      <div class="f-rule"></div>
      <ol class="f-cred-grid">
        ${DATA.certifications.map((c,i)=>`<li class="f-cred">
          <div class="f-cred-top"><span>${String(i+1).padStart(2,'0')}</span><span>${c.date}</span></div>
          <h3>${pick(c)}</h3>
          <div class="f-cred-foot"><span>${c.issuer}</span><span>${T('ID','编号')} ${c.id}</span></div>
        </li>`).join('')}
      </ol>
    </section>

    <section class="f-sheet f-contact" data-sheet="contact" data-n="07">
      <div class="f-contact-in">
        <div class="f-run"><b>07</b><span>${T('CONTACT','联系')}</span></div>
        <h2 class="f-opener">${T('Say hello.','说句话吧。')}</h2>
        <a class="f-mail" href="mailto:${DATA.contact.email}">${DATA.contact.email}</a>
        <div class="f-links">
          ${DATA.contact.links.map(l=>`<a href="${l.url}" ${l.url.startsWith('http')?'target="_blank" rel="noopener"':''}>${l.label} ↗</a>`).join('')}
        </div>
        <div class="f-cover-foot"><span>© ${yr} TAN YIK CHUN</span><span>${T('SET IN GEORGIA','排版 Georgia')}</span></div>
      </div>
    </section>

  </div>`;

  root.querySelectorAll('[data-sheet-go]').forEach(b=>b.addEventListener('click',()=>Folio.goKey(b.dataset.sheetGo)));

  // dog-ear bookmarks + first-run hint
  let marks=[]; try{ marks=JSON.parse(localStorage.getItem('po-folio-marks')||'[]'); }catch(e){}
  root.querySelectorAll('.f-sheet').forEach(s=>{
    const b=document.createElement('button');
    b.className='f-ear'+(marks.includes(s.dataset.sheet)?' on':'');
    b.dataset.ear=s.dataset.sheet;
    b.type='button';
    b.setAttribute('aria-label',T('Bookmark this page','标记这一页'));
    b.setAttribute('aria-pressed',String(marks.includes(s.dataset.sheet)));
    b.addEventListener('click',()=>{
      const key=s.dataset.sheet;
      const on=!b.classList.contains('on');
      b.classList.toggle('on',on);
      b.setAttribute('aria-pressed',String(on));
      const next=marks.filter(k=>k!==key); if(on) next.push(key);
      marks=next;
      try{ localStorage.setItem('po-folio-marks',JSON.stringify(marks)); }catch(e){}
      root.querySelectorAll('.f-contents li').forEach(li=>{
        const btn=li.querySelector('[data-sheet-go]');
        li.classList.toggle('marked',!!btn&&marks.includes(btn.dataset.sheetGo));
      });
      const live=document.getElementById('theme-live');
      if(live) live.textContent=T('Page marked','已标记这一页');
    });
    // the dog-ear belongs to the end of the page, so it travels with the text
    const host=s.classList.contains('f-spread')
      ? [].slice.call(s.querySelectorAll('.f-page')).pop()
      : (s.querySelector('.f-contact-in')||s);
    const end=document.createElement('div');
    end.className='f-end';
    end.appendChild(b);
    (host||s).appendChild(end);
  });
  root.querySelectorAll('.f-contents li').forEach(li=>{
    const btn=li.querySelector('[data-sheet-go]');
    li.classList.toggle('marked',!!btn&&marks.includes(btn.dataset.sheetGo));
  });
  // a mouse already turns the page with the wheel, so only touch needs teaching
  if(matchMedia('(hover:none) and (pointer:coarse)').matches&&!localStorage.getItem('po-folio-seen')){
    const h=document.createElement('div');
    h.className='f-hint';
    h.innerHTML=`<b>‹</b><span>${T('SWIPE','左右滑动')}</span><b>›</b>`;
    root.appendChild(h);
  }

  // the track is new markup: put the reader back on the page they were on
  if(document.documentElement.classList.contains('folio-mode')) Folio.go(Folio.i,false);
}

/* ---------- FOLIO driver: horizontal page turn / phone snap ---------- */
const Folio={
  i:0, bound:false, desktop:false, lock:0, dragX:0, dragging:false, _curlTok:0, _curlT:0,
  pages(){ const s=$$('#folio-root .f-sheet'); return s.length?s:$$('main > section'); },
  indexFor(key){
    const p=this.pages(), k=p.findIndex(s=>(s.dataset.sheet||s.id)===key);
    return k;
  },
  enter(replay,idx){
    document.documentElement.classList.add('folio-mode');
    this.desktop=matchMedia('(min-width:1101px)').matches;
    freezeBuild();
    if(!$$('#folio-root .f-sheet').length) buildFolio();
    this.pages().forEach(s=>s.classList.add('in'));
    this.i=Math.max(0,Math.min(this.pages().length-1,idx||0));
    this.bind(); this.go(this.i,false);
    this.reveal(this.pages()[this.i]);
    if(replay) this.pulse();
  },
  leave(){
    document.documentElement.classList.remove('folio-mode');
    this.unbind();
    this._curlOff();
    const track=document.getElementById('f-track');
    if(track) track.style.transform='';
    this.i=0;
  },
  // buildFolio() replaces #folio-root's HTML, so the curl must be rebuilt after any rebuild
  curlEl(){
    if(!this._curl||!this._curl.isConnected){
      const d=document.createElement('div');
      d.className='f-curl'; d.setAttribute('aria-hidden','true');
      const root=document.getElementById('folio-root');
      if(root) root.appendChild(d);
      this._curl=d;
    }
    return this._curl;
  },
  // bx = viewport x of the fold line, w = how much paper has peeled back
  _curlAt(bx,w,op,dir){
    const el=this.curlEl();
    const sh=this.pages()[this.i];
    if(sh){ const r=sh.getBoundingClientRect(); el.style.top=r.top+'px'; el.style.height=r.height+'px'; }
    el.style.transition='none';
    el.style.width=Math.max(0,w)+'px';
    el.style.transform=`translate3d(${Math.round(dir==='b'?bx:bx-w)}px,0,0)`;
    el.style.opacity=op;
    if(dir) el.dataset.dir=dir;
  },
  _curlOff(){
    const el=this._curl; if(!el||!el.isConnected) return;
    el.style.transition='opacity .22s ease';
    el.style.opacity=0;
  },
  curlAuto(from,to){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el=this.curlEl(), W=innerWidth, dir=to>from?1:-1, tok=++this._curlTok;
    const w=Math.round(Math.min(260,Math.max(80,W*0.16)));
    const sh=this.pages()[to];
    if(sh){ const r=sh.getBoundingClientRect(); el.style.top=r.top+'px'; el.style.height=r.height+'px'; }
    // the boundary rides the track, so both use the same duration and easing
    const start=dir>0?W-w:0, end=dir>0?-w:W;
    el.dataset.dir=dir>0?'f':'b';
    el.style.transition='none';
    el.style.width=w+'px';
    el.style.opacity='0';
    el.style.transform=`translate3d(${start}px,0,0)`;
    void el.offsetWidth;
    el.style.transition='transform .62s cubic-bezier(.65,.05,.36,1), opacity .1s linear';
    el.style.opacity='1';
    el.style.transform=`translate3d(${end}px,0,0)`;
    clearTimeout(this._curlT);
    this._curlT=setTimeout(()=>{
      if(tok!==this._curlTok) return;
      el.style.transition='opacity .2s ease';
      el.style.opacity='0';
    },460);
  },
  go(n,animate=true){
    const pages=this.pages(); if(!pages.length) return;
    const from=this.i;
    n=Math.max(0,Math.min(pages.length-1,n)); this.i=n;
    if(animate&&!this._noCurl&&from!==n) this.curlAuto(from,n);
    const track=document.getElementById('f-track');
    if(track){
      if(!animate) track.style.transition='none';
      track.style.transform=`translate3d(${-n*100}vw,0,0)`;
      if(!animate) requestAnimationFrame(()=>{ track.style.transition=''; });
    }
    const key=pages[n]&&(pages[n].dataset.sheet||pages[n].id);
    $$('[data-scroll]').forEach(b=>b.classList.toggle('active',b.dataset.scroll===key));
    const sheet=pages[n];
    if(sheet&&n!==from) this.reveal(sheet);
    const hint=document.querySelector('.f-hint');
    if(hint&&n!==0){ hint.classList.add('off'); try{ localStorage.setItem('po-folio-seen','1'); }catch(e){} }
  },
  // a leaf shows nothing until its glyphs animate in, so the text never appears
  // first and animates afterwards
  reveal(sheet){
    if(!sheet) return;
    letterize(sheet);
    sheet.classList.remove('arrive','settled');
    void sheet.offsetWidth;
    sheet.classList.add('arrive');
    clearTimeout(this._arrT);
    this._arrT=setTimeout(()=>sheet.classList.add('settled'),1900);
  },
  goKey(key){ const k=this.indexFor(key); if(k>=0) this.go(k); },
  goTo(id){ this.goKey(id); },
  step(d){ const now=performance.now(); if(now-this.lock<680) return; this.lock=now; this.go(this.i+d); },
  pulse(){ const p=this.pages()[this.i]; if(!p) return; p.classList.remove('page-enter'); void p.offsetWidth; p.classList.add('page-enter'); },
  bind(){
    if(this.bound) return; this.bound=true;
    this._wheel=e=>{
      const page=this.pages()[this.i]; if(!page) return;
      // the column under the cursor scrolls first; the page only turns at its edge
      let col=page;
      for(const p of page.querySelectorAll('.f-page')){
        const r=p.getBoundingClientRect();
        if(e.clientX>=r.left&&e.clientX<=r.right){ col=p; break; }
      }
      const scrollable=col.scrollHeight-col.clientHeight>4;
      const atTop=col.scrollTop<=0, atEnd=col.scrollTop>=col.scrollHeight-col.clientHeight-2;
      const turn=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
      if(Math.abs(turn)<16) return;
      if(scrollable&&!(turn>0?atEnd:atTop)) return;
      e.preventDefault(); this.step(turn>0?1:-1);
    };
    this._key=e=>{
      const t=e.target;
      if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if(e.key==='ArrowRight'||e.key==='PageDown'){ e.preventDefault(); this.step(1); }
      else if(e.key==='ArrowLeft'||e.key==='PageUp'){ e.preventDefault(); this.step(-1); }
      else if(e.key==='Home'){ e.preventDefault(); this.go(0); }
      else if(e.key==='End'){ e.preventDefault(); this.go(this.pages().length-1); }
    };
    this._click=e=>{
      if(this.moved){ this.moved=0; e.preventDefault(); e.stopPropagation(); return; }
      const b=e.target.closest('[data-scroll]'); if(!b) return;
      e.preventDefault(); e.stopPropagation(); this.goKey(b.dataset.scroll);
    };
    this._down=e=>{
      if(e.button!==0) return;
      this.dragging=true; this.x0=e.clientX; this.dragBy=0; this.moved=0;
      const track=document.getElementById('f-track');
      if(track) track.style.transition='none';
      document.documentElement.classList.add('f-drag');
    };
    this._move=e=>{
      if(!this.dragging) return;
      const dx=e.clientX-this.x0; this.dragBy=dx;
      if(Math.abs(dx)>6) this.moved=1;
      const track=document.getElementById('f-track'); if(!track) return;
      const last=this.pages().length-1;
      let x=-this.i*innerWidth+dx;
      if((this.i===0&&dx>0)||(this.i===last&&dx<0)) x=-this.i*innerWidth+dx*0.28;
      track.style.transform=`translate3d(${x}px,0,0)`;
      const dir=dx<0?1:-1;
      const can=dir>0?this.i<last:this.i>0;
      if(!can){ this._curlOff(); return; }
      const left=track.getBoundingClientRect().left, W=innerWidth;
      const bx=left+(this.i+(dir>0?1:0))*W;
      const w=Math.min(W*0.52,Math.abs(dx)*0.55);
      this._curlAt(bx,w,w>10?1:0,dir>0?'f':'b');
    };
    this._up=()=>{
      if(!this.dragging) return;
      this.dragging=false;
      document.documentElement.classList.remove('f-drag');
      const track=document.getElementById('f-track');
      if(track) track.style.transition='';
      const dx=this.dragBy||0, th=Math.max(56,innerWidth*0.16);
      this.dragBy=0;
      this._curlOff();
      const target=dx<-th?this.i+1:dx>th?this.i-1:this.i;
      if(target!==this.i){ this._noCurl=true; this.go(target); this._noCurl=false; }
      else if(track) track.style.transform=`translate3d(${-this.i*100}vw,0,0)`;   // same page: just settle, never replay
    };
    this._resize=()=>{ this.desktop=matchMedia('(min-width:1101px)').matches; this.go(this.i,false); };
    addEventListener('wheel',this._wheel,{passive:false});
    addEventListener('keydown',this._key);
    document.addEventListener('click',this._click,true);
    addEventListener('pointerdown',this._down);
    addEventListener('pointermove',this._move);
    addEventListener('pointerup',this._up);
    addEventListener('pointercancel',this._up);
    addEventListener('resize',this._resize);
  },
  unbind(){
    if(!this.bound) return; this.bound=false;
    removeEventListener('wheel',this._wheel,{passive:false});
    removeEventListener('keydown',this._key);
    document.removeEventListener('click',this._click,true);
    removeEventListener('pointerdown',this._down);
    removeEventListener('pointermove',this._move);
    removeEventListener('pointerup',this._up);
    removeEventListener('pointercancel',this._up);
    removeEventListener('resize',this._resize);
  }
};

/* ============================================================
   Command palette
   ============================================================ */
window.Folio=Folio;

// FOLIO/TIDE reveal whole blocks, never typed characters: stop the Builder entirely.
function freezeBuild(){
  const B=window.Builder; if(!B) return;
  if(B.io) B.io.disconnect();
  B.items.forEach(it=>{ try{ B.finish(it); }catch(e){} });
  B.queue=[]; B.active=[];
  if(B.overlay) B.overlay.innerHTML='';
}

/* ---------- TIDE: the page is a descent, and depth is the only structure ---------- */
const TIDE_ZONES=[
  {k:'experience', d:12,  en:'EXPERIENCE', zh:'经历'},
  {k:'projects',   d:34,  en:'PROJECTS',   zh:'项目'},
  {k:'skills',     d:62,  en:'SKILLS',     zh:'技能'},
  {k:'about',      d:84,  en:'PROFILE',    zh:'关于'},
  {k:'credentials',d:104, en:'CREDENTIALS',zh:'认证'},
  {k:'contact',    d:120, en:'CONTACT',    zh:'联系'}
];

function buildTide(){
  const root=document.getElementById('tide-root'); if(!root) return;
  const zh=LANG==='zh';
  const T=(en,z)=>zh?z:en;
  // DATA.i18n values are [en,zh] pairs, not {en,zh}
  const tx=k=>{ const p=DATA.i18n[k]; return p?(p[zh?1:0]??p[0]):''; };
  const yr=new Date().getFullYear();
  const exp=DATA.experience, proj=DATA.projects, skl=DATA.skills;
  const itemCount=skl.reduce((n,g)=>n+g.items.length,0);
  const Z=TIDE_ZONES;

  const head=z=>`
    <header class="t-zhead" data-rev>
      <div class="t-znum"><b>${String(z.d).padStart(3,'0')}</b><span>M</span></div>
      <h2>${T(z.en,z.zh)}</h2>
      <p>${z.meta}</p>
    </header>`;

  const projRow=p=>{ const url=p.link||''; const ext=url.startsWith('http')?'target="_blank" rel="noopener"':''; return `<li data-rev>
      <div class="t-pn">${p.id}</div>
      <div class="t-pb">
        <h3>${pick(p.title)}</h3>
        <p>${pick(p.desc)}</p>
        <div class="t-pm"><span>${p.tags.join(' / ')}</span>${url?`<a href="${url}" ${ext}>${p.linkLabel||'LINK'} ↗</a>`:''}</div>
      </div>
    </li>`; };

  root.innerHTML=`
  <div class="t-hero">
    <div class="t-hero-top">
      <span>${T('SURFACE','水面')} · 000 M</span>
      <span>CHERAS · SELANGOR · MY</span>
    </div>
    <h1 class="t-hero-name" data-rev>TAN<br>YIK<br>CHUN</h1>
    <div class="t-hero-b">
      <p class="t-deck" data-rev>${tx('hero.intro')}</p>
      <div class="t-role">
        <span>${T('DATA ENGINEER','数据工程师')}</span>
        <span>${T('AI IMPLEMENTATION','AI 落地')}</span>
        <span>${T('12 YEARS DOWN','水下十二年')}</span>
      </div>
    </div>
    <button class="t-cue" data-dive="12" type="button">
      <span>${T('BEGIN THE DESCENT','开始下潜')}</span><i>↓</i>
    </button>
  </div>

  <aside class="t-gauge" aria-label="${T('Depth','深度')}">
    <div class="t-gread"><b id="t-gnum">000</b><span>M</span></div>
    <div class="t-grail">
      <i class="t-gfill"></i>
      ${Z.map(z=>`<button type="button" data-dive="${z.d}" aria-label="${z.d} m"><em>${z.d}</em></button>`).join('')}
    </div>
    <div class="t-glab">${T('DEPTH','深度')}</div>
  </aside>

  <section class="t-zone" id="t-12" data-depth="12">
    ${head({...Z[0],meta:`${exp.length} ${T('positions','段任职')} · 2014 — ${yr}`})}
    <ol class="t-exp">
      ${exp.map(e=>`<li data-rev>
        <div class="t-when">${pick(e.date)}<span>${pick(e.to)}</span></div>
        <div class="t-what">
          <h3>${pick(e.role)}</h3>
          <div class="t-org">${pick(e.org)}</div>
          <ul>${e.points.map(p=>`<li>${pick(p)}</li>`).join('')}</ul>
          <div class="t-tags">${e.tags.join(' · ')}</div>
        </div>
      </li>`).join('')}
    </ol>
  </section>

  <section class="t-zone" id="t-34" data-depth="34">
    ${head({...Z[1],meta:`${proj.length} ${T('entries','则')} · ${T('selected work','精选')}`})}
    <ol class="t-proj">${proj.map(projRow).join('')}</ol>
  </section>

  <section class="t-zone" id="t-62" data-depth="62">
    ${head({...Z[2],meta:`${skl.length} ${T('categories','类')} · ${itemCount} ${T('items','项')}`})}
    <div class="t-skills">
      ${skl.map(g=>`<div class="t-skill" data-rev>
        <h3>${pick(g.name)}<span>${String(g.items.length).padStart(2,'0')}</span></h3>
        <p>${g.items.join(' · ')}</p>
      </div>`).join('')}
    </div>
  </section>

  <section class="t-zone" id="t-84" data-depth="84">
    ${head({...Z[3],meta:T('who is down here','下面是谁')})}
    <p class="t-lede" data-rev>${tx('about.text')}</p>
    <blockquote class="t-quote" data-rev>${tx('about.quote')}</blockquote>
    <div class="t-facts">
      <div data-rev>
        <h4>${T('LANGUAGES','语言')}</h4>
        ${DATA.languages.map(l=>`<div class="t-lang"><span>${pick(l)}</span><i style="--v:${l.v}%"></i><em>${l.v}</em></div>`).join('')}
      </div>
      <div data-rev>
        <h4>${T('EDUCATION','学历')}</h4>
        ${DATA.education.map(d=>`<div class="t-edu"><span>${pick(d)}</span><em>${zh?d.metaZh:d.metaEn}</em></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="t-zone" id="t-104" data-depth="104">
    ${head({...Z[4],meta:`${DATA.certifications.length} ${T('issued by S.F. Express · Anthropic','由 S.F. Express · Anthropic 签发')}`})}
    <ol class="t-creds">
      ${DATA.certifications.map((c,i)=>`<li data-rev>
        <span>${String(i+1).padStart(2,'0')}</span>
        <b>${pick(c)}</b>
        <em>${c.date} · ${c.issuer} · ${c.id}</em>
      </li>`).join('')}
    </ol>
  </section>

  <section class="t-zone t-floor" id="t-120" data-depth="120">
    ${head({...Z[5],meta:T('the seabed · say hello','海床 · 说句话')})}
    <a class="t-mail" href="mailto:${DATA.contact.email}" data-rev>${DATA.contact.email}</a>
    <div class="t-links" data-rev>
      ${DATA.contact.links.map(l=>`<a href="${l.url}" ${l.url.startsWith('http')?'target="_blank" rel="noopener"':''}>${l.label} ↗</a>`).join('')}
    </div>
    <div class="t-foot">
      <span>© ${yr} TAN YIK CHUN</span>
      <span>120 M · ${T('NO FURTHER','到底了')}</span>
    </div>
  </section>`;

  root.querySelectorAll('[data-dive]').forEach(b=>b.addEventListener('click',()=>Tide.diveTo(+b.dataset.dive)));
}

/* ---------- TIDE driver ---------- */
const Tide={
  on:false, cv:null, ctx:null, W:0, H:0, dpr:1, raf:0, rip:[], frames:0, t0:0, fps:60, degrade:false,
  depth:0, io:null, pts:[],
  enter(replay){
    freezeBuild();
    if(!this.on){ this.on=true; this.mount(); this.loop(); }
    this.watch(replay);
    this.measure();
    this.updateDepth();
    document.documentElement.classList.add('tide-mode');
  },
  leave(){
    if(!this.on) return;
    this.on=false;
    document.documentElement.classList.remove('tide-mode');
    cancelAnimationFrame(this.raf); this.raf=0;
    if(this.cv) this.cv.style.display='none';
    removeEventListener('resize',this._rz);
    removeEventListener('pointermove',this._mv);
    removeEventListener('touchmove',this._mv);
    removeEventListener('pointerdown',this._tap);
    document.removeEventListener('mouseover',this._hot);
    removeEventListener('scroll',this._sc);
    if(this.aim) this.aim.classList.remove('hot');
    if(this.io){ this.io.disconnect(); this.io=null; }
    this.rip.length=0;
  },
  zones(){ return $$('#tide-root .t-zone'); },
  // the tick for a depth you have reached stays lit, so the gauge doubles as a map
  lightTick(d){
    const b=document.querySelector('.t-grail button[data-dive="'+d+'"]');
    if(b) b.classList.add('on');
  },
  // reveal each block as it comes into view, glyph by glyph, same rhythm as the book
  watch(replay){
    if(this.io) this.io.disconnect();
    this.io=null;
    this.blocks=$$('#tide-root [data-rev]');
    if(replay) this.blocks.forEach(b=>b.classList.remove('arrive','settled'));
    // every block is letterized now, while the glyphs are still invisible: the
    // text must never be readable before its animation starts
    for(const el of this.blocks){
      if(!el.dataset.lt) letterize(el);
      const n=el.querySelectorAll('.ch').length||1;
      const seen=Math.min(n,Math.max(24,Math.round(n*Math.min(1,innerHeight/Math.max(1,el.offsetHeight)))));
      el.style.setProperty('--lt',Math.max(0.6,Math.min(9,780/seen))+'ms');
      if(el.classList.contains('t-hero-name')) el.style.setProperty('--lt','78ms');  // the name is the opening, it earns a slower read
    }
    this.scan();
  },
  // scroll drives the reveal, not an observer: a block starts when it crosses the
  // 68% line, so the animation can never already be over when you get there
  scan(){
    if(!this.blocks||!this.blocks.length) return;
    const line=innerHeight*0.68;
    const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
    for(const el of this.blocks){
      if(el.classList.contains('arrive')) continue;
      const r=el.getBoundingClientRect();
      // above the fold it has already been read: settle it silently.
      // otherwise it starts only once it crosses the 68% line.
      if(!(r.bottom<0||r.top<=line||(atEnd&&r.top<innerHeight))) continue;
      void el.offsetWidth;
      el.classList.add('arrive');
      setTimeout(()=>el.classList.add('settled'),2400);   // insurance: never leave a glyph at opacity 0
      const z=el.closest('.t-zone');
      if(z) this.lightTick(z.dataset.depth);
    }
  },
  measure(){
    const root=document.getElementById('tide-root'); if(!root) return;
    const top=root.getBoundingClientRect().top+scrollY;
    const hero=root.querySelector('.t-hero');
    const y0=hero?hero.getBoundingClientRect().bottom+scrollY-innerHeight*0.42:top;
    const pts=[{y:y0,d:0}];
    this.zones().forEach(z=>pts.push({y:z.getBoundingClientRect().top+scrollY,d:+z.dataset.depth}));
    const last=pts[pts.length-1];
    pts.push({y:Math.max(last.y+1,top+root.offsetHeight-innerHeight),d:last.d});
    this.pts=pts;
  },
  depthAt(y){
    const p=this.pts; if(!p.length) return 0;
    const mid=y+innerHeight*0.42;
    for(let i=1;i<p.length;i++){
      if(mid<p[i].y){
        const a=p[i-1], t=Math.min(1,Math.max(0,(mid-a.y)/Math.max(1,p[i].y-a.y)));
        return a.d+(p[i].d-a.d)*t;
      }
    }
    return p[p.length-1].d;
  },
  updateDepth(){
    const d=this.depthAt(scrollY||0);
    this.depth=Math.min(1,d/120);
    document.documentElement.style.setProperty('--dive',this.depth.toFixed(4));
    const n=document.getElementById('t-gnum');
    if(n) n.textContent=String(Math.round(d)).padStart(3,'0');
    this.scan();
  },
  diveTo(m){
    const z=document.getElementById('t-'+m); if(!z) return;
    const y=z.getBoundingClientRect().top+scrollY-innerHeight*0.12;
    scrollTo({top:Math.max(0,y),behavior:'smooth'});
  },
  mount(){
    let cv=document.getElementById('tide-canvas');
    if(!cv){ cv=document.createElement('canvas'); cv.id='tide-canvas'; document.body.appendChild(cv); }
    cv.style.display='block';
    this.cv=cv; this.ctx=cv.getContext('2d');
    this.resize();
    this.grow=matchMedia('(pointer:coarse)').matches?2.4:1.7;   // bigger rings under a finger
    this._rz=()=>{ this.resize(); this.measure(); this.updateDepth(); };
    // a sonar ring instead of SIGNAL's crosshair; the ring is the only cursor here
    let aim=document.getElementById('t-aim');
    if(!aim){
      aim=document.createElement('div'); aim.id='t-aim'; aim.setAttribute('aria-hidden','true');
      aim.innerHTML='<i></i>';
      document.body.appendChild(aim);
    }
    this.aim=aim;
    const ring=e=>{
      const p=e.touches?e.touches[0]:e;
      if(!p) return;
      this.rip.push({x:p.clientX,y:p.clientY,r:0,a:.46,g:(e.pointerType==='touch'||e.touches)?2.4:1.7});
      if(this.rip.length>18) this.rip.shift();
      if(this.aim&&!e.touches) this.aim.style.transform='translate3d('+p.clientX+'px,'+p.clientY+'px,0)';
    };
    this._mv=ring;
    this._tap=e=>{ const p=e.touches?e.touches[0]:e; if(p) ring(p); };
    this._hot=e=>{ if(this.aim) this.aim.classList.toggle('hot',!!(e.target.closest&&e.target.closest('a,button'))); };
    this._sc=()=>this.updateDepth();
    addEventListener('resize',this._rz);
    addEventListener('pointermove',this._mv,{passive:true});
    addEventListener('touchmove',this._mv,{passive:true});
    addEventListener('pointerdown',this._tap,{passive:true});
    document.addEventListener('mouseover',this._hot);
    addEventListener('scroll',this._sc,{passive:true});
  },
  resize(){
    if(!this.cv) return;
    this.W=innerWidth; this.H=innerHeight; this.dpr=Math.min(devicePixelRatio||1,1.5);
    this.cv.width=this.W*this.dpr; this.cv.height=this.H*this.dpr;
    this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);
  },
  loop(){
    this.raf=requestAnimationFrame(()=>this.loop());
    const now=performance.now();
    if(!this.t0) this.t0=now;
    if(now-this.t0>1000){
      this.fps=this.frames*1000/(now-this.t0); this.frames=0; this.t0=now;
      this.degrade=this.fps<45;
    }
    this.frames++;
    if(now-(this._lastD||0)>90){ this._lastD=now; this.updateDepth(); }
    this.draw(now);
  },
  draw(now){
    const c=this.ctx; if(!c) return;
    const W=this.W, H=this.H, t=now/1000, d=this.depth;
    c.clearRect(0,0,W,H);
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'rgba(3,12,20,'+(0.06+d*0.34).toFixed(3)+')');
    g.addColorStop(1,'rgba(0,4,8,'+(0.42+d*0.34).toFixed(3)+')');
    c.fillStyle=g; c.fillRect(0,0,W,H);
    if(!this.degrade){
      // light shafts shorten as you go down
      c.globalCompositeOperation='screen';
      const reach=H*(0.95-d*0.55);
      for(let i=0;i<3;i++){
        const x=W*(0.24+i*0.27)+Math.sin(t*0.19+i*1.7)*W*0.05;
        const w=W*0.10;
        const lg=c.createLinearGradient(x-w,0,x+w,reach);
        const a=(0.055+Math.sin(t*0.4+i)*0.014)*(1-d*0.65);
        lg.addColorStop(0,'rgba(120,215,240,0)');
        lg.addColorStop(.45,'rgba(120,215,240,'+a.toFixed(3)+')');
        lg.addColorStop(1,'rgba(120,215,240,0)');
        c.fillStyle=lg;
        c.beginPath();
        c.moveTo(x-w,0); c.lineTo(x+w,0); c.lineTo(x+w+reach*0.26,reach); c.lineTo(x-w+reach*0.26,reach);
        c.closePath(); c.fill();
      }
      c.globalCompositeOperation='source-over';
    }
    for(let i=this.rip.length-1;i>=0;i--){
      const r=this.rip[i];
      r.r+=(r.g||this.grow||1.7); r.a*=0.972;
      if(r.a<0.012){ this.rip.splice(i,1); continue; }
      c.beginPath(); c.arc(r.x,r.y,r.r,0,6.2832);
      c.strokeStyle='rgba(255,122,89,'+(r.a*0.5).toFixed(3)+')'; c.lineWidth=1.2; c.stroke();
      const r2=r.r-7;
      if(r2>0){
        c.beginPath(); c.arc(r.x,r.y,r2,0,6.2832);
        c.strokeStyle='rgba(165,228,245,'+(r.a*0.24).toFixed(3)+')'; c.lineWidth=1; c.stroke();
      }
    }
  }
};
window.Tide=Tide;
let paletteItems=[], selIdx=0;
function renderPalette(filter=''){
  const q=filter.trim().toLowerCase();
  paletteItems=DATA.commands.filter(c=> !q || c.en.toLowerCase().includes(q) || c.zh.includes(q) || c.desc.toLowerCase().includes(q));
  const list=$('#palette-list');
  if(!paletteItems.length){list.innerHTML=`<div class="palette-empty">NO MATCH // ${esc(filter)}</div>`;return;}
  selIdx=0;
  list.innerHTML=paletteItems.map((c,i)=>`<button class="palette-item ${i===0?'sel':''}" data-i="${i}"><span class="pico">${c.icon}</span><span>${pick({en:c.en,zh:c.zh})}</span><span class="pdesc">${c.desc}</span></button>`).join('');
  $$('.palette-item',list).forEach(b=>b.addEventListener('click',()=>runCommand(paletteItems[+b.dataset.i])));
}
function openPalette(){ $('#palette').classList.add('on');$('#palette').setAttribute('aria-hidden','false');renderPalette();$('#palette-input').value='';setTimeout(()=>$('#palette-input').focus(),30); }
function closePalette(){ $('#palette').classList.remove('on');$('#palette').setAttribute('aria-hidden','true');$('#palette-input').blur(); }
function moveSel(d){ if(!paletteItems.length)return; selIdx=(selIdx+d+paletteItems.length)%paletteItems.length; $$('.palette-item').forEach((b,i)=>b.classList.toggle('sel',i===selIdx)); }
function runCommand(c){
  if(!c)return; closePalette();
  if(c.id.startsWith('link:')){ const map={linkedin:DATA.contact.links[0].url,github:DATA.contact.links[1].url}; window.open(map[c.id.split(':')[1]],'_blank','noopener'); return; }
  if(c.id==='action:copy'){ copyEmail(); return; }
  if(THEME==='folio' && document.getElementById(c.id)){ Folio.goTo(c.id); return; }
  document.getElementById(c.id)?.scrollIntoView({behavior:reduced?'auto':'smooth'});
}
function setupPalette(){
  $('#cmd-trigger').addEventListener('click',openPalette);
  $('#palette-input').addEventListener('input',e=>renderPalette(e.target.value));
  $('#palette').addEventListener('click',e=>{if(e.target===$('#palette'))closePalette();});
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette();}
    else if(e.key==='Escape'){closePalette();}
    else if($('#palette').classList.contains('on')){
      if(e.key==='ArrowDown'){e.preventDefault();moveSel(1);}
      if(e.key==='ArrowUp'){e.preventDefault();moveSel(-1);}
      if(e.key==='Enter'){e.preventDefault();runCommand(paletteItems[selIdx]);}
    }
  });
}

/* ============================================================
   Crosshair, magnetic buttons, copy, scroll buttons
   ============================================================ */
function setupCursor(){
  if(matchMedia('(pointer:coarse)').matches)return;
  document.addEventListener('mousemove',e=>{
    $('#crosshair').classList.add('on');$('#cursor-dot').classList.add('on');
    $('.ch-x').style.top=e.clientY+'px';$('.ch-y').style.left=e.clientX+'px';
    $('#ch-coord').style.transform=`translate(${e.clientX+14}px,${e.clientY+14}px)`;
    $('#ch-coord').textContent=`${(e.clientX/window.innerWidth*100).toFixed(2)} / ${(e.clientY/window.innerHeight*100).toFixed(2)}`;
    $('#cursor-dot').style.left=e.clientX+'px';$('#cursor-dot').style.top=e.clientY+'px';
  });
  document.addEventListener('mouseover',e=>{ if(e.target.closest('button,a'))$('#cursor-dot').classList.add('hot'); else $('#cursor-dot').classList.remove('hot'); });
}
function setupMagnetic(){
  if(reduced||matchMedia('(pointer:coarse)').matches)return;
  $$('.magnetic').forEach(b=>{
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.18,y=(e.clientY-r.top-r.height/2)*.25;b.style.transform=`translate(${x}px,${y}px)`;});
    b.addEventListener('mouseleave',()=>b.style.transform='');
  });
}
function showToast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200);}
function copyEmail(){
  const email=DATA.contact.email;
  if(navigator.clipboard) navigator.clipboard.writeText(email).then(()=>showToast('✓ '+email+' — COPIED')).catch(()=>showToast(email));
  else showToast(email);
}
function setupMisc(){
  // Delegated listeners on document: renderNav() rebuilds hudNav/rail innerHTML
  // on language switch, so direct per-button bindings are lost. Delegation survives.
  document.addEventListener('click',e=>{
    const sb=e.target.closest('[data-scroll]');
    if(sb){
      document.getElementById(sb.dataset.scroll)?.scrollIntoView({behavior:reduced?'auto':'smooth'});
      const menu=$('#menu-toggle'),nav=$('#hud-nav');
      if(menu&&nav){menu.classList.remove('open');nav.classList.remove('mobile-open');}
      return;
    }
    const cb=e.target.closest('[data-cmd]');
    if(cb) runCommand(DATA.commands.find(c=>c.id===cb.dataset.cmd));
  });
  $('#copy-mail').addEventListener('click',copyEmail);
  const menu=$('#menu-toggle'),nav=$('#hud-nav');
  menu.addEventListener('click',()=>{menu.classList.toggle('open');nav.classList.toggle('mobile-open');});
  const clock=$('#hud-clock');
  const tick=()=>{const d=new Date();clock.textContent=d.toLocaleTimeString('en-GB',{hour12:false})+' MY';};
  tick();setInterval(tick,1000);
}

/* ============================================================
   CURSOR-BUILT PAGE — one cursor claims one element and DOES the work.
   When an element enters the viewport it is queued. An idle cursor
   claims it and stays until the job is finished: text is typed at the
   caret, boxes are traced frame-by-frame, decorations are drawn as
   lines. Each cursor does a different job. Time-driven; finishes even
   if scrolling stops. Only on-screen elements are worked on.
   ============================================================ */
const TYPE_SELECTOR=[
  '.hero .eyebrow','.hero-intro','.sec-kicker','.sec-title',
  '.tl-role','.tl-org','.tl-points li','.proj h3','.proj p',
  '.skill-group-head h3','.about-text','.about-quote','.stat-label','.edu-item b',
  '.cert-block h4','.cert-info b',
  '.contact-title','.contact-sub','.clink','.contact-terminal'
].join(',');
const BOX_SELECTOR=[
  '.tl-item','.proj','.stat','.skill-group','.card','.radar-wrap',
  '.contact-terminal','.readout','.hero-actions','.cert-item'
].join(',');
const BUILD_SELECTOR = [
  '.hero .eyebrow','.hero-name','.hero-role','.hero-intro','.hero-actions','.readout',
  '.sec-head > *','.tl-item','.proj','.skill-group','.radar-wrap',
  '.about-text','.about-quote','.stat','.edu-item','.lang-row','.cert-block h4','.cert-item',
  '.contact-title','.contact-sub','.clink','.contact-terminal','.footer > *'
].join(',');

// reveal the first n characters of an HTML string while keeping tags balanced
function typeHTML(full,n){
  if(n>=full.length) return full;
  let out='',count=0,i=0,stack=[];
  while(i<full.length && count<n){
    if(full[i]==='<'){
      const j=full.indexOf('>',i);
      if(j<0)break;
      const tag=full.slice(i,j+1);
      out+=tag;
      if(/^<\//.test(tag)) stack.pop();
      else if(!/\/>$/.test(tag) && !/^<(br|img|hr|input)\b/i.test(tag)){
        const m=tag.match(/^<([a-zA-Z0-9]+)/); if(m) stack.push(m[1]);
      }
      i=j+1;
    } else { out+=full[i]; count++; i++; }
  }
  for(let k=stack.length-1;k>=0;k--) out+='</'+stack[k]+'>';
  return out;
}

const Builder={
  els:[], items:[], queue:[], active:[], overlay:document.getElementById('build-overlay'),
  io:null, raf:null, swarm:null,
  agents:['AMOS','SYS','BUILD','ETL','DATA','SQL','AGENT-7','MOS','NOVA','KAI','REX','ZOE'],
  init(){
    const sel=BUILD_SELECTOR+','+TYPE_SELECTOR+','+BOX_SELECTOR;
    $$(sel).forEach(el=>{ if(!el.hasAttribute('data-build')) el.setAttribute('data-build',''); });
    this.els=$$('main [data-build]');
    this.items=this.els.map((el,i)=>{
      const isText=el.matches(TYPE_SELECTOR);
      const isBox=!isText && el.matches(BOX_SELECTOR);
      const job=isText?'type':(isBox?'box':'draw');
      const n=(el.textContent.length*7+i*13)||1;
      const rand=s=>{const x=Math.sin(n*s)*10000;return x-Math.floor(x);};
      const amp=isText?16:44;
      el.style.setProperty('--sx',((rand(2)*2-1)*amp).toFixed(0)+'px');
      el.style.setProperty('--sy',((rand(3)*2-1)*amp*.7).toFixed(0)+'px');
      el.style.setProperty('--sr',((rand(4)*2-1)*(isText?3:8)).toFixed(1)+'deg');
      const full=isText?el.innerHTML:null;
      if(isText) el.dataset.full=full;
      el.style.setProperty('--p','0');
      el.classList.remove('locked');
      return {el,i,isText,isBox,job,full,name:this.agents[i%this.agents.length],
              state:'idle',start:0,dur:0,p:0,r:null,worker:null};
    });
    this.active=[];
    this.queue=[];
    this.started=false;
    if(!this.raf){ const loop=now=>{ this.tick(now); this.raf=requestAnimationFrame(loop); }; this.raf=requestAnimationFrame(loop); }
  },
  start(){
    if(this.started) return;
    this.started=true;
    this.observe();
  },
  observe(){
    if(reduced){
      this.items.forEach(it=>{it.state='done';it.p=1;it.el.style.setProperty('--p','1');it.el.classList.add('locked');});
      return;
    }
    if(this.io) this.io.disconnect();
    this.io=new IntersectionObserver(entries=>{
      for(const ent of entries){
        if(!ent.isIntersecting) continue;
        const it=this.items.find(x=>x.el===ent.target);
        if(!it||it.state!=='idle') continue;
        this.io.unobserve(it.el);
        it.state='queued';
        const len=(it.full||it.el.textContent||'').length;
        it.dur=it.isText?Math.min(1700,Math.max(440,len*17)):(it.isBox?720:560);
        it.start=0; // start when a worker claims it
        it.qAt=performance.now();
        this.queue.push(it);
      }
    },{rootMargin:'0px 0px -6% 0px',threshold:0.01});
    this.items.forEach(it=>{
      if(it.el.getBoundingClientRect().bottom<0){
        it.state='done';it.p=1;it.el.style.setProperty('--p','1');it.el.classList.add('locked');
        if(it.isText) it.el.innerHTML=it.full;
        this.io.unobserve(it.el);
      } else this.io.observe(it.el);
    });
  },
  // point where the assigned cursor must be to perform this job at progress p
  workPoint(it){
    const r=it.r||it.el.getBoundingClientRect(), p=it.p;
    if(it.job==='type'){
      if(it.isText){
        const w=document.createTreeWalker(it.el,NodeFilter.SHOW_TEXT); let last=null,n;
        while((n=w.nextNode())) last=n;
        if(last&&last.nodeValue.length){
          try{
            const rg=document.createRange();
            rg.setStart(last,Math.max(0,last.nodeValue.length-1)); rg.setEnd(last,last.nodeValue.length);
            const cr=rg.getBoundingClientRect();
            if(cr.width||cr.height) return [cr.right+1, cr.top+cr.height/2];
          }catch(e){}
        }
      }
      return [r.left+r.width*p, r.top+r.height*0.5];
    }
    if(it.job==='box'){
      // trace the rectangle perimeter: top edge, right, bottom, left
      const x=r.left-4,y=r.top-4,w=r.width+8,h=r.height+8,per=2*(w+h),d=p*per;
      if(d<w) return [x+d,y];
      if(d<w+h) return [x+w,y+(d-w)];
      if(d<2*w+h) return [x+w-(d-w-h),y+h];
      return [x,y+h-(d-2*w-h)];
    }
    // draw: diagonal across the element
    return [r.left+r.width*p, r.top+r.height*(0.15+0.7*p)];
  },
  // finish an item instantly (reveal full content) — used when it scrolls off
  // screen before a worker could build it, so it never clogs the queue
  finish(it){
    it.state='done'; it.p=1;
    it.el.style.setProperty('--p','1');
    it.el.classList.add('locked');
    if(it.isText) it.el.innerHTML=it.full;
    if(it.worker){ SWARM.release(it.worker); it.worker=null; }
  },
  tick(now){
    const sw=this.swarm;
    // assign queued jobs to idle cursors (one cursor per element). Start on claim.
    // Off-screen items are revealed instantly so they never clog the queue.
    // On-screen items are picked by distance to viewport centre, so the section
    // you're actually looking at builds first instead of starving behind others.
    if(sw){
      // 0) nothing may sit half-built. A phone whose cursor never got a frame left
      // the education block permanently offset and rotated. Any item that has
      // been on screen for a moment, or that has scrolled past, is finished
      // whether or not an observer or a cursor ever reached it.
      if(now-(this.sweep||0)>300){
        this.sweep=now;
        const born=this.t0||(this.t0=now);
        let dirty=false;
        for(const it of this.items){
          if(it.state==='done') continue;
          const r=it.el.getBoundingClientRect();
          it.r=r;
          if(r.bottom<0||(r.top<innerHeight&&now-(it.qAt||born)>1600)){ this.finish(it); dirty=true; }
        }
        if(dirty) this.queue=this.queue.filter(q=>q.state!=='done');
      }
      // 1) flush any queued item that has scrolled off screen
      for(let q=this.queue.length-1;q>=0;q--){
        const it=this.queue[q];
        const r=it.el.getBoundingClientRect();
        it.r=r;
        if(!(r.bottom>0 && r.top<innerHeight)){
          this.finish(it);
          this.queue.splice(q,1);
        }
      }
      // 2) keep claiming workers for the most central on-screen item
      const mid=innerHeight*0.5;
      while(true){
        let best=-1,bestD=Infinity,bestR=null;
        for(let q=0;q<this.queue.length;q++){
          const it=this.queue[q];
          const r=it.el.getBoundingClientRect();
          it.r=r;
          if(!(r.bottom>0 && r.top<innerHeight)) continue;
          const d=Math.abs((r.top+r.bottom)/2-mid);
          if(d<bestD){ bestD=d; best=q; bestR=r; }
        }
        if(best<0) break;
        const cur=sw.claim();
        if(!cur) break; // no free cursor; wait
        const it=this.queue[best];
        it.r=bestR; it.worker=cur; it.state='building'; it.start=now; cur.job=it;
        this.queue.splice(best,1);
      }
    } else {
      // no swarm (reduced motion) — run immediately
      for(const it of this.queue){ this.finish(it); }
      this.queue=[];
    }

    const active=[];
    for(const it of this.items){
      if(it.state!=='building') continue;
      let p=it.dur>0?(now-it.start)/it.dur:1;
      p=Math.min(1,Math.max(0,p)); it.p=p;
      it.el.style.setProperty('--p',p.toFixed(3));
      if(it.isText){
        const n=Math.floor(p*(it.full||'').length);
        it.el.innerHTML=p>=1?it.full:(typeHTML(it.full,n)+(n>0?'<span class="build-caret"></span>':''));
      }
      it.r=it.el.getBoundingClientRect();
      if(p>=1){
        it.state='done'; it.el.classList.add('locked');
        it.el.style.setProperty('--p','1');
        if(it.isText) it.el.innerHTML=it.full;
        if(it.worker){ SWARM.release(it.worker); it.worker=null; }
      } else active.push(it);
    }
    this.active=active;
    this.drawOverlay();
    this.updateStatus();
  },
  drawOverlay(){
    let s='';
    this.active.filter(a=>a.r&&a.r.width>10&&a.r.height>8).forEach(a=>{
      const r=a.r,pad=4,p=a.p,nm=a.name,y=r.top+scrollY;
      if(r.bottom<0||r.top>innerHeight) return; // on-screen only
      if(a.job==='box'||a.job==='draw'){
        // frame being traced, revealed by progress
        const x=r.left-pad,yy=y-pad,w=r.width+pad*2,h=r.height+pad*2,per=2*(w+h),d=p*per;
        let path=`M${x} ${yy} `;
        if(d>0){
          const s1=Math.min(d,w); path+=`L${x+s1} ${yy} `;
          if(d>w){const s2=Math.min(d-w,h);path+=`L${x+w} ${yy+s2} `;}
          if(d>w+h){const s3=Math.min(d-w-h,w);path+=`L${x+w-s3} ${yy+h} `;}
          if(d>2*w+h){const s4=Math.min(d-2*w-h,h);path+=`L${x} ${yy+h-s4} `;}
        }
        s+=`<path d="${path}" fill="none" stroke="var(--signal)" stroke-width="1.2" opacity="0.9"/>`;
      } else {
        s+=`<rect class="bo-sel" x="${r.left-pad}" y="${y-pad}" width="${r.width+pad*2}" height="${r.height+pad*2}" rx="2" opacity="${(0.25+0.55*Math.sin(p*Math.PI)).toFixed(2)}"/>`;
      }
      const tw=nm.length*6.4+12;
      s+=`<rect class="bo-tag-bg" x="${r.left-pad}" y="${y-pad-16}" width="${tw}" height="15" rx="2"/>`;
      s+=`<text class="bo-tag" x="${r.left-pad+5}" y="${y-pad-5}">${nm}</text>`;
    });
    this.overlay.setAttribute('viewBox',`0 ${scrollY} ${innerWidth} ${innerHeight}`);
    this.overlay.setAttribute('width',innerWidth);
    this.overlay.setAttribute('height',scrollY+innerHeight);
    this.overlay.innerHTML=s;
  },
  updateStatus(){
    const n=this.active.length,st=document.getElementById('build-status');
    if(!st)return;
    document.getElementById('bs-agents').textContent=Math.max(1,n+3)+' agents';
    document.getElementById('bs-tasks').textContent=(n+6)+' tasks in flight';
  }
};
function requestBuildUpdate(){ if(Builder.items.length) Builder.tick(performance.now()); }

function markBuildables(){
  const sel=BUILD_SELECTOR+','+TYPE_SELECTOR+','+BOX_SELECTOR;
  $$(sel).forEach(el=>{ if(!el.hasAttribute('data-build')) el.setAttribute('data-build',''); });
  Builder.init();
  // after boot, (re)start immediately — e.g. language toggle re-renders content
  if(document.getElementById('boot')?.classList.contains('done')) Builder.start();
}
window.Builder=Builder;

/* ---------- cursor workers: each claims ONE element and stays until done ---------- */
/* ---------- one main cursor that spawns workers to build, then reels them back in ---------- */
const SWARM={
  c:[], W:0,H:0,dpr:1,raf:null,
  main:{x:0,y:0,vx:0,vy:0,tx:0,ty:0,hd:Math.PI/2},
  mouse:{x:0,y:0,on:false},lastScroll:0,sv:0,coarse:false,maxActive:6
};
function initSwarm(){
  const cv=$('#swarm-canvas'),ctx=cv.getContext('2d');
  SWARM.coarse=matchMedia('(pointer:coarse)').matches||innerWidth<700;
  if(reduced){cv.style.display='none';return;}
  SWARM.maxActive=SWARM.coarse?4:6;
  const resize=()=>{
    SWARM.W=innerWidth; SWARM.H=innerHeight; SWARM.dpr=Math.min(devicePixelRatio||1,2);
    cv.width=SWARM.W*SWARM.dpr; cv.height=SWARM.H*SWARM.dpr;
    ctx.setTransform(SWARM.dpr,0,0,SWARM.dpr,0,0);
  };
  resize(); addEventListener('resize',resize);

  SWARM.main.x=SWARM.W*.5; SWARM.main.y=SWARM.H*.62;
  SWARM.main.tx=SWARM.main.x; SWARM.main.ty=SWARM.main.y;

  // worker pool — idle workers are invisible; they spawn from the main cursor
  const names=['SYS','BUILD','ETL','DATA','SQL','MOS','KAI','NOVA'];
  const POOL=SWARM.coarse?5:8;
  SWARM.c=Array.from({length:POOL},(_,i)=>({
    x:SWARM.main.x,y:SWARM.main.y,vx:0,vy:0,hd:Math.PI/2,
    job:null,state:'idle',label:names[i%names.length],phase:Math.random()*Math.PI*2,
    sc:.74+Math.random()*.3
  }));
  Builder.swarm=SWARM;

  // spawn a worker out of the main cursor. When none are idle, retarget a
  // worker that is on its way home so a pending queue never starves.
  SWARM.claim=function(){
    const active=this.c.filter(w=>w.state==='out').length;
    if(active>=this.maxActive) return null;
    let w=this.c.find(w=>w.state==='idle');
    if(!w) w=this.c.find(w=>w.state==='back'); // reuse a returning worker
    if(!w) return null;
    if(w.state==='idle'){
      w.x=this.main.x+(Math.random()-.5)*10;
      w.y=this.main.y+(Math.random()-.5)*10;
      w.vx=this.main.vx; w.vy=this.main.vy;
    }
    w.state='out';w.job=null;
    return w;
  };
  // send a worker home; it disappears once it reaches the main cursor
  SWARM.release=function(w){ if(w && w.state==='out'){ w.job=null; w.state='back'; } };

  const setPointer=(x,y)=>{SWARM.mouse.x=x;SWARM.mouse.y=y;SWARM.mouse.on=true;};
  if(!SWARM.coarse) addEventListener('mousemove',e=>setPointer(e.clientX,e.clientY),{passive:true});
  addEventListener('touchstart',e=>{const t=e.touches[0];if(t)setPointer(t.clientX,t.clientY);},{passive:true});
  addEventListener('touchmove',e=>{const t=e.touches[0];if(t)setPointer(t.clientX,t.clientY);},{passive:true});
  addEventListener('scroll',()=>{const y=scrollY;SWARM.sv=y-SWARM.lastScroll;SWARM.lastScroll=y;},{passive:true});

  // arrow cursor glyph
  function arrow(x,y,hd,sc,fill,main,t){
    if(main){
      const pr=12+Math.sin(t*3)*2.5;
      ctx.beginPath();ctx.arc(x,y,pr,0,Math.PI*2);
      ctx.strokeStyle='rgba(198,255,46,.22)';ctx.lineWidth=1;ctx.stroke();
    }
    ctx.save();ctx.translate(x,y);ctx.rotate(hd);ctx.scale(sc,sc);
    ctx.beginPath();
    ctx.moveTo(0,0);ctx.lineTo(0,17);ctx.lineTo(4.2,12.6);ctx.lineTo(7.4,20.5);
    ctx.lineTo(10.2,19);ctx.lineTo(7,11.2);ctx.lineTo(13.2,11.2);ctx.closePath();
    ctx.fillStyle=fill;ctx.fill();
    ctx.strokeStyle='rgba(11,13,10,.9)';ctx.lineWidth=1.2;ctx.stroke();
    ctx.restore();
  }

  const loop=()=>{
    ctx.clearRect(0,0,SWARM.W,SWARM.H);
    const t=performance.now()*.001,m=SWARM.main;

    // main cursor: follows the pointer / finger; no idle drifting on touch
    if(SWARM.mouse.on){ m.tx=SWARM.mouse.x; m.ty=SWARM.mouse.y; }
    else if(!SWARM.coarse){ m.tx=SWARM.W*.5+Math.cos(t*.5)*SWARM.W*.13; m.ty=SWARM.H*.6+Math.sin(t*.7)*SWARM.H*.07; }
    m.vx=(m.tx-m.x)*.14; m.vy=(m.ty-m.y)*.14;
    m.x+=m.vx; m.y+=m.vy;
    if(Math.hypot(m.vx,m.vy)>.3) m.hd=Math.atan2(m.vy,m.vx)+Math.PI/2;

    // workers
    for(const c of SWARM.c){
      if(c.state==='out' && !c.job) c.state='back'; // safety: never leave a jobless worker out
      if(c.state==='out' && c.job){
        const wp=Builder.workPoint(c.job);
        c.vx=(wp[0]-c.x)*.34+Math.cos(t*8+c.phase)*.5;
        c.vy=(wp[1]-c.y)*.34+Math.sin(t*7+c.phase)*.5;
        if(Math.hypot(c.vx,c.vy)>.3) c.hd=Math.atan2(c.vy,c.vx)+Math.PI/2;
        c.x+=c.vx; c.y+=c.vy;
      } else if(c.state==='back'){
        c.vx=(m.x-c.x)*.22; c.vy=(m.y-c.y)*.22;
        c.x+=c.vx; c.y+=c.vy;
        if(Math.hypot(c.x-m.x,c.y-m.y)<9){ c.state='idle'; c.job=null; }
        if(Math.hypot(c.vx,c.vy)>.3) c.hd=Math.atan2(c.vy,c.vx)+Math.PI/2;
      }
    }
    SWARM.sv*=.88;

    // draw worker cursors first (working = white + label), then the single main cursor on top
    for(const c of SWARM.c){
      if(c.state==='idle') continue;
      const working=c.state==='out' && !!c.job;
      arrow(c.x,c.y,c.hd,c.sc,working?'rgba(255,255,255,.98)':'rgba(198,255,46,.85)',false,t);
      if(working){
        ctx.font='8px "IBM Plex Mono",monospace';
        ctx.fillStyle='rgba(255,255,255,.85)';
        ctx.fillText(c.label,c.x+11,c.y-4);
      }
    }
    arrow(m.x,m.y,m.hd,1.12,'rgba(198,255,46,.98)',true,t);
    ctx.font='8px "IBM Plex Mono",monospace';
    ctx.fillStyle='rgba(198,255,46,.7)';
    ctx.fillText('main',m.x+12,m.y-5);

    SWARM.raf=requestAnimationFrame(loop);
  };
  loop();
}

/* ============================================================
   Init
   ============================================================ */
function init(){
  renderAll();
  markBuildables(); requestBuildUpdate();
  boot();
  scrambleName();
  initHeroCanvas(); initWave(); initRadar();
  initSwarm();
  setupGlobalScroll(); setupCounters(); setupLangBars();
  setupPalette(); setupCursor(); setupMagnetic(); setupMisc(); setupTheme();
  renderPalette();
}
document.addEventListener('DOMContentLoaded',init);
