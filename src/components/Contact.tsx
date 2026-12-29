export function ContactSection() {
	return (
		<section id="contact" className="scroll-mt-44 py-16 sm:scroll-mt-20 sm:py-20" data-reveal>
			<div className="glass-panel rounded-3xl p-7 text-ink sm:flex sm:items-center sm:justify-between sm:gap-[var(--space-xl)] sm:p-10">
				<div>
					<p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">Contact</p>
					<h2 className="font-display text-3xl">Have a good problem to solve?</h2>
					<p className="mt-3 w-full max-w-xl leading-7 text-muted">I’d love to hear what you’re building.</p>
				</div>
				<a className="mt-[var(--space-lg)] inline-flex shrink-0 items-center rounded-full bg-action px-5 py-3 text-sm font-semibold text-white transition hover:bg-action-hover sm:mt-0" href="mailto:atjohnfeng@gmail.com">
					Get in touch
				</a>
			</div>
		</section>
	);
}
