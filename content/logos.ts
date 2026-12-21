/**
 * Brand logos for the home stack ticker and the /about toolbelt — in display order (AI first).
 *
 * Only tech the owner actually uses (content/tech.ts registry, résumé 2026, project stacks).
 * Icons come from `simple-icons` (imported one by one so the bundle stays small). Brands missing
 * from simple-icons render as a monogram tile (`mono`) — never download trademark files.
 *
 * TODO(owner): Claude/Anthropic and Ollama are deliberately excluded until you confirm you use them.
 * Redis is skipped on purpose.
 */
import {
  siAndroid,
  siDocker,
  siExpo,
  siFastapi,
  siFirebase,
  siGithubactions,
  siGooglegemini,
  siHuggingface,
  siKotlin,
  siLangchain,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siOpenrouter,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siSwift,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

import type { TechId } from './tech';

export type LogoGroup = 'ai' | 'backend' | 'frontend' | 'data' | 'infra' | 'mobile';

export type Logo = {
  id: TechId | string;
  label: string;
  group: LogoGroup;
  icon?: SimpleIcon;
  /** Monogram text for brands simple-icons doesn't ship. */
  mono?: string;
};

export const logoGroups: { id: LogoGroup; label: string }[] = [
  { id: 'ai', label: 'ai & llm' },
  { id: 'backend', label: 'backend' },
  { id: 'frontend', label: 'frontend' },
  { id: 'data', label: 'data' },
  { id: 'infra', label: 'infra' },
  { id: 'mobile', label: 'mobile' },
];

export const logos: Logo[] = [
  // AI engineer first
  { id: 'openai', label: 'OpenAI', group: 'ai', mono: 'OpenAI' },
  { id: 'gemini', label: 'Google Gemini', group: 'ai', icon: siGooglegemini },
  { id: 'langchain', label: 'LangChain', group: 'ai', icon: siLangchain },
  { id: 'llamaindex', label: 'LlamaIndex', group: 'ai', mono: 'LlamaIndex' },
  { id: 'huggingface', label: 'Hugging Face', group: 'ai', icon: siHuggingface },
  { id: 'pytorch', label: 'PyTorch', group: 'ai', icon: siPytorch },
  { id: 'openrouter', label: 'OpenRouter', group: 'ai', icon: siOpenrouter },
  { id: 'fastapi', label: 'FastAPI', group: 'backend', icon: siFastapi },
  { id: 'python', label: 'Python', group: 'backend', icon: siPython },
  // then product engineering
  { id: 'nextjs', label: 'Next.js', group: 'frontend', icon: siNextdotjs },
  { id: 'react', label: 'React', group: 'frontend', icon: siReact },
  { id: 'typescript', label: 'TypeScript', group: 'frontend', icon: siTypescript },
  { id: 'nodejs', label: 'Node.js', group: 'backend', icon: siNodedotjs },
  { id: 'tailwind', label: 'Tailwind CSS', group: 'frontend', icon: siTailwindcss },
  { id: 'mongodb', label: 'MongoDB', group: 'data', icon: siMongodb },
  { id: 'postgresql', label: 'PostgreSQL', group: 'data', icon: siPostgresql },
  { id: 'docker', label: 'Docker', group: 'infra', icon: siDocker },
  { id: 'aws', label: 'AWS', group: 'infra', mono: 'AWS' },
  { id: 'vercel', label: 'Vercel', group: 'infra', icon: siVercel },
  { id: 'firebase', label: 'Firebase', group: 'data', icon: siFirebase },
  { id: 'expo', label: 'Expo', group: 'mobile', icon: siExpo },
  { id: 'kotlin', label: 'Kotlin', group: 'mobile', icon: siKotlin },
  { id: 'java', label: 'Java', group: 'mobile', icon: siOpenjdk },
  { id: 'android', label: 'Android', group: 'mobile', icon: siAndroid },
  { id: 'swift', label: 'Swift', group: 'mobile', icon: siSwift },
  { id: 'githubactions', label: 'GitHub Actions', group: 'infra', icon: siGithubactions },
];
