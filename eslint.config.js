import stylistic from "@stylistic/eslint-plugin"
import tseslint from "typescript-eslint"

export default [
	{
		files: ["src/**/*.{ts,tsx}", "vite.config.ts", "eslint.config.js"],
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				ecmaFeatures: { jsx: true },
			},
		},
		plugins: {
			"@stylistic": stylistic,
		},
		rules: {
			"@stylistic/member-delimiter-style": ["error", {
				multiline: { delimiter: "none", requireLast: false },
				singleline: { delimiter: "comma", requireLast: false },
			}],
			"@stylistic/semi": ["error", "never"],
		},
	},
]
