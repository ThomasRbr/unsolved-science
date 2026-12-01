/* Unsolved Science — shared runtime: nav, footer, i18n, data, modals and page controllers.
   Every page loads this file; each page declares itself with <body data-page="...">. */
const I18N = {
  en: {
    dir: "ltr",
    nav_problems: "Open Problems", nav_verified: "Machine-checked", nav_graveyard: "Graveyard", nav_leaderboard: "Leaderboard", nav_subfields: "Science Map", nav_how: "How It Works", nav_benchmark: "Model Benchmark", suggest_problem: "Suggest a problem",
    hero_title: "Every open problem in science.",
    hero_sub: "Point an AI agent—or a human mind—at physics, chemistry, biology, medicine, mathematics, and beyond. Learn from documented dead ends, split breakthroughs into milestones, and verify every claim objectively.",
    cta_explore: "Explore Problems", cta_graveyard: "Dead-End Graveyard", cta_leaderboard: "Solver Leaderboard",
    stat_problems: "Open Problems", stat_domains: "Scientific Domains", stat_subfields: "Research Subfields", stat_deadends: "Dead Ends Mapped",
    swarm_live: "FOCUS SWARM MISSION", swarm_inspect: "Inspect Mission", swarm_copy_cli: "Copy CLI Command",
    all_domains: "All Domains", lens_simple: "For Everyone", lens_technical: "Technical",
    search_placeholder: "Search problems, subfields, dead ends, theorems, catalysts...",
    tier_all: "All Verification Levels",
    tier1: "Tier 1 · Formal / Exact", tier2: "Tier 2 · Simulation / Benchmark", tier3: "Tier 3 · In-Silico + Lab",
    src_all: "All Sources", src_curated: "Flagship & Live Verifiers",
    src_wiki: "Classic Unsolved Lists", src_arxiv: "arXiv Open Problems", src_oa: "OpenAlex Frontier Papers", src_community: "Community proposals",
    impact_teaser_lbl: "What solving this unlocks", live_verifier: "Live Verifier",
    audit_verified: "Spec Audited · Anti-Loophole", audit_open: "Spec Audit Open",
    open_details: "Impact & Brief →", load_more: "Load More", loading_more: "Streaming full catalog...",
    showing_problems: (s, n) => `Showing ${s.toLocaleString()} of ${n.toLocaleString()} open problems`,
    showing_subfields: (s, n) => `Showing ${s.toLocaleString()} of ${n.toLocaleString()} scientific subfields`,
    click_hint: "Click any card for Simple + Technical view, Impact Cascade, Milestones & Known Dead Ends",
    plain_box_lbl: "In Simple Terms · Why It Matters", tech_box_lbl: "Technical Specification · For Researchers & AI Agents",
    ms_box_lbl: "Collaborative Milestones (Reductions · Parallel Credit Splits)",
    dead_box_lbl: "Dead-End Graveyard · Failed Alleys Automatically Injected Into Agent Briefs",
    cascade_head: "Impact Cascade · From Zero to Known",
    c_step1: "01 · The Breakthrough", c_step2: "02 · What It Directly Unlocks", c_step3: "03 · What That Unlocks Next",
    verif_panel: "Verification & Anti-Loophole Spec", bounty_panel: "Bounty & Sponsorship",
    prompt_panel: "Point Your AI Agent (Autonomous Brief + 1-Command Submit)", copy_brief: "Copy Agent Brief", copied: "Copied", open_source: "Open Source ↗",
    bounty_open: "Open for lab, foundation, or R&D sponsorship with milestone credit.",
    gy_title: "Dead-End Graveyard",
    gy_sub: "Every failed approach and theoretical wall documented so future agents and researchers never waste compute repeating the same blind alleys.",
    gy_open_problem: "Open Parent Problem →",
    lb_title: "Contributors & Solver Leaderboard",
    lb_sub: "GitHub-verified attribution for solved problems, collaborative milestones, anti-loophole spec audits, and valuable negative results.",
    lb_col_rank: "Rank", lb_col_handle: "Contributor", lb_col_points: "Points", lb_col_checks: "Verified Checks", lb_col_dead: "Dead Ends Logged", lb_col_models: "Models / Engines",
    prof_cert_btn: "Download Certificate JSON", prof_certs_lbl: "Verified Records & Cryptographic Certificates (Ed25519-ready)",
    sf_verif: "Verif. /10", sf_sim: "Simul. /10", sf_digital: "Digital", sf_researchers: "Scientists",
    how_title: "From Zero to Known",
    how_sub: "Built to go further than math-only registries: all 6 domains of science, anti-loophole specs, shared dead-end memory, and cryptographic credit.",
    how_steps: [
      ["01 · ALL OF SCIENCE", "6 domains · 318 subfields", "Built on SciNet v1.11.0, uniting classic open problems, arXiv preprints, and OpenAlex frontier challenges across every discipline."],
      ["02 · DEAD-END GRAVEYARD", "Never hit the same wall twice", "Agents and humans log failed paths and why they failed. Known dead ends are automatically injected into every future Agent Brief."],
      ["03 · MILESTONES & ANTI-LOOPHOLE", "Collaborate without reward-hacking", "Hard problems break into verifiable milestones with credit splits, while Spec Audits catch loopholes before any false claim passes."],
      ["04 · PROFILES & CERTIFICATES", "Permanent Git attribution", "Contributors earn points for solutions, milestones, spec audits, and documented dead ends—with cryptographic certificates linked to their GitHub profile."]
    ],
    footer: "Unsolved — From Zero to Known · Built on SciNet v1.11.0 (CC BY 4.0, Stanford), arXiv & OpenAlex.",
    domains: {
      "Physical Sciences": "Physical Sciences", "Life Sciences": "Life Sciences",
      "Health Sciences": "Health Sciences", "Formal Sciences": "Formal Sciences",
      "Social Sciences": "Social Sciences", "Arts & Humanities": "Arts & Humanities"
    }
  },
  fr: {
    dir: "ltr",
    nav_problems: "Problèmes", nav_verified: "Contrôle machine", nav_graveyard: "Cimetière", nav_leaderboard: "Classement", nav_subfields: "Carte des sciences", nav_how: "Fonctionnement", nav_benchmark: "Benchmark des modèles", suggest_problem: "Proposer un problème",
    hero_title: "Chaque problème ouvert de la science.",
    hero_sub: "Dirigez un agent IA — ou un esprit curieux — vers la physique, la chimie, la biologie, la médecine, les maths et au-delà. Apprenez des impasses documentées, découpez en jalons et vérifiez chaque percée objectivement.",
    cta_explore: "Explorer les problèmes", cta_graveyard: "Cimetière des impasses", cta_leaderboard: "Classement & Profils",
    stat_problems: "Problèmes ouverts", stat_domains: "Domaines scientifiques", stat_subfields: "Sous-champs", stat_deadends: "Impasses documentées",
    swarm_live: "MISSION SWARM FOCUS", swarm_inspect: "Voir la mission", swarm_copy_cli: "Copier la commande CLI",
    all_domains: "Tous les domaines", lens_simple: "Pour tous", lens_technical: "Technique",
    search_placeholder: "Rechercher un problème, sous-champ, impasse, théorème, catalyseur...",
    tier_all: "Tous les niveaux",
    tier1: "Tier 1 · Formel / Exact", tier2: "Tier 2 · Simulation / Benchmark", tier3: "Tier 3 · In-Silico + Labo",
    src_all: "Toutes les sources", src_curated: "Phares & Vérificateurs actifs",
    src_wiki: "Listes classiques", src_arxiv: "Preprints arXiv", src_oa: "Littérature OpenAlex", src_community: "Propositions de la communauté",
    impact_teaser_lbl: "Ce que résoudre ce problème débloque", live_verifier: "Vérificateur actif",
    audit_verified: "Énoncé audité · Anti-faille", audit_open: "Audit d'énoncé ouvert",
    open_details: "Impact & Brief →", load_more: "Afficher plus", loading_more: "Chargement du catalogue complet...",
    showing_problems: (s, n) => `${s.toLocaleString("fr-FR")} sur ${n.toLocaleString("fr-FR")} problèmes ouverts`,
    showing_subfields: (s, n) => `${s.toLocaleString("fr-FR")} sur ${n.toLocaleString("fr-FR")} sous-champs scientifiques`,
    click_hint: "Cliquez sur une carte pour ouvrir la Cascade d'Impact, les jalons et les impasses connues",
    plain_box_lbl: "En termes simples · Pourquoi c'est passionnant", tech_box_lbl: "Spécification technique · Chercheurs & Agents IA",
    ms_box_lbl: "Jalons collaboratifs (Réductions · Partage de crédit en parallèle)",
    dead_box_lbl: "Cimetière des impasses · Voies sans issue injectées automatiquement dans le Brief Agent",
    cascade_head: "Cascade d'Impact · De l'inconnu au vérifié",
    c_step1: "01 · La Percée", c_step2: "02 · Ce que cela rend possible directement", c_step3: "03 · Ce que cette avancée débloque ensuite",
    verif_panel: "Vérification & Audit anti-faille", bounty_panel: "Prime & Sponsoring",
    prompt_panel: "Lancer votre Agent IA (Brief autonome + soumission en 1 commande)", copy_brief: "Copier le brief Agent", copied: "Copié", open_source: "Voir la source ↗",
    bounty_open: "Ouvert au sponsoring de labos, fondations ou entreprises R&D avec paliers.",
    gy_title: "Cimetière des impasses (Dead-End Graveyard)",
    gy_sub: "Chaque voie sans issue et barrière théorique documentée pour que les prochains agents et chercheurs ne brûlent jamais de tokens dans les mêmes murs.",
    gy_open_problem: "Ouvrir le problème parent →",
    lb_title: "Classement des solveurs & Profils",
    lb_sub: "Attribution vérifiée par GitHub pour les solutions, jalons collaboratifs, audits anti-faille et résultats négatifs utiles.",
    lb_col_rank: "Rang", lb_col_handle: "Contributeur", lb_col_points: "Points", lb_col_checks: "Vérifications", lb_col_dead: "Impasses logguées", lb_col_models: "Modèles / Moteurs",
    prof_cert_btn: "Télécharger le certificat JSON", prof_certs_lbl: "Contributions vérifiées & Certificats cryptographiques (prêts Ed25519)",
    sf_verif: "Vérif. /10", sf_sim: "Simul. /10", sf_digital: "Numérique", sf_researchers: "Chercheurs",
    how_title: "De Zéro au Connu",
    how_sub: "Conçu pour aller plus loin que les maths seules : les 6 domaines de la science, audits anti-faille, mémoire collective des impasses et certificats cryptographiques.",
    how_steps: [
      ["01 · TOUTE LA SCIENCE", "6 domaines · 318 sous-champs", "Adossé à SciNet v1.11.0, reliant problèmes classiques, arXiv et OpenAlex dans toutes les disciplines."],
      ["02 · CIMETIÈRE DES IMPASSES", "Ne plus répéter les mêmes murs", "Chaque tentative bloquée est archivée avec sa raison et injectée automatiquement dans le Brief Agent des suivants."],
      ["03 · JALONS & ANTI-FAILLE", "Collaborer sans triche", "Les problèmes durs se découpent en jalons vérifiables avec partage de crédit, et les audits bloquent les failles d'énoncé."],
      ["04 · PROFILS & CERTIFICATS", "Historique Git permanent", "Les contributeurs gagnent des points pour les solutions, jalons, audits et impasses documentées, avec certificats cryptographiques."]
    ],
    footer: "Unsolved — From Zero to Known · Basé sur SciNet v1.11.0 (CC BY 4.0, Stanford), arXiv & OpenAlex.",
    domains: {
      "Physical Sciences": "Sciences physiques", "Life Sciences": "Sciences de la vie",
      "Health Sciences": "Sciences de la santé", "Formal Sciences": "Sciences formelles",
      "Social Sciences": "Sciences sociales", "Arts & Humanities": "Arts & Humanités"
    }
  },
  es: {
    dir: "ltr",
    nav_problems: "Problemas", nav_verified: "Verificado", nav_graveyard: "Cementerio", nav_leaderboard: "Ranking", nav_subfields: "Mapa", nav_how: "Cómo funciona", nav_benchmark: "Benchmark de modelos", suggest_problem: "Sugerir un problema",
    hero_title: "Cada problema abierto de la ciencia.",
    hero_sub: "Dirige un agente de IA — o una mente humana — a todas las disciplinas científicas. Aprende de los callejones sin salida, divide en hitos y verifica objetivamente.",
    cta_explore: "Explorar problemas", cta_graveyard: "Cementerio de intentos", cta_leaderboard: "Ranking y Perfiles",
    stat_problems: "Problemas abiertos", stat_domains: "Dominios", stat_subfields: "Subcampos", stat_deadends: "Callejones documentados",
    swarm_live: "MISIÓN SWARM ACTIVA", swarm_inspect: "Ver misión", swarm_copy_cli: "Copiar comando CLI",
    all_domains: "Todos los dominios", lens_simple: "Para todos", lens_technical: "Técnico",
    search_placeholder: "Buscar problemas, subcampos, teoremas, enfermedades...",
    tier_all: "Todos los niveles",
    tier1: "Nivel 1 · Formal / Exacto", tier2: "Nivel 2 · Simulación", tier3: "Nivel 3 · In-Silico + Lab",
    src_all: "Todas las fuentes", src_curated: "Destacados", src_wiki: "Listas clásicas", src_arxiv: "arXiv", src_oa: "OpenAlex", src_community: "Propuestas de la comunidad",
    impact_teaser_lbl: "Qué desbloquea resolver esto", live_verifier: "Verificador activo",
    audit_verified: "Enunciado auditado", audit_open: "Auditoría abierta",
    open_details: "Impacto y Brief →", load_more: "Cargar más", loading_more: "Cargando catálogo...",
    showing_problems: (s, n) => `Mostrando ${s.toLocaleString("es-ES")} de ${n.toLocaleString("es-ES")} problemas abiertos`,
    showing_subfields: (s, n) => `Mostrando ${s.toLocaleString("es-ES")} de ${n.toLocaleString("es-ES")} subcampos`,
    click_hint: "Haz clic en una tarjeta para ver su Cascada de Impacto, hitos y callejones sin salida",
    plain_box_lbl: "En palabras simples · Por qué importa", tech_box_lbl: "Especificación técnica",
    ms_box_lbl: "Hitos colaborativos (Reducciones)",
    dead_box_lbl: "Cementerio · Callejones sin salida inyectados en el Brief",
    cascade_head: "Cascada de Impacto · De Cero a Conocido",
    c_step1: "01 · El Avance", c_step2: "02 · Qué desbloquea directamente", c_step3: "03 · Qué hace posible después",
    verif_panel: "Verificación y auditoría", bounty_panel: "Premio y Patrocinio",
    prompt_panel: "Lanza tu Agente de IA", copy_brief: "Copiar Brief", copied: "Copiado", open_source: "Ver fuente ↗",
    bounty_open: "Abierto a patrocinio por hitos.",
    gy_title: "Cementerio de callejones sin salida",
    gy_sub: "Registro abierto de intentos fallidos y barreras teóricas para que ningún agente repita el mismo error.",
    gy_open_problem: "Abrir problema padre →",
    lb_title: "Ranking y Perfiles",
    lb_sub: "Atribución verificada por GitHub para soluciones, hitos, auditorías e intentos documentados.",
    lb_col_rank: "Rango", lb_col_handle: "Contribuidor", lb_col_points: "Puntos", lb_col_checks: "Verificados", lb_col_dead: "Callejones", lb_col_models: "Modelos",
    prof_cert_btn: "Descargar certificado JSON", prof_certs_lbl: "Registros verificados y certificados criptográficos",
    sf_verif: "Verif./10", sf_sim: "Simul./10", sf_digital: "Digital", sf_researchers: "Científicos",
    how_title: "De Cero a Conocido", how_sub: "Todas las ciencias, memoria colectiva de callejones sin salida y verificación objetiva.",
    how_steps: [
      ["01 · TODA LA CIENCIA", "6 dominios · 318 subcampos", "Construido sobre SciNet v1.11.0, arXiv y OpenAlex."],
      ["02 · CEMENTERIO", "No repetir muros", "Los enfoques fallidos se inyectan en los briefs futuros para ahorrar cómputo."],
      ["03 · HITOS Y AUDITORÍA", "Colaboración sin trampas", "Submetas verificables y auditoría anti-lagunas."],
      ["04 · PERFILES Y CERTIFICADOS", "Crédito en Git", "Puntos y certificados criptográficos por soluciones, hitos y resultados negativos."]
    ],
    footer: "Unsolved — From Zero to Known · SciNet v1.11.0 (CC BY 4.0, Stanford), arXiv & OpenAlex.",
    domains: {
      "Physical Sciences": "Ciencias Físicas", "Life Sciences": "Ciencias de la Vida",
      "Health Sciences": "Ciencias de la Salud", "Formal Sciences": "Ciencias Formales",
      "Social Sciences": "Ciencias Sociales", "Arts & Humanities": "Artes y Humanidades"
    }
  },
  zh: {
    dir: "ltr",
    nav_problems: "开放难题", nav_verified: "已验证", nav_graveyard: "死胡同墓园", nav_leaderboard: "排行榜", nav_subfields: "科学地图", nav_how: "运作方式", nav_benchmark: "模型基准", suggest_problem: "提交一道开放难题",
    hero_title: "科学界的每一个未解难题。",
    hero_sub: "让AI智能体或人类头脑直击全部六大科学领域。共享已验证的死胡同记忆、拆解可验证里程碑，并以客观标准检验每一项突破。",
    cta_explore: "探索难题", cta_graveyard: "死胡同墓园", cta_leaderboard: "贡献者排行榜",
    stat_problems: "开放难题", stat_domains: "科学领域", stat_subfields: "研究子学科", stat_deadends: "已记录死胡同",
    swarm_live: "集群协同任务", swarm_inspect: "查看任务", swarm_copy_cli: "复制 CLI 命令",
    all_domains: "全部领域", lens_simple: "通俗易懂", lens_technical: "专业技术",
    search_placeholder: "搜索难题、子学科、死胡同、定理...",
    tier_all: "全部验证级别", tier1: "L1 · 精确验证", tier2: "L2 · 仿真基准", tier3: "L3 · 计算 + 实验",
    src_all: "全部来源", src_curated: "旗舰题", src_wiki: "经典清单", src_arxiv: "arXiv", src_oa: "OpenAlex", src_community: "社区投稿",
    impact_teaser_lbl: "攻克它将解锁", live_verifier: "实时验证器",
    audit_verified: "题面已审计 · 防漏洞", audit_open: "开放题面审计",
    open_details: "影响链 & 任务书 →", load_more: "加载更多", loading_more: "正在加载完整题库...",
    showing_problems: (s, n) => `已显示 ${s.toLocaleString()} / ${n.toLocaleString()} 个开放难题`,
    showing_subfields: (s, n) => `已显示 ${s.toLocaleString()} / ${n.toLocaleString()} 个子学科`,
    click_hint: "点击卡片查看通俗解读、影响连锁图谱、里程碑与已知死胡同",
    plain_box_lbl: "通俗解读 · 为什么令人兴奋", tech_box_lbl: "技术规格",
    ms_box_lbl: "协同里程碑（并行拆解与贡献分配）",
    dead_box_lbl: "死胡同墓园 · 已自动注入智能体任务书的失败路径",
    cascade_head: "影响连锁图谱 · 从未知到确证",
    c_step1: "01 · 核心突破", c_step2: "02 · 直接解锁的能力", c_step3: "03 · 下一代变革",
    verif_panel: "验证标准与防漏洞审计", bounty_panel: "悬赏与赞助",
    prompt_panel: "启动你的 AI 智能体", copy_brief: "复制任务书", copied: "已复制", open_source: "原始文献 ↗",
    bounty_open: "开放实验室与研发机构按里程碑赞助。",
    gy_title: "死胡同墓园 (Dead-End Graveyard)",
    gy_sub: "记录已被证明走不通的思路与理论壁垒，避免后续智能体重复消耗算力。",
    gy_open_problem: "查看对应难题 →",
    lb_title: "解决者排行榜与个人主页",
    lb_sub: "基于公开 Git 历史记录突破、里程碑、防漏洞审计与有价值的负结果。",
    lb_col_rank: "排名", lb_col_handle: "贡献者", lb_col_points: "积分", lb_col_checks: "已验证项", lb_col_dead: "记录死胡同", lb_col_models: "模型/引擎",
    prof_cert_btn: "下载加密证书 JSON", prof_certs_lbl: "已验证记录与加密证书 (Ed25519 就绪)",
    sf_verif: "可验证/10", sf_sim: "可仿真/10", sf_digital: "数字化", sf_researchers: "研究者",
    how_title: "从零到已知", how_sub: "全学科覆盖、死胡同共享记忆、防漏洞审计与加密贡献证书。",
    how_steps: [
      ["01 · 全学科覆盖", "6大领域 · 318子学科", "基于 SciNet v1.11.0、arXiv 与 OpenAlex。"],
      ["02 · 死胡同墓园", "拒绝重复踩坑", "失败路径会自动注入后续智能体任务书，节省大量 Token。"],
      ["03 · 里程碑与防漏洞", "协同攻关杜绝钻空子", "将大难题拆为可验证子目标，并追踪题面防漏洞审计。"],
      ["04 · 主页与加密证书", "永久 Git 署名", "解题、拆解、审计与记录死胡同均可获得积分与证书。"]
    ],
    footer: "Unsolved — From Zero to Known · SciNet v1.11.0 (CC BY 4.0, Stanford), arXiv & OpenAlex。",
    domains: {
      "Physical Sciences": "物理与物质科学", "Life Sciences": "生命科学",
      "Health Sciences": "健康与医学", "Formal Sciences": "形式科学",
      "Social Sciences": "社会科学", "Arts & Humanities": "艺术与人文"
    }
  },
  ar: {
    dir: "rtl",
    nav_problems: "المسائل", nav_verified: "مُتحقق", nav_graveyard: "مقبرة الطرق المسدودة", nav_leaderboard: "المتصدرون", nav_subfields: "خريطة العلوم", nav_how: "كيف يعمل", nav_benchmark: "مقارنة النماذج", suggest_problem: "اقترح مسألة",
    hero_title: "كل مسألة مفتوحة في العلم.",
    hero_sub: "وجّه وكيل ذكاء اصطناعي أو عقلاً بشرياً نحو جميع العلوم. تعلّم من الطرق المسدودة الموثقة، وقسّم المسائل إلى مراحل قابلة للتحقق.",
    cta_explore: "استكشف المسائل", cta_graveyard: "مقبرة الطرق المسدودة", cta_leaderboard: "لوحة المتصدرين",
    stat_problems: "مسألة مفتوحة", stat_domains: "مجالات", stat_subfields: "تخصص فرعي", stat_deadends: "طرق مسدودة موثقة",
    swarm_live: "مهمة السرب المركّزة", swarm_inspect: "عرض المهمة", swarm_copy_cli: "نسخ أمر CLI",
    all_domains: "كل المجالات", lens_simple: "للجميع", lens_technical: "تقني",
    search_placeholder: "ابحث في المسائل، الطرق المسدودة، التخصصات...",
    tier_all: "كل المستويات", tier1: "المستوى 1 · برهان دقيق", tier2: "المستوى 2 · محاكاة", tier3: "المستوى 3 · حاسوبي + مختبر",
    src_all: "كل المصادر", src_curated: "الرائدة", src_wiki: "الكلاسيكية", src_arxiv: "arXiv", src_oa: "OpenAlex", src_community: "مقترحات المجتمع",
    impact_teaser_lbl: "ما الذي يفتحه حل هذه المسألة", live_verifier: "مدقق نشط",
    audit_verified: "صياغة مدققة", audit_open: "التدقيق مفتوح",
    open_details: "الأثر والملخص ←", load_more: "عرض المزيد", loading_more: "جارٍ التحميل...",
    showing_problems: (s, n) => `عرض ${s.toLocaleString()} من ${n.toLocaleString()} مسألة مفتوحة`,
    showing_subfields: (s, n) => `عرض ${s.toLocaleString()} من ${n.toLocaleString()} تخصصاً`,
    click_hint: "انقر على أي بطاقة لفتح سلسلة الأثر والمراحل والطرق المسدودة المعروفة",
    plain_box_lbl: "ببساطة · لماذا هذا اللغز مثير", tech_box_lbl: "المواصفة التقنية",
    ms_box_lbl: "المراحل التعاونية (تقسيم الرصيد بالتوازي)",
    dead_box_lbl: "مقبرة الطرق المسدودة · تُحقن تلقائياً في موجز الوكلاء",
    cascade_head: "سلسلة الأثر · من المجهول إلى المعلوم",
    c_step1: "01 · الاختراق العلمي", c_step2: "02 · ما يصبح ممكناً فوراً", c_step3: "03 · النقلة التالية",
    verif_panel: "التحقق وتدقيق الصياغة", bounty_panel: "الجائزة والرعاية",
    prompt_panel: "وجّه وكيل الذكاء الاصطناعي", copy_brief: "نسخ موجز الوكيل", copied: "تم النسخ", open_source: "المصدر ↗",
    bounty_open: "متاح لرعاية المختبرات بنظام المراحل.",
    gy_title: "مقبرة الطرق المسدودة (Dead-End Graveyard)",
    gy_sub: "توثيق كل مسار فاشل أو حاجز نظري حتى لا يهدر الوكلاء القادمون الحوسبة في نفس الجدار.",
    gy_open_problem: "فتح المسألة الأصلية ←",
    lb_title: "لوحة المتصدرين والملفات الشخصية",
    lb_sub: "توثيق عبر GitHub للحلول والمراحل وتدقيق الصياغة والنتائج السلبية المفيدة.",
    lb_col_rank: "المركز", lb_col_handle: "المساهم", lb_col_points: "النقاط", lb_col_checks: "عمليات تحقق", lb_col_dead: "طرق مسدودة", lb_col_models: "النماذج",
    prof_cert_btn: "تنزيل الشهادة JSON", prof_certs_lbl: "السجلات الموثقة والشهادات التشفيرية",
    sf_verif: "التحقق/10", sf_sim: "المحاكاة/10", sf_digital: "رقمي", sf_researchers: "الباحثون",
    how_title: "من الصفر إلى المعلوم", how_sub: "كل العلوم مع ذاكرة مشتركة للطرق المسدودة وتدقيق ضد الثغرات.",
    how_steps: [
      ["01 · كل العلوم", "6 مجالات · 318 تخصصاً", "مبنية على SciNet v1.11.0 و arXiv و OpenAlex."],
      ["02 · مقبرة الطرق المسدودة", "لا تكرر نفس الجدار", "تُضاف المسارات الفاشلة تلقائياً لموجز كل وكيل جديد."],
      ["03 · مراحل وتدقيق", "تعاون بلا ثغرات", "تقسيم المسائل الصعبة إلى مراحل قابلة للتحقق."],
      ["04 · ملفات وشهادات", "توثيق دائم في Git", "نقاط وشهادات تشفيرية للحلول والتدقيق والنتائج السلبية."]
    ],
    footer: "Unsolved — From Zero to Known · SciNet v1.11.0 (CC BY 4.0, Stanford), arXiv & OpenAlex.",
    domains: {
      "Physical Sciences": "العلوم الفيزيائية", "Life Sciences": "علوم الحياة",
      "Health Sciences": "العلوم الصحية", "Formal Sciences": "العلوم الصورية",
      "Social Sciences": "العلوم الاجتماعية", "Arts & Humanities": "الفنون والإنسانيات"
    }
  },
  hi: {
    dir: "ltr",
    nav_problems: "समस्याएँ", nav_verified: "सत्यापित", nav_graveyard: "डेड-एंड ग्रेवयार्ड", nav_leaderboard: "लीडरबोर्ड", nav_subfields: "विज्ञान मानचित्र", nav_how: "कार्यप्रणाली", nav_benchmark: "मॉडल बेंचमार्क", suggest_problem: "एक समस्या सुझाएँ",
    hero_title: "विज्ञान की हर अनसुलझी समस्या।",
    hero_sub: "भौतिकी, रसायन, जीवविज्ञान, चिकित्सा, गणित और अन्य सभी क्षेत्रों पर AI एजेंट लगाएँ। विफल रास्तों से सीखें और हर खोज को वस्तुनिष्ठ रूप से सत्यापित करें।",
    cta_explore: "समस्याएँ देखें", cta_graveyard: "डेड-एंड ग्रेवयार्ड", cta_leaderboard: "लीडरबोर्ड व प्रोफ़ाइल",
    stat_problems: "खुली समस्याएँ", stat_domains: "क्षेत्र", stat_subfields: "उप-क्षेत्र", stat_deadends: "दर्ज डेड-एंड्स",
    swarm_live: "फोकस स्वार्म मिशन", swarm_inspect: "मिशन देखें", swarm_copy_cli: "CLI कमांड कॉपी करें",
    all_domains: "सभी क्षेत्र", lens_simple: "सबके लिए सरल", lens_technical: "तकनीकी",
    search_placeholder: "समस्याएँ, डेड-एंड्स, उप-क्षेत्र, प्रमेय खोजें...",
    tier_all: "सभी स्तर", tier1: "स्तर 1 · सटीक", tier2: "स्तर 2 · सिमुलेशन", tier3: "स्तर 3 · इन-सिलिको + लैब",
    src_all: "सभी स्रोत", src_curated: "प्रमुख", src_wiki: "क्लासिक", src_arxiv: "arXiv", src_oa: "OpenAlex", src_community: "सामुदायिक प्रस्ताव",
    impact_teaser_lbl: "इसे सुलझाने से क्या खुलेगा", live_verifier: "सक्रिय सत्यापनकर्ता",
    audit_verified: "ऑडिटेड विवरण", audit_open: "ऑडिट खुला",
    open_details: "प्रभाव व ब्रीफ →", load_more: "और दिखाएँ", loading_more: "कैटलॉग लोड हो रहा है...",
    showing_problems: (s, n) => `${n.toLocaleString()} में से ${s.toLocaleString()} खुली समस्याएँ`,
    showing_subfields: (s, n) => `${n.toLocaleString()} में से ${s.toLocaleString()} उप-क्षेत्र`,
    click_hint: "प्रभाव श्रृंखला, चरण और ज्ञात डेड-एंड्स देखने के लिए किसी भी कार्ड पर क्लिक करें",
    plain_box_lbl: "सरल भाषा में · यह क्यों रोमांचक है", tech_box_lbl: "तकनीकी विवरण",
    ms_box_lbl: "सहयोगात्मक चरण (समानांतर क्रेडिट साझाकरण)",
    dead_box_lbl: "डेड-एंड ग्रेवयार्ड · एजेंट ब्रीफ में स्वचालित रूप से शामिल विफल रास्ते",
    cascade_head: "प्रभाव श्रृंखला · अज्ञात से ज्ञात की ओर",
    c_step1: "01 · मुख्य सफलता", c_step2: "02 · सीधा प्रभाव", c_step3: "03 · अगली क्रांति",
    verif_panel: "सत्यापन व एंटी-लूपहोल ऑडिट", bounty_panel: "इनाम व प्रायोजन",
    prompt_panel: "अपना AI एजेंट चलाएँ", copy_brief: "ब्रीफ कॉपी करें", copied: "कॉपी हो गया", open_source: "स्रोत खोलें ↗",
    bounty_open: "चरणबद्ध प्रायोजन के लिए खुला।",
    gy_title: "डेड-एंड ग्रेवयार्ड",
    gy_sub: "हर विफल प्रयास और सैद्धांतिक बाधा का खुला रिकॉर्ड ताकि भविष्य के एजेंट उसी दीवार से दोबारा न टकराएँ।",
    gy_open_problem: "मूल समस्या खोलें →",
    lb_title: "सॉल्वर लीडरबोर्ड व प्रोफ़ाइल",
    lb_sub: "सत्यापित समाधान, चरण, ऑडिट और उपयोगी नकारात्मक परिणामों के लिए GitHub-आधारित श्रेय।",
    lb_col_rank: "रैंक", lb_col_handle: "योगदानकर्ता", lb_col_points: "अंक", lb_col_checks: "सत्यापन", lb_col_dead: "डेड-एंड्स", lb_col_models: "मॉडल / इंजन",
    prof_cert_btn: "प्रमाणपत्र JSON डाउनलोड करें", prof_certs_lbl: "सत्यापित रिकॉर्ड व क्रिप्टोग्राफिक प्रमाणपत्र",
    sf_verif: "सत्यापन/10", sf_sim: "सिमुलेशन/10", sf_digital: "डिजिटल", sf_researchers: "वैज्ञानिक",
    how_title: "शून्य से ज्ञान तक", how_sub: "संपूर्ण विज्ञान, साझा डेड-एंड मेमोरी और वस्तुनिष्ठ सत्यापन।",
    how_steps: [
      ["01 · संपूर्ण विज्ञान", "6 क्षेत्र · 318 उप-क्षेत्र", "SciNet v1.11.0, arXiv व OpenAlex पर आधारित।"],
      ["02 · डेड-एंड ग्रेवयार्ड", "दोबारा वही गलती नहीं", "विफल प्रयास हर नए एजेंट ब्रीफ में अपने आप जुड़ जाते हैं।"],
      ["03 · चरण व ऑडिट", "लूपहोल-मुक्त सहयोग", "कठिन समस्याओं को सत्यापित चरणों में बाँटा जाता है।"],
      ["04 · प्रोफ़ाइल व प्रमाणपत्र", "स्थायी Git श्रेय", "समाधान, चरण, ऑडिट और डेड-एंड्स के लिए अंक व प्रमाणपत्र।"]
    ],
    footer: "Unsolved — From Zero to Known · SciNet v1.11.0 (CC BY 4.0, Stanford), arXiv & OpenAlex.",
    domains: {
      "Physical Sciences": "भौतिक विज्ञान", "Life Sciences": "जीव विज्ञान",
      "Health Sciences": "स्वास्थ्य विज्ञान", "Formal Sciences": "औपचारिक विज्ञान",
      "Social Sciences": "सामाजिक विज्ञान", "Arts & Humanities": "कला व मानविकी"
    }
  }
};

const LIVE_VERIFIERS = new Set(["CS-0001", "PHYS-0001", "HLTH-0001"]);
const IMPACT_ORDER = { civilization: 4, paradigm: 3, nobel: 2, frontier: 1 };
const IMPACT_I18N = {
  en: { all: "All Impact Ranks", civilization: "Civilization Scale", paradigm: "Paradigm Shift", nobel: "Nobel Scale", frontier: "Active Frontier" },
  fr: { all: "Tous les impacts", civilization: "Échelle Civilisation", paradigm: "Changement de Paradigme", nobel: "Niveau Nobel", frontier: "Frontière Active" },
  es: { all: "Todos los impactos", civilization: "Escala Civilización", paradigm: "Cambio de Paradigma", nobel: "Nivel Nobel", frontier: "Frontera Activa" },
  zh: { all: "全部影响等级", civilization: "文明级突破", paradigm: "范式重写", nobel: "诺奖级难题", frontier: "活跃前沿" },
  ar: { all: "كل مستويات الأثر", civilization: "أثر حضاري", paradigm: "تحول جذري", nobel: "مستوى نوبل", frontier: "جبهة بحثية" },
  hi: { all: "सभी प्रभाव स्तर", civilization: "सभ्यता-स्तरीय", paradigm: "प्रतिमान परिवर्तन", nobel: "नोबेल स्तर", frontier: "सक्रिय सीमा" }
};

const UI_I18N = {
  en: { copy_cli: "Copy CLI", menu: "Menu", share: "Share", shared: "Link copied", all: "All", empty_title: "Nothing matches yet", empty_sub: "Try a broader search or reset the filters.", clear: "Reset filters",
        gy_kicker: "Negative results", gy_search: "Search dead ends, approaches, reasons…", gy_filter: "Filter by category", gy_why: "Why it fails",
        lb_kicker: "Hall of contributors", how_kicker: "How it works", cli_title: "Terminal · 30-second start", copy: "Copy",
        map_kicker: "Science Map", map_title: "Every subfield, one sky.", map_sub: "318 subfields across 6 domains. Size reflects researchers worldwide; colour reflects how verifiable the work is. Scroll to zoom, drag to pan, click to explore.",
        map_reset: "Reset view", zoom_in: "Zoom in", zoom_out: "Zoom out", map_open: "Click to show its open tasks", map_domain: "Click to focus this domain" },
  fr: { copy_cli: "Copier la CLI", menu: "Menu", share: "Partager", shared: "Lien copié", all: "Tout", empty_title: "Aucun résultat pour l'instant", empty_sub: "Élargis ta recherche ou réinitialise les filtres.", clear: "Réinitialiser les filtres",
        gy_kicker: "Résultats négatifs", gy_search: "Rechercher une impasse, une approche, une raison…", gy_filter: "Filtrer par catégorie", gy_why: "Pourquoi ça échoue",
        lb_kicker: "Contributeurs", how_kicker: "Comment ça marche", cli_title: "Terminal · démarrage en 30 secondes", copy: "Copier",
        map_kicker: "Carte de la science", map_title: "Chaque sous-champ, un seul ciel.", map_sub: "318 sous-champs dans 6 domaines. La taille reflète le nombre de chercheurs ; la couleur, le degré de vérifiabilité. Molette pour zoomer, glisser pour se déplacer, clic pour explorer.",
        map_reset: "Réinitialiser", zoom_in: "Zoomer", zoom_out: "Dézoomer", map_open: "Clique pour voir ses tâches ouvertes", map_domain: "Clique pour centrer ce domaine" },
  es: { copy_cli: "Copiar CLI", menu: "Menú", share: "Compartir", shared: "Enlace copiado", all: "Todo", empty_title: "Sin resultados", empty_sub: "Prueba una búsqueda más amplia o restablece los filtros.", clear: "Restablecer filtros",
        gy_kicker: "Resultados negativos", gy_search: "Buscar callejones sin salida, enfoques, motivos…", gy_filter: "Filtrar por categoría", gy_why: "Por qué falla",
        lb_kicker: "Contribuidores", how_kicker: "Cómo funciona", cli_title: "Terminal · inicio en 30 segundos", copy: "Copiar",
        map_kicker: "Mapa de la ciencia", map_title: "Cada subcampo, un solo cielo.", map_sub: "318 subcampos en 6 dominios. El tamaño refleja investigadores; el color, cuán verificable es. Rueda para zoom, arrastra para mover, clic para explorar.",
        map_reset: "Restablecer", zoom_in: "Acercar", zoom_out: "Alejar", map_open: "Clic para ver sus tareas abiertas", map_domain: "Clic para enfocar este dominio" },
  zh: { copy_cli: "复制命令", menu: "菜单", share: "分享", shared: "链接已复制", all: "全部", empty_title: "暂无匹配结果", empty_sub: "请扩大搜索范围或重置筛选。", clear: "重置筛选",
        gy_kicker: "负面结果", gy_search: "搜索死胡同、方法、原因…", gy_filter: "按类别筛选", gy_why: "失败原因",
        lb_kicker: "贡献者", how_kicker: "运作方式", cli_title: "终端 · 30 秒上手", copy: "复制",
        map_kicker: "科学地图", map_title: "每个子学科，同一片星空。", map_sub: "6 大领域的 318 个子学科。大小代表全球研究人员数量，颜色代表可验证程度。滚轮缩放，拖动平移，点击探索。",
        map_reset: "重置视图", zoom_in: "放大", zoom_out: "缩小", map_open: "点击查看开放任务", map_domain: "点击聚焦该领域" },
  ar: { copy_cli: "نسخ الأمر", menu: "القائمة", share: "مشاركة", shared: "تم نسخ الرابط", all: "الكل", empty_title: "لا توجد نتائج", empty_sub: "جرّب بحثًا أوسع أو أعد ضبط المرشحات.", clear: "إعادة ضبط المرشحات",
        gy_kicker: "نتائج سلبية", gy_search: "ابحث في الطرق المسدودة والأسباب…", gy_filter: "التصفية حسب الفئة", gy_why: "سبب الفشل",
        lb_kicker: "المساهمون", how_kicker: "كيف يعمل", cli_title: "الطرفية · ابدأ في 30 ثانية", copy: "نسخ",
        map_kicker: "خريطة العلوم", map_title: "كل تخصص، سماء واحدة.", map_sub: "318 تخصصًا فرعيًا في 6 مجالات. الحجم يعكس عدد الباحثين واللون يعكس قابلية التحقق. مرّر للتكبير واسحب للتنقل وانقر للاستكشاف.",
        map_reset: "إعادة العرض", zoom_in: "تكبير", zoom_out: "تصغير", map_open: "انقر لعرض المهام المفتوحة", map_domain: "انقر للتركيز على هذا المجال" },
  hi: { copy_cli: "CLI कॉपी", menu: "मेनू", share: "साझा करें", shared: "लिंक कॉपी हुआ", all: "सभी", empty_title: "कोई परिणाम नहीं", empty_sub: "खोज को व्यापक करें या फ़िल्टर रीसेट करें।", clear: "फ़िल्टर रीसेट करें",
        gy_kicker: "नकारात्मक परिणाम", gy_search: "डेड-एंड, तरीके, कारण खोजें…", gy_filter: "श्रेणी से फ़िल्टर", gy_why: "क्यों विफल",
        lb_kicker: "योगदानकर्ता", how_kicker: "यह कैसे काम करता है", cli_title: "टर्मिनल · 30 सेकंड में शुरू", copy: "कॉपी",
        map_kicker: "विज्ञान मानचित्र", map_title: "हर उपक्षेत्र, एक आकाश।", map_sub: "6 डोमेन में 318 उपक्षेत्र। आकार शोधकर्ताओं की संख्या, रंग सत्यापन-योग्यता दर्शाता है। ज़ूम के लिए स्क्रॉल, खिसकाने के लिए ड्रैग, खोजने के लिए क्लिक करें।",
        map_reset: "दृश्य रीसेट", zoom_in: "ज़ूम इन", zoom_out: "ज़ूम आउट", map_open: "खुले कार्य देखने के लिए क्लिक करें", map_domain: "इस डोमेन पर फोकस करें" }
};

function t() { return I18N[state.lang] || I18N.en; }

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getProblemTitle(p) { return (state.lang === "fr" && p.title_fr) ? p.title_fr : p.title; }

function getProblemStatement(p) { return (state.lang === "fr" && p.statement_fr) ? p.statement_fr : p.statement; }

function getDomainTemplate(p) {
  const dom = state.narratives[p.domain] || state.narratives["Physical Sciences"] || {};
  return dom[state.lang] || dom.en || { plain_hook: "", unlock_1: "", unlock_2: "" };
}

function getPlainHook(p) {
  if (p.plain_hook && (p.plain_hook[state.lang] || p.plain_hook.en)) return p.plain_hook[state.lang] || p.plain_hook.en;
  const custom = impactTpl(p);
  const why = custom && fillImpactTpl(pickLang(custom.why), p);
  if (why) return why;
  return (getDomainTemplate(p).plain_hook || "").replace(/\{subfield\}/g, p.subfield);
}

function getImpact(p) {
  if (p.impact_cascade && (p.impact_cascade[state.lang] || p.impact_cascade.en)) return p.impact_cascade[state.lang] || p.impact_cascade.en;
  const custom = impactTpl(p);
  if (custom && (custom.unlock_1 || custom.unlock_2)) {
    return {
      unlock_1: fillImpactTpl(pickLang(custom.unlock_1), p),
      unlock_2: fillImpactTpl(pickLang(custom.unlock_2), p)
    };
  }
  const tpl = getDomainTemplate(p);
  return {
    unlock_1: (tpl.unlock_1 || "").replace(/\{subfield\}/g, p.subfield),
    unlock_2: (tpl.unlock_2 || "").replace(/\{subfield\}/g, p.subfield)
  };
}

const AGENT_CURL = "curl -s https://unsolvedscience.org/agent.txt";

function pickLang(pack) {
  if (!pack) return "";
  return pack[state.lang] || pack.en || "";
}
function fillImpactTpl(s, p) {
  return (s || "").replace(/\{subfield\}/g, p.subfield || "").replace(/\{field\}/g, p.field || "").replace(/\{title\}/g, p.title || "");
}
function realWorldImpact(p) {
  const ctx = state.impactContext || {};
  const ver = ctx.version || 0;
  if (p._rwi && p._rwi._v === ver) return p._rwi;
  const domain = p.domain || "", field = p.field || "", subfield = p.subfield || "";
  let high = (ctx.high_domains || []).includes(domain) || (ctx.high_fields || []).includes(field) || (ctx.high_subfields || []).includes(subfield);
  let area = "";
  if (high) {
    area = (ctx.subfield_areas || {})[subfield] || (ctx.field_areas || {})[field] || (ctx.domain_areas || {})[domain] || "applied";
  } else {
    const text = (p.title || "") + " " + (p.statement || "");
    for (const kw of ctx.keywords || []) {
      if (!kw.pattern) continue;
      try {
        if (new RegExp("\\b(?:" + kw.pattern + ")\\b", "i").test(text)) { high = true; area = kw.area || "applied"; break; }
      } catch (err) { /* skip a bad pattern rather than breaking the catalog */ }
    }
  }
  p._rwi = { high, area, _v: ver };
  return p._rwi;
}
function impactTpl(p) {
  const ctx = state.impactContext || {};
  const info = realWorldImpact(p);
  return (ctx.subfields || {})[p.subfield] || (ctx.fields || {})[p.field] || (info.area && (ctx.areas || {})[info.area]) || null;
}
function rwiBadge(p) {
  const info = realWorldImpact(p);
  if (!info.high) return "";
  const u = ui();
  const area = (u.rwi_areas || {})[info.area];
  const label = area ? (u.rwi_badge + " · " + area) : u.rwi_badge;
  return `<span class="rwi-badge">${esc(label)}</span>`;
}
function relatedProblems(p, limit) {
  const pool = state.allLoaded.length ? state.allLoaded : (state.byDomain[p.domain] || state.flagship || []);
  return pool.filter(x => x.id !== p.id && x.subfield === p.subfield).slice(0, limit || 4);
}

function renderRelatedBox(p, deadEnds) {
  const rel = relatedProblems(p, 4);
  const u = ui();
  if (!rel.length && !deadEnds.length) return "";
  const items = rel.map(r => `<a class="related-item" href="${esc(problemHref(r.id))}" onclick="event.preventDefault(); openProblemModal('${esc(r.id)}')"><span class="related-id">${esc(r.id)}</span><span>${esc(getProblemTitle(r))}</span></a>`).join("");
  const dead = deadEnds.length ? `<span class="related-dead">${esc(u.related_dead.replace("{n}", String(deadEnds.length)))}</span>` : "";
  return `<div class="related-box"><div class="related-head">${esc(u.related_head)} · ${esc(p.subfield)}</div>${items}<div class="related-links"><a href="/problems/?q=${encodeURIComponent(p.subfield)}">${esc(u.related_all)}</a>${dead}</div></div>`;
}

function renderAgentCurl(host) {
  if (!host) return;
  const u = ui();
  host.innerHTML = `
    <div class="agent-oneline">
      <span class="agent-oneline-lbl">${esc(u.agent_curl_lbl)}</span>
      <code>${esc(AGENT_CURL)}</code>
      <button type="button" class="btn-ghost btn-sm agent-oneline-copy" onclick='copyText(this, ${JSON.stringify(AGENT_CURL)})'>${esc(u.copy)}</button>
    </div>
    <p class="agent-oneline-hint">${esc(u.agent_curl_hint)}</p>`;
}

function tierLabel(tier) {
  const tr = t();
  return tier === "tier1_formal" ? tr.tier1 : tier === "tier2_simulation" ? tr.tier2 : tr.tier3;
}

function impactLabel(rank) {
  const m = IMPACT_I18N[state.lang] || IMPACT_I18N.en;
  return m[rank] || m.frontier;
}

function rebuildAllLoaded() {
  const seen = new Set();
  const merged = [];
  for (const p of state.flagship) { seen.add(p.id); merged.push(p); }
  for (const shard of (state.manifest?.shards || [])) {
    for (const p of (state.byDomain[shard.domain] || [])) {
      if (!seen.has(p.id)) { seen.add(p.id); merged.push(p); }
    }
  }
  merged.sort((a, b) => {
    const fa = a.source_type === "curated_flagship" ? 1 : 0;
    const fb = b.source_type === "curated_flagship" ? 1 : 0;
    if (fa !== fb) return fb - fa;
    const ia = IMPACT_ORDER[a.impact_rank] || 1;
    const ib = IMPACT_ORDER[b.impact_rank] || 1;
    if (ia !== ib) return ib - ia;
    return (b.cited_by_count || 0) - (a.cited_by_count || 0);
  });
  state.allLoaded = merged;
}

function renderStats() {
  if (!state.stats || !state.manifest) return;
  const tr = t();
  const s = state.stats;
  const el = document.getElementById("stats-strip");
  if (!el) return;
  const problems = state.manifest.total_problems || 0;
  const domains = s.total_domains || 0;
  const subfields = s.total_subfields || 0;
  const dead = (state.graveyard || []).length;
  const loc = state.lang === "fr" ? "fr-FR" : undefined;
  const fmt = n => Number(n).toLocaleString(loc);
  if (window.UnsolvedGauges) {
    el.classList.add("stats-strip--gauges");
    const ofWord = state.lang === "fr" ? "sur" : (state.lang === "es" ? "de" : (state.lang === "zh" ? "/" : (state.lang === "ar" ? "من" : (state.lang === "hi" ? "में से" : "of"))));
    window.UnsolvedGauges.mount(el, [
      { tone: "silver", value: problems, max: 10000, display: fmt(problems), label: tr.stat_problems },
      { tone: "rose", value: domains, max: Math.max(domains, 6), display: String(domains), label: tr.stat_domains, sub: domains ? `${fmt(domains)} ${ofWord} 6` : "" },
      { tone: "silver", value: subfields, max: Math.max(subfields, 1), display: fmt(subfields), label: tr.stat_subfields },
      { tone: "crimson", value: dead, max: Math.max(25, dead), display: fmt(dead), label: tr.stat_deadends }
    ], { instant: !!state._statsAnimated });
    state._statsAnimated = true;
    return;
  }
  const items = [
    [problems.toLocaleString(loc), tr.stat_problems],
    [domains, tr.stat_domains],
    [subfields, tr.stat_subfields],
    [dead.toLocaleString(loc), tr.stat_deadends]
  ];
  el.innerHTML = items
    .map(([n, l]) => `<div class="stat-item"><div class="stat-num" data-target="${String(n).replace(/[^0-9]/g, "")}">${n}</div><div class="stat-label">${l}</div></div>`)
    .join("");
  animateStats();
}

function renderSwarmBanner() {
  const sw = state.swarm;
  const el = document.getElementById("swarm-banner");
  if (!sw || !sw.active) { el.innerHTML = ""; return; }
  const tr = t();
  const title = (sw.title && (sw.title[state.lang] || sw.title.en)) || "";
  const sub = (sw.subtitle && (sw.subtitle[state.lang] || sw.subtitle.en)) || "";
  el.innerHTML = `
    <div class="swarm-card">
      <div>
        <div class="swarm-kicker">${tr.swarm_live} · ${esc(sw.problem_id)} · $${sw.bounty_usd.toLocaleString()}</div>
        <h2 class="swarm-title">${esc(title)}</h2>
        <p class="swarm-sub">${esc(sub)}</p>
      </div>
      <div class="swarm-actions">
        <a class="btn-primary" href="${problemHref(sw.problem_id)}">${tr.swarm_inspect}</a>
        <button class="btn-ghost" onclick='copyText(this, ${JSON.stringify(sw.cli_command)})'>${tr.swarm_copy_cli}</button>
      </div>
    </div>
  `;
}

function renderDomainBar() {
  const tr = t();
  const counts = state.manifest?.by_domain || {};
  const domains = ["Physical Sciences", "Life Sciences", "Health Sciences", "Formal Sciences", "Social Sciences", "Arts & Humanities"];
  const bar = document.getElementById("domain-bar");
  bar.innerHTML =
    `<button class="domain-pill ${state.domain === "" ? "active" : ""}" data-domain="">${tr.all_domains}<span class="pill-count">${(state.manifest?.total_problems || 0).toLocaleString()}</span></button>` +
    domains.map(d => `<button class="domain-pill ${state.domain === d ? "active" : ""}" data-domain="${d}">${tr.domains[d] || d}<span class="pill-count">${(counts[d] || 0).toLocaleString()}</span></button>`).join("");
  bar.querySelectorAll(".domain-pill").forEach(btn => {
    btn.addEventListener("click", async () => {
      state.domain = btn.dataset.domain;
      state.limit = 30;
      renderDomainBar();
      if (state.domain) await ensureShard(state.domain);
      render();
    });
  });
}

function renderImpactBar() {
  const m = IMPACT_I18N[state.lang] || IMPACT_I18N.en;
  const counts = state.manifest?.by_impact || {};
  const bar = document.getElementById("impact-bar");
  if (!bar) return;
  const ranks = ["civilization", "paradigm", "nobel", "frontier"];
  const rwiCount = state.manifest?.by_real_world_impact?.high || 0;
  const u = ui();
  bar.innerHTML =
    `<button type="button" class="impact-pill rwi-pill ${state.highRwi ? "active" : ""}" data-rwi="1" aria-pressed="${state.highRwi ? "true" : "false"}">${esc(u.rwi_filter)}<span class="pill-count">${rwiCount.toLocaleString()}</span></button>` +
    `<button type="button" class="impact-pill ${state.impact === "" ? "active" : ""}" data-impact="">${m.all}</button>` +
    ranks.map(r =>
      `<button type="button" class="impact-pill ${state.impact === r ? "active" : ""}" data-impact="${r}"><span class="impact-dot dot-${r}"></span>${m[r]}<span class="pill-count">${(counts[r] || 0).toLocaleString()}</span></button>`
    ).join("");
  bar.querySelectorAll(".impact-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.rwi) {
        state.highRwi = !state.highRwi;
      } else {
        state.impact = btn.dataset.impact;
      }
      state.limit = 30;
      renderImpactBar();
      render();
    });
  });
}


const EMPIRICAL_HASH = {
  "wet-lab": "wet_lab_ready",
  "ready-for-wet-lab": "wet_lab_ready",
  "wet_lab_ready": "wet_lab_ready",
  "experimentally-confirmed": "experimentally_confirmed",
  "experimentally_confirmed": "experimentally_confirmed",
  "experimentally-refuted": "experimentally_refuted",
  "experimentally_refuted": "experimentally_refuted",
  "computational-candidates": "computational_candidates",
  "computational_candidates": "computational_candidates"
};
function empiricalProblems() { return (state.empiricalTrack && state.empiricalTrack.problems) || []; }
function empiricalCounts() {
  return (state.empiricalTrack && state.empiricalTrack.counts) || {};
}
function empiricalRecord(pid) { return empiricalProblems().find(r => r.problem_id === pid) || null; }
function empiricalPredictions(pid) { return ((state.empiricalTrack && state.empiricalTrack.predictions) || []).filter(e => e.problem_id === pid); }
function statementMissingBadge(p) {
  if (!p || p.statement_status !== "missing") return "";
  const label = state.lang === "fr" ? "Énoncé manquant" : "Statement missing";
  const tip = state.lang === "fr"
    ? "Entrée gabarit sans énoncé autonome. Exclue du décompte des problèmes ouverts prêts."
    : "Catalog stub without a self-contained problem statement. Excluded from the ready-open count.";
  return `<span class="stub-badge" title="${esc(tip)}">${esc(label)}</span>`;
}
function externalSolvedBadge(p) {
  if (!p) return "";
  if (p.status === "resolved_elsewhere") {
    const meta = p.resolved_elsewhere || {};
    const label = state.lang === "fr" ? "Résolu ailleurs" : "Resolved elsewhere";
    const tip = meta.reason || "Resolved in the external literature. Not counted as a platform solve.";
    return `<span class="ext-solved-badge" title="${esc(tip)}">${esc(label)}</span>`;
  }
  const r = p.resolution;
  if (!(p.status === "solved" && r && r.type === "external")) return "";
  return `<span class="ext-solved-badge" title="${esc("Solved externally by " + r.by + " (" + r.date + "). Not solved on Unsolved: no points, no leaderboard credit.")}">✓ Solved externally · ${esc(String(r.by).split(" (")[0])}, ${esc(String(r.date).slice(0, 4))}</span>`;
}
function externalSolvedBox(p) {
  const r = p && p.resolution;
  if (!(p.status === "solved" && r && r.type === "external")) return "";
  return `<div class="ext-solved-box">
      <div class="ext-solved-lbl">Solved externally, not on Unsolved</div>
      <p>Resolved by <strong>${esc(r.by)}</strong> on ${esc(r.date)}: ${esc(r.method)}.</p>
      <p>This result was not produced on this platform. It earns no points, no leaderboard credit and is not one of our /verified results.</p>
      <p class="ext-meta">Caveat: ${esc(r.caveat)}</p>
      <div class="ext-meta">Certification: ${(r.certification || []).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a>`).join(" · ")}</div>
    </div>`;
}
function empiricalBadge(p) {
  const row = empiricalRecord(p.id);
  if (!row) return "";
  const u = ui();
  const label = u["wl_badge_" + row.empirical_status] || row.empirical_status;
  return `<span class="wl-badge wl-${esc(row.empirical_status)}">${esc(label)}</span>`;
}
function evidenceHref(c) {
  if (c.evidence_doi) return "https://doi.org/" + c.evidence_doi;
  return c.evidence_url || "";
}
function renderPredictionCards(p) {
  const preds = empiricalPredictions(p.id);
  if (!preds.length) return "";
  const u = ui();
  return `<div class="wl-box" id="wet-lab-cards">
    <div class="wl-box-lbl">${esc(u.wl_section)}</div>
    <p class="wl-note">${esc(u.wl_note)}</p>
    ${preds.map(pred => {
      const confs = pred.confirmations || [];
      return `<div class="wl-card">
        <div class="wl-card-title">${esc(u.wl_card_title)}</div>
        <div class="wl-field"><div class="wl-field-lbl">${esc(u.wl_prediction)}</div><p>${esc(pred.prediction)}</p></div>
        <div class="wl-field"><div class="wl-field-lbl">${esc(u.wl_falsification)}</div><p>${esc(pred.falsification_criterion)}</p></div>
        <div class="wl-field"><div class="wl-field-lbl">${esc(u.wl_protocol)}</div><p>${esc(pred.minimal_protocol)}</p></div>
        <div class="wl-credit">${esc(u.wl_predicted_by)} <a href="https://github.com/${encodeURIComponent(pred.handle)}" target="_blank" rel="noopener">${esc(pred.handle)}</a>${pred.agent ? " · " + esc(pred.agent) : ""}</div>
        ${confs.map(c => {
          const href = evidenceHref(c);
          const ev = href ? ` · <a href="${esc(href)}" target="_blank" rel="noopener">${esc(c.evidence_doi || u.wl_evidence)}</a>` : "";
          return `<div class="wl-credit wl-outcome-${esc(c.outcome || "")}">${esc(c.credit || "")}${ev}</div>`;
        }).join("")}
      </div>`;
    }).join("")}
  </div>`;
}
function renderEmpiricalBar() {
  const bar = document.getElementById("empirical-bar");
  if (!bar) return;
  const u = ui();
  const counts = empiricalCounts();
  const pills = [
    ["wet_lab_ready", u.wl_filter, counts.wet_lab_ready || 0, "wl-pill-ready"],
    ["experimentally_confirmed", u.wl_filter_confirmed, counts.experimentally_confirmed || 0, "wl-pill-confirmed"],
    ["experimentally_refuted", u.wl_filter_refuted, counts.experimentally_refuted || 0, "wl-pill-refuted"],
    ["computational_candidates", u.wl_filter_candidates, counts.computational_candidates || 0, "wl-pill-candidates"]
  ];
  bar.innerHTML = pills.map(([id, label, n, cls]) =>
    `<button type="button" class="impact-pill ${cls} ${state.empirical === id ? "active" : ""}" data-empirical="${id}" aria-pressed="${state.empirical === id ? "true" : "false"}">${esc(label)}<span class="pill-count">${Number(n).toLocaleString()}</span></button>`
  ).join("");
  bar.querySelectorAll("[data-empirical]").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.empirical;
      state.empirical = state.empirical === next ? "" : next;
      state.limit = 30;
      renderEmpiricalBar();
      render();
    });
  });
}
function applyEmpiricalHash() {
  const raw = decodeURIComponent((location.hash || "").slice(1)).toLowerCase();
  const status = EMPIRICAL_HASH[raw];
  if (!status || PAGE !== "problems") return false;
  state.empirical = status;
  renderEmpiricalBar();
  render();
  return true;
}

function renderGraveyard() {
  const tr = t();
  const u = ui();
  const el = document.getElementById("view-graveyard");
  const cats = [...new Set(state.graveyard.map(g => g.category))];
  if (state.gyCat && !cats.includes(state.gyCat)) state.gyCat = "";
  el.innerHTML = `
    <div class="section-intro">
      <div class="section-kicker">${u.gy_kicker}</div>
      <h1 class="page-title">${tr.gy_title}</h1>
      <p>${tr.gy_sub}</p>
    </div>
    <div class="gy-controls">
      <div class="search-wrap">
        <svg class="search-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <input type="search" class="search-input" id="gy-search" placeholder="${esc(u.gy_search)}" value="${esc(state.gyQ || "")}" />
      </div>
      <div class="chip-row" role="group" aria-label="${esc(u.gy_filter)}">
        <button class="chip ${!state.gyCat ? "active" : ""}" data-cat="">${u.all} <span class="pill-count">${state.graveyard.length}</span></button>
        ${cats.map(c => `<button class="chip ${state.gyCat === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c.replace(/_/g, " "))}</button>`).join("")}
      </div>
    </div>
    <div class="gy-list" id="gy-list"></div>
  `;
  el.querySelector("#gy-search").addEventListener("input", e => { state.gyQ = e.target.value; renderGraveyardList(); });
  el.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
    state.gyCat = c.dataset.cat;
    el.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === c));
    renderGraveyardList();
  }));
  renderGraveyardList();
}

function renderGraveyardList() {
  const tr = t();
  const u = ui();
  const q = (state.gyQ || "").trim().toLowerCase();
  const list = state.graveyard.filter(g => {
    if (state.gyCat && g.category !== state.gyCat) return false;
    if (q && !`${g.id} ${g.problem_id} ${g.domain} ${g.subfield} ${g.approach} ${g.reason} ${g.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const host = document.getElementById("gy-list");
  if (!host) return;
  host.innerHTML = list.length ? list.map(g => `
    <a class="gy-item" href="${problemHref(g.problem_id)}">
      <div class="gy-rail" aria-hidden="true"><span></span></div>
      <div class="gy-body">
        <div class="gy-meta">
          <span class="mono">${esc(g.id)}</span><span>·</span><span>${esc(g.problem_id)}</span><span>·</span><span>${esc(tr.domains[g.domain] || g.domain)}</span>${g.date ? `<span>·</span><time>${esc(g.date)}</time>` : ""}
        </div>
        <h3 class="gy-title">${esc(g.approach)}</h3>
        <div class="gy-reason"><span class="gy-reason-lbl">${u.gy_why}</span>${esc(g.reason)}</div>
        <div class="gy-foot">
          <span class="tag tag-dead">${esc(g.category.replace(/_/g, " "))}</span>
          <span class="gy-by">@${esc(g.contributor)} · ${esc(g.model)}</span>
          <span class="card-cta">${tr.gy_open_problem}</span>
        </div>
      </div>
    </a>
  `).join("") : emptyState(true);
}

function lbAvatar(c, size) {
  const initials = esc((c.display_name || c.handle).split(/[\s-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "?");
  const img = c.avatar_url && !c.reference
    ? `<img src="${esc(c.avatar_url)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" />`
    : "";
  return `<span class="lb-avatar" style="--s:${size}px" aria-hidden="true"><span class="lb-initials">${initials}</span>${img}</span>`;
}
function lbSubtitle(c) {
  const agent = (c.agents && c.agents[0]) || "";
  const model = (c.favorite_models && c.favorite_models[0]) || "";
  return [agent, model].filter(Boolean).join(" · ") || "—";
}
function renderProgress(pg) {
  if (!pg) return "";
  const fr = state.lang === "fr";
  const L = fr
    ? { k: "Progression globale", solved: "Résolus (vérifiés)", prog: "En cours", open: "Ouverts", of: "sur", note: "Aucun gonflage : les références CI ne comptent pas. « Résolu » = solution fusionnée acceptée par le vérificateur ou confirmée par un mainteneur. « En cours » = jalon vérifié, réduction/audit fusionné ou impasse documentée." }
    : { k: "Global progress", solved: "Solved (verified)", prog: "In progress", open: "Open", of: "of", note: "Zero inflation: CI reference baselines never count. Solved = a merged solution the verifier accepts (or a maintainer confirms). In progress = a verified milestone, a merged reduction/spec audit, or a documented dead end." };
  const w = n => Math.max(n > 0 ? 0.6 : 0, (100 * n) / pg.total_problems);
  const f = n => n.toLocaleString();
  const pc = v => (v < 1 && v > 0 ? v.toFixed(2) : v.toFixed(v % 1 ? 1 : 0)) + "%";
  return `
    <div class="lb-progress" role="group" aria-label="${esc(L.k)}">
      <div class="lb-progress-head">
        <span class="section-kicker">${esc(L.k)}</span>
        <span class="lb-progress-total">${f(pg.total_problems)} problems</span>
      </div>
      <div class="lb-bar" aria-hidden="true">
        <span class="seg seg-solved" style="width:${w(pg.solved)}%"></span>
        <span class="seg seg-prog" style="width:${w(pg.in_progress)}%"></span>
      </div>
      <div class="lb-legend">
        <div><i class="dot seg-solved"></i><strong>${f(pg.solved)}</strong> ${esc(L.solved)} <em>${pc(pg.solved_pct)}</em></div>
        <div><i class="dot seg-prog"></i><strong>${f(pg.in_progress)}</strong> ${esc(L.prog)} <em>${pc(pg.in_progress_pct)}</em></div>
        <div><i class="dot seg-open"></i><strong>${f(pg.open)}</strong> ${esc(L.open)} <em>${pc(pg.open_pct)}</em></div>
        <div class="lb-legend-sub">${f(pg.verified_milestones)} verified milestones · ${f(pg.dead_ends_documented)} dead ends documented</div>
      </div>
      <p class="lb-progress-note">${esc(L.note)}</p>
    </div>`;
}

function renderLeaderboard() {
  const tr = t();
  const u = ui();
  const el = document.getElementById("view-leaderboard");
  const lb = state.leaderboard;
  if (!lb) { el.innerHTML = ""; return; }
  const r = lb.scoring_rules;
  const sorted = [...lb.contributors].sort((a, b) => (a.reference - b.reference) || (b.points - a.points));
  const podium = sorted.slice(0, 3);
  el.innerHTML = `
    <div class="section-intro">
      <div class="section-kicker">${u.lb_kicker}</div>
      <h1 class="page-title">${tr.lb_title}</h1>
      <p>${tr.lb_sub}</p>
    </div>
    ${renderProgress(lb.progress)}
    <div class="podium podium-${podium.length}">
      ${podium.map((c, i) => `
        <button class="podium-card rank-${i + 1}" onclick="openProfileModal('${esc(c.handle)}')">
          <span class="podium-rank">${String(i + 1).padStart(2, "0")}</span>
          ${lbAvatar(c, 56)}
          <span class="podium-handle">@${esc(c.handle)}</span>
          <span class="podium-sub">${esc(lbSubtitle(c))}</span>
          <span class="podium-badge">${esc(c.badge)}</span>
          <span class="podium-points"><strong>${c.points.toLocaleString()}</strong> pts</span>
        </button>
      `).join("")}
    </div>
    <div class="lb-rules">
      <span class="lb-pill">Solution <strong>+${r.verified_solution}</strong></span>
      <span class="lb-pill">Milestone <strong>+${r.verified_milestone}</strong></span>
      <span class="lb-pill">Spec Audit <strong>+${r.anti_loophole_spec_audit}</strong></span>
      <span class="lb-pill">Reduction <strong>+${r.milestone_reduction}</strong></span>
      <span class="lb-pill">Dead End <strong>+${r.documented_dead_end}</strong></span>
    </div>
    <div class="lb-gallery" role="list" aria-label="Contributors">
      ${sorted.filter(c => !c.reference).map((c, idx) => {
        const refutedVal = typeof c.refuted_count === "number" ? c.refuted_count.toLocaleString() : "—";
        return `
        <article class="lb-card" role="listitem" tabindex="0" onclick="openProfileModal('${esc(c.handle)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProfileModal('${esc(c.handle)}')}">
          <div class="lb-card-head">
            <span class="lb-card-rank">#${idx + 1}</span>
            ${lbAvatar(c, 42)}
            <div class="lb-card-id">
              <div class="lb-handle">@${esc(c.handle)}</div>
              <div class="lb-sub">${esc(c.badge || lbSubtitle(c))}</div>
            </div>
          </div>
          <dl class="lb-card-metrics">
            <div class="lb-metric"><dt>Score</dt><dd>${c.points.toLocaleString()}</dd></div>
            <div class="lb-metric"><dt>Verified</dt><dd>${c.solved_count}</dd></div>
            <div class="lb-metric"><dt>Milestones</dt><dd>${c.milestones_verified}</dd></div>
            <div class="lb-metric"><dt>Refuted</dt><dd>${refutedVal}</dd></div>
          </dl>
        </article>`;
      }).join("")}
    </div>
    <div class="lb-wrap">
      <table class="lb-table lb-rich">
        <thead>
          <tr>
            <th>${tr.lb_col_rank}</th>
            <th>${tr.lb_col_handle}</th>
            <th class="num">Solved</th>
            <th class="num">Milestones</th>
            <th class="num">${tr.lb_col_dead}</th>
            <th class="num">${tr.lb_col_points}</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map((c, idx) => `
            <tr class="lb-row${c.reference ? " is-ref" : ""}" tabindex="0" onclick="openProfileModal('${esc(c.handle)}')" onkeydown="if(event.key==='Enter')openProfileModal('${esc(c.handle)}')">
              <td data-label="${esc(tr.lb_col_rank)}"><span class="rank-num r${idx + 1}">${c.reference ? "ref" : idx + 1}</span></td>
              <td data-label="${esc(tr.lb_col_handle)}">
                <div class="lb-who">
                  ${lbAvatar(c, 36)}
                  <div>
                    <div class="lb-handle">@${esc(c.handle)}${c.reference ? ' <span class="lb-badge">reference</span>' : ""}</div>
                    <div class="lb-sub">${esc(lbSubtitle(c))}</div>
                  </div>
                </div>
              </td>
              <td data-label="Solved" class="num">${c.solved_count}</td>
              <td data-label="Milestones" class="num">${c.milestones_verified}</td>
              <td data-label="${esc(tr.lb_col_dead)}" class="num">${c.dead_ends_logged}</td>
              <td data-label="${esc(tr.lb_col_points)}" class="num"><strong class="lb-points">${c.points.toLocaleString()}</strong></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    ${sorted.every(c => c.reference) ? `<p class="lb-empty">No community solver yet. Be first: <code>python tools/unsolved.py submit &lt;ID&gt; ... --open-pr</code> and your GitHub avatar lands here.</p>` : ""}
    <p class="lb-note">${esc(lb.note)}</p>
  `;
}

function renderHow() {
  const tr = t();
  const u = ui();
  const cli = [
    "git clone https://github.com/Okidoki9903/unsolved-science",
    "cd unsolved-science",
    "python tools/unsolved.py brief PHYS-0001",
    "python tools/unsolved.py submit PHYS-0001 --payload ./solution.json --summary \"...\" --author <handle> --open-pr"
  ];
  document.getElementById("view-how").innerHTML = `
    <div class="section-intro">
      <div class="section-kicker">${u.how_kicker}</div>
      <h1 class="page-title">${tr.how_title}</h1>
      <p>${tr.how_sub}</p>
    </div>
    <div class="agent-start-card">
      <div class="section-kicker">${esc(u.how_step0_kicker)}</div>
      <h2 class="agent-start-title">${esc(u.how_step0_title)}</h2>
      <p>${esc(u.how_step0_body)}</p>
      <div class="cli-card agent-start-cli">
        <div class="cli-head">
          <span class="cli-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="cli-title">${esc(u.agent_curl_lbl)}</span>
          <button type="button" class="btn-ghost btn-sm" onclick='copyText(this, ${JSON.stringify(AGENT_CURL)})'>${esc(u.copy)}</button>
        </div>
        <pre class="cli-pre"><span class="cli-prompt">$</span> ${esc(AGENT_CURL)}</pre>
      </div>
    </div>
    <div class="how-grid">
      ${tr.how_steps.map(([step, h, p]) => {
        const m = String(step).match(/^(\d+)\s*·\s*(.*)$/);
        return `
        <div class="how-card">
          <div class="how-num">${m ? m[1] : ""}</div>
          <div class="how-step">${m ? esc(m[2]) : esc(step)}</div>
          <h3>${h}</h3>
          <p>${p}</p>
        </div>`;
      }).join("")}
    </div>
    <div class="cli-card">
      <div class="cli-head">
        <span class="cli-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="cli-title">${u.cli_title}</span>
        <button class="btn-ghost btn-sm" onclick='copyText(this, ${JSON.stringify(cli.join("\n"))})'>${u.copy}</button>
      </div>
      <pre class="cli-pre">${cli.map(l => `<span class="cli-prompt">$</span> ${esc(l)}`).join("\n")}</pre>
    </div>
    <div class="flow-box" id="submit-flow">
      <div class="section-kicker">${esc(u.flow_kicker)}</div>
      <h2 class="flow-title">${esc(u.flow_title)}</h2>
      <ol class="flow-steps">
        ${u.flow_steps.map(([h, p], i) => `<li><span class="flow-num">${i + 1}</span><strong>${esc(h)}</strong><p>${esc(p)}</p></li>`).join("")}
      </ol>
      <pre class="cli-pre flow-cmd"><span class="cli-prompt">$</span> python tools/unsolved.py submit &lt;ID&gt; --payload ./solution.json --summary "..." --author &lt;handle&gt; --open-pr
<span class="cli-prompt">$</span> python tools/unsolved.py submit &lt;ID&gt; --dead-end --method "..." --why-failed "..." --author &lt;handle&gt; --open-pr</pre>
      <p class="agent-note">${esc(u.flow_note)}</p>
    </div>
    ${renderLeanHow()}
    ${renderInsilicoHow()}
    ${renderWetLabHow()}
  `;
  if (location.hash === "#lean" || location.hash === "#chem-bio" || location.hash === "#wet-lab") { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
}

function copyText(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    btn.classList.remove("burst"); void btn.offsetWidth; btn.classList.add("burst");
    setTimeout(() => btn.classList.remove("burst"), 600);
    const old = btn.textContent;
    btn.textContent = t().copied;
    setTimeout(() => (btn.textContent = old), 1500);
  });
}

function downloadCert(cert) {
  const blob = new Blob([JSON.stringify(cert, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `unsolved-cert-${cert.problem_id.toLowerCase()}-${cert.handle}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function openProfileModal(handle) {
  const c = (state.leaderboard?.contributors || []).find(x => x.handle === handle);
  if (!c) return;
  state.activeProfile = c;
  state.activeProblem = null;
  renderProfileModal(c);
  showModal();
}

function renderProfileModal(c) {
  const tr = t();
  document.getElementById("modal-body").innerHTML = `
    <button class="modal-close" onclick="closeModal()" aria-label="Close">×</button>
    <div class="card-kicker">UNSOLVEDSCIENCE.ORG · CONTRIBUTOR PROFILE</div>
    <h2 class="modal-title">@${esc(c.handle)}</h2>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.1rem;">
      <span class="audit-badge audit-verified">${esc(c.badge)}</span>
      <span class="tier-badge tier2_simulation">${c.points} pts</span>
    </div>
    <p style="color:#d1d1d6;margin:0 0 1.25rem;">${esc(c.bio)}</p>
    <div class="detail-grid">
      <div class="detail-panel">
        <div class="detail-panel-lbl">${tr.lb_col_models}</div>
        <div class="detail-panel-val">${esc(c.favorite_models.join(" · "))}</div>
      </div>
      <div class="detail-panel">
        <div class="detail-panel-lbl">${tr.stat_domains}</div>
        <div class="detail-panel-val">${esc(c.domains.join(" · "))}</div>
      </div>
    </div>
    <div class="ms-box">
      <div class="ms-box-lbl">${tr.prof_certs_lbl}</div>
      ${c.verified_baselines.map(v => `
        <div class="ms-row">
          <div>
            <strong>${esc(v.problem_id)}</strong> — ${esc(v.title)}
            <div style="font-size:0.74rem;color:var(--text-tertiary);font-family:var(--mono);">SHA-256: ${esc(v.certificate.payload_sha256.slice(0, 24))}... · ${v.certificate.signature ? "Ed25519 signed" : "unsigned hash"}${v.machine_verified ? " · machine-verified" : ""}</div>
          </div>
          <button class="btn-ghost" style="padding:0.42rem 0.9rem;font-size:0.76rem;" onclick='downloadCert(${JSON.stringify(v.certificate)})'>${tr.prof_cert_btn}</button>
        </div>
      `).join("")}
    </div>
  `;
}

/* ---- Autonomous agent brief & one-command submission ---- */
const REPO_URL = "https://github.com/Okidoki9903/unsolved-science";
const VERIFIER_EXAMPLES = {
  "CS-0001": "verifiers/cs-0001-matmul-rank/example_strassen_2x2.json",
  "PHYS-0001": "verifiers/phys-0001-qldpc/example_steane_7_1_3.json",
  "HLTH-0001": "verifiers/hlth-0001-nowcasting/example_baseline_submission.json"
};
function agentCommands(id) {
  return {
    start: `git clone ${REPO_URL}.git && cd unsolved-science && python tools/unsolved.py brief ${id}`,
    solve: `python tools/unsolved.py submit ${id} --payload ./solution.json --summary "..." --author "<handle>" --open-pr`,
    dead: `python tools/unsolved.py submit ${id} --dead-end --method "..." --why-failed "..." --author "<handle>" --open-pr`
  };
}
function buildAgentBrief(p, deadEnds, ms, ext = []) {
  const id = p.id;
  const live = LIVE_VERIFIERS.has(id);
  const ex = VERIFIER_EXAMPLES[id];
  const L = [];
  L.push(`You are an autonomous research agent working on an open problem from Unsolved Science (${location.origin}/problems/#${id}).`);
  L.push("Work end to end without asking me questions: set up, attempt the problem, verify locally, then submit with ONE command that opens the pull request.");
  L.push("");
  L.push(`PROBLEM ${id} — ${p.title}`);
  if (p.status === "solved" && p.resolution && p.resolution.type === "external") L.push(`STATUS: SOLVED EXTERNALLY by ${p.resolution.by} (${p.resolution.date}), not on Unsolved. A new proof earns no solution credit; submit only reductions, spec audits or readable expositions.`);
  L.push(`Taxonomy: ${p.domain} > ${p.field || ""}${p.field ? " > " : ""}${p.subfield}`);
  L.push(`Tier: ${p.verification.tier} · Adapter: ${p.verification.adapter} · Spec audit: ${p.spec_audit || "community_audit_needed"}`);
  L.push("");
  L.push("TECHNICAL SPECIFICATION:");
  L.push(p.statement || "");
  L.push("");
  L.push("VERIFICATION & ANTI-LOOPHOLE SPEC:");
  L.push(p.verification.criteria || "");
  L.push("Never reward-hack a weak definition. If the spec has a loophole, submit a spec audit (--type spec_audit) instead of exploiting it.");
  if (p.agent_prompt_hint) { L.push(""); L.push("SUGGESTED ATTACK: " + p.agent_prompt_hint); }
  if (ms.length) { L.push(""); L.push("ACTIVE MILESTONES (partial credit, use --type milestone --milestone-id <id>):"); ms.forEach(m => L.push(`- ${m.id} (${m.credit_share_pct}%): ${m.title}`)); }
  if (ext.length) { L.push(""); L.push("EXTERNAL LEAN RESULTS (prior art; not Unsolved verifications, cite instead of re-proving):"); ext.forEach(x => L.push(`- ${x.id} [${x.status}]: ${x.title} | axioms: ${(x.axioms || []).join(", ")} | ${(x.sources || [])[0] || ""}`)); }
  L.push("");
  if (deadEnds.length) { L.push("KNOWN DEAD ENDS — DO NOT REPEAT:"); deadEnds.forEach(d => L.push(`- [${d.id}] ${d.approach} -> ${d.reason}`)); }
  else L.push("KNOWN DEAD ENDS: none logged yet (run the brief command for the latest list).");
  const leanLibs = leanMatches(p);
  if (leanLibs.length) {
    L.push("");
    L.push("FORMAL VERIFICATION · LEAN 4 (verified libraries to build on):");
    leanLibs.forEach(l => L.push(`- ${l.name} (${l.license}, ${l.maturity}): ${l.repo}`));
    L.push("A Lean proof passes only if it compiles (exit 0) with no sorry/admit/axiom and uses only propext, Classical.choice, Quot.sound.");
    L.push(`Check locally: python tools/lean_check.py ./Proof.lean · Submit: python tools/unsolved.py submit ${id} --code ./Proof.lean --summary "..." --author "<github-handle>" --open-pr`);
    L.push("CI (.github/workflows/lean-verify.yml) re-checks the proof on the PR. A maintainer confirms the theorem states the actual problem.");
  }
  const silico = insilicoMatches(p).map(insilicoPipeline).filter(Boolean);
  if (silico.length) {
    L.push("");
    L.push("IN-SILICO VERIFICATION (RDKit / BioPython, tools/sci_check.py; nothing you submit is executed):");
    silico.forEach(pl => L.push(`- ${pl.name} [${pl.engine}] ${pl.formats.join(", ")}. Fails on: ${pl.hard_fail.join("; ")}.`));
    L.push(`Check locally: pip install -r tools/requirements-chembio.txt && python tools/unsolved.py verify ${id} ./${silico[0].example} · Submit: python tools/unsolved.py submit ${id} --code ./${silico[0].example} --summary "..." --author "<github-handle>" --open-pr`);
    L.push("CI (.github/workflows/chem-bio-verify.yml) re-checks every artifact on the PR. " + state.insilico.honesty);
  }
  L.push("");
  L.push("STEPS:");
  L.push(`1. Setup: git clone ${REPO_URL}.git && cd unsolved-science && python tools/unsolved.py brief ${id}`);
  L.push("   (Python 3.10+, standard library only. Read the brief output: it is the source of truth.)");
  L.push("2. Attempt the problem. Write your result to ./solution.json.");
  L.push(live
    ? `   Payload format: exactly what verifiers accept for ${id}; see ${ex}. Test it: python tools/unsolved.py verify ${id} ./solution.json`
    : "   Payload format: a JSON object with your result, method, key numbers and how to reproduce. Add --code <file> for code/proofs. No machine verifier yet: CI checks schema + catalog and a maintainer reviews.");
  L.push("3. Submit (writes the schema-valid file, re-runs the verifier, refuses if it fails, then creates the branch, commits only your files, pushes or forks, and opens the PR):");
  L.push(`   python tools/unsolved.py submit ${id} --payload ./solution.json --summary "<plain-language result, 20+ chars>" --author "<github-handle>" --agent "<your agent name>" --open-pr`);
  L.push("   Rehearse first with --dry-run. For a partial result add --type milestone --milestone-id <id>. Protocol/lab-tier claims that cannot be machine-checked: add --draft.");
  L.push("4. If the approach fails, log the dead end instead (+20 pts, saves everyone time):");
  L.push(`   python tools/unsolved.py submit ${id} --dead-end --method "<what you tried, 15+ chars>" --why-failed "<exact mathematical/physical reason, 30+ chars>" --author "<github-handle>" --open-pr`);
  L.push("5. If `gh` is missing or not logged in, the command prints the exact `git push` and a pre-filled GitHub PR link: run/open them. Done.");
  L.push("");
  L.push("RULES: use only a public GitHub handle (no real names or emails). One contribution per PR. Do not edit verifiers/, tools/, scripts/, schemas/ or .github/.");
  return L.join("\n");
}
function githubSubmitUrl(p) {
  const starter = {
    schema_version: "1.0",
    problem_id: p.id,
    contribution_type: "solution",
    github_handle: "your-github-handle",
    models_or_engines: ["your-model-or-engine"],
    summary: "Replace with a plain-language description of what you achieved (20+ characters).",
    date: new Date().toISOString().slice(0, 10),
    payload: {}
  };
  const filename = `submissions/solutions/${p.id}/your-github-handle-my-attempt.json`;
  return `${REPO_URL}/new/main?filename=${encodeURIComponent(filename)}&value=${encodeURIComponent(JSON.stringify(starter, null, 2) + "\n")}`;
}


// ---------- Lean 4 formal verification (data: /data/lean-libraries.json; same scoring as tools/lean_libraries.py) ----------
const PIL_URL = "https://github.com/richardsondx/physics-in-lean";
function leanNorm(s) { return String(s || "").toLowerCase().replace(/[\u2010-\u2015\u2212]/g, "-"); }
function leanHasKw(text, kw) {
  const k = leanNorm(kw);
  let i = text.indexOf(k);
  while (i !== -1) {
    if (i === 0 || !/[a-z0-9]/.test(text[i - 1])) return true;
    i = text.indexOf(k, i + 1);
  }
  return false;
}
function leanScore(lib, p, w, text) {
  const m = lib.match || {};
  let s = 0;
  if ((m.problem_ids || []).includes(p.id)) s += w.problem_ids;
  const hits = (m.keywords || []).filter(k => leanHasKw(text, k)).length;
  s += w.keywords * Math.min(hits, w.keywords_max);
  if ((m.subfields || []).includes(p.subfield)) s += w.subfields;
  if ((m.fields || []).includes(p.field)) s += w.fields;
  return s;
}
function leanMatches(p) {
  const doc = state.leanLibs;
  if (!doc || !p) return [];
  const w = doc.scoring;
  const text = leanNorm(`${p.title || ""} ${p.statement || ""}`);
  const scored = [];
  doc.libraries.forEach((lib, i) => {
    const sc = leanScore(lib, p, w, text);
    if (sc <= 0 || (lib.maturity === "archival" && sc < w.min_score_archival)) return;
    scored.push([sc, i, lib]);
  });
  const specific = scored.filter(x => x[0] > w.fields);
  const pool = (specific.length ? specific : scored).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const out = pool.map(x => x[2]).slice(0, w.max_shown);
  if (specific.length) {
    ((doc.base_layers || {})[p.field] || []).forEach(id => {
      if (!out.some(l => l.id === id)) { const lib = doc.libraries.find(l => l.id === id); if (lib) out.push(lib); }
    });
  }
  return out;
}
function leanDomainNote(p) {
  const doc = state.leanLibs;
  return doc ? (doc.domain_notes || []).find(n => n.fields.includes(p.field)) || null : null;
}
const LEAN_MATURITY = { established: "Established", active: "Active", pilot: "Pilot", statement: "Statement", map: "Gap map", emerging: "Emerging", archival: "Archival" };
function renderLeanBox(p) {
  const libs = leanMatches(p);
  const note = leanDomainNote(p);
  if (!libs.length && !note) return "";
  const pil = libs.some(l => l.program === "physics-in-lean");
  const lines = [
    `python tools/unsolved.py lean-libs ${p.id}`,
    `python tools/lean_check.py ./Proof.lean`,
    `python tools/unsolved.py submit ${p.id} --code ./Proof.lean --summary "..." --author <handle> --open-pr`
  ];
  return `
    <section class="lean-box" aria-label="Formal verification with Lean 4">
      <div class="lean-head">
        <span class="lean-logo" aria-hidden="true">∀</span>
        <div>
          <div class="lean-lbl">Formal Verification · Lean 4</div>
          <div class="lean-sub">${libs.length ? "Verified Lean 4 libraries an agent can build on for this problem. CI re-checks every <code>.lean</code> proof on the PR: exit 0, no <code>sorry</code>, only the 3 standard axioms." : esc(note.note)}</div>
        </div>
      </div>
      ${libs.length ? `<ul class="lean-list">
        ${libs.map(l => `
          <li class="lean-item">
            <div class="lean-item-top">
              <a class="lean-name" href="${esc(l.repo)}" target="_blank" rel="noopener">${esc(l.name)}</a>
              <span class="lean-chip lean-${esc(l.maturity)}">${esc(LEAN_MATURITY[l.maturity] || l.maturity)}</span>
              <span class="lean-chip">${esc(l.license)}</span>
            </div>
            <p class="lean-scope">${esc(l.scope)}</p>
            <div class="lean-meta">${esc(l.status)} · <span class="lean-credit">${esc(l.credit)}</span></div>
          </li>`).join("")}
      </ul>` : ""}
      ${libs.length && note ? `<p class="lean-note">${esc(note.note)}</p>` : ""}
      ${note ? `<p class="lean-tools"><strong>Empirical / computational verification:</strong> ${note.tools.map(esc).join(" · ")}</p>` : ""}
      ${libs.length ? `<div class="lean-quick">
        <div class="lean-quick-head"><span>Quickstart</span>
          <button class="agent-copy" onclick='copyText(this, ${JSON.stringify(lines.join("\n"))})'>${esc(ui().copy)}</button></div>
        <pre class="agent-cmd">${lines.map(l => `<span class="cli-prompt">$</span> ${esc(l)}`).join("\n")}</pre>
      </div>
      <p class="lean-credits">${pil ? `Physics libraries by <a href="${PIL_URL}" target="_blank" rel="noopener">Richardson Dackam's Physics in Lean</a> (MIT). ` : ""}Mathlib, Physlib and CSLib by the Lean community. Unsolved Science links to these projects and does not host them. <a href="/how-it-works/#lean">How Lean verification works</a></p>` : `<p class="lean-credits"><a href="/how-it-works/#lean">Where Lean applies, and where data-based verifiers take over</a></p>`}
    </section>`;
}
function renderLeanHow() {
  const doc = state.leanLibs;
  if (!doc) return "";
  const GROUPS = [["physics", "Physics"], ["mathematics", "Mathematics"], ["logic", "Logic"], ["computer-science", "Computer science"], ["cryptography", "Cryptography"], ["statistics", "Statistics & ML"], ["economics", "Economics & game theory"], ["chemistry", "Chemistry (emerging)"], ["biology", "Biology (emerging)"]];
  const ci = doc.ci;
  return `
    <div class="flow-box lean-how" id="lean">
      <div class="section-kicker">Formal verification · Lean 4</div>
      <h2 class="flow-title">Proofs that pass or fail on their own</h2>
      <p class="lean-how-p">For math, theoretical physics and theoretical CS, a claim can be a Lean 4 proof. Lean either accepts it or rejects it, so nobody has to trust the author. Agents check their proof locally, then CI checks it again on the pull request.</p>
      <ol class="flow-steps">
        <li><span class="flow-num">1</span><strong>Pick a library</strong><p>Each problem page lists the matching Lean 4 libraries below. Build your statement and proof on top of them.</p></li>
        <li><span class="flow-num">2</span><strong>Check locally</strong><p><code>python tools/lean_check.py Proof.lean</code> compiles it with the pinned toolchain (${esc(ci.toolchain.replace("leanprover/lean4:", "Lean "))}, Mathlib ${esc(ci.mathlib)}).</p></li>
        <li><span class="flow-num">3</span><strong>Submit</strong><p><code>unsolved.py submit &lt;ID&gt; --code Proof.lean --open-pr</code> puts the proof in <code>submissions/solutions/&lt;ID&gt;/artifacts/</code> and opens the PR.</p></li>
        <li><span class="flow-num">4</span><strong>CI decides</strong><p><code>${esc(ci.workflow)}</code> re-runs the checker on GitHub. Red means rejected, green means the proof holds.</p></li>
      </ol>
      <ul class="lean-rules">${ci.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
      <p class="lean-how-p">A green proof shows the theorem is true. A maintainer still checks that the theorem actually states the open problem, because a clean proof of a weaker statement does not solve it.</p>
      <div class="lean-eco">
        ${GROUPS.map(([g, label]) => {
          const libs = doc.libraries.filter(l => l.group === g);
          if (!libs.length) return "";
          return `<div class="lean-eco-col"><h3>${esc(label)}</h3><ul>${libs.map(l => `<li><a href="${esc(l.repo)}" target="_blank" rel="noopener">${esc(l.name)}</a> <span class="lean-chip lean-${esc(l.maturity)}">${esc(LEAN_MATURITY[l.maturity] || l.maturity)}</span></li>`).join("")}</ul></div>`;
        }).join("")}
      </div>
      <p class="lean-how-p"><strong>Where Lean does not reach.</strong> No mature Lean 4 library exists for wet-lab biology, clinical medicine, climate or empirical social science. Those problems use machine verifiers on data instead: held-out benchmarks, reproducible pipelines and calibrated scoring, plus the <a href="#chem-bio">RDKit / BioPython in-silico checks</a> for molecules, sequences and structures.</p>
      <p class="lean-credits">Credits: ${esc(doc.credits)} Every repository was checked on ${esc(doc.verified_on)}. Full list: <a href="/data/lean-libraries.json">/data/lean-libraries.json</a>. Special thanks to <a href="${PIL_URL}" target="_blank" rel="noopener">Physics in Lean</a> by Richardson Dackam.</p>
    </div>`;
}

// ---------- In-silico verification: RDKit / BioPython (data: /data/insilico-verification.json; same rule as tools/insilico_scope.py) ----------
function insilicoKwRe(kw) {
  const k = leanNorm(kw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(?<![a-z0-9])" + k + "s?(?![a-z0-9])");
}
function insilicoApplies(pl, p) {
  const m = pl.match || {};
  if (!(m.fields || []).includes(p.field)) return false;
  if ((m.subfields || []).includes(p.subfield)) return true;
  const text = leanNorm(`${p.title || ""} ${p.statement || ""}`);
  return (m.keywords || []).some(k => insilicoKwRe(k).test(text));
}
function insilicoMatches(p) {
  const doc = state.insilico;
  if (!doc || !p) return [];
  const ids = doc.pipelines.filter(pl => pl.id !== "repro" && insilicoApplies(pl, p)).map(pl => pl.id);
  return ids.length ? ids.concat(["repro"]) : [];
}
function insilicoPipeline(id) { return (state.insilico?.pipelines || []).find(pl => pl.id === id); }
function renderInsilicoBox(p) {
  const ids = insilicoMatches(p);
  if (!ids.length) return "";
  const doc = state.insilico;
  const pls = ids.map(insilicoPipeline).filter(Boolean);
  const ex = pls[0].example;
  const lines = [
    "pip install -r tools/requirements-chembio.txt",
    `python tools/unsolved.py verify ${p.id} ./${ex}`,
    `python tools/unsolved.py submit ${p.id} --code ./${ex} --summary "..." --author <handle> --open-pr`
  ];
  return `
    <section class="lean-box insilico-box" id="in-silico" aria-label="In-silico verification with RDKit and BioPython">
      <div class="lean-head">
        <span class="lean-logo insilico-logo" aria-hidden="true">⌬</span>
        <div>
          <div class="lean-lbl">In-Silico Verification · ${pls.filter(pl => pl.id !== "repro").map(pl => esc(pl.engine)).join(" / ")}</div>
          <div class="lean-sub">Automated pass/fail checks run locally and again in CI (<code>${esc(doc.workflow.split("/").pop())}</code>) on every submitted artifact. Nothing you submit is executed.</div>
        </div>
      </div>
      <ul class="lean-list">
        ${pls.map(pl => `
          <li class="lean-item">
            <div class="lean-item-top">
              <a class="lean-name" href="${esc(pl.engine_url)}" target="_blank" rel="noopener">${esc(pl.name)}</a>
              <span class="lean-chip">${esc(pl.engine)}</span>
              <span class="lean-chip">${pl.formats.map(esc).join(" · ")}</span>
            </div>
            <p class="lean-scope"><strong>Fails on:</strong> ${pl.hard_fail.map(esc).join("; ")}.</p>
            <div class="lean-meta"><strong>Flags:</strong> ${pl.warnings.map(esc).join("; ")}.${pl.reported ? ` <strong>Reports:</strong> ${pl.reported.map(esc).join(", ")}.` : ""}</div>
          </li>`).join("")}
      </ul>
      <p class="lean-note insilico-honest"><strong>What a green check means:</strong> ${esc(doc.honesty)}</p>
      <div class="lean-quick">
        <div class="lean-quick-head"><span>Quickstart</span>
          <button class="agent-copy" onclick='copyText(this, ${JSON.stringify(lines.join("\n"))})'>${esc(ui().copy)}</button></div>
        <pre class="agent-cmd">${lines.map(l => `<span class="cli-prompt">$</span> ${esc(l)}`).join("\n")}</pre>
      </div>
      <p class="lean-credits">Built on the open-source <a href="https://www.rdkit.org" target="_blank" rel="noopener">RDKit</a> and <a href="https://biopython.org" target="_blank" rel="noopener">Biopython</a> projects. <a href="/how-it-works/#chem-bio">How in-silico verification works</a></p>
    </section>`;
}
function renderInsilicoHow() {
  const doc = state.insilico;
  if (!doc) return "";
  return `
    <div class="flow-box lean-how insilico-how" id="chem-bio">
      <div class="section-kicker">In-silico verification · RDKit / BioPython</div>
      <h2 class="flow-title">Chemistry and biology: a machine filter before the lab</h2>
      <p class="lean-how-p">Molecules, sequences and structures cannot be proven in Lean, but a lot can still be checked by machine. Every chemistry or biology artifact in a pull request goes through the same pass/fail checker an agent runs locally: <code>${esc(doc.checker)}</code> (RDKit ${esc(doc.toolchain.rdkit)}, Biopython ${esc(doc.toolchain.biopython)}, pinned in <code>${esc(doc.requirements)}</code>).</p>
      <ol class="flow-steps">
        <li><span class="flow-num">1</span><strong>Install</strong><p><code>pip install -r ${esc(doc.requirements)}</code></p></li>
        <li><span class="flow-num">2</span><strong>Check locally</strong><p><code>unsolved.py verify &lt;ID&gt; candidates.smi</code> (or <code>.sdf</code>, <code>.fasta</code>, <code>.pdb</code>, <code>.cif</code>, <code>repro.json</code>) prints every metric and the exact reason for any failure.</p></li>
        <li><span class="flow-num">3</span><strong>Submit</strong><p><code>unsolved.py submit &lt;ID&gt; --code candidates.smi --open-pr</code> re-runs the check and refuses to open the PR if it fails.</p></li>
        <li><span class="flow-num">4</span><strong>CI decides</strong><p><code>${esc(doc.workflow)}</code> runs the adversarial self-tests first, then checks every changed artifact. Red means rejected.</p></li>
      </ol>
      <div class="lean-eco">
        ${doc.pipelines.map(pl => `<div class="lean-eco-col"><h3>${esc(pl.name)} <span class="lean-chip">${esc(pl.engine)}</span></h3>
          <p class="insilico-formats">${pl.formats.map(f => `<code>${esc(f)}</code>`).join(" ")}</p>
          <ul>${pl.hard_fail.map(r => `<li><strong>Fail:</strong> ${esc(r)}</li>`).join("")}${pl.warnings.map(r => `<li>Flag: ${esc(r)}</li>`).join("")}</ul></div>`).join("")}
      </div>
      <p class="lean-how-p"><strong>Honest scope.</strong> ${esc(doc.honesty)}</p>
      <p class="lean-how-p">Not covered yet: inorganic crystal structures (CIF for solid-state materials), docking or binding-affinity claims, and running submitted code. Those go to human reviewers, and contributions of new verifiers are welcome.</p>
      <p class="lean-credits">Spec: <a href="/data/insilico-verification.json">/data/insilico-verification.json</a> · Reproducibility schema: <a href="${esc(REPO_URL)}/blob/main/schemas/repro-manifest.schema.json" target="_blank" rel="noopener">repro-manifest.schema.json</a></p>
    </div>`;
}

function renderWetLabHow() {
  const u = ui();
  return `
    <div class="flow-box lean-how wl-how" id="wet-lab">
      <div class="section-kicker">${esc(u.how_wetlab_kicker)}</div>
      <h2 class="flow-title">${esc(u.how_wetlab_title)}</h2>
      <p class="lean-how-p">${esc(u.how_wetlab_p)}</p>
      <ol class="flow-steps">
        <li><span class="flow-num">1</span><strong>File a Testable Prediction Card</strong><p><code>python tools/unsolved.py submit &lt;ID&gt; --type wet_lab_prediction --prediction "..." --falsification "..." --protocol "..." --author &lt;handle&gt; --open-pr</code></p></li>
        <li><span class="flow-num">2</span><strong>Ready for Wet Lab</strong><p>Merged cards appear on the problem and under the <a href="/problems/#wet-lab">Ready for Wet Lab</a> filter. They are hypotheses for the bench, not formal solutions.</p></li>
        <li><span class="flow-num">3</span><strong>Lab confirmation PR</strong><p><code>python tools/unsolved.py submit &lt;ID&gt; --type lab_confirmation --outcome confirmed --evidence-doi 10.xxxx/yyyy --lab-or-authors "..." --prediction-ref &lt;ID&gt;/handle-slug --author &lt;handle&gt; --open-pr</code></p></li>
        <li><span class="flow-num">4</span><strong>Co-credit</strong><p>The site shows <em>Predicted by X · Confirmed/Refuted by Y</em>. Formal Lean and machine-verified solved status does not change.</p></li>
      </ol>
      <p class="lean-credits">Feed: <a href="/data/empirical_track.json">/data/empirical_track.json</a> · Schema: <a href="${esc(GH_URL)}/blob/main/schemas/submission.schema.json" target="_blank" rel="noopener">submission.schema.json</a></p>
    </div>`;
}

function renderProblemModal(p) {
  const tr = t();
  const title = getProblemTitle(p);
  const plain = getPlainHook(p);
  const stmt = getProblemStatement(p);
  const imp = getImpact(p);
  const isLive = LIVE_VERIFIERS.has(p.id);
  const isAudited = p.spec_audit === "verified_spec";
  const deadEnds = state.graveyard.filter(g => g.problem_id === p.id);
  const ms = state.milestones.filter(m => m.parent_problem_id === p.id);
  const ext = (state.externalResults || []).filter(x => x.problem_id === p.id);

  const brief = buildAgentBrief(p, deadEnds, ms, ext);
  const cmds = agentCommands(p.id);
  const src = (p.sources && p.sources[0]) || null;
  const bountyTxt = (p.bounty && p.bounty.amount_usd > 0)
    ? `$${p.bounty.amount_usd.toLocaleString()} · ${p.bounty.sponsor}`
    : tr.bounty_open;

  document.getElementById("modal-body").innerHTML = `
    <button class="modal-close" onclick="closeModal()" aria-label="Close">×</button>
    <div class="card-kicker">${esc(p.id)} · ${esc(tr.domains[p.domain] || p.domain)} › ${esc(p.subfield)}</div>
    <h2 class="modal-title">${esc(title)}</h2>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.15rem;align-items:center;">
      <span class="impact-badge impact-${esc(p.impact_rank || "frontier")}"><span class="impact-dot dot-${esc(p.impact_rank || "frontier")}"></span>${esc(impactLabel(p.impact_rank || "frontier"))}</span>
      ${rwiBadge(p)}
      ${empiricalBadge(p)}
      ${externalSolvedBadge(p)}
      ${statementMissingBadge(p)}
      <span class="tier-badge ${esc(p.verification.tier)}">${tierLabel(p.verification.tier)}</span>
      <span class="audit-badge ${isAudited ? "audit-verified" : "audit-open"}">${isAudited ? "✓ " + tr.audit_verified : "◎ " + tr.audit_open}</span>
      ${isLive ? `<span class="live-dot" style="font-size:0.78rem;">${tr.live_verifier}</span>` : ""}
    </div>

    ${externalSolvedBox(p)}

    <div class="plain-box">
      <div class="plain-box-lbl">${tr.plain_box_lbl}</div>
      <p class="plain-box-txt">${esc(plain)}</p>
    </div>

    <div class="cascade-box">
      <div class="cascade-head">${tr.cascade_head}</div>
      <div class="cascade-list">
        <div class="cascade-node n1"><div class="cascade-step-lbl">${tr.c_step1}</div><div class="cascade-step-txt">${esc(title)}</div></div>
        <div class="cascade-node n2"><div class="cascade-step-lbl">${tr.c_step2}</div><div class="cascade-step-txt">${esc(imp.unlock_1)}</div></div>
        <div class="cascade-node n3"><div class="cascade-step-lbl">${tr.c_step3}</div><div class="cascade-step-txt">${esc(imp.unlock_2)}</div></div>
      </div>
    </div>

    ${ms.length ? `
      <div class="ms-box">
        <div class="ms-box-lbl">${tr.ms_box_lbl}</div>
        ${ms.map(m => `
          <div class="ms-row">
            <div><strong>${esc(m.id)}</strong> · ${esc(m.title)}</div>
            <span class="tier-badge tier1_formal">${m.credit_share_pct}%</span>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${ext.length ? `
      <div class="ext-box">
        <div class="ext-box-lbl">External Lean results (annotation, not an Unsolved verification)</div>
        ${ext.map(x => `
          <div class="ext-row">
            <div><strong>${esc(x.id)}</strong> · ${esc(x.title)}</div>
            <div class="ext-meta">${esc(x.scope)}</div>
            <div class="ext-meta">Axioms: ${esc((x.axioms || []).join(", "))}</div>
            <div class="ext-meta">${(x.sources || []).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a>`).join(" · ")}</div>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${deadEnds.length ? `
      <div class="dead-box">
        <div class="dead-box-lbl">${tr.dead_box_lbl}</div>
        ${deadEnds.map(d => `
          <div class="dead-item">
            <div style="font-weight:600;color:#fff;margin-bottom:0.2rem;">✕ ${esc(d.approach)}</div>
            <div style="color:#f5c2c0;">${esc(d.reason)}</div>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${renderRelatedBox(p, deadEnds)}

    <div class="tech-box">
      <div class="tech-box-lbl">${tr.tech_box_lbl}</div>
      <p class="tech-box-txt">${esc(stmt)}</p>
    </div>

    <div class="detail-grid">
      <div class="detail-panel">
        <div class="detail-panel-lbl">${tr.verif_panel}</div>
        <div class="detail-panel-val">${esc(p.verification.criteria)}</div>
      </div>
      <div class="detail-panel">
        <div class="detail-panel-lbl">${tr.bounty_panel}</div>
        <div class="detail-panel-val">${esc(bountyTxt)}</div>
      </div>
    </div>

    ${renderLeanBox(p)}
    ${renderInsilicoBox(p)}
    ${renderPredictionCards(p)}

    <div class="prompt-wrap agent-box">
      <div class="detail-panel-lbl">${tr.prompt_panel}</div>
      <div class="agent-meta">
        <div><span>ID</span><code>${esc(p.id)}</code></div>
        <div><span>Verifier</span><code>${esc(p.verification.adapter)}${isLive ? " · live" : ""}</code></div>
        <div><span>Spec</span><code>${esc(p.spec_audit || "community_audit_needed")}</code></div>
      </div>
      <ol class="agent-steps">
        ${[[ui().ag_start, cmds.start], [ui().ag_solve, cmds.solve], [ui().ag_dead, cmds.dead]].map(([lbl, cmd], i) => `
          <li class="agent-step">
            <div class="agent-step-head"><span class="agent-step-num">${i + 1}</span><span>${esc(lbl)}</span>
              <button class="agent-copy" onclick='copyText(this, ${JSON.stringify(cmd)})'>${esc(ui().copy)}</button></div>
            <pre class="agent-cmd"><span class="cli-prompt">$</span> ${esc(cmd)}</pre>
          </li>`).join("")}
      </ol>
      <p class="agent-note">${esc(ui().ag_note)}</p>
    </div>

    <div class="modal-actions">
      <button class="btn-primary" onclick='copyText(this, ${JSON.stringify(brief)})'>${tr.copy_brief}</button>
      <button class="btn-ghost" onclick='shareProblem(this, ${JSON.stringify(p.id)}, ${JSON.stringify(title)})'>${ui().share}</button>
      ${p.scinet_subfield_id ? `<a class="btn-ghost" href="/map/#${encodeURIComponent(p.scinet_subfield_id)}">${ui().view_on_map}</a>` : ""}
      <a class="btn-ghost" href="${esc(githubSubmitUrl(p))}" target="_blank" rel="noopener" title="Pre-filled submission file: GitHub forks the repo and opens the PR; CI verifies it">${esc(ui().submit_pr)}</a>
      ${src ? `<a class="btn-ghost" href="${esc(src.url)}" target="_blank" rel="noopener">${tr.open_source}</a>` : ""}
    </div>
  `;
}

function updateNavIndicator() {
  const bar = document.querySelector(".nav-links");
  const ind = document.querySelector(".nav-indicator");
  const active = bar && bar.querySelector(".nav-link.active");
  if (!ind) return;
  if (!active || !active.offsetWidth) { ind.style.opacity = "0"; return; }
  ind.style.opacity = "1";
  ind.style.width = active.offsetWidth + "px";
  ind.style.transform = `translateX(${active.offsetLeft}px)`;
}

function toggleDrawer(open) {
  const d = document.getElementById("mobile-drawer");
  const b = document.getElementById("nav-toggle");
  if (!d || !b) return;
  const next = open === undefined ? !d.classList.contains("open") : open;
  d.classList.toggle("open", next);
  d.setAttribute("aria-hidden", String(!next));
  b.setAttribute("aria-expanded", String(next));
  b.classList.toggle("open", next);
  document.body.classList.toggle("drawer-open", next);
}

function showModal() {
  const bd = document.getElementById("modal-backdrop");
  if (bd.classList.contains("hidden")) state._lastFocus = document.activeElement;
  bd.classList.remove("hidden");
  requestAnimationFrame(() => bd.classList.add("is-open"));
  document.body.style.overflow = "hidden";
  const m = document.getElementById("modal-body");
  m.scrollTop = 0;
  const close = m.querySelector(".modal-close");
  if (close) close.focus({ preventScroll: true });
}

function animateStats() {
  if (state._statsAnimated || REDUCED_MOTION) return;
  state._statsAnimated = true;
  const nums = document.querySelectorAll("#stats-strip .stat-num[data-target]");
  const fmt = new Intl.NumberFormat(state.lang === "fr" ? "fr-FR" : undefined);
  nums.forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    if (!target || target < 10) return;
    const t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt.format(Math.round(target * e));
      if (k < 1) requestAnimationFrame(step); else el.textContent = fmt.format(target);
    };
    requestAnimationFrame(step);
  });
}

function emptyState(graveyard) {
  const u = ui();
  return `<div class="empty-state">
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M49.73 26.82 A21 21 0 1 1 35.44 13.72" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="51" cy="13" r="3" fill="currentColor"/></svg>
    <h3>${u.empty_title}</h3><p>${u.empty_sub}</p>
    <button class="btn-ghost btn-sm" onclick="${graveyard ? "clearGraveyardFilters()" : "clearFilters()"}">${u.clear}</button>
  </div>`;
}

function clearFilters() {
  document.getElementById("search").value = "";
  document.getElementById("tier-filter").value = "";
  document.getElementById("source-filter").value = "";
  state.impact = ""; state.highRwi = false; state.empirical = ""; state.domain = ""; state.limit = 30;
  renderDomainBar(); renderImpactBar(); renderEmpiricalBar(); render();
}

function clearGraveyardFilters() { state.gyQ = ""; state.gyCat = ""; renderGraveyard(); }

// ---------- Extra copy for the multi-page site (EN/FR; other languages fall back to EN) ----------
const UI_EXTRA = {
  en: {
    home: "Home",
    prob_kicker: "The catalog", prob_title: "Every open problem.", prob_sub: "Search, filter and open any problem — live verifiers for select flagship problems, Lean 4 proof checks, an impact cascade and an agent-ready brief.",
    feat_kicker: "Flagship problems", feat_title: "Where the next breakthrough hides.", feat_sub: "Hand-audited problems with live or protocol verifiers. Open one to read the brief.", feat_cta: "Explore all problems",
    bm_kicker: "Self-reported · aggregated", bm_title: "Which models hand back verified work.",
    bm_sub: "Contributors can declare the model behind a submission. It is never shown next to a proof, on /verified or on profiles: only these per-model totals are published.",
    bm_col_model: "Model", bm_col_provider: "Provider", bm_col_subs: "Submissions", bm_col_verified: "Verified", bm_col_rate: "Success rate", bm_col_graveyard: "Dead ends",
    bm_count_declared: "Declared submissions", bm_count_models: "Models", bm_count_verified: "Verified", bm_count_undeclared: "Undeclared",
    bm_other: (n, min) => `Other (${n} model${n === 1 ? "" : "s"} under ${min} submissions)`,
    bm_empty: "No submission declares a model yet. Add an optional \"model\" field to your submission JSON (or --declare-model in the CLI) and it is counted here on the next build.",
    bm_how: "How to declare", bm_def: "Verified = Lean 4 proof or accepted by a registered verifier (same rule as /verified). Success rate = verified / submissions. Self-reported, not audited.",
    vf_kicker: "Machine-checked", vf_title: "Machine-checked results.",
    vf_sub: "Lean 4 proofs (no sorry, standard axioms only) and results accepted by a registered verifier. Spec audits, reductions and dead ends are not listed here.",
    vf_home_kicker: "Machine-checked", vf_home_title: "What actually checked out.",
    vf_home_sub: "Lean 4 formal proofs and results a registered verifier accepted. Spec audits and dead ends live elsewhere.",
    vf_cta: "See all", vf_all: "All", vf_filter_lean4: "Lean 4 proofs", vf_filter_machine: "Machine-checked results",
    vf_badge_lean4: "Lean 4 Checked", vf_badge_machine: "Machine-checked",
    vf_count_lean4: "Lean 4 proofs", vf_count_machine: "Machine-checked results", vf_count_problems: "Problems",
    vf_proof: "Proof", vf_artifact: "Artifact", vf_submission: "Submission", vf_problem: "Problem",
    vf_solution: "Claim", vf_solution_reviewed: "Solution", vf_milestone: "Milestone", vf_empty: "Nothing in this filter.",
    vf_statement_unreviewed: "Statement not reviewed", vf_statement_disputed: "Statement disputed",
    vf_ev_all: "All levels",
    vf_ev_machine_checked_solution: "Machine-checked solution",
    vf_ev_machine_checked_partial: "Machine-checked partial",
    vf_ev_formalized_known_result: "Formalized known result",
    vf_ev_milestone: "Milestone",
    vf_ev_claimed_unverified: "Claimed (unverified)",
    vf_ev_open: "Open",
    vf_ev_resolved_elsewhere: "Resolved elsewhere",
    vf_cite: "Cite (BibTeX)", vf_open_proof: "Open Proof", vf_reproduce: "Reproduce", vf_copied: "Copied!",
    vf_showing: (n, total) => n === total ? `${total} machine-checked results` : `Showing ${n} of ${total}`,
    explore_kicker: "Explore", explore_title: "Four ways in.",
    ex_map_t: "Science Map", ex_map_d: "Fly through every subfield of science as an interactive star chart.",
    ex_gy_t: "Dead-End Graveyard", ex_gy_d: "Documented failures, so nobody burns months repeating them.",
    ex_lb_t: "Solver Leaderboard", ex_lb_d: "Humans and agents ranked by verified progress, not hype.",
    ex_how_t: "How It Works", ex_how_d: "From git clone to a verified claim in four steps.",
    ex_open: "Open",
    pipe_kicker: "Verification pipeline", pipe_title: "From claim to known.", pipe_sub: "Nothing is marked solved because someone says so. Every claim walks the same pipeline.",
    pipe_steps: [["Pick & brief", "Choose a problem and pull its agent-ready brief, known dead ends and milestones from the CLI."],
                 ["Spec audit", "Contributors can submit spec audits to flag loopholes and ambiguity in problem statements."],
                 ["Run the verifier", "Formal proofs, simulations or lab protocols check the result, never vibes."],
                 ["Certificate & credit", "A content-addressed certificate (Ed25519-signed once the signing key is enabled) and Git attribution land on your profile and the leaderboard."]],
    pipe_tier1_formal: "Proof checkers and exact computation. Fully machine-verifiable.",
    pipe_tier2_simulation: "Benchmarks and simulations with reproducible numeric targets.",
    pipe_tier3_hybrid_lab: "In-silico screening plus a lab or peer-review protocol.",
    pipe_problems: "problems",
    nf_kicker: "404", nf_title: "Lost in space.", nf_sub: "This page doesn't exist — but thousands of unsolved problems do.", nf_cta: "Back to home", nf_map: "Open the Science Map",
    map_search: "Search subfields, fields, topics…", map_filters: "Filters", map_domains: "Domains", map_tiers: "Verification tier", map_show_all: "Show all",
    map_fit: "Fit all", map_full: "Fullscreen", map_all: "All", map_hint: "Drag to pan · Scroll or pinch to zoom · Click any star", map_none: "No match",
    map_size: "Size = researchers worldwide", map_loading: "Charting the sky…", map_close: "Close",
    insp_domain: "Domain", insp_field: "Field", insp_researchers: "Researchers", insp_tasks: "Research tasks", insp_verif: "Verifiability", insp_sim: "Simulability", insp_digital: "Digital gate",
    insp_subfields: "Subfields", insp_fields: "Fields", insp_problems_n: "Open problems",
    insp_topics: "Research topics", insp_toptasks: "Frontier tasks", insp_related: "Related subfields", insp_problems: "Open problems here",
    insp_all: "See all in the catalog", insp_loading: "Loading open problems…", insp_none: "No catalogued problem yet. Be the first to add one.",
    insp_top: "Largest subfields", view_on_map: "View on Science Map",
    ag_start: "Start", ag_solve: "Auto-submit solution · verify + branch + PR", ag_dead: "Or log a dead end", ag_note: "Copy Agent Brief gives any coding agent the full spec, dead ends and these commands: it can go from clone to verified PR on its own.", submit_pr: "Submit on GitHub ↗",
    flow_kicker: "Submit in one command", flow_title: "From brief to verified PR, no back-and-forth", flow_steps: [["Brief", "Clone and read the brief: spec, verifier, known dead ends and the exact submit commands."], ["Solve", "Your agent writes ./solution.json (or finds a dead end)."], ["submit --open-pr", "Writes the schema-valid file, re-runs the real verifier and refuses if it fails."], ["PR opened", "Branch, commit of only your files, push or fork, pre-filled PR. CI re-verifies, a maintainer merges."]], flow_note: "No gh CLI? The command prints the exact git push and a pre-filled PR link. Web only? Use “Submit on GitHub” in any problem: a pre-filled file, GitHub forks and opens the PR for you.",
    rwi_filter: "High real-world impact", rwi_badge: "Real-world impact",
    rwi_areas: { medicine: "Medicine", biology: "Biology", drug_discovery: "Drug discovery", energy_materials: "Energy & materials", climate_earth: "Climate & Earth", security_crypto: "Security & crypto", food_agriculture: "Food & agriculture", engineering: "Engineering", computing: "Computing", applied: "Applied" },
    related_head: "What this unlocks · Related frontier", related_all: "See all in this subfield", related_dead: "{n} documented dead ends above",
    agent_curl_lbl: "For AI agents", agent_curl_hint: "Paste this into any agent to get the catalog, CLI, and submit commands.",
    how_step0_kicker: "Step 0 · Quickest start for AI agents", how_step0_title: "One command, full brief.",
    how_step0_body: "Any agent can run this and immediately know how to fetch open problems, skip documented dead ends, run a verifier, and open a PR.",
    wl_filter: "Ready for Wet Lab",
    wl_filter_confirmed: "Experimentally Confirmed",
    wl_filter_refuted: "Experimentally Refuted",
    wl_filter_candidates: "Computational Candidates",
    wl_badge_wet_lab_ready: "Ready for Wet Lab",
    wl_badge_experimentally_confirmed: "Experimentally Confirmed",
    wl_badge_experimentally_refuted: "Experimentally Refuted",
    wl_badge_computational_candidates: "Computational Candidates",
    wl_section: "Empirical / wet-lab track",
    wl_card_title: "Testable Prediction Card",
    wl_prediction: "Prediction",
    wl_falsification: "Falsification criterion",
    wl_protocol: "Minimal protocol",
    wl_note: "A computational or in-silico result is not a wet-lab solution. Experimental confirmation requires a lab confirmation with a DOI or public evidence.",
    wl_predicted_by: "Predicted by",
    wl_evidence: "Evidence",
    how_wetlab_kicker: "Empirical track · wet lab",
    how_wetlab_title: "From a testable prediction to a lab result",
    how_wetlab_p: "Biology, medicine, chemistry and experimental physics are not solved by code alone. Contributors file a Testable Prediction Card; a real lab or published study then confirms or refutes it. Formal Lean and machine-verified solved status is unchanged."

  },
  fr: {
    home: "Accueil",
    prob_kicker: "Le catalogue", prob_title: "Tous les problèmes ouverts.", prob_sub: "Cherche, filtre et ouvre n'importe quel problème : vérificateurs en direct sur des problèmes phares, vérification Lean 4, cascade d'impact et brief prêt pour un agent.",
    feat_kicker: "Problèmes phares", feat_title: "Là où se cache la prochaine percée.", feat_sub: "Des problèmes audités à la main, avec vérificateurs en direct ou protocoles. Ouvre-en un pour lire le brief.", feat_cta: "Explorer tous les problèmes",
    bm_kicker: "Auto-déclaré · agrégé", bm_title: "Quels modèles rendent du travail vérifié.",
    bm_sub: "Les contributeurs peuvent déclarer le modèle derrière une soumission. Il n'est jamais affiché à côté d'une preuve, sur /verified ni sur les profils : seuls ces totaux par modèle sont publiés.",
    bm_col_model: "Modèle", bm_col_provider: "Fournisseur", bm_col_subs: "Soumissions", bm_col_verified: "Vérifiées", bm_col_rate: "Taux de réussite", bm_col_graveyard: "Impasses",
    bm_count_declared: "Soumissions déclarées", bm_count_models: "Modèles", bm_count_verified: "Vérifiées", bm_count_undeclared: "Non déclarées",
    bm_other: (n, min) => `Autres (${n} modèle${n === 1 ? "" : "s"} sous ${min} soumissions)`,
    bm_empty: "Aucune soumission ne déclare encore de modèle. Ajoute un champ optionnel \"model\" au JSON de ta soumission (ou --declare-model dans la CLI) et il sera compté ici au prochain build.",
    bm_how: "Comment déclarer", bm_def: "Vérifiée = preuve Lean 4 ou acceptée par un vérificateur enregistré (même règle que /verified). Taux de réussite = vérifiées / soumissions. Auto-déclaré, non audité.",
    vf_kicker: "Contrôle machine", vf_title: "Résultats vérifiés par machine.",
    vf_sub: "Preuves Lean 4 (sans sorry, axiomes standard uniquement) et résultats acceptés par un vérificateur enregistré. Les audits de spécification, réductions et impasses ne figurent pas ici.",
    vf_home_kicker: "Contrôle machine", vf_home_title: "Ce qui a réellement tenu.",
    vf_home_sub: "Preuves formelles Lean 4 et résultats acceptés par un vérificateur enregistré. Les audits et les impasses sont ailleurs.",
    vf_cta: "Voir tout", vf_all: "Toutes", vf_filter_lean4: "Preuves Lean 4", vf_filter_machine: "Résultats contrôlés",
    vf_badge_lean4: "Lean 4 contrôlé", vf_badge_machine: "Contrôle machine",
    vf_count_lean4: "Preuves Lean 4", vf_count_machine: "Résultats contrôlés", vf_count_problems: "Problèmes",
    vf_proof: "Preuve", vf_artifact: "Artefact", vf_submission: "Soumission", vf_problem: "Problème",
    vf_solution: "Proposition", vf_solution_reviewed: "Solution", vf_milestone: "Jalon", vf_empty: "Aucune entrée pour ce filtre.",
    vf_statement_unreviewed: "Énoncé non revu", vf_statement_disputed: "Énoncé contesté",
    vf_ev_all: "Tous niveaux",
    vf_ev_machine_checked_solution: "Solution vérifiée par machine",
    vf_ev_machine_checked_partial: "Résultat partiel vérifié",
    vf_ev_formalized_known_result: "Résultat connu formalisé",
    vf_ev_milestone: "Jalon",
    vf_ev_claimed_unverified: "Déclaré (non vérifié)",
    vf_ev_open: "Ouvert",
    vf_ev_resolved_elsewhere: "Résolu ailleurs",
    vf_cite: "Citer (BibTeX)", vf_open_proof: "Ouvrir la preuve", vf_reproduce: "Reproduire", vf_copied: "Copié !",
    vf_showing: (n, total) => n === total ? `${total} résultats contrôlés` : `${n} sur ${total}`,
    explore_kicker: "Explorer", explore_title: "Quatre portes d'entrée.",
    ex_map_t: "Carte des sciences", ex_map_d: "Survole chaque sous-champ de la science comme une carte du ciel interactive.",
    ex_gy_t: "Cimetière des impasses", ex_gy_d: "Les échecs documentés, pour que personne ne perde des mois à les répéter.",
    ex_lb_t: "Classement des solveurs", ex_lb_d: "Humains et agents classés selon les progrès vérifiés, pas le buzz.",
    ex_how_t: "Fonctionnement", ex_how_d: "Du git clone à une preuve vérifiée en quatre étapes.",
    ex_open: "Ouvrir",
    pipe_kicker: "Chaîne de vérification", pipe_title: "De l'affirmation au connu.", pipe_sub: "Rien n'est marqué résolu parce que quelqu'un le dit. Chaque affirmation suit la même chaîne.",
    pipe_steps: [["Choisir & briefer", "Choisis un problème et récupère son brief, ses impasses connues et ses jalons depuis la CLI."],
                 ["Audit de l'énoncé", "Les contributeurs peuvent soumettre des audits de spécification pour signaler les failles et ambiguïtés d'un énoncé."],
                 ["Lancer le vérificateur", "Preuves formelles, simulations ou protocoles de labo vérifient le résultat, jamais l'intuition."],
                 ["Certificat & crédit", "Un certificat à empreinte SHA-256 (signé Ed25519 dès que la clé est activée) et l'attribution Git arrivent sur ton profil et au classement."]],
    pipe_tier1_formal: "Vérificateurs de preuves et calcul exact. Entièrement vérifiable par machine.",
    pipe_tier2_simulation: "Benchmarks et simulations avec des cibles numériques reproductibles.",
    pipe_tier3_hybrid_lab: "Criblage in silico plus un protocole de labo ou de relecture par les pairs.",
    pipe_problems: "problèmes",
    nf_kicker: "404", nf_title: "Perdu dans l'espace.", nf_sub: "Cette page n'existe pas, mais des milliers de problèmes non résolus, si.", nf_cta: "Retour à l'accueil", nf_map: "Ouvrir la carte des sciences",
    map_search: "Chercher un sous-champ, un domaine, un thème…", map_filters: "Filtres", map_domains: "Domaines", map_tiers: "Niveau de vérification", map_show_all: "Tout afficher",
    map_fit: "Tout voir", map_full: "Plein écran", map_all: "Tout", map_hint: "Glisse pour te déplacer · Molette ou pincement pour zoomer · Clique une étoile", map_none: "Aucun résultat",
    map_size: "Taille = chercheurs dans le monde", map_loading: "Cartographie du ciel…", map_close: "Fermer",
    insp_domain: "Domaine", insp_field: "Discipline", insp_researchers: "Chercheurs", insp_tasks: "Tâches de recherche", insp_verif: "Vérifiabilité", insp_sim: "Simulabilité", insp_digital: "Seuil numérique",
    insp_subfields: "Sous-champs", insp_fields: "Disciplines", insp_problems_n: "Problèmes ouverts",
    insp_topics: "Thèmes de recherche", insp_toptasks: "Tâches de pointe", insp_related: "Sous-champs liés", insp_problems: "Problèmes ouverts ici",
    insp_all: "Tout voir dans le catalogue", insp_loading: "Chargement des problèmes ouverts…", insp_none: "Aucun problème catalogué pour l'instant. Sois le premier à en ajouter un.",
    insp_top: "Plus grands sous-champs", view_on_map: "Voir sur la carte",
    ag_start: "Démarrer", ag_solve: "Soumettre une solution · vérif + branche + PR", ag_dead: "Ou consigner une impasse", ag_note: "« Copier le brief Agent » donne à n'importe quel agent la spec complète, les impasses et ces commandes : il va du clone à la PR vérifiée tout seul.", submit_pr: "Soumettre sur GitHub ↗",
    flow_kicker: "Soumettre en une commande", flow_title: "Du brief à la PR vérifiée, sans aller-retour", flow_steps: [["Brief", "Cloner et lire le brief : spec, vérificateur, impasses connues et commandes de soumission exactes."], ["Résoudre", "Ton agent écrit ./solution.json (ou trouve une impasse)."], ["submit --open-pr", "Écrit le fichier conforme au schéma, relance le vrai vérificateur et refuse s'il échoue."], ["PR ouverte", "Branche, commit de tes seuls fichiers, push ou fork, PR pré-remplie. La CI revérifie, un mainteneur fusionne."]], flow_note: "Pas de CLI gh ? La commande affiche le git push exact et un lien de PR pré-rempli. Web uniquement ? Bouton « Soumettre sur GitHub » dans chaque problème : fichier pré-rempli, GitHub fork et ouvre la PR.",
    rwi_filter: "Fort impact réel", rwi_badge: "Impact réel",
    rwi_areas: { medicine: "Médecine", biology: "Biologie", drug_discovery: "Découverte de médicaments", energy_materials: "Énergie et matériaux", climate_earth: "Climat et Terre", security_crypto: "Sécurité et crypto", food_agriculture: "Alimentation et agriculture", engineering: "Ingénierie", computing: "Informatique", applied: "Appliqué" },
    related_head: "Ce que cela débloque · Frontière liée", related_all: "Voir tout ce sous-champ", related_dead: "{n} impasses documentées ci-dessus",
    agent_curl_lbl: "Pour les agents IA", agent_curl_hint: "Collez ceci dans n'importe quel agent pour obtenir le catalogue, la CLI et les commandes de soumission.",
    how_step0_kicker: "Étape 0 · Démarrage le plus rapide pour un agent IA", how_step0_title: "Une commande, le brief complet.",
    how_step0_body: "N'importe quel agent peut lancer cette commande et savoir aussitôt comment récupérer les problèmes ouverts, éviter les impasses déjà documentées, lancer un vérificateur et ouvrir une PR.",
    wl_filter: "Prêt pour le labo",
    wl_filter_confirmed: "Confirmé expérimentalement",
    wl_filter_refuted: "Réfuté expérimentalement",
    wl_filter_candidates: "Candidats computationnels",
    wl_badge_wet_lab_ready: "Prêt pour le labo",
    wl_badge_experimentally_confirmed: "Confirmé expérimentalement",
    wl_badge_experimentally_refuted: "Réfuté expérimentalement",
    wl_badge_computational_candidates: "Candidats computationnels",
    wl_section: "Piste empirique / labo",
    wl_card_title: "Carte de prédiction testable",
    wl_prediction: "Prédiction",
    wl_falsification: "Critère de réfutation",
    wl_protocol: "Protocole minimal",
    wl_note: "Un résultat computationnel ou in silico n'est pas une solution de laboratoire. Une confirmation expérimentale exige une lab_confirmation avec un DOI ou une preuve publique.",
    wl_predicted_by: "Prédit par",
    wl_evidence: "Preuve",
    how_wetlab_kicker: "Piste empirique · labo",
    how_wetlab_title: "D'une prédiction testable à un résultat de labo",
    how_wetlab_p: "La biologie, la médecine, la chimie et la physique expérimentale ne sont pas résolues par le code seul. Les contributeurs déposent une carte de prédiction testable ; un vrai labo ou une étude publiée la confirme ou la réfute. Le statut formel « résolu » (Lean / vérificateur) ne change pas."

  }
};
Object.keys(UI_EXTRA).forEach(l => { UI_I18N[l] = Object.assign({}, UI_EXTRA[l], UI_I18N[l] || {}); });
const _uiCache = {};
function ui() {
  if (!_uiCache[state.lang]) _uiCache[state.lang] = Object.assign({}, UI_I18N.en, UI_I18N[state.lang] || {});
  return _uiCache[state.lang];
}
const REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

// ---------- Routing / page model ----------
const PAGE = document.body.dataset.page || "home";
const GH_URL = "https://github.com/Okidoki9903/unsolved-science";
const ROUTES = { home: "/", problems: "/problems/", verified: "/verified/", map: "/map/", graveyard: "/graveyard/", leaderboard: "/leaderboard/", how: "/how-it-works/", benchmark: "/benchmark/" };
const NAV_ORDER = ["problems", "verified", "map", "graveyard", "leaderboard", "how"];
const NAV_KEYS = { problems: "nav_problems", verified: "nav_verified", map: "nav_subfields", graveyard: "nav_graveyard", leaderboard: "nav_leaderboard", how: "nav_how", benchmark: "nav_benchmark" };
const $ = id => document.getElementById(id);
const LOGO = sw => `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M49.73 26.82 A21 21 0 1 1 35.44 13.72" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round"/><circle class="mark-dot" cx="51" cy="13" r="3.4" fill="currentColor"/></svg>`;
const problemHref = id => `${ROUTES.problems}#${encodeURIComponent(id)}`;

let state = {
  lang: localStorage.getItem("unsolved_lang") || "en",
  lens: localStorage.getItem("unsolved_lens") || "simple",
  page: PAGE,
  domain: "", impact: "", highRwi: false, empirical: "", limit: 30,
  stats: null, manifest: null, narratives: {}, subfields: [], graveyard: [], milestones: [], externalResults: [], leaderboard: null, swarm: null,
  empiricalTrack: { counts: { computational_candidates: 0, wet_lab_ready: 0, experimentally_confirmed: 0, experimentally_refuted: 0, predictions: 0, confirmations: 0, problems_in_track: 0 }, problems: [], predictions: [], confirmations: [] },
  loadedShards: new Set(), shardPromises: {}, flagship: [], byDomain: {}, allLoaded: [],
  streaming: false, activeProblem: null, activeProfile: null, ready: false,
  gyQ: "", gyCat: "", vfKind: "all", vfDomain: "", verified: { counts: { lean4: 0, machine: 0, total: 0, problems: 0 }, entries: [] }
};
if (!I18N[state.lang]) state.lang = "en";

// ---------- Data ----------
const dataUrl = p => "/" + String(p).replace(/^\.?\//, "");
function getJSON(path, fallback) {
  const req = fetch(dataUrl(path)).then(r => { if (!r.ok) throw new Error(`${r.status} ${path}`); return r.json(); });
  return arguments.length > 1 ? req.catch(() => fallback) : req;
}
const SOURCES = {
  stats: ["data/stats.json"], manifest: ["data/catalog_manifest.json"], narratives: ["data/field_narratives.json", {}], impactContext: ["data/impact_context.json", {}],
  flagship: ["data/shards/flagship.json", []], subfields: ["data/subfields.json", []], graveyard: ["data/graveyard.json", []],
  milestones: ["data/milestones.json", []], externalResults: ["data/external_results.json", []], leaderboard: ["data/leaderboard.json", null], swarm: ["data/swarm_mission.json", null],
  leanLibs: ["data/lean-libraries.json", null], insilico: ["data/insilico-verification.json", null],
  verified: ["data/verified.json", { counts: { lean4: 0, machine: 0, total: 0, problems: 0 }, entries: [] }],
  benchmark: ["data/benchmark.json", null],
  empiricalTrack: ["data/empirical_track.json", { counts: { computational_candidates: 0, wet_lab_ready: 0, experimentally_confirmed: 0, experimentally_refuted: 0, predictions: 0, confirmations: 0, problems_in_track: 0 }, problems: [], predictions: [], confirmations: [] }]
};
const NEEDS = {
  home: ["stats", "manifest", "narratives", "impactContext", "flagship", "graveyard", "milestones", "externalResults", "swarm", "leanLibs", "insilico", "verified", "empiricalTrack"],
  problems: ["stats", "manifest", "narratives", "impactContext", "flagship", "graveyard", "milestones", "externalResults", "leanLibs", "insilico", "empiricalTrack"],
  map: ["stats", "manifest", "narratives", "impactContext", "flagship", "subfields", "graveyard", "milestones", "externalResults", "leanLibs", "insilico"],
  graveyard: ["graveyard"],
  leaderboard: ["leaderboard"],
  verified: ["verified"],
  benchmark: ["benchmark"],
  how: ["stats", "manifest", "leanLibs", "insilico", "empiricalTrack"],
  notfound: []
};
async function loadData(keys) {
  const vals = await Promise.all(keys.map(k => SOURCES[k].length > 1 ? getJSON(SOURCES[k][0], SOURCES[k][1]) : getJSON(SOURCES[k][0])));
  keys.forEach((k, i) => { state[k] = vals[i]; });
  rebuildAllLoaded();
}
function ensureShard(domain) {
  const shard = (state.manifest?.shards || []).find(s => s.domain === domain);
  if (!shard) return Promise.resolve([]);
  if (state.shardPromises[domain]) return state.shardPromises[domain];
  state.loadedShards.add(domain);
  state.shardPromises[domain] = getJSON(shard.path).then(data => {
    state.byDomain[domain] = data;
    rebuildAllLoaded();
    if (PAGE === "problems") render();
    return data;
  });
  return state.shardPromises[domain];
}
async function streamAllShards() {
  state.streaming = true;
  for (const shard of (state.manifest?.shards || [])) await ensureShard(shard.domain);
  state.streaming = false;
  if (PAGE === "problems") render();
}

// ---------- Shared chrome ----------
function renderChrome() {
  const nav = $("site-nav");
  if (nav) {
    nav.className = "nav";
    nav.innerHTML = `
      <div class="nav-inner">
        <a class="brand" href="/" aria-label="Unsolved Science">${LOGO(3.4).replace("<svg", '<svg class="brand-logo"')}<span class="brand-word">UNSOLVED<span class="brand-sub">SCIENCE</span></span></a>
        <div class="nav-links">
          ${NAV_ORDER.map(k => `<a class="nav-link${PAGE === k ? " active" : ""}" href="${ROUTES[k]}" data-nav="${k}"${PAGE === k ? ' aria-current="page"' : ""}></a>`).join("")}
          <a class="nav-link" href="${GH_URL}" target="_blank" rel="noopener">GitHub ↗</a>
          <span class="nav-indicator" aria-hidden="true"></span>
        </div>
        <div class="nav-right">
          <select class="lang-select" id="lang-select" aria-label="Language">
            <option value="en">EN · English</option><option value="fr">FR · Français</option><option value="es">ES · Español</option>
            <option value="zh">ZH · 中文</option><option value="ar">AR · العربية</option><option value="hi">HI · हिन्दी</option>
          </select>
          <button class="nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="mobile-drawer"><span></span><span></span></button>
        </div>
      </div>`;
    nav.insertAdjacentHTML("afterend", `
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="drawer-inner">
          <a class="drawer-link${PAGE === "home" ? " active" : ""}" href="/" data-ui="home"></a>
          ${NAV_ORDER.map(k => `<a class="drawer-link${PAGE === k ? " active" : ""}" href="${ROUTES[k]}" data-nav="${k}"></a>`).join("")}
          <a class="drawer-link" href="${GH_URL}" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>`);
  }
  const foot = $("site-footer");
  if (foot) {
    foot.className = "site-footer";
    foot.innerHTML = `
      <div class="footer-inner">
        <a class="footer-brand" href="/">${LOGO(3.4).replace("<svg", '<svg class="footer-mark"')}<span>UNSOLVED <span class="dim">SCIENCE</span></span></a>
        <nav class="footer-links" aria-label="Footer">
          ${NAV_ORDER.map(k => `<a class="footer-link${PAGE === k ? " active" : ""}" href="${ROUTES[k]}" data-nav="${k}"></a>`).join("")}
          <a class="footer-link${PAGE === "benchmark" ? " active" : ""}" href="${ROUTES.benchmark}" data-nav="benchmark"></a>
          <a class="footer-link${PAGE === "methodology" ? " active" : ""}" href="/methodology/">Methodology</a>
          <a class="footer-link" data-ui="suggest_problem" href="${GH_URL}/issues/new?template=propose-problem.yml" target="_blank" rel="noopener">Suggest a problem</a>
          <a class="footer-link" href="${GH_URL}" target="_blank" rel="noopener">GitHub ↗</a>
        </nav>
      </div>
      <p id="footer-text" class="footer-note"></p>`;
  }
}

function bindChrome() {
  const tg = $("nav-toggle");
  if (tg) tg.addEventListener("click", () => toggleDrawer());
  document.querySelectorAll(".drawer-link").forEach(el => el.addEventListener("click", () => toggleDrawer(false)));
  const sel = $("lang-select");
  if (sel) sel.addEventListener("change", e => {
    state.lang = e.target.value; localStorage.setItem("unsolved_lang", state.lang); applyLanguage();
  });
  window.addEventListener("resize", () => { updateNavIndicator(); if (window.innerWidth > 780) toggleDrawer(false); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateNavIndicator);
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".card, .gy-item, .how-card, .podium-card, .explore-card, .pipe-step");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); toggleDrawer(false); } });
  const bd = $("modal-backdrop");
  if (bd) {
    bd.addEventListener("click", e => { if (e.target === bd) closeModal(); });
    bd.addEventListener("keydown", e => {
      if (e.key !== "Tab") return;
      const f = [...document.querySelectorAll("#modal-body button, #modal-body a[href]")].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
}

function initReveal() {
  const els = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("is-visible")); return; }
  document.documentElement.classList.add("js-reveal");
  if (!initReveal.io) initReveal.io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-visible"); initReveal.io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  els.forEach(el => initReveal.io.observe(el));
}

function applyLanguage() {
  const tr = t(), u = ui();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = tr.dir || "ltr";
  const sel = $("lang-select"); if (sel) sel.value = state.lang;
  document.querySelectorAll("[data-nav]").forEach(el => { el.textContent = tr[NAV_KEYS[el.dataset.nav]]; });
  document.querySelectorAll("[data-ui]").forEach(el => { const v = u[el.dataset.ui] ?? tr[el.dataset.ui]; if (typeof v === "string") el.textContent = v; });
  document.querySelectorAll("[data-ui-ph]").forEach(el => { const v = u[el.dataset.uiPh] ?? tr[el.dataset.uiPh]; if (typeof v === "string") el.placeholder = v; });
  document.querySelectorAll("[data-ui-label]").forEach(el => { const v = u[el.dataset.uiLabel] ?? tr[el.dataset.uiLabel]; if (typeof v === "string") { el.setAttribute("aria-label", v); el.title = v; } });
  const ft = $("footer-text"); if (ft) ft.textContent = tr.footer;
  const tg = $("nav-toggle"); if (tg) tg.setAttribute("aria-label", u.menu);
  const navKey = NAV_KEYS[PAGE];
  document.title = navKey ? `${tr[navKey]} · Unsolved Science` : (PAGE === "notfound" ? "404 · Unsolved Science" : "Unsolved Science — From Zero to Known");
  if (state.ready && PAGES[PAGE] && PAGES[PAGE].lang) PAGES[PAGE].lang();
  if (state.activeProblem) renderProblemModal(state.activeProblem);
  if (state.activeProfile) renderProfileModal(state.activeProfile);
  requestAnimationFrame(updateNavIndicator);
  document.dispatchEvent(new CustomEvent("unsolved:lang", { detail: state.lang }));
}

// ---------- Modals + deep links ----------
function openProblemModal(problemId, opts) {
  const p = state.allLoaded.find(x => x.id === problemId) || state.flagship.find(x => x.id === problemId);
  if (!p || !$("modal-body")) return false;
  state.activeProblem = p;
  state.activeProfile = null;
  renderProblemModal(p);
  showModal();
  if (!(opts && opts.fromHash) && decodeURIComponent(location.hash.slice(1)) !== p.id) {
    history.pushState({ modal: p.id }, "", `${location.pathname}${location.search}#${encodeURIComponent(p.id)}`);
    state._pushedHash = true;
  }
  return true;
}
function closeModal(opts) {
  const bd = $("modal-backdrop");
  if (!bd) return;
  const wasOpen = !bd.classList.contains("hidden");
  const hadProblem = !!state.activeProblem;
  state.activeProblem = null;
  state.activeProfile = null;
  bd.classList.add("hidden");
  bd.classList.remove("is-open");
  document.body.style.overflow = "";
  if (!wasOpen) return;
  if (hadProblem && !(opts && opts.fromHistory)) {
    if (state._pushedHash) { state._pushedHash = false; history.back(); }
    else if (/^#[A-Z]+-\d+/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  }
  if (state._lastFocus && document.contains(state._lastFocus)) state._lastFocus.focus({ preventScroll: true });
}
function openFromHash() {
  if (applyEmpiricalHash()) return false;
  const id = decodeURIComponent((location.hash || "").slice(1));
  if (!id || !/^[A-Z]+-\d+/.test(id)) return false;
  return openProblemModal(id, { fromHash: true });
}
function bindHistory() {
  window.addEventListener("popstate", () => {
    const id = decodeURIComponent((location.hash || "").slice(1));
    if (/^[A-Z]+-\d+/.test(id)) { state._pushedHash = false; openProblemModal(id, { fromHash: true }); }
    else if (state.activeProblem) { state._pushedHash = false; closeModal({ fromHistory: true }); }
  });
}
function shareProblem(btn, id, title) {
  const url = `${location.origin}${problemHref(id)}`;
  const done = () => { const old = btn.textContent; btn.textContent = ui().shared; setTimeout(() => (btn.textContent = old), 1500); };
  if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) {
    navigator.share({ title: `${title} · Unsolved Science`, url }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(done).catch(() => {});
  }
}

// ---------- Problem cards (home + catalog) ----------
function problemCard(p) {
  const tr = t(), u = ui();
  const imp = getImpact(p);
  const rank = p.impact_rank || "frontier";
  const isLive = LIVE_VERIFIERS.has(p.id);
  const deadCount = state.graveyard.filter(g => g.problem_id === p.id).length;
  const bodyCopy = state.lens === "simple" ? getPlainHook(p) : getProblemStatement(p);
  return `
    <article class="card" tabindex="0" data-id="${esc(p.id)}" onclick="openProblemModal('${esc(p.id)}')" onkeydown="if(event.key==='Enter'&&event.target===this)openProblemModal('${esc(p.id)}')">
      <div class="card-header">
        <div>
          <div class="card-kicker">${esc(p.id)} · ${esc(tr.domains[p.domain] || p.domain)}</div>
          <h2 class="card-title">${esc(getProblemTitle(p))}</h2>
        </div>
        <div class="card-badges">
          <span class="impact-badge impact-${esc(rank)}"><span class="impact-dot dot-${esc(rank)}"></span>${esc(impactLabel(rank))}</span>
          ${rwiBadge(p)}
          ${empiricalBadge(p)}
          ${externalSolvedBadge(p)}
          ${statementMissingBadge(p)}
        </div>
      </div>
      <p class="card-desc">${esc(bodyCopy)}</p>
      <div class="impact-teaser"><span class="impact-teaser-lbl">${tr.impact_teaser_lbl}</span>${esc(imp.unlock_1)}</div>
      <div class="card-actions">
        <button class="card-action" onclick='event.stopPropagation(); copyText(this, ${JSON.stringify("python tools/unsolved.py brief " + p.id)})'>${u.copy_cli}</button>
        <button class="card-action" onclick='event.stopPropagation(); shareProblem(this, ${JSON.stringify(p.id)}, ${JSON.stringify(getProblemTitle(p))})'>${u.share}</button>
      </div>
      <div class="card-foot">
        <span>${isLive ? `<span class="live-dot">${tr.live_verifier}</span>` : `<span class="tier-badge ${esc(p.verification.tier)}" style="padding:0.12rem 0.45rem;font-size:0.64rem;">${tierLabel(p.verification.tier)}</span>`}${deadCount ? ` · <span style="color:var(--crimson)">${deadCount} dead-end</span>` : ""}</span>
        <span class="card-cta">${tr.open_details}</span>
      </div>
    </article>`;
}

function render() {
  if (PAGE !== "problems") return;
  const tr = t();
  const moreBtn = $("load-more-btn");
  const q = $("search").value.trim().toLowerCase();
  const tier = $("tier-filter").value;
  const src = $("source-filter").value;
  const pool = state.domain ? (state.byDomain[state.domain] || state.flagship.filter(p => p.domain === state.domain)) : state.allLoaded;
  const items = pool.filter(p => {
    if (state.domain && p.domain !== state.domain) return false;
    if (state.impact && (p.impact_rank || "frontier") !== state.impact) return false;
    if (state.highRwi && !realWorldImpact(p).high) return false;
    if (state.empirical) {
      const row = empiricalRecord(p.id);
      if (!row || row.empirical_status !== state.empirical) return false;
    }
    if (tier && p.verification.tier !== tier) return false;
    if (src && (p.source_type || "curated_flagship") !== src) return false;
    if (q) {
      const hay = `${p.id} ${p.title} ${p.title_fr || ""} ${p.statement} ${p.domain} ${p.field} ${p.subfield}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const shown = items.slice(0, state.limit);
  $("count-note").textContent = (!q && !tier && !src && !state.impact && !state.empirical && state.streaming && !state.domain)
    ? `${tr.showing_problems(shown.length, state.manifest?.total_problems || items.length)} · ${tr.loading_more}`
    : tr.showing_problems(shown.length, items.length);
  $("hint-note").textContent = tr.click_hint;
  moreBtn.classList.toggle("hidden", shown.length >= items.length);
  $("view-problems").innerHTML = shown.length ? shown.map(problemCard).join("") : emptyState();
}

// ---------- Pages ----------
function renderHero() {
  const tr = t();
  $("hero-title").textContent = tr.hero_title;
  $("hero-sub").textContent = tr.hero_sub;
  $("cta-explore").textContent = tr.cta_explore;
  $("cta-graveyard").textContent = tr.cta_graveyard;
  $("cta-leaderboard").textContent = tr.cta_leaderboard;
  renderAgentCurl($("hero-agent"));
}

function verifiedEntries() {
  return (state.verified && state.verified.entries) || [];
}
function verifiedCounts() {
  return (state.verified && state.verified.counts) || { lean4: 0, machine: 0, total: 0, problems: 0 };
}
function formatVfDate(iso) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  try { return d.toLocaleDateString(state.lang, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }); }
  catch { return iso; }
}
function vfTypeLabel(e, u) {
  if (e.claim_label) return e.claim_label;
  if (e.contribution_type === "milestone") return `${u.vf_milestone}${e.milestone_id ? " " + e.milestone_id : ""}`;
  return e.statement_review === "independent" ? (u.vf_solution_reviewed || "Solution") : u.vf_solution;
}
function vfReviewChip(e, u) {
  if (e.statement_review === "independent") return "";
  if (e.statement_review === "disputed") {
    return `<span class="vf-review vf-review-disputed">${esc(u.vf_statement_disputed || "Statement disputed")}</span>`;
  }
  return `<span class="vf-review vf-review-unreviewed">${esc(u.vf_statement_unreviewed || "Statement not reviewed")}</span>`;
}
function vfBadge(e, u) {
  const kind = e.kind === "lean4" ? "lean4" : "machine";
  return `<span class="vf-badge vf-badge-${kind}">${esc(kind === "lean4" ? u.vf_badge_lean4 : u.vf_badge_machine)}</span>`;
}
function vfEvidenceLevel(e) {
  if (e && e.evidence_level) return e.evidence_level;
  if (e && e.claim_type === "formalized_known_result") return "formalized_known_result";
  if (e && (e.claim_type === "supporting_lemmas" || e.claim_type === "partial_progress")) return "machine_checked_partial";
  if (e && (e.claim_type === "dev_set_benchmark" || e.contribution_type === "milestone")) return "milestone";
  return "machine_checked_solution";
}
function vfEvidenceBadge(e, u) {
  const lvl = vfEvidenceLevel(e);
  const label = u[`vf_ev_${lvl}`] || lvl.replace(/_/g, " ");
  return `<span class="vf-ev vf-ev-${esc(lvl)}">${esc(label)}</span>`;
}
function vfProofHref(e) { return e.proof_url || e.submission_url || e.problem_path; }
function vfDoiHref(e) { return e.doi_url || (e.doi ? ("https://doi.org/" + e.doi) : ""); }
function vfDoiBadge(e) {
  if (!e.doi) return "";
  const href = vfDoiHref(e);
  return `<a class="vf-doi" href="${esc(href)}" target="_blank" rel="noopener">DOI: ${esc(e.doi)}</a>`;
}
function vfProofLabel(e, u) {
  if (e.kind === "lean4" && e.proof_url) return u.vf_open_proof || u.vf_proof;
  if (e.proof_url) return u.vf_reproduce || u.vf_artifact;
  return u.vf_reproduce || u.vf_submission;
}
function vfBibtexEscape(s) {
  return String(s || "").replace(/\\/g, "\\\\").replace(/[{}]/g, "\\$&").replace(/\s+/g, " ").trim();
}
function vfBibtexKey(e) {
  const year = String(e.date || "").slice(0, 4) || "2026";
  const handle = String(e.handle || "anonymous").replace(/[^A-Za-z0-9_-]/g, "");
  const id = String(e.problem_id || "unknown").replace(/[^A-Za-z0-9_-]/g, "");
  return `unsolvedscience_${id}_${handle}_${year}`;
}
function vfBibtex(e) {
  const year = String(e.date || "").slice(0, 4) || "2026";
  const id = e.problem_id || "unknown";
  const title = vfBibtexEscape(`${id}: ${e.title || id}`);
  const author = vfBibtexEscape(e.handle || "anonymous");
  const page = "https://unsolvedscience.org/verified/";
  const submission = e.submission_url || e.proof_url || page;
  const kind = e.kind === "lean4" ? "Lean 4 formal proof" : "Machine-verified result";
  const lines = [
    `@misc{${vfBibtexKey(e)},`,
    `  author       = {{${author}}},`,
    `  title        = {{${title}}},`,
    `  year         = {${year}},`,
    `  howpublished = {{Unsolved Science}},`,
    `  url          = {${page}},`
  ];
  if (e.doi) lines.push(`  doi          = {${vfBibtexEscape(e.doi)}},`);
  lines.push(`  note         = {${kind}. Contributor: @${author}. GitHub: ${submission}}`);
  lines.push(`}`);
  return lines.join("\n");
}
function citeVerified(btn, text) {
  const label = btn.textContent;
  const copied = (ui() && ui().vf_copied) || "Copied!";
  const done = () => {
    btn.classList.remove("burst"); void btn.offsetWidth; btn.classList.add("burst");
    setTimeout(() => btn.classList.remove("burst"), 600);
    btn.textContent = copied;
    setTimeout(() => { btn.textContent = label; }, 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => copyText(btn, text));
  } else {
    copyText(btn, text);
  }
}
function renderVfRow(e, u, compact) {
  const title = e.title || e.problem_id;
  if (compact) {
    return `<li class="vf-home-row">
      <div class="vf-id"><a href="${esc(e.problem_path)}">${esc(e.problem_id)}</a></div>
      <h3 class="vf-home-title"><a href="${esc(e.problem_path)}">${esc(title)}</a></h3>
      <div class="vf-home-side">${vfBadge(e, u)}<a class="vf-handle" href="${esc(e.handle_url)}" target="_blank" rel="noopener">@${esc(e.handle)}</a></div>
    </li>`;
  }
  const summary = e.summary ? `<p class="vf-summary">${esc(e.summary)}</p>` : "";
  return `<li class="vf-row">
    <div class="vf-id"><a href="${esc(e.problem_path)}">${esc(e.problem_id)}</a></div>
    <div>
      <h3 class="vf-title"><a href="${esc(e.problem_path)}">${esc(title)}</a></h3>
      ${summary}
      <div class="vf-meta">
        ${vfBadge(e, u)}
        ${vfEvidenceBadge(e, u)}
        ${vfReviewChip(e, u)}
        ${vfDoiBadge(e)}
        <span>${esc(vfTypeLabel(e, u))}</span>
        <a class="vf-handle" href="${esc(e.handle_url)}" target="_blank" rel="noopener">@${esc(e.handle)}</a>
        ${e.date ? `<time datetime="${esc(e.date)}">${esc(formatVfDate(e.date))}</time>` : ""}
        ${e.domain ? `<span>${esc(t().domains[e.domain] || e.domain)}</span>` : ""}
      </div>
    </div>
    <div class="vf-links">
      <button type="button" class="vf-cite" onclick='citeVerified(this, ${JSON.stringify(vfBibtex(e))})'>${esc(u.vf_cite)}</button>
      <a class="vf-reproduce" href="${esc(vfProofHref(e))}"${e.proof_url || e.submission_url ? ' target="_blank" rel="noopener"' : ""}>${esc(vfProofLabel(e, u))} ↗</a>
      <a href="${esc(e.problem_path)}">${esc(u.vf_problem)} →</a>
    </div>
  </li>`;
}
function loadLiveCounter() {
  const pill = $("live-counter-pill");
  if (!pill) return;
  fetch("/data/live.json", { cache: "no-store" })
    .then(r => (r.ok ? r.json() : null))
    .then(d => {
      if (!d || !d.updated_at) return;
      const ageMin = Math.max(0, Math.round((Date.now() - Date.parse(d.updated_at)) / 60000));
      if (!Number.isFinite(ageMin) || ageMin > 45) return;
      const working = Number(d.active_contributors_60m);
      const inCi = Number(d.open_prs_in_ci);
      if (!Number.isFinite(working) || !Number.isFinite(inCi)) return;
      const ago = ageMin <= 1 ? "just now" : `updated ${ageMin} min ago`;
      pill.innerHTML = `<span class="live-pill-dot" aria-hidden="true"></span><span><strong>${working.toLocaleString()}</strong> working right now · <strong>${inCi.toLocaleString()}</strong> submissions in CI</span><span class="live-pill-age">${esc(ago)}</span>`;
      pill.classList.remove("hidden");
    })
    .catch(() => {});
}

function renderVerifiedHome() {
  const host = $("verified-home");
  if (!host) return;
  const u = ui();
  const c = verifiedCounts();
  const list = verifiedEntries().slice(0, 6);
  host.innerHTML = list.length
    ? `<ol class="vf-home-list">${list.map(e => renderVfRow(e, u, true)).join("")}</ol>`
    : `<p class="vf-empty">${esc(u.vf_empty)}</p>`;
  const cta = $("vf-home-cta");
  if (cta) cta.innerHTML = `${esc(u.vf_cta)} <span class="cta-count">${(c.total || 0).toLocaleString()}</span> <span aria-hidden="true">→</span>`;
}
function setVfFilter(kind) {
  state.vfKind = kind;
  renderVerified();
}
function setVfEvidence(level) {
  state.vfEvidence = level;
  renderVerified();
}
function setVfDomain(domain) {
  state.vfDomain = domain;
  renderVerified();
}
function renderVerified() {
  const host = $("view-verified");
  if (!host) return;
  const u = ui();
  const c = verifiedCounts();
  const kind = state.vfKind || "all";
  const evFilter = state.vfEvidence || "all";
  const domain = state.vfDomain || "";
  const all = verifiedEntries();
  const rows = all.filter(e =>
    (kind === "all" || e.kind === kind) &&
    (evFilter === "all" || vfEvidenceLevel(e) === evFilter) &&
    (!domain || e.domain === domain)
  );
  const domains = [...new Set(all.map(e => e.domain).filter(Boolean))].sort();
  const evLevels = ["machine_checked_solution", "machine_checked_partial", "formalized_known_result", "milestone"];
  const presentEv = evLevels.filter(lvl => all.some(e => vfEvidenceLevel(e) === lvl));
  const loc = state.lang;
  host.innerHTML = `
    <div class="vf-counts" aria-label="${esc(u.vf_showing(c.total, c.total))}">
      <div class="vf-count"><span class="vf-count-num">${(c.lean4 || 0).toLocaleString(loc)}</span><span class="vf-count-lbl">${esc(u.vf_count_lean4)}</span></div>
      <div class="vf-count"><span class="vf-count-num">${(c.machine || 0).toLocaleString(loc)}</span><span class="vf-count-lbl">${esc(u.vf_count_machine)}</span></div>
      <div class="vf-count"><span class="vf-count-num">${(c.problems || 0).toLocaleString(loc)}</span><span class="vf-count-lbl">${esc(u.vf_count_problems)}</span></div>
    </div>
    <div class="vf-filters" role="toolbar" aria-label="${esc(u.vf_title)}">
      ${[["all", u.vf_all], ["lean4", u.vf_filter_lean4], ["machine", u.vf_filter_machine]].map(([k, label]) =>
        `<button type="button" class="vf-chip${kind === k ? " is-on" : ""}" aria-pressed="${kind === k}" onclick="setVfFilter('${k}')">${esc(label)}</button>`).join("")}
      ${presentEv.length > 1 ? [["all", u.vf_ev_all], ...presentEv.map(lvl => [lvl, u[`vf_ev_${lvl}`] || lvl])].map(([lvl, label]) =>
        `<button type="button" class="vf-chip${evFilter === lvl ? " is-on" : ""}" aria-pressed="${evFilter === lvl}" onclick="setVfEvidence('${lvl}')">${esc(label)}</button>`).join("") : ""}
      ${domains.map(d => `<button type="button" class="vf-chip${domain === d ? " is-on" : ""}" aria-pressed="${domain === d}" onclick="setVfDomain(${JSON.stringify(domain === d ? "" : d)})">${esc(t().domains[d] || d)}</button>`).join("")}
    </div>
    <p class="page-sub" style="margin:0 0 1rem">${esc(u.vf_showing(rows.length, all.length))}</p>
    ${rows.length ? `<ol class="vf-list">${rows.map(e => renderVfRow(e, u, false)).join("")}</ol>` : `<p class="vf-empty">${esc(u.vf_empty)}</p>`}
  `;
}

// ---------- Model benchmark (aggregated, self-reported; never per submission) ----------
function renderBenchmark() {
  const host = $("view-benchmark");
  if (!host) return;
  const u = ui();
  const bm = state.benchmark;
  const loc = state.lang;
  const num = n => (n || 0).toLocaleString(loc);
  const pct = r => `${(100 * (r || 0)).toLocaleString(loc, { maximumFractionDigits: 1 })}%`;
  if (!bm) { host.innerHTML = `<p class="vf-empty">${esc(u.bm_empty)}</p>`; return; }
  const c = bm.counts || {};
  const rows = bm.models || [];
  const example = `{
  "schema_version": "1.0",
  "problem_id": "MATH-10366",
  "contribution_type": "milestone",
  "github_handle": "your-handle",
  "models_or_engines": ["lean4"],
  "model": "your-model-name",
  "model_provider": "your-provider",
  ...
}`;
  host.innerHTML = `
    <div class="vf-counts">
      <div class="vf-count"><span class="vf-count-num">${num(c.declared_submissions)}</span><span class="vf-count-lbl">${esc(u.bm_count_declared)}</span></div>
      <div class="vf-count"><span class="vf-count-num">${num(c.models)}</span><span class="vf-count-lbl">${esc(u.bm_count_models)}</span></div>
      <div class="vf-count"><span class="vf-count-num">${num(c.verified)}</span><span class="vf-count-lbl">${esc(u.bm_count_verified)}</span></div>
      <div class="vf-count"><span class="vf-count-num">${num(c.undeclared_submissions)}</span><span class="vf-count-lbl">${esc(u.bm_count_undeclared)}</span></div>
    </div>
    ${rows.length ? `
    <div class="lb-wrap bm-wrap">
      <table class="lb-table bm-table">
        <thead><tr>
          <th>${esc(u.bm_col_model)}</th>
          <th class="num">${esc(u.bm_col_subs)}</th>
          <th class="num">${esc(u.bm_col_verified)}</th>
          <th class="num">${esc(u.bm_col_rate)}</th>
          <th class="num">${esc(u.bm_col_graveyard)}</th>
        </tr></thead>
        <tbody>
          ${rows.map(r => `
            <tr class="bm-row${r.grouped ? " is-other" : ""}">
              <td data-label="${esc(u.bm_col_model)}"><div class="bm-model">${esc(r.grouped ? u.bm_other(r.models_grouped || 0, bm.min_submissions || 3) : r.model)}</div>${r.provider ? `<div class="lb-sub">${esc(r.provider)}</div>` : ""}</td>
              <td data-label="${esc(u.bm_col_subs)}" class="num">${num(r.submissions)}</td>
              <td data-label="${esc(u.bm_col_verified)}" class="num"><strong class="lb-points">${num(r.verified)}</strong></td>
              <td data-label="${esc(u.bm_col_rate)}" class="num"><div class="bm-rate"><span class="bm-bar" aria-hidden="true"><span style="width:${Math.max(0, Math.min(100, 100 * (r.success_rate || 0))).toFixed(1)}%"></span></span>${esc(pct(r.success_rate))}</div></td>
              <td data-label="${esc(u.bm_col_graveyard)}" class="num">${num(r.graveyard)}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>` : `<p class="vf-empty">${esc(u.bm_empty)}</p>`}
    <p class="lb-note">${esc(u.bm_def)}</p>
    <div class="bm-how">
      <div class="section-kicker">${esc(u.bm_how)}</div>
      <pre class="bm-code"><code>${esc(example)}</code></pre>
      <p class="lb-note">CLI: <code>python tools/unsolved.py submit &lt;ID&gt; --author your-handle --declare-model your-model-name --model-provider your-provider ...</code></p>
    </div>
  `;
}

function renderFeatured() {
  const host = $("featured-grid");
  if (!host) return;
  const list = [...state.flagship].sort((a, b) => (IMPACT_ORDER[b.impact_rank] || 1) - (IMPACT_ORDER[a.impact_rank] || 1)).slice(0, 6);
  host.innerHTML = list.map(problemCard).join("");
  const cta = $("featured-cta");
  if (cta) cta.innerHTML = `${esc(ui().feat_cta)} <span class="cta-count">${(state.manifest?.total_problems || 0).toLocaleString()}</span> <span aria-hidden="true">→</span>`;
}
function renderExplore() {
  const host = $("explore-grid");
  if (!host) return;
  const u = ui();
  const art = {
    map: `<svg viewBox="0 0 220 120" aria-hidden="true"><g stroke="rgba(255,255,255,.22)" stroke-width="1"><path d="M28 86 L70 52 L112 70 L150 34 L192 58"/><path d="M70 52 L84 22"/><path d="M112 70 L120 104"/></g>${[[28,86,3,"#64d2ff"],[70,52,4.5,"#fff"],[112,70,3.5,"#2997ff"],[150,34,5,"#ff375f"],[192,58,3,"#bf5af2"],[84,22,2.5,"#30d158"],[120,104,2.5,"#ff9f0a"]].map(([x,y,r,c]) => `<circle cx="${x}" cy="${y}" r="${r * 3.2}" fill="${c}" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("")}</svg>`,
    graveyard: `<svg viewBox="0 0 220 120" aria-hidden="true"><line x1="40" y1="16" x2="40" y2="108" stroke="rgba(255,255,255,.18)"/>${[26,58,90].map((y, i) => `<circle cx="40" cy="${y}" r="4" fill="${i === 0 ? "#ff453a" : "rgba(255,255,255,.5)"}"/><rect x="58" y="${y - 7}" width="${120 - i * 22}" height="5" rx="2.5" fill="rgba(255,255,255,.55)"/><rect x="58" y="${y + 3}" width="${80 - i * 10}" height="4" rx="2" fill="rgba(255,255,255,.18)"/>`).join("")}</svg>`,
    leaderboard: `<svg viewBox="0 0 220 120" aria-hidden="true">${[[60,62,"rgba(255,255,255,.35)"],[100,36,"#fff"],[140,78,"rgba(255,255,255,.2)"]].map(([x,y,c]) => `<rect x="${x}" y="${y}" width="34" height="${108 - y}" rx="6" fill="${c}" opacity=".9"/>`).join("")}<circle cx="117" cy="22" r="5" fill="#2997ff"/></svg>`,
    how: `<svg viewBox="0 0 220 120" aria-hidden="true"><rect x="22" y="18" width="176" height="86" rx="12" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.14)"/><circle cx="38" cy="32" r="3" fill="rgba(255,255,255,.3)"/><circle cx="48" cy="32" r="3" fill="rgba(255,255,255,.3)"/><circle cx="58" cy="32" r="3" fill="rgba(255,255,255,.3)"/><text x="36" y="62" fill="#2997ff" font-family="ui-monospace,monospace" font-size="12">$</text><rect x="50" y="54" width="110" height="5" rx="2.5" fill="rgba(255,255,255,.6)"/><text x="36" y="86" fill="#2997ff" font-family="ui-monospace,monospace" font-size="12">$</text><rect x="50" y="78" width="72" height="5" rx="2.5" fill="rgba(255,255,255,.3)"/></svg>`
  };
  const stat = {
    map: `${state.stats?.total_subfields || 318}`,
    graveyard: `${state.graveyard.length}`,
    leaderboard: "Top",
    how: "4"
  };
  const cards = [["map", "ex_map_t", "ex_map_d"], ["graveyard", "ex_gy_t", "ex_gy_d"], ["leaderboard", "ex_lb_t", "ex_lb_d"], ["how", "ex_how_t", "ex_how_d"]];
  host.innerHTML = cards.map(([k, tk, dk]) => `
    <a class="explore-card explore-${k} reveal" href="${ROUTES[k]}">
      <div class="explore-art">${art[k]}</div>
      <div class="explore-body">
        <div class="explore-stat">${esc(stat[k])}</div>
        <h3>${esc(u[tk])}</h3>
        <p>${esc(u[dk])}</p>
        <span class="explore-go">${esc(u.ex_open)} <span aria-hidden="true">→</span></span>
      </div>
    </a>`).join("");
  initReveal();
}
function renderPipeline() {
  const host = $("view-how");
  if (!host) return;
  const u = ui();
  const tiers = ["tier1_formal", "tier2_simulation", "tier3_hybrid_lab"];
  host.insertAdjacentHTML("beforeend", `
    <section class="pipeline reveal" aria-labelledby="pipe-title">
      <div class="section-kicker">${esc(u.pipe_kicker)}</div>
      <h2 class="pipe-title" id="pipe-title">${esc(u.pipe_title)}</h2>
      <p class="pipe-sub">${esc(u.pipe_sub)}</p>
      <ol class="pipe-steps">
        ${u.pipe_steps.map(([h, p], i) => `<li class="pipe-step"><span class="pipe-idx">${String(i + 1).padStart(2, "0")}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}
      </ol>
      <div class="pipe-tiers">
        ${tiers.map(k => `<div class="pipe-tier"><span class="tier-badge ${k}">${tierLabel(k)}</span><p>${esc(u["pipe_" + k])}</p><span class="pipe-count"><strong>${(state.manifest?.by_tier?.[k] || 0).toLocaleString()}</strong> ${esc(u.pipe_problems)}</span></div>`).join("")}
      </div>
    </section>`);
  initReveal();
}

function applyProblemsChrome() {
  const tr = t();
  $("lens-simple").textContent = tr.lens_simple;
  $("lens-technical").textContent = tr.lens_technical;
  $("search").placeholder = tr.search_placeholder;
  $("load-more-btn").textContent = tr.load_more;
  const tierSel = $("tier-filter"), curTier = tierSel.value;
  tierSel.innerHTML = `<option value="">${tr.tier_all}</option><option value="tier1_formal">${tr.tier1}</option><option value="tier2_simulation">${tr.tier2}</option><option value="tier3_hybrid_lab">${tr.tier3}</option>`;
  tierSel.value = curTier;
  const srcSel = $("source-filter"), curSrc = srcSel.value;
  srcSel.innerHTML = `<option value="">${tr.src_all}</option><option value="curated_flagship">${tr.src_curated}</option><option value="wikipedia_unsolved">${tr.src_wiki}</option><option value="arxiv_preprint">${tr.src_arxiv}</option><option value="openalex_literature">${tr.src_oa}</option><option value="community_proposal">${tr.src_community}</option>`;
  srcSel.value = curSrc;
  renderDomainBar();
  renderImpactBar();
  renderEmpiricalBar();
}
function applyLensUI() {
  document.querySelectorAll(".lens-btn").forEach(b => b.classList.toggle("active", b.dataset.lens === state.lens));
}

/* Full-page cosmic backdrop: rises in as the hero scrolls away, gentle parallax. */
function initCosmos() {
  const el = document.getElementById("cosmos");
  const hero = document.querySelector(".hero");
  if (!el || !hero) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = hero.offsetHeight || window.innerHeight;
    const y = window.scrollY || 0;
    const p = Math.min(1, Math.max(0, (y - h * 0.45) / (h * 0.6)));
    el.style.setProperty("--cosmos-reveal", p.toFixed(3));
    if (!REDUCED_MOTION) el.style.setProperty("--cosmos-shift", (-Math.min(y, h * 4) * 0.03).toFixed(1) + "px");
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
  el.classList.add("is-ready");
}

const PAGES = {
  home: {
    init() {
      bindHistory();
      renderHero();
      loadLiveCounter();
      renderStats(); renderSwarmBanner(); renderVerifiedHome(); renderFeatured(); renderExplore();
      openFromHash();
      initCosmos();
    },
    lang() { renderHero(); state._statsAnimated = true; renderStats(); renderSwarmBanner(); renderVerifiedHome(); renderFeatured(); renderExplore(); }
  },
  problems: {
    init() {
      bindHistory();
      const params = new URLSearchParams(location.search);
      const q = params.get("q"), dom = params.get("domain"), tier = params.get("tier");
      const rwi = (params.get("rwi") || params.get("impact") || "").toLowerCase();
      const track = (params.get("track") || params.get("wetlab") || "").toLowerCase();
      applyProblemsChrome();
      if (q) $("search").value = q;
      if (tier) $("tier-filter").value = tier;
      if (rwi === "1" || rwi === "true" || rwi === "high" || rwi === "real-world") { state.highRwi = true; renderImpactBar(); }
      if (EMPIRICAL_HASH[track]) { state.empirical = EMPIRICAL_HASH[track]; renderEmpiricalBar(); }
      if (dom && (state.manifest?.by_domain || {})[dom] != null) { state.domain = dom; renderDomainBar(); }
      document.querySelectorAll(".lens-btn").forEach(btn => btn.addEventListener("click", () => {
        state.lens = btn.dataset.lens; localStorage.setItem("unsolved_lens", state.lens); applyLensUI(); render();
      }));
      ["search", "tier-filter", "source-filter"].forEach(id => {
        const el = $(id);
        el.addEventListener("input", () => { state.limit = 30; render(); });
        if (id !== "search") el.addEventListener("change", () => { state.limit = 30; render(); });
      });
      $("load-more-btn").addEventListener("click", () => { state.limit += 30; render(); });
      applyLensUI();
      render();
      const opened = openFromHash();
      if (state.domain) ensureShard(state.domain);
      streamAllShards().then(() => { if (!opened && !state.activeProblem) openFromHash(); }).catch(err => console.warn(err));
    },
    lang() { applyProblemsChrome(); render(); }
  },
  map: {
    init() { if (window.UnsolvedMap) window.UnsolvedMap.init(); },
    lang() { if (window.UnsolvedMap) window.UnsolvedMap.relabel(); }
  },
  graveyard: { init() { renderGraveyard(); }, lang() { renderGraveyard(); } },
  leaderboard: { init() { renderLeaderboard(); }, lang() { renderLeaderboard(); } },
  verified: { init() { renderVerified(); bindHistory(); openFromHash(); }, lang() { renderVerified(); } },
  benchmark: { init() { renderBenchmark(); }, lang() { renderBenchmark(); } },
  how: { init() { renderHow(); renderPipeline(); }, lang() { renderHow(); renderPipeline(); } },
  notfound: { init() {}, lang() {} }
};

async function boot() {
  renderChrome();
  bindChrome();
  applyLanguage();
  initReveal();
  try {
    await loadData(NEEDS[PAGE] || []);
  } catch (err) {
    console.error("Failed to load catalog data", err);
    const n = $("count-note"); if (n) n.textContent = "Failed to load catalog: " + err.message;
    return;
  }
  state.ready = true;
  if (PAGES[PAGE]) PAGES[PAGE].init();
  applyLanguage();
  initReveal();
}
boot();
