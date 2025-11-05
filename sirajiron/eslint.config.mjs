import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [
      "node_modules",
      ".next",
      "dist",
      "coverage",
      "playwright-report",
      "test-results",
    ],
  },
  ...compat.extends(
    "next/core-web-vitals",
    "next/typescript",
    "plugin:testing-library/react",
    "plugin:jest-dom/recommended",
    "prettier",
  ),
  {
    rules: {
      "@next/next/no-img-element": "off",
      "react/jsx-props-no-spreading": "off",
      "testing-library/no-render-in-setup": "off",
    },
  },
];

export default eslintConfig;
