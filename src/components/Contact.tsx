export function ContactSection() {
	return (
		<section id="contact" className="scroll-mt-44 border-t border-line py-16 sm:scroll-mt-20 sm:py-20" data-reveal>
			<div className="contact-card rounded-3xl bg-surface p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
				<div>
					<p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">Contact</p>
					<h2 className="font-display text-3xl">Have a good problem to solve?</h2>
					<p className="mt-3 max-w-xl leading-7 text-slate-300">I’d love to hear what you’re building.</p>
				</div>
				<a className="mt-6 inline-flex shrink-0 items-center rounded-full bg-action px-5 py-3 text-sm font-semibold text-white transition hover:bg-action-hover sm:mt-0" href="mailto:atjohnfeng@gmail.com">
					Get in touch
				</a>
			</div>
		</section>
	);
}
