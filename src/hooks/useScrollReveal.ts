import { useCallback, useEffect } from "react"
import { useIntersectionObserver } from "./useIntersectionObserver"

export function useScrollReveal() {
	const handleReveal = useCallback<IntersectionObserverCallback>((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.setAttribute("data-revealed", "")
				observer.unobserve(entry.target)
			}
		})
	}, [])

	useIntersectionObserver("[data-reveal]", handleReveal, {
		rootMargin: "0px 0px -8% 0px",
		threshold: 0.12,
		respectReducedMotion: true,
	})

	useEffect(() => {
		if (!("IntersectionObserver" in window)
			|| window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return
		}

		const targets = document.querySelectorAll<HTMLElement>("[data-reveal]")
		if (targets.length === 0) {
			return
		}

		document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
			Array.from(group.children).forEach((child, index) => {
				if (child instanceof HTMLElement && child.matches("[data-reveal]")) {
					child.style.setProperty("--reveal-delay", `${index * 120}ms`)
				}
			})
		})

		document.documentElement.classList.add("motion-ready")

		return () => {
			document.documentElement.classList.remove("motion-ready")
		}
	}, [])
}
