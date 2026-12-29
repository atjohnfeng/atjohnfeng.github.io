export function Footer() {
	return (
		<footer>
			<div className="glass glass-standard glass-edge glass-panel mx-auto flex max-w-6xl flex-col gap-3 rounded-2xl px-5 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-[var(--space-xl)]">
				<p>© {new Date().getFullYear()} John Feng</p>
				<a className="font-medium transition hover:text-accent" href="#top">Back to top ↑</a>
			</div>
		</footer>
	)
}
