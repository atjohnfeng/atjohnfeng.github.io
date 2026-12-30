import { GlassButton } from "./GlassButton"

export function ContactSection() {
	return (
		<section id="contact" className="section-spacing scroll-mt-44 sm:scroll-mt-20" data-reveal>
			<div className="glass glass-standard glass-edge glass-panel rounded-3xl p-7 text-ink sm:flex sm:items-center sm:justify-between sm:gap-[var(--space-xl)] sm:p-10">
				<div>
					<h2 className="font-display text-3xl">Contact</h2>
					<p className="mt-3 w-full max-w-xl leading-7 text-muted">Have a good problem to solve? I’d love to hear what you’re building.</p>
				</div>
				<GlassButton className="mt-[var(--space-lg)] shrink-0 text-ink sm:mt-0" href="mailto:atjohnfeng@gmail.com">
					Get in touch
				</GlassButton>
			</div>
		</section>
	)
}
