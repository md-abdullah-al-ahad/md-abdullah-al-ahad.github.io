window.PORTFOLIO_DATA = {
  personalInfo: {
    name: "Md. Abdullah Al Ahad",
    mastheadMotto: "All The Code That's Fit To Ship",
    edition: "Vol. IV, No. 1 · Rajshahi Edition",
    taglineLeft: "Software Engineer · iBrella",
    taglineCenter: "TinyML & Low-Bit Quantization Research",
    taglineRight: "B.Sc. CSE · RUET",
    powerLine: "TinyML, Model Quantization & Production Systems",
    location: "Rajshahi, Bangladesh",
    institution: "RUET (B.Sc. CSE, 2023–2027)",
    currentRole: "Software Engineer & Tech Lead, iBrella",
    researchFocus: "TinyML, Quantization, Efficient AI",
    avatar: "./portrait.jpg",
    avatarCaption: "Subject No. 0042 — Rajshahi Bureau",
    cvUrl: "./CV.pdf",
    researchQuote:
      "Evaluating class-level degradation, subject-disjoint splits, and reproducible hardware parity.",
    researchQuoteCite: "Research Approach",
  },
  stats: [
    { value: "ICCIT '26", label: "First Author" },
    { value: "Top 3.4%", label: "Harvard HSIL" },
    { value: "1581", label: "CodeChef" },
  ],
  leadResearch: {
    id: "iccit-2026",
    kicker: "Special Research Dispatch · IEEE ICCIT 2026 (Accepted)",
    headline: "Characterizing Ventricular-Beat Degradation in Quantized Tiny ECG Models",
    summary:
      "Evaluating five training seeds on subject-disjoint MIT-BIH and external INCART/SVDB cohorts (379,374 test beats), W8A8 preserves FP32 performance while 4-bit activation quantization triggers sharp, seed-dependent Class-V failure modes—including Transformer sensitivity collapse driven by coarse embedding rounding.",
    venue: "2026 29th IEEE International Conference on Computer and Information Technology (ICCIT)",
    tech: ["PyTorch", "C99", "ARM Cortex-M4", "MIT-BIH", "INCART", "SVDB"],
    highlights: [
      "Compares 1D CNN (11,957 params), TCN (12,517 params), and Tiny Transformer (6,643 params) under decoupled W8A8, W4A8, and W4A4 post-training quantization across seeds 42–46.",
      "Demonstrates opposite W4A4 failures: CNN ventricular overprediction versus Transformer sensitivity suppression (down to 14.38% despite 70.07% AP on one seed).",
      "Pinpoints in-range zero-rounding (39.77–80.67% of nonzero ventricular activations) at the Transformer embedding; restoring FP32 there improves Class-V AP and sensitivity in all five seeds.",
      "Validates stronger per-channel/calibrated PTQ and matched 5-epoch W4A4 QAT on external INCART and SVDB cohorts, paired with a zero-malloc C99 host parity check (1,000/1,000 matches, 12.11 KB static SRAM).",
    ],
    links: [
      {
        label: "Code & Benchmark Repository",
        url: "https://github.com/md-abdullah-al-ahad/ecg-quantization-ventricular-degradation",
      },
    ],
  },
  projects: [
    {
      id: "ecg-benchmark",
      title: "ECG Quantization Benchmark",
      tag: "Research · Open Source",
      date: "2026",
      summary:
        "Reproducible PyTorch + C99 suite for decoupled INT8/INT4 quantization, matched QAT, layer rounding diagnostics, and Cortex-M4 parity.",
      tech: ["Python", "PyTorch", "C99", "ARM Cortex-M4", "pytest"],
      highlights: [
        "End-to-end reproducible pipeline with subject-disjoint MIT-BIH splits and external INCART/SVDB resampling.",
        "Includes pretrained 5-seed FP32 & matched-QAT checkpoints, per-layer restoration probes, and 31 passing unit/provenance tests.",
        "Zero-malloc C99 inference engine verified at 100% prediction parity across 1,000 held-out test beats.",
      ],
      links: [
        {
          label: "GitHub Repository",
          url: "https://github.com/md-abdullah-al-ahad/ecg-quantization-ventricular-degradation",
        },
      ],
    },
    {
      id: "codeescape",
      title: "CodeEscape",
      tag: "Systems · In Development",
      date: "2026",
      summary:
        "Browser-based programming learning game with a Go modular monolith, isolated Linux sandbox (go-judge), and DAG progression engine.",
      tech: ["Go", "Docker", "go-judge", "Cgroups v2", "React 18", "TypeScript"],
      highlights: [
        "Zero-installation isolated Linux namespace and cgroups v2 code execution for C, C++, Python, Go, Rust, and Bash.",
        "Batch evaluation with compiled-binary caching and pedagogical translation of compiler errors and POSIX signals.",
        "Data-driven YAML/JSON story cartridges validated at startup with Kahn's algorithm to prevent circular unlock graphs.",
      ],
      links: [],
      statusNote: "Private repository — currently in active development.",
    },
    {
      id: "drmusadental",
      title: "Dr. Musa Dental",
      tag: "Production · Live Site",
      date: "2026",
      summary:
        "Bilingual (EN/BN) production dental clinic platform with Sanity CMS, structured JSON-LD SEO, and page-one local search rankings.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS 4", "Sanity CMS", "next-intl", "Vercel"],
      highlights: [
        "Delivered end-to-end bilingual (English/Bengali) production platform ranking on Google's first page for targeted local keywords.",
        "Integrated Sanity CMS so clinic staff manage services, blog articles, team profiles, and media independently.",
        "Engineered technical SEO: Google Search Console, hreflang tags, canonical URLs, and JSON-LD structured data.",
      ],
      links: [
        {
          label: "Visit Live Site",
          url: "https://drmusadental.com",
        },
      ],
    },
  ],
  experience: [
    {
      id: "ibrella",
      period: "Aug 2026 – Present",
      role: "Software Engineer & Technical Lead",
      org: "iBrella",
      summary:
        "Production architecture refactoring, Linux VPS infrastructure, and technical supervision for Swinburne University of Technology capstone teams.",
      tech: ["TypeScript", "Next.js", "Node.js", "Docker", "Ubuntu VPS", "CI/CD"],
      highlights: [
        "Refactored and optimized production codebases for clean architecture, security, performance, and maintainability.",
        "Managed Linux VPS deployments, Docker/Traefik infrastructure, HTTPS/SSL, and technical SEO across production web properties.",
        "Technical Lead & Supervisor (2026–Present) for Swinburne University of Technology capstone teams on behalf of iBrella: scoping sprints, reviewing architecture/PRs, and overseeing delivery across 7 directly supervised projects (ShareTracker, RevRescue, Ticketoi, Shape Up, Sentinel Compliance Engine, Ticketoi Mobile, Suraksha SMS).",
      ],
      links: [],
    },
    {
      id: "ruet",
      period: "Sep 2023 – Sep 2027",
      role: "B.Sc. Computer Science & Engineering",
      org: "RUET",
      summary:
        "Undergraduate researcher in TinyML and model compression; Mentor at the RUET Analytical Programming Lab.",
      tech: ["Python", "PyTorch", "C / C++", "Algorithms", "TinyML"],
      highlights: [
        "First-author accepted paper at IEEE ICCIT 2026 on low-bit quantization dynamics in tiny ECG classifiers.",
        "Research interests: model compression, low-bit quantization, TinyML, Transformers, LLMs, and resource-constrained AI deployment.",
        "Mentor at RUET Analytical Programming Lab: led competitive programming sessions and curated contest problem sets; certified participant in Digital Accessibility Training (a2i ICT Division & Dept. of CSE, RUET).",
      ],
      links: [],
    },
  ],
  honors: [
    {
      title: "Harvard HSIL Hackathon 2026",
      detail: "Selected Team (Top 3.4% of 650+ global teams) — Team ZeroAMR",
    },
    {
      title: "Eco-Tech Hackathon 2026 (BUET)",
      detail: "Finalist — HilsaGuard AI (NASA VIIRS + AIS tracking)",
    },
    {
      title: "Competitive Programming",
      detail: "CodeChef 1581 · 200+ LeetCode · 150+ Codeforces",
    },
  ],
  coreTools: [
    "Python",
    "PyTorch",
    "C / C++",
    "Go",
    "TypeScript",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Linux",
  ],
  contactLinks: [
    { code: "GH", label: "GitHub", url: "https://github.com/md-abdullah-al-ahad" },
    { code: "in", label: "LinkedIn", url: "https://www.linkedin.com/in/md-abdullah-ahad/" },
    { code: "LC", label: "LeetCode", url: "https://leetcode.com/peakyPirate" },
    { code: "CC", label: "CodeChef", url: "https://www.codechef.com/users/one_pirate" },
  ],
};
