import { useEffect, useRef } from "react"

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
	enabled?: boolean
	respectReducedMotion?: boolean
}

export function useIntersectionObserver(
	selector: string,
	callback: IntersectionObserverCallback,
	options: UseIntersectionObserverOptions = {},
) {
	const {
		enabled = true,
		respectReducedMotion = false,
		root = null,
		rootMargin = "0px",
		threshold = 0,
	} = options
	const callbackRef = useRef(callback)

	useEffect(() => {
		callbackRef.current = callback
	}, [callback])

	const thresholdKey = Array.isArray(threshold) ? threshold.join(",") : threshold

	useEffect(() => {
		if (!enabled || !("IntersectionObserver" in window)) {
			return
		}

		if (respectReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return
		}

		const targets = document.querySelectorAll(selector)
		if (targets.length === 0) {
			return
		}

		const observer = new IntersectionObserver((entries, currentObserver) => {
			callbackRef.current(entries, currentObserver)
		}, { root, rootMargin, threshold })

		targets.forEach((target) => observer.observe(target))
		return () => observer.disconnect()
	}, [enabled, respectReducedMotion, root, rootMargin, selector, thresholdKey])
}
