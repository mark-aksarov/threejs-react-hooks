import globals from "globals";
import tseslint from "typescript-eslint";
import hooksPlugin from "eslint-plugin-react-hooks";


export default [
  {
    languageOptions: {
      globals: globals.browser,
    },
  },
  ...tseslint.configs.recommended,
  {
    plugins: {
      "react-hooks": hooksPlugin,
    },
    rules: {
      ...hooksPlugin.configs.recommended.rules,
      "@typescript-eslint/no-explicit-any": "off"
    },
  },
];