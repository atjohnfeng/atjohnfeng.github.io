import { useState } from "react";

export type Theme = "light" | "dark";

function getInitialTheme(): Theme {
	return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function useTheme() {
	const [theme, setTheme] = useState<Theme>(getInitialTheme);

	function toggleTheme() {
		const nextTheme = theme === "light" ? "dark" : "light";
		document.documentElement.dataset.theme = nextTheme;
		setTheme(nextTheme);

		const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
		if (themeColor) {
			themeColor.content = nextTheme === "light" ? "#f5f7fb" : "#0b1322";
		}

		try {
			localStorage.setItem("theme", nextTheme);
		} catch (error) {
			console.warn("Unable to save the theme preference.", error);
		}
	}

	return { theme, toggleTheme };
}
