import eslintPluginReact from "eslint-plugin-react";
import eslintPluginTypeScript from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

export default [
  {
    files: ["**/*.{ts,tsx}"], // Apply to TypeScript files
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tsParser,
    },
    plugins: {
      react: eslintPluginReact,
      "@typescript-eslint": eslintPluginTypeScript,
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "double"],
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "react/jsx-uses-react": "off", // For React 17+
      "react/react-in-jsx-scope": "off", // For React 17+
    },
  },
  {
    files: ["**/*.{js,jsx}"], // Apply to JavaScript files
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    plugins: {
      react: eslintPluginReact,
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "double"],
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",
    },
  },
];
