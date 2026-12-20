import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["decks/eoa-cash/framework/js/slideshow.js"] },
  js.configs.recommended,
  {
    files: ["**/*.js", "**/*.mjs", "**/*.cjs"],
    ignores: ["framework/js/*.js"],
    languageOptions: { ecmaVersion: "latest", globals: globals.nodeBuiltin },
  },
  {
    files: ["**/*.cjs"],
    languageOptions: { sourceType: "commonjs", globals: globals.node },
  },
  {
    files: ["framework/js/*.js"],
    languageOptions: { globals: globals.browser },
  },
  { files: ["framework/js/*.js"], languageOptions: { sourceType: "script" } },
  {
    files: ["decks/eoa-cash/test-responsive.cjs"],
    languageOptions: {
      globals: { ...globals.browser, BarcodeDetector: "readonly" },
    },
  },
];
