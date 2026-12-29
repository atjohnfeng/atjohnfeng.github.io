export function Hero() {
	return (
		<section
			id="top"
			className="grid scroll-mt-44 items-center gap-10 py-16 sm:scroll-mt-20 sm:py-20 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:py-28"
			data-reveal
		>
			<div className="glass-panel max-w-3xl rounded-3xl p-[var(--space-lg)] sm:p-[var(--space-xl)] lg:p-10">
				<p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">Senior Full-Stack Software Engineer</p>
				<h1 className="font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
					Building reliable systems for people and AI.
				</h1>
				<p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
					I’m a full-stack engineer with five years of React/TypeScript and Python/Django experience. Most recently, I helped build Forte, Pareto AI’s human data platform, where vetted experts create and review training data for AI models. I led core platform systems across task reservation, payments, identity verification, onboarding, compliance, and fraud controls, serving more than 200,000 registered users.
				</p>
				<a
					className="mt-[var(--space-xl)] inline-flex w-[7.5rem] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-action px-[var(--space-md)] py-3 text-sm font-semibold text-white transition hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-40 sm:px-5"
					href="assets/images/Resume.pdf"
					target="_blank"
					rel="noopener noreferrer"
				>
					View résumé
				</a>
				<div className="mt-7 flex flex-wrap gap-x-[var(--space-lg)] gap-y-[var(--space-sm)] text-sm font-medium text-muted">
					<a className="inline-flex items-center gap-[var(--space-sm)] transition hover:text-accent" href="https://www.linkedin.com/in/atjohnfeng/" target="_blank" rel="noopener noreferrer">
						<i className="fab fa-linkedin-in size-5 shrink-0 text-center leading-5" aria-hidden="true" /> LinkedIn
					</a>
					<a className="inline-flex items-center gap-[var(--space-sm)] transition hover:text-accent" href="https://github.com/atjohnfeng" target="_blank" rel="noopener noreferrer">
						<i className="fab fa-github size-5 shrink-0 text-center leading-5" aria-hidden="true" /> GitHub
					</a>
					<a className="inline-flex items-center gap-[var(--space-sm)] transition hover:text-accent" href="mailto:atjohnfeng@gmail.com">
						<i className="fas fa-envelope size-5 shrink-0 text-center leading-5" aria-hidden="true" /> Email
					</a>
				</div>
			</div>
			<figure className="glass-panel mx-auto rounded-[2.5rem] p-[var(--space-sm)] md:mx-0">
				<img
					className="size-44 rounded-[2rem] object-cover sm:size-56"
					src="assets/images/avatar.jpg"
					alt="John Feng"
					width={224}
					height={224}
					fetchPriority="high"
				/>
			</figure>
		</section>
	);
}
