import type { ComponentType, ReactNode } from 'react';
import * as runtime from 'react/jsx-runtime';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MDXComponentsMap = Record<string, ComponentType<any>>;

export type MDXContentProps = { code: string; components?: MDXComponentsMap };

type CompiledMDX = (props: { components?: MDXComponentsMap }) => ReactNode;

// Velite compiles MDX to a function-body string; evaluate it on the server at render/build time.
function evaluate(code: string): CompiledMDX {
  const fn = new Function(code);
  return fn({ ...runtime }).default as CompiledMDX;
}

/** Renders a Velite `body` (s.mdx()) string. Server component. Pass element overrides via `components`. */
export function MDXContent({ code, components }: MDXContentProps) {
  // MDX output is a hook-free function component, so calling it directly is safe.
  return evaluate(code)({ components });
}
