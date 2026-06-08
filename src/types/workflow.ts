export type NodeCategory = "input" | "context" | "design" | "feature" | "content" | "tech" | "output";

export interface FieldConfig {
  key: string;
  label: string;
  type: "text" | "textarea" | "select" | "multi-select" | "toggle";
  placeholder?: string;
  options?: string[];
  defaultValue?: string | string[] | boolean;
}

export interface WorkflowNodeData {
  label: string;
  description?: string;
  category: NodeCategory;
  icon?: string;
  config: Record<string, string | string[] | boolean>;
  enabled?: boolean;
  status?: "idle" | "running" | "success" | "error";
  fields?: FieldConfig[];
  [key: string]: unknown;
}

export interface WorkflowEdgeData {
  label?: string;
  animated?: boolean;
  condition?: string;
}

export const NODE_CATEGORY_COLORS: Record<NodeCategory, { bg: string; border: string; text: string; dot: string }> = {
  input: {
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200 dark:border-violet-800",
    text: "text-violet-700 dark:text-violet-400",
    dot: "bg-violet-500",
  },
  context: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
    text: "text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  design: {
    bg: "bg-pink-50 dark:bg-pink-950/30",
    border: "border-pink-200 dark:border-pink-800",
    text: "text-pink-700 dark:text-pink-400",
    dot: "bg-pink-500",
  },
  feature: {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    text: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  content: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
    text: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  tech: {
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    border: "border-cyan-200 dark:border-cyan-800",
    text: "text-cyan-700 dark:text-cyan-400",
    dot: "bg-cyan-500",
  },
  output: {
    bg: "bg-rose-50 dark:bg-rose-950/30",
    border: "border-rose-200 dark:border-rose-800",
    text: "text-rose-700 dark:text-rose-400",
    dot: "bg-rose-500",
  },
};

export const NODE_CATEGORY_LABELS: Record<NodeCategory, string> = {
  input: "Project",
  context: "Context",
  design: "Design",
  feature: "Feature",
  content: "Content",
  tech: "Tech",
  output: "Output",
};

export interface NodeTemplate {
  category: NodeCategory;
  label: string;
  description: string;
  icon: string;
  fields: FieldConfig[];
}

export const NODE_TEMPLATES: NodeTemplate[] = [
  // Project / Input
  {
    category: "input",
    label: "Project Type",
    description: "What are you building?",
    icon: "rocket",
    fields: [
      { key: "projectType", label: "Type", type: "select", options: ["Website", "Web App", "Landing Page", "E-commerce Store", "Portfolio", "Blog", "Dashboard", "Mobile App", "SaaS Platform", "API Service", "Other"], defaultValue: "Website" },
      { key: "projectName", label: "Project Name", type: "text", placeholder: "My Awesome Project" },
      { key: "projectGoal", label: "Main Goal", type: "textarea", placeholder: "What is the primary purpose of this project?" },
    ],
  },
  {
    category: "input",
    label: "Business Info",
    description: "Company or brand details",
    icon: "building",
    fields: [
      { key: "businessName", label: "Business Name", type: "text", placeholder: "Acme Inc." },
      { key: "industry", label: "Industry", type: "select", options: ["Technology", "Healthcare", "Finance", "Education", "E-commerce", "Food & Beverage", "Real Estate", "Creative Agency", "SaaS", "Non-profit", "Other"], defaultValue: "Technology" },
      { key: "businessDesc", label: "Business Description", type: "textarea", placeholder: "What does the business do? What makes it unique?" },
    ],
  },
  // Context
  {
    category: "context",
    label: "Target Audience",
    description: "Who is it for?",
    icon: "users",
    fields: [
      { key: "audience", label: "Primary Audience", type: "text", placeholder: "e.g., Small business owners, developers, designers..." },
      { key: "ageRange", label: "Age Range", type: "select", options: ["All ages", "18-25", "25-35", "35-50", "50+", "Teens", "Professionals"], defaultValue: "All ages" },
      { key: "audienceGoals", label: "What do users want?", type: "textarea", placeholder: "What problems are you solving for users?" },
    ],
  },
  {
    category: "context",
    label: "Competitors",
    description: "Similar products to reference",
    icon: "search",
    fields: [
      { key: "competitors", label: "Competitor URLs/Names", type: "textarea", placeholder: "List competitor websites or apps as reference..." },
      { key: "differentiator", label: "What makes you different?", type: "textarea", placeholder: "Your unique selling point vs competitors" },
    ],
  },
  {
    category: "context",
    label: "User Persona",
    description: "Define your ideal user",
    icon: "user-circle",
    fields: [
      { key: "personaName", label: "Persona Name", type: "text", placeholder: "e.g., Sarah the startup founder" },
      { key: "personaRole", label: "Role/Occupation", type: "text", placeholder: "e.g., Product Manager" },
      { key: "painPoints", label: "Pain Points", type: "textarea", placeholder: "What frustrates them about existing solutions?" },
      { key: "techLevel", label: "Technical Level", type: "select", options: ["Non-technical", "Basic", "Intermediate", "Advanced", "Expert"], defaultValue: "Basic" },
    ],
  },
  // Design
  {
    category: "design",
    label: "Visual Style",
    description: "Look and feel direction",
    icon: "palette",
    fields: [
      { key: "style", label: "Design Style", type: "select", options: ["Modern & Clean", "Bold & Vibrant", "Minimal & Elegant", "Dark & Professional", "Playful & Colorful", "Corporate & Formal", "Organic & Natural", "Futuristic & Tech", "Retro & Vintage", "Luxury & Premium"], defaultValue: "Modern & Clean" },
      { key: "colorPreference", label: "Color Preferences", type: "text", placeholder: "e.g., Blue and white, warm earth tones, neon gradients..." },
      { key: "inspiration", label: "Design Inspiration", type: "textarea", placeholder: "Reference sites, brands, or moods you like..." },
    ],
  },
  {
    category: "design",
    label: "Layout & UX",
    description: "Structure and navigation",
    icon: "layout",
    fields: [
      { key: "layout", label: "Layout Preference", type: "select", options: ["Single Page", "Multi-page", "Dashboard", "Sidebar Navigation", "Tab-based", "Wizard/Stepper", "Card Grid", "Blog Layout"], defaultValue: "Multi-page" },
      { key: "responsive", label: "Mobile Priority", type: "select", options: ["Desktop First", "Mobile First", "Equal Priority"], defaultValue: "Equal Priority" },
      { key: "animations", label: "Animations", type: "select", options: ["None", "Subtle", "Moderate", "Rich & Immersive"], defaultValue: "Subtle" },
    ],
  },
  {
    category: "design",
    label: "Brand Voice",
    description: "Personality and tone",
    icon: "megaphone",
    fields: [
      { key: "tone", label: "Tone", type: "select", options: ["Professional", "Friendly & Casual", "Authoritative", "Playful", "Inspiring", "Technical", "Luxurious", "Trustworthy", "Edgy & Bold"], defaultValue: "Professional" },
      { key: "personality", label: "Brand Personality", type: "textarea", placeholder: "How should the brand feel? e.g., 'Warm and approachable like a trusted friend'" },
    ],
  },
  // Features
  {
    category: "feature",
    label: "Core Features",
    description: "Must-have functionality",
    icon: "star",
    fields: [
      { key: "features", label: "Feature List", type: "textarea", placeholder: "List the essential features, one per line:\n- User authentication\n- Search functionality\n- Contact form\n- Image gallery" },
      { key: "priority", label: "Priority Level", type: "select", options: ["Critical - Must have", "High - Should have", "Medium - Nice to have", "Low - Future consideration"], defaultValue: "Critical - Must have" },
    ],
  },
  {
    category: "feature",
    label: "User Authentication",
    description: "Login and signup requirements",
    icon: "lock",
    fields: [
      { key: "authType", label: "Auth Method", type: "select", options: ["Email/Password", "Social Login (Google, GitHub)", "Magic Link", "Phone/SMS", "SSO/Enterprise", "No Authentication"], defaultValue: "Email/Password" },
      { key: "userRoles", label: "User Roles", type: "text", placeholder: "e.g., Admin, Editor, Viewer, Customer" },
      { key: "profileFields", label: "Profile Fields", type: "textarea", placeholder: "What info to collect? Name, avatar, bio, etc." },
    ],
  },
  {
    category: "feature",
    label: "Integrations",
    description: "Third-party services",
    icon: "plug",
    fields: [
      { key: "integrations", label: "Services to Integrate", type: "textarea", placeholder: "e.g., Stripe payments, Google Analytics, SendGrid email, Slack notifications..." },
      { key: "apis", label: "External APIs", type: "textarea", placeholder: "Any specific APIs to connect to?" },
    ],
  },
  {
    category: "feature",
    label: "Data & Database",
    description: "Data models and storage",
    icon: "database",
    fields: [
      { key: "dataModels", label: "Key Data Types", type: "textarea", placeholder: "e.g., Users, Products, Orders, Comments..." },
      { key: "dbPreference", label: "Database Preference", type: "select", options: ["No preference", "PostgreSQL", "MongoDB", "Supabase", "Firebase", "SQLite", "MySQL"], defaultValue: "No preference" },
      { key: "dataRelations", label: "Key Relationships", type: "textarea", placeholder: "How do data types relate? e.g., Users have many Orders..." },
    ],
  },
  // Content
  {
    category: "content",
    label: "Pages & Sections",
    description: "Page structure and content",
    icon: "file-text",
    fields: [
      { key: "pages", label: "Pages Needed", type: "textarea", placeholder: "List the pages:\n- Home\n- About\n- Services\n- Contact\n- Blog" },
      { key: "heroContent", label: "Hero/Main Message", type: "textarea", placeholder: "What headline or main message should visitors see first?" },
    ],
  },
  {
    category: "content",
    label: "Call to Action",
    description: "What should users do?",
    icon: "target",
    fields: [
      { key: "primaryCTA", label: "Primary CTA", type: "text", placeholder: "e.g., Sign Up Free, Get Started, Shop Now" },
      { key: "secondaryCTA", label: "Secondary CTA", type: "text", placeholder: "e.g., Learn More, View Demo, Contact Us" },
      { key: "conversionGoal", label: "Conversion Goal", type: "textarea", placeholder: "What action is most important for users to take?" },
    ],
  },
  {
    category: "content",
    label: "Media & Assets",
    description: "Images, videos, and files",
    icon: "image",
    fields: [
      { key: "mediaType", label: "Media Needs", type: "select", options: ["AI Generated Images", "Stock Photos", "Custom Illustrations", "Video Content", "Icons Only", "Minimal Media"], defaultValue: "AI Generated Images" },
      { key: "mediaGuidance", label: "Visual Content Direction", type: "textarea", placeholder: "Describe what kind of images/media you need..." },
    ],
  },
  // Tech
  {
    category: "tech",
    label: "Tech Stack",
    description: "Technology preferences",
    icon: "code",
    fields: [
      { key: "frontend", label: "Frontend", type: "select", options: ["No preference", "React", "Next.js", "Vue", "Svelte", "Angular", "HTML/CSS/JS", "Astro"], defaultValue: "No preference" },
      { key: "backend", label: "Backend", type: "select", options: ["No preference", "Node.js/Express", "Python/FastAPI", "Python/Django", "Go", "Ruby on Rails", "Serverless", "None needed"], defaultValue: "No preference" },
      { key: "styling", label: "Styling", type: "select", options: ["No preference", "Tailwind CSS", "CSS Modules", "Styled Components", "Material UI", "Chakra UI", "shadcn/ui"], defaultValue: "No preference" },
    ],
  },
  {
    category: "tech",
    label: "Deployment",
    description: "Hosting and deployment",
    icon: "cloud",
    fields: [
      { key: "hosting", label: "Hosting", type: "select", options: ["No preference", "Replit", "Vercel", "Netlify", "AWS", "Google Cloud", "DigitalOcean", "Self-hosted"], defaultValue: "No preference" },
      { key: "domain", label: "Custom Domain", type: "text", placeholder: "e.g., myproject.com (or leave blank)" },
      { key: "seo", label: "SEO Requirements", type: "select", options: ["Basic SEO", "Advanced SEO", "Not important"], defaultValue: "Basic SEO" },
    ],
  },
  {
    category: "tech",
    label: "Performance",
    description: "Speed and optimization goals",
    icon: "gauge",
    fields: [
      { key: "perfGoal", label: "Performance Priority", type: "select", options: ["Standard", "Fast load times critical", "Offline support needed", "Real-time updates required"], defaultValue: "Standard" },
      { key: "scalability", label: "Expected Scale", type: "select", options: ["Small (< 100 users)", "Medium (100-10k users)", "Large (10k-100k users)", "Enterprise (100k+ users)"], defaultValue: "Small (< 100 users)" },
    ],
  },
  // Output
  {
    category: "output",
    label: "Special Instructions",
    description: "Additional requirements",
    icon: "message-circle",
    fields: [
      { key: "specialNotes", label: "Additional Notes", type: "textarea", placeholder: "Any other requirements, constraints, or preferences not covered above..." },
      { key: "doNots", label: "Avoid / Do Not", type: "textarea", placeholder: "Things you explicitly want to avoid..." },
      { key: "timeline", label: "Timeline", type: "select", options: ["ASAP", "This week", "This month", "Flexible"], defaultValue: "Flexible" },
    ],
  },
  {
    category: "output",
    label: "Example Prompt",
    description: "Add a reference prompt",
    icon: "clipboard",
    fields: [
      { key: "examplePrompt", label: "Reference Prompt", type: "textarea", placeholder: "Paste an example prompt or template you'd like to base the output on..." },
    ],
  },
];
