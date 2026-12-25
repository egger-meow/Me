// Central portfolio content. Keep zh/en structurally identical.
export const SECTION_ORDER = ['systems', 'experience', 'education', 'skills', 'about'];

const links = { email: 'jjmow.cs15@nycu.edu.tw', linkedin: 'www.linkedin.com/in/jj-mow-8b903b295', github: 'https://github.com/egger-meow' };

const zhFeatured = [
  { id: 'paper-english', name: '紙屬英文 / Paper English', tag: 'Production', period: '2026 — 現在', description: '一套已正式上線的每週個人化英文教材系統，讓台灣國小高年級到國中生拿到符合程度、學校進度、興趣與學習回饋的可列印教材。', highlights: ['每週交付 Student PDF 與獨立的 Parent Answer PDF；把孩子的作答、難度與家長回饋帶進下一週。', '完整處理家長登入、孩子資料、訂閱與候補、教材排程、版本化生成契約、PDF 儲存與歷史紀錄。', '以 Supabase RLS 隔離家庭資料，並用確定性驗證、品質審查與重試流程守住交付品質。'], stack: ['TypeScript', 'React', 'Supabase', 'PostgreSQL', 'PDF Pipeline'], screenshot: '/imgs/projects/paper-english.png', screenshotLabel: '紙屬英文正式網站', device: 'browser', actions: [{ type: 'live', label: '查看產品', href: 'https://paperbond.jjmowlab.com' }] },
  { id: 'maybech', name: 'Maybech', tag: 'Alpha · Simulation First', period: '2025 — 現在', description: '一套由操作者掌控的本機交易工作台，協助監看市場、執行規則與管理部位；預設模擬，不以黑箱或獲利承諾包裝風險。', highlights: ['以 logical positions 分開追蹤每次進場與各自的停損、停利、保本及移動規則。', '採 fail-closed 啟動；實盤下單必須通過模式、環境、風控、私有串流與人工啟用等多重閘門。', 'Python daemon、FastAPI/WebSocket 與 Next.js 儀表板共用可稽核決策紀錄；成交確認才是狀態真相。'], stack: ['Python', 'FastAPI', 'WebSocket', 'Next.js', 'SQLite'], screenshot: '/imgs/projects/maybech.png', screenshotLabel: 'Maybech 工作台', device: 'browser', actions: [{ type: 'github', label: 'GitHub', href: 'https://github.com/egger-meow/maybech' }, { type: 'docs', label: '版本說明', href: 'https://github.com/egger-meow/maybech/releases' }] },
  { id: 'find-people-now', name: '敢不敢揪 / Find People Now', tag: 'Prototype', period: '2026', description: '為陽明交大與清大學生設計的即時揪團原型，核心聚焦在「當下」——解決此刻想打球、吃飯或出門卻臨時湊不到人的摩擦。已完成端到端 Prototype 驗證，目前暫無上架規劃。', highlights: ['聚焦「當下」即時配對體驗：從此刻發起需求、快速配對、pending confirmation、降級處理到避免重複配對，省去提前排程門檻。', '涵蓋當下集合協調流程：地點提案與投票、集合點即時更新、抵達確認、推播通知，以及回報、封鎖與帳號刪除。', '採用 Flutter + Supabase（Auth、PostgreSQL、Realtime、Edge Functions、FCM、RLS），明確分離前台 RPC 與背景配對權限。'], stack: ['Flutter', 'Dart', 'Supabase', 'Realtime', 'FCM'], screenshot: '/imgs/projects/find-people-now.png', screenshotLabel: '敢不敢揪活動協調畫面', device: 'mobile', actions: [{ type: 'github', label: 'GitHub', href: 'https://github.com/egger-meow/find-people-now' }, { type: 'docs', label: '產品文件', href: 'https://github.com/egger-meow/find-people-now/tree/main/docs' }] },
];

const enFeatured = [
  { id: 'paper-english', name: 'Paper English / 紙屬英文', tag: 'Production', period: '2026 — Present', description: 'A live weekly English-material system that gives Taiwanese upper-elementary and junior-high learners printable lessons adapted to their level, school progress, interests, and feedback.', highlights: ['Delivers a Student PDF and separate Parent Answer PDF each week, carrying completion, difficulty, errors, and parent feedback into the next package.', 'Covers parent sign-in, child profiles, subscriptions and waitlisting, scheduling, versioned generation contracts, PDF storage, and release history.', 'Uses Supabase RLS for family isolation, plus deterministic validation, quality review, and retry workflows to protect delivery quality.'], stack: ['TypeScript', 'React', 'Supabase', 'PostgreSQL', 'PDF Pipeline'], screenshot: '/imgs/projects/paper-english.png', screenshotLabel: 'Paper English production site', device: 'browser', actions: [{ type: 'live', label: 'View Product', href: 'https://paperbond.jjmowlab.com' }] },
  { id: 'maybech', name: 'Maybech', tag: 'Alpha · Simulation First', period: '2025 — Present', description: 'A local operator-controlled trading workspace for monitoring markets, applying explicit rules, and managing positions—simulation-first, with no black-box promise of returns.', highlights: ['Tracks each entry as an independent logical position with its own stop-loss, take-profit, break-even, and trailing rules.', 'Starts fail-closed; real orders require explicit mode, environment, risk, private-stream, preflight, and operator enablement gates.', 'A Python daemon, FastAPI/WebSocket control surface, and Next.js dashboard share durable decisions; confirmed fills are the source of truth.'], stack: ['Python', 'FastAPI', 'WebSocket', 'Next.js', 'SQLite'], screenshot: '/imgs/projects/maybech.png', screenshotLabel: 'Maybech workspace', device: 'browser', actions: [{ type: 'github', label: 'GitHub', href: 'https://github.com/egger-meow/maybech' }, { type: 'docs', label: 'Releases', href: 'https://github.com/egger-meow/maybech/releases' }] },
  { id: 'find-people-now', name: '敢不敢揪 / Find People Now', tag: 'Prototype', period: '2026', description: 'A real-time campus meetup prototype for NYCU and NTHU students centered on the "right now" moment—removing the friction of finding people to play sports, eat, or hang out spontaneously. Completed as an end-to-end prototype with no current plans to publish.', highlights: ['Built around spontaneous "right now" matching: instant requests, rapid pairing, pending confirmations, downgrade handling, and repeat-match avoidance without advance scheduling.', 'Covers in-the-moment meetup coordination: location proposals and voting, live meeting-point updates, arrival checks, notifications, reporting, blocking, and account deletion.', 'Built with Flutter and Supabase (Auth, PostgreSQL, Realtime, Edge Functions, FCM, RLS), separating client RPCs from trusted background matching.'], stack: ['Flutter', 'Dart', 'Supabase', 'Realtime', 'FCM'], screenshot: '/imgs/projects/find-people-now.png', screenshotLabel: 'Find People Now coordination flow', device: 'mobile', actions: [{ type: 'github', label: 'GitHub', href: 'https://github.com/egger-meow/find-people-now' }, { type: 'docs', label: 'Documentation', href: 'https://github.com/egger-meow/find-people-now/tree/main/docs' }] },
];

const zhExperience = [{ company: '智邦科技（Accton Technology）', position: '研發實習生', period: '2025.03 — 2025.10', achievements: ['開發 Log Parsing 系統與 Dashboard Backend，整合 Drain3、規則解析、Kafka 與 TimescaleDB 串流處理。', '主動推進 LLM-SQL 技術探索，研究 VANNA 與 RSL-SQL，改善 schema context 與欄位描述。', '使用 Git、code review 與自動化檢查，將研究原型推進為可整合的工程成果。'], images: ['/imgs/accton_page-0001.jpg', '/imgs/accton.jpg'] }, { company: '台灣積體電路製造（TSMC）', position: 'IT 實習生', period: '2024.07 — 2024.08', achievements: ['於 BSID 部門以 Full-stack Developer 參與全球請假系統開發，從既有流程與使用情境釐清需求並交付功能。', '使用 TypeScript、React、Java、Docker、Kubernetes 與 Azure DevOps，在 Scrum 與 CI/CD 流程中完成開發、驗證與協作。'], images: ['/imgs/tsmc.jpg'] }];
const enExperience = [{ company: 'Accton Technology', position: 'R&D Intern', period: 'Mar 2025 — Oct 2025', achievements: ['Built a log-parsing system and dashboard backend using Drain3, rule parsing, Kafka, and TimescaleDB streaming.', 'Initiated LLM-to-SQL exploration around VANNA and RSL-SQL, improving schema context and column descriptions.', 'Used Git, code review, and automated checks to move research prototypes toward integration-ready outcomes.'], images: ['/imgs/accton_page-0001.jpg', '/imgs/accton.jpg'] }, { company: 'Taiwan Semiconductor Manufacturing Company (TSMC)', position: 'IT Intern', period: 'Jul 2024 — Aug 2024', achievements: ['Contributed as a full-stack intern in BSID to the global leave system, clarifying existing workflows and user needs to deliver production features.', 'Worked across TypeScript, React, Java, Docker, Kubernetes, and Azure DevOps within Scrum and CI/CD workflows.'], images: ['/imgs/tsmc.jpg'] }];

const selected = (en = false) => [
  {
    name: en ? 'Client B&B Website' : '客戶民宿網站',
    status: 'Client Project',
    description: en
      ? 'Won a real client through outreach; handled requirements discovery, visual/content design, full-stack implementation, and delivery. Built the reservation database, admin management portal, and LINE Bot integration, and assisted with local NAS deployment.'
      : '從陌生開發取得真實客戶，進行需求訪談、內容與視覺整理、全端設計實作與交付。建置訂房資料庫、管理者後台系統與 LINE Bot 串接通知，並協助部署於本地 NAS，把模糊需求轉化為穩定運作的完整成果。',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'LINE Bot', 'Database', 'NAS'],
    image: '/imgs/projects/bnb.png',
    actions: [{ type: 'live', label: en ? 'View Website' : '查看網站', href: 'https://8688bnb.com' }]
  },
  {
    name: 'DonationBar',
    status: 'In Progress',
    description: en
      ? 'A cross-platform realtime donation aggregation overlay designed to consolidate donation totals across multiple creator platforms. Uses Server-Sent Events (SSE) for realtime OBS synchronization and an admin interface, currently in active phased development.'
      : '面向全球創作者的跨平台即時贊助進度整合工具，目標匯整分散在各贊助管道的金額總額。透過 Server-Sent Events (SSE) 即時同步 OBS 疊層進度條與管理後台，目前正持續推進階段性交付。',
    stack: ['Node.js', 'SSE', 'OBS', 'REST APIs', 'Multi-Platform'],
    image: '/imgs/projects/donationbar.png',
    actions: [{ type: 'github', label: 'GitHub', href: 'https://github.com/egger-meow/donationBar-ecpay-obs' }]
  }
];

const zhStories = [
  {
    badge: '數理與跨域背景',
    title: '邏輯訓練與雙主修工程底蘊',
    icon: 'Award',
    body: '曾在 AMC8 與 AMC12 取得 PR97（獲 AIME 邀請），養成嚴謹的數理與結構化思考習慣。大學從陽明交大管理科學系主動雙主修資訊工程學系，修習演算法、系統與 AI 課程（人工智慧概論 A+、全班 2/113），將商業視角轉化為實際工程產出。'
  },
  {
    badge: '行動力與 AI 槓桿',
    title: '用自動化與原型直接破局',
    icon: 'Flame',
    body: '面對問題時習慣直接動手驗證：碩班錄取後以 AI 分析各實驗室論文並客製策略信，成功爭取理想指導教授；服役期間寫爬蟲整理宜蘭 600+ 間民宿並寄出 60+ 封提案，最終簽下客戶並交付全端訂房系統、LINE Bot 與本地 NAS 部署；在宿舍想打球湊不到人時，也在交大黑客松做出「敢不敢揪」即時揪團 Prototype。'
  },
  {
    badge: '風險意識與數據紀律',
    title: '從市場虧損建立的 Fail-Closed 思維',
    icon: 'ShieldCheck',
    body: '在加密貨幣量化交易系統的開發與實戰中曾歷經嚴重虧損。這段經驗讓我不再浪漫化失敗，而是把錯誤視為昂貴的數據，養成對風控閘門、嚴格停損與「可驗證方法」的敬畏——這也直接塑造了 Maybech 等系統的設計原則。'
  },
  {
    badge: '當前重心',
    title: '全力推進「紙屬英文」成為可靠日常',
    icon: 'Target',
    body: '在 AI 工具爆發的時代，聚焦比什麼都重要。目前我把主要產品精力集中在「紙屬英文（Paper English）」，以確定性驗證守護每週個人化教材交付；其餘專案則作為長期個人工具或階段性原型驗證，持續累積能真正解決問題的系統。'
  }
];

const enStories = [
  {
    badge: 'Math & Cross-Domain',
    title: 'Analytical Rigor & Double Major Foundation',
    icon: 'Award',
    body: 'Earned 97th percentile in AMC8 and AMC12 (AIME invitation), building strong analytical habits. At NYCU, I started in Management Science and proactively completed a double major in Computer Science (Intro to AI A+, ranked 2/113), bridging product sense with systems engineering.'
  },
  {
    badge: 'High Agency & AI Leverage',
    title: 'Breaking Through with Automation & Prototypes',
    icon: 'Flame',
    body: 'I prefer direct execution over waiting: analyzed lab papers with AI to craft tailored outreach and secure my graduate advisor; scraped 600+ Yilan B&Bs during military service and sent 60+ custom proposals to win and deliver a full-stack booking site, LINE Bot, and local NAS deployment; and built the "Find People Now" prototype at the NYCU Hackathon when wanting to find basketball partners right away.'
  },
  {
    badge: 'Risk & Data Discipline',
    title: 'Fail-Closed Mindset Forged by Market Drawdowns',
    icon: 'ShieldCheck',
    body: 'Developing and running live crypto trading systems exposed me to painful drawdowns. Rather than romanticizing failure, I treated every mistake as costly data—instilling strict respect for risk gates, stop-losses, and verifiable execution that directly shapes systems like Maybech.'
  },
  {
    badge: 'Current Focus',
    title: 'Dedicating Primary Focus to Paper English',
    icon: 'Target',
    body: 'When AI makes it easy to start many things, focus is the real differentiator. My primary product energy is dedicated to scaling Paper English with deterministic QA for weekly family delivery, while keeping other builds as personal tools or completed prototypes.'
  }
];

const skills = [{ label: 'Product Engineering', items: ['React', 'Next.js', 'Flutter', 'TypeScript', 'Tailwind CSS'] }, { label: 'Backend & Data', items: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Supabase', 'SQLite', 'Kafka'] }, { label: 'Systems', items: ['WebSocket', 'Realtime', 'Docker', 'REST APIs', 'Auth / RLS', 'PDF Pipelines'] }, { label: 'Quality & Delivery', items: ['Automated Tests', 'Lint / Typecheck / Build', 'Browser / E2E QA', 'Git', 'CI/CD'] }];

export const cvData = {
  zh: {
    name: '侯均頲',
    contact: { address: '新竹', ...links },
    hero: {
      kicker: 'PRODUCT + SYSTEMS BUILDER',
      tagline: '我把問題做成真正能用的產品與系統',
      subline: '陽明交大管科系雙主修資工系畢業，曾在台積電與智邦科技參與軟體與 AI 系統開發，目前就讀陽明交大數據科學與工程研究所碩士班。從需求釐清、產品設計到可靠交付，我在意的是讓技術真的解決問題。',
      photo: '/imgs/hero/portrait.jpg',
      photoLabel: '個人照片',
      stats: [
        { value: 'Live', label: '紙屬英文正式上線產品' },
        { value: 'TSMC · Accton', label: '企業級軟體與 AI 實習' },
        { value: '600+', label: '陌生開發實戰與客戶交付' },
        { value: 'NYCU', label: '管科×資工雙主修與碩班' }
      ],
      ctas: { github: 'GitHub', email: '聯絡我', pdf: '下載 PDF' }
    },
    sections: {
      systems: {
        title: '精選作品',
        navLabel: '精選作品',
        intro: '從面向家庭的正式產品，到安全優先的交易系統與校園即時揪團原型；每個專案都從真實情境出發，並以可驗證、可維護的方式落地。',
        featured: zhFeatured,
        selectedTitle: '更多作品',
        selected: selected()
      },
      experience: {
        title: '工作經歷',
        navLabel: '工作經歷',
        content: zhExperience
      },
      education: {
        title: '教育與研究',
        navLabel: '教育與研究',
        education: [
          {
            school: '國立陽明交通大學（NYCU）',
            degree: '數據科學與工程研究所 碩士班',
            period: '2026.09 — 現在（預計 2028.06 畢業）',
            details: [
              '現就讀 115 學年度數據科學與工程研究所碩士班，於實驗室投入應用 AI 與系統研究。'
            ],
            images: ['/imgs/std_applyprove_stu.jpg'],
            imageLabel: '查看在學證明',
            imageTitles: ['在學證明書']
          },
          {
            school: '國立陽明交通大學（NYCU）',
            degree: '管理科學系 學士（雙主修 資訊工程學系）',
            period: '2020.09 — 2026.01',
            details: [
              'GPA 3.54；修習人工智慧、資料庫、網路、軟體工程與系統相關課程。',
              '人工智慧概論 A+、全班 2/113；透過專題與實習累積產品、後端與應用 AI 經驗。'
            ],
            transcript: 'https://drive.google.com/file/d/1GWsNsBEHQsyV--4gdBoJuB9koXrW8UZZ/view',
            diplomas: [
              { type: '中文畢業證書', image: '/imgs/nycu_Diplonma_ch.jpg' },
              { type: '英文畢業證書', image: '/imgs/nycu_Diplonma_en.jpg' }
            ]
          }
        ],
        researchIntro: '實驗室研究聚焦於自然語言處理（NLP）、資訊檢索（Information Retrieval）、大型語言模型（LLM）與智慧代理（Agent）系統。',
        researchTodo: '研究焦點：將 LLM、檢索與 Agent 架構結合為高可靠度、可驗證的實用智慧系統。',
        academic: {
          name: '日立永大電梯產學合作專題',
          status: 'Academic Collaboration',
          description: '與日立永大合作進行電梯再平層異常偵測，負責資料探索、AutoEncoder 模型實作與實驗分析，將工程資料中的異常模式轉化為可驗證的研究問題。',
          link: 'https://github.com/egger-meow/CS-Undergraduate-Project/tree/main/docs'
        }
      },
      skills: {
        title: '技能',
        navLabel: '技能',
        groups: skills,
        deepening: '持續深化後端與系統設計，同時保留從需求、介面到上線驗證的完整產品視角。'
      },
      about: {
        title: '關於與背景',
        navLabel: '關於與背景',
        quote: '想法本身並不稀有，真正拉開差距的是行動。',
        quoteAuthor: '侯均頲 Chun-Ting Hou',
        intro: '我不把 AI 當成履歷上的關鍵字，而是把模糊、跨領域的現實問題拆成可交付與驗證的產品；AI 能加速探索與實作，但架構判斷、風險取捨與品質責任仍由人承擔。',
        storiesTitle: '經歷與觀點',
        stories: zhStories,
        practicesTitle: '我的開發方式',
        practices: [
          { name: '先理解問題', description: '從使用者、限制與失敗情境開始，先定義值得解決的問題，再選擇技術。' },
          { name: '架構與人為判斷', description: '把系統拆成清楚邊界；必要時用 AI 協助研究與實作，但關鍵決策有明確理由與可追溯性。' },
          { name: '自動化品質閘門', description: '依專案使用測試、lint、typecheck、build、contract 與安全檢查，讓變更在整合前被驗證。' },
          { name: '真實環境驗證', description: '以 E2E 或瀏覽器檢查主要流程、響應式版面與錯誤狀態，再透過版本控制與產品回饋持續迭代。' }
        ],
        earlierTitle: 'Earlier Coursework',
        earlierSummary: '早期課程作品包含資料庫網站、QT 電商介面、桌布分享平台與 C++ / SDL2 Mini Metro 模擬；完整紀錄保留在 GitHub 與下載版履歷，不佔用主要閱讀動線。',
        earlierLink: 'https://github.com/egger-meow?tab=repositories',
        languages: '中文（母語）｜英文（TOEIC 870、IELTS 6.5）'
      }
    }
  },
  en: {
    name: 'Chun-Ting Hou',
    contact: { address: 'Hsinchu, Taiwan', ...links },
    hero: {
      kicker: 'PRODUCT + SYSTEMS BUILDER',
      tagline: 'I turn real problems into products and systems that work.',
      subline: 'NYCU graduate with a double major in Management Science and Computer Science, with software and applied-AI experience at TSMC and Accton, currently pursuing an M.S. in Data Science and Engineering at NYCU. I work from problem framing and product design through reliable delivery.',
      photo: '/imgs/hero/portrait.jpg',
      photoLabel: 'Portrait',
      stats: [
        { value: 'Live', label: 'Paper English in production' },
        { value: 'TSMC · Accton', label: 'enterprise software & AI roles' },
        { value: '600+', label: 'cold-outreach leads to delivery' },
        { value: 'NYCU', label: 'Mgmt Sci & CS + M.S. student' }
      ],
      ctas: { github: 'GitHub', email: 'Contact Me', pdf: 'Download PDF' }
    },
    sections: {
      systems: {
        title: 'Featured Work',
        navLabel: 'Featured Work',
        intro: 'From a production family product to safety-first trading infrastructure and a spontaneous campus meetup prototype, each project starts with a real context and is built to be testable, maintainable, and useful.',
        featured: enFeatured,
        selectedTitle: 'More Work',
        selected: selected(true)
      },
      experience: {
        title: 'Experience',
        navLabel: 'Experience',
        content: enExperience
      },
      education: {
        title: 'Education & Research',
        navLabel: 'Education & Research',
        education: [
          {
            school: 'National Yang Ming Chiao Tung University (NYCU)',
            degree: 'M.S. in Data Science and Engineering',
            period: 'Sep 2026 — Present (Expected Jun 2028)',
            details: [
              'Currently enrolled in the M.S. program in Data Science and Engineering, conducting applied AI and systems research.'
            ],
            images: ['/imgs/std_applyprove_stu.jpg'],
            imageLabel: 'View Enrollment Certificate',
            imageTitles: ['Certificate of Enrollment']
          },
          {
            school: 'National Yang Ming Chiao Tung University (NYCU)',
            degree: 'B.S. in Management Science (Double Major in Computer Science)',
            period: 'Sep 2020 — Jan 2026',
            details: [
              'GPA 3.54; coursework across AI, databases, networking, software engineering, and systems.',
              'A+ and 2nd of 113 in Introduction to AI; built practical depth through projects and industry roles.'
            ],
            transcript: 'https://drive.google.com/file/d/1GWsNsBEHQsyV--4gdBoJuB9koXrW8UZZ/view',
            diplomas: [
              { type: 'Chinese Diploma', image: '/imgs/nycu_Diplonma_ch.jpg' },
              { type: 'English Diploma', image: '/imgs/nycu_Diplonma_en.jpg' }
            ]
          }
        ],
        researchIntro: 'Lab research centers on Natural Language Processing (NLP), Information Retrieval (IR), Large Language Models (LLM), and Agent systems.',
        researchTodo: 'Research Focus: Combining LLMs, retrieval, and Agent architectures into reliable, verifiable intelligent systems.',
        academic: {
          name: 'Hitachi Yungtay Elevator Industry–Academia Collaboration',
          status: 'Academic Collaboration',
          description: 'Worked with Hitachi Yungtay on elevator re-leveling anomaly detection, covering data exploration, AutoEncoder implementation, and experiment analysis to turn engineering signals into a testable research problem.',
          link: 'https://github.com/egger-meow/CS-Undergraduate-Project/tree/main/docs'
        }
      },
      skills: {
        title: 'Skills',
        navLabel: 'Skills',
        groups: skills,
        deepening: 'I am deepening backend and systems design while retaining an end-to-end product view from requirements through interface and production verification.'
      },
      about: {
        title: 'About & Story',
        navLabel: 'About',
        quote: 'Ideas are not scarce; execution is what creates the gap.',
        quoteAuthor: 'Chun-Ting Hou',
        intro: 'I do not treat AI as a resume buzzword—I turn ambiguous, cross-domain problems into products that can be delivered and verified. AI accelerates research and implementation, while architecture, risk trade-offs, and quality ownership remain human responsibilities.',
        storiesTitle: 'Background & Perspective',
        stories: enStories,
        practicesTitle: 'How I Build',
        practices: [
          { name: 'Understand the problem', description: 'Start with users, constraints, and failure cases; define the problem worth solving before selecting technology.' },
          { name: 'Architecture and judgment', description: 'Create clear boundaries and use AI where useful, while keeping important decisions reasoned and traceable.' },
          { name: 'Automated quality gates', description: 'Use project-appropriate tests, lint, typecheck, build, contract, and security checks before integration.' },
          { name: 'Validate in the real interface', description: 'Review core flows, responsive layouts, and failure states through E2E or browser verification, then iterate through source control and product feedback.' }
        ],
        earlierTitle: 'Earlier Coursework',
        earlierSummary: 'Earlier work includes a database website, QT commerce UI, wallpaper-sharing platform, and a C++/SDL2 Mini Metro simulation. The full record remains on GitHub and in the downloadable CV without competing with the main reading flow.',
        earlierLink: 'https://github.com/egger-meow?tab=repositories',
        languages: 'Chinese (native) · English (TOEIC 870, IELTS 6.5)'
      }
    }
  }
};
