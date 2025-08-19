import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import eslintPluginPrettier from "eslint-plugin-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      globals: globals.browser,
      ecmaVersion: "latest",
      sourceType: "module",
    },
    plugins: {
      js,
      react: pluginReact,
      "react-hooks": pluginReactHooks,
      prettier: eslintPluginPrettier,
    },
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      pluginReact.configs.flat.recommended,
    ],
    rules: {
      "react/react-in-jsx-scope": "off", // Not needed with React 17+
      "react/prop-types": "off", // Not needed with TypeScript
      "react-hooks/rules-of-hooks": "error", // Enforce Hooks rules
      "react-hooks/exhaustive-deps": "warn", // Check deps in useEffect
      "prettier/prettier": "error", // Run Prettier as ESLint rule
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
]);
