import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      "react-refresh/only-export-components": "off",
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/(?<!hover:)ring-ring\\u002F\\d/]",
          message:
            "A half-strength focus ring is below 3:1. Use ring-ring. Only a hover ring may be weaker.",
        },
        {
          selector: "Literal[value=/focus[^\\s]*:ring-(3|4|\\[3px\\])(\\s|$)/]",
          message:
            "A focus ring is 2px wide: ring-1 next to a border, ring-2 without one.",
        },
      ],
    },
  },
])
