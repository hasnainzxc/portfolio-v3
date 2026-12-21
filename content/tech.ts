/**
 * Tech registry — single source of truth for stack chips.
 *
 * Usage in content frontmatter (content/projects/*.mdx):
 *   stack:
 *     - group: frontend          # frontend | backend | ai | data | infra | mobile | cms
 *       items: [nextjs, react, typescript]
 *
 * Unknown ids fail the Velite build (validated as z.enum(techIds)).
 *
 * Legacy -> v4 id mapping (from _legacy/config/stack.ts `Stack.<name>`):
 *   - Every Stack.<name> maps to the same lowercase id (e.g. Stack.nextjs -> nextjs).
 *   - Stack.Wordpress (capitalised dup) -> wordpress
 *   - Stack.zaplin    -> zeplin   (legacy key `zaplin` is kept for compat; prefer `zeplin`)
 *   - Stack.shopify   -> shopify
 *   - Stack.shopifycli -> shopifycli
 *   - Stack.woocommerce -> woocommerce
 *   - Stack.ahreafs   -> ahreafs  (label "Ahrefs")
 *   - Stack.expresso  -> expresso (label "Espresso")
 * Colors are brand-ish hues from legacy colors.ts; UI may ignore them.
 */
export const tech = {
  // Languages
  javascript: { label: 'JavaScript', color: '#F7DF1E' },
  typescript: { label: 'TypeScript', color: '#234A84' },
  java: { label: 'Java', color: '#007396' },
  kotlin: { label: 'Kotlin', color: '#0095D5' },
  python: { label: 'Python', color: '#4B8BBE' },
  swift: { label: 'Swift', color: '#FA7343' },
  css: { label: 'CSS', color: '#563D7C' },
  tailwind: { label: 'Tailwind', color: '#06B6D4' },
  cpp: { label: 'C++', color: '#F34B7D' },
  html: { label: 'HTML', color: '#E44D26' },
  yaml: { label: 'YAML', color: '#6C6C6C' },
  xml: { label: 'XML', color: '#FF9900' },

  // Web Development
  nodejs: { label: 'Node.js', color: '#68A063' },
  react: { label: 'React', color: '#61DAFB' },
  express: { label: 'Express', color: '#000000' },
  mongodb: { label: 'MongoDB', color: '#589636' },
  gatsby: { label: 'Gatsby', color: '#663399' },
  nextjs: { label: 'Next.js', color: '#000000' },

  // AI/ML Technologies
  openai: { label: 'OpenAI', color: '#19C47D' },
  googleai: { label: 'Google AI', color: '#4285F4' },
  gemini: { label: 'Gemini', color: '#4285F4' },
  vertexai: { label: 'Vertex AI', color: '#4285F4' },
  huggingface: { label: 'Hugging Face', color: '#FFD21E' },
  langchain: { label: 'LangChain', color: '#19C47D' },
  llamaindex: { label: 'LlamaIndex', color: '#19C47D' },
  transformers: { label: 'Transformers', color: '#FF6B35' },
  pytorch: { label: 'PyTorch', color: '#EE4C2C' },
  tensorflow: { label: 'TensorFlow', color: '#FF6F00' },
  scikitlearn: { label: 'Scikit-learn', color: '#F7931E' },
  pandas: { label: 'Pandas', color: '#150458' },
  numpy: { label: 'NumPy', color: '#013243' },
  alibabacloud: { label: 'Alibaba Cloud', color: '#FF6A00' },
  openrouter: { label: 'OpenRouter', color: '#FF6A00' },
  fastapi: { label: 'FastAPI', color: '#009688' },

  // Mobile Development
  androidsdk: { label: 'Android SDK', color: '#3DDC84' },
  iossdk: { label: 'iOS SDK', color: '#64D1FF' },
  rxandroid: { label: 'RxAndroid', color: '#B3DB48' },
  rxswift: { label: 'RxSwift', color: '#C3D82C' },
  reactnative: { label: 'React Native', color: '#61DAFB' },
  room: { label: 'Room', color: '#6182B8' },
  coredata: { label: 'Core Data', color: '#002654' },

  // Cloud Services
  awslambda: { label: 'AWS Lambda', color: '#FF9900' },
  awscloudwatch: { label: 'AWS CloudWatch', color: '#009CC9' },
  awsdynamodb: { label: 'AWS DynamoDB', color: '#4053D6' },
  awss3: { label: 'AWS S3', color: '#569A31' },
  linux: { label: 'Linux', color: '#FFBF00' },
  firebase: { label: 'Firebase', color: '#FFCA28' },

  // Database & Data Viz
  sql: { label: 'SQL', color: '#336791' },
  kafka: { label: 'Kafka', color: '#231F20' },
  nosql: { label: 'NoSQL', color: '#00758F' },
  awsrds: { label: 'AWS RDS', color: '#00758F' },
  firebasenosql: { label: 'Firebase NoSQL', color: '#FFCA28' },
  looker: { label: 'Looker', color: '#5F5F5F' },
  metabase: { label: 'Metabase', color: '#509EE3' },

  // Testing & CI/CD
  jest: { label: 'Jest', color: '#99425B' },
  chai: { label: 'Chai', color: '#A30701' },
  githubactions: { label: 'GitHub Actions', color: '#2088FF' },
  hilt: { label: 'Hilt', color: '#5691F0' },
  dagger2: { label: 'Dagger 2', color: '#FFBF00' },
  expresso: { label: 'Espresso', color: '#5D4037' },
  xcuitest: { label: 'XCUITest', color: '#0D96F2' },
  cicd: { label: 'CI/CD', color: '#F20544' },
  slackintegrations: { label: 'Slack Integrations', color: '#4A154B' },

  // Monitoring
  postman: { label: 'Postman', color: '#FF6C37' },
  awssynthetics: { label: 'AWS Synthetics', color: '#FF9900' },
  awsec2monitoring: { label: 'AWS EC2 Monitoring', color: '#FF9900' },
  moesif: { label: 'Moesif', color: '#33475B' },

  // Programs/Tools
  docker: { label: 'Docker', color: '#2496ED' },
  kubernetes: { label: 'Kubernetes', color: '#326CE5' },
  terraform: { label: 'Terraform', color: '#5C4EE5' },
  vscode: { label: 'VS Code', color: '#007ACC' },
  expo: { label: 'Expo', color: '#000020' },
  androidstudio: { label: 'Android Studio', color: '#3DDC84' },
  pycharm: { label: 'PyCharm', color: '#21D4FD' },
  wordpress: { label: 'WordPress', color: '#21759B' },
  ahreafs: { label: 'Ahrefs', color: '#33475B' },
  slack: { label: 'Slack', color: '#4A154B' },
  jira: { label: 'Jira', color: '#0052CC' },
  msoffice: { label: 'MS Office', color: '#D83B01' },
  zaplin: { label: 'Zeplin', color: '#FF813F' },

  // Social
  linkedin: { label: 'LinkedIn', color: '#0077B5' },
  twitter: { label: 'X (Twitter)', color: '#1DA1F2' },
  youtube: { label: 'YouTube', color: '#FF0000' },
  email: { label: 'Email', color: '#D44638' },
  buymeacoffee: { label: 'Buy Me a Coffee', color: '#FFDD00' },
  reddit: { label: 'Reddit', color: '#ff4500' },
  facebook: { label: 'Facebook', color: '#1877f2' },

  // Misc.
  git: { label: 'Git', color: '#F1502F' },
  microservices: { label: 'Microservices', color: '#1890ff' },
  distributedsystems: { label: 'Distributed Systems', color: '#404040' },
  discuss: { label: 'Discussion', color: '#404040' },
  testing: { label: 'Testing', color: '#049C64' },
  backend: { label: 'Backend', color: '#404040' },
  devops: { label: 'DevOps', color: '#059F00' },
  serverless: { label: 'Serverless', color: '#000000' },
  resume: { label: 'Résumé', color: '#EEEBFF' },
  opensource: { label: 'Open Source', color: '#26BE00' },
  tutorial: { label: 'Tutorial', color: '#4dd0e1' },

  // CMS & e-commerce (added in v4; absent from legacy colors.ts)
  shopify: { label: 'Shopify', color: '#95BF47' },
  shopifycli: { label: 'Shopify CLI', color: '#95BF47' },
  woocommerce: { label: 'WooCommerce', color: '#96588A' },
  zeplin: { label: 'Zeplin', color: '#FF813F' },
} as const satisfies Record<string, { label: string; color: string }>;

export type TechId = keyof typeof tech;

export const techIds = Object.keys(tech) as [TechId, ...TechId[]];

export function techLabel(id: TechId): string {
  return tech[id].label;
}
