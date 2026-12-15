// Round 1 bug-catcher rules (MasculineMallard/ci, v1). Copy to the repo root.
// Proven on darksidebjj-site: Next.js 16.4, eslint-config-next 16.4.2, ESLint 9.39,
// typescript-eslint 8.76, TypeScript 5.9.
//   npm install -D typescript-eslint
//   package.json scripts: "lint": "eslint", "typecheck": "tsc --noEmit"
//
// Not a Next.js repo: drop the two eslint-config-next imports and spreads, import
// tseslint from "typescript-eslint" and put `tseslint.configs.base` first instead
// (it registers the TypeScript parser and the @typescript-eslint plugin).
//
// Fix a hit; don't suppress it. An intentional exception names the rule and the reason:
//   // eslint-disable-next-line @typescript-eslint/no-floating-promises -- fire-and-forget telemetry
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
    },
  },
  {
    files: ["**/*.{test,spec}.{ts,tsx,mts,cts}", "**/__tests__/**", "test/**", "tests/**"],
    rules: { "@typescript-eslint/no-non-null-assertion": "off" },
  },
  { rules: { "no-empty": "error" } },
]);
