import type { Lang } from '../i18n/ui';

export type Localized = Record<Lang, string>;

export interface Social {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'x' | 'mail';
}

export interface SkillGroup {
  title: Localized;
  items: string[];
}

export const profile = {
  name: {
    en: 'Abdulazeem M. Mouneer',
    ar: 'عبدالعظيم محمد منير',
  } satisfies Localized,

  title: {
    en: 'Software Engineer · Tech Lead · Multi-Agent AI Engineering',
    ar: 'مهندس برمجيات · قائد تقني · هندسة الوكلاء المتعددين بالذكاء الاصطناعي',
  } satisfies Localized,

  // Short hero line.
  tagline: {
    en: 'I design scalable software platforms and run AI-native delivery: teams of coding agents, orchestrated with clear roles, guardrails and evidence, shipping production systems. My focus: multi-agent engineering, ERP/POS products and offline-first AI applications.',
    ar: 'أصمّم منصّات برمجية قابلة للتوسّع وأدير تسليمًا قائمًا على الذكاء الاصطناعي: فرق من وكلاء البرمجة تعمل بأدوار واضحة وضوابط وأدلة، وتُطلق أنظمة إنتاجية. تركيزي: هندسة الوكلاء المتعددين، ومنتجات ERP/POS، وتطبيقات الذكاء الاصطناعي التي تعمل دون اتصال.',
  } satisfies Localized,

  // Longer about paragraphs.
  about: {
    en: [
      'I am a software engineer and independent builder who thinks in systems and platforms rather than one-off features. I work comfortably across software architecture, backend, and full-stack product design, and I enjoy taking a business requirement all the way to a working, maintainable system.',
      'Lately I have been building a modular ERP/POS ecosystem — a generic, reusable core with industry-specific functionality delivered as independently licensed plugins, designed for offline-first operation with sync when a connection is available. In parallel I build AI-powered applications: local LLM deployment, offline assistants, RAG and semantic search, and knowledge-graph systems.',
      'As a tech lead on a production transport platform, I run delivery with several parallel AI agent sessions, each owning one lane (backend, money, dashboard, QA, DevOps, project management). They work contract-first and talk over a message bus. Specialist subagents build, review and test every story. Merges go through guarded scripts that need a clean independent review, green CI and a verified staging release. Every mistake becomes a recorded lesson, and a repeated one becomes a test, hook or guard. Scheduled routines keep the task board, reports and health checks current without a person in the loop.',
      'I packaged these practices as Senior Developer Arsenal, an open-source toolkit of agent skills, rules and subagents that works across Claude Code, Codex, Cursor, Copilot, Gemini CLI and more.',
      'I value long-term maintainability, extensibility, and repeatable foundations that can generate multiple products — a software factory rather than a pile of apps.',
    ],
    ar: [
      'أنا مهندس برمجيات وصانع مستقل أفكّر بمنطق الأنظمة والمنصّات بدلًا من الميزات المنفصلة. أعمل بسلاسة عبر بنية البرمجيات والواجهات الخلفية وتصميم المنتجات الكامل، وأستمتع بأخذ متطلبات العمل إلى نظام عملي قابل للصيانة.',
      'أعمل مؤخرًا على بناء منظومة ERP/POS معيارية — نواة عامة قابلة لإعادة الاستخدام مع وظائف خاصة بكل قطاع تُقدَّم كإضافات مرخّصة بشكل مستقل، ومصمّمة للعمل دون اتصال مع المزامنة عند توفر الإنترنت. وبالتوازي أبني تطبيقات مدعومة بالذكاء الاصطناعي: تشغيل نماذج لغوية محليًا، ومساعدين يعملون دون اتصال، وأنظمة RAG والبحث الدلالي والرسوم المعرفية.',
      'بصفتي قائدًا تقنيًا لمنصّة نقل إنتاجية، أدير التسليم بعدة جلسات متوازية من وكلاء الذكاء الاصطناعي، تملك كل جلسة مسارًا واحدًا (الواجهة الخلفية، المدفوعات، لوحة التحكم، ضمان الجودة، DevOps، إدارة المشروع). تعمل الجلسات بمبدأ العقد أولًا وتتواصل عبر ناقل رسائل. يبني الوكلاء المتخصّصون كل قصة ويراجعونها ويختبرونها. لا يتم الدمج إلا عبر سكربتات محميّة تشترط مراجعة مستقلة نظيفة ونجاح CI وإطلاقًا مُتحقَّقًا منه على بيئة الاختبار. كل خطأ يُسجَّل كدرس، والخطأ المتكرّر يتحوّل إلى اختبار أو hook أو حارس. وتُبقي مهام مجدولة لوحة المهام والتقارير وفحوص الصحة محدّثة دون تدخّل بشري.',
      'جمعتُ هذه الممارسات في Senior Developer Arsenal، وهي حزمة مفتوحة المصدر من مهارات الوكلاء والقواعد والوكلاء المتخصّصين، تعمل مع Claude Code وCodex وCursor وCopilot وGemini CLI وغيرها.',
      'أُعطي قيمة كبيرة للصيانة طويلة الأمد وقابلية التوسّع والأسس القابلة لإعادة الاستخدام التي تنتج منتجات متعددة — مصنع برمجيات وليس مجرد مجموعة تطبيقات.',
    ],
  } satisfies Record<Lang, string[]>,

  location: {
    en: 'Cairo, Egypt',
    ar: 'القاهرة، مصر',
  } satisfies Localized,

  email: 'engabdulazeem@gmail.com',

  avatar: 'https://avatars.githubusercontent.com/u/275428',

  socials: [
    { label: 'GitHub', href: 'https://github.com/abdulazeem-m0uneer', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdelazeemmohammed', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/poode_10', icon: 'x' },
    { label: 'Email', href: 'mailto:engabdulazeem@gmail.com', icon: 'mail' },
  ] satisfies Social[],

  skills: [
    {
      title: { en: 'Multi-Agent AI Engineering', ar: 'هندسة الوكلاء المتعددين' },
      items: [
        'Claude Code',
        'Multi-session orchestration',
        'Subagents & workflows',
        'Agent Skills',
        'MCP servers',
        'Hooks & guardrails',
        'Code knowledge graphs',
        'Lessons ledgers',
        'Token & context engineering',
        'Codex · Cursor · Copilot · Gemini CLI',
      ],
    },
    {
      title: { en: 'Architecture & Product', ar: 'البنية والمنتج' },
      items: ['System design', 'Modular monoliths', 'Plugin ecosystems', 'Multi-tenant', 'Offline-first', 'MVP & prototyping'],
    },
    {
      title: { en: 'Backend', ar: 'الواجهة الخلفية' },
      items: ['NestJS', 'FastAPI', 'Express', 'Node.js', 'Python', 'TypeScript', 'GraphQL', 'REST'],
    },
    {
      title: { en: 'Frontend', ar: 'الواجهة الأمامية' },
      items: ['Next.js', 'React', 'Astro', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'PWA', 'i18n (AR/EN)'],
    },
    {
      title: { en: 'Data', ar: 'البيانات' },
      items: ['PostgreSQL', 'Prisma', 'MySQL', 'MongoDB', 'Redis', 'Qdrant', 'OpenSearch', 'Meilisearch'],
    },
    {
      title: { en: 'AI / RAG', ar: 'الذكاء الاصطناعي / RAG' },
      items: ['LlamaIndex', 'Ollama', 'LiteRT-LM', 'BGE-M3 embeddings', 'Hybrid search', 'Knowledge graphs'],
    },
    {
      title: { en: 'DevOps', ar: 'العمليات' },
      items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Nginx', 'Prometheus', 'Grafana'],
    },
  ] satisfies SkillGroup[],
};
