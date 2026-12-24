import eslintConfigNextCoreWebVitals from "eslint-config-next/core-web-vitals";
import eslintConfigNextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...eslintConfigNextCoreWebVitals,
  ...eslintConfigNextTypescript,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      ".agents/**",
      ".claude/**",
      ".kiro/**",
    ],
  },
];

export default eslintConfig;
