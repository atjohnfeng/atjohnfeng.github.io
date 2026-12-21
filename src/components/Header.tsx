import { useTheme } from "../hooks/useTheme";

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
	return theme === "light"
		? (
			<svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
			</svg>
		)
		: (
			<svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
			</svg>
		);
}

export function Header() {
	const { theme, toggleTheme } = useTheme();
	const nextTheme = theme === "light" ? "dark" : "light";

	return (
		<>
			<a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:shadow-lg" href="#main">
				Skip to content
			</a>
			<header className="sticky top-0 z-40 border-b border-line bg-paper">
				<div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
					<a className="font-display text-xl font-semibold tracking-tight text-ink" href="#top">John Feng</a>
					<div className="flex flex-wrap items-center justify-between gap-4">
						<nav aria-label="Main navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
							<a className="transition hover:text-accent" href="#experience">Experience</a>
							<a className="transition hover:text-accent" href="#projects">Projects</a>
							<a className="transition hover:text-accent" href="#skills">Skills</a>
							<a className="transition hover:text-accent" href="#contact">Contact</a>
						</nav>
						<button
							className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-3 py-2 text-sm font-medium text-muted transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
							type="button"
							aria-label={`Switch to ${nextTheme} theme`}
							onClick={toggleTheme}
						>
							<ThemeIcon theme={theme} />
							<span>{nextTheme === "light" ? "Light" : "Dark"}</span>
						</button>
					</div>
				</div>
			</header>
		</>
	);
}
