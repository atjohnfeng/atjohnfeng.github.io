export interface DateRange {
	start: string
	startDate: string
	end?: string
	endDate?: string
}

export interface ExperienceRole {
	title: string
	dates: DateRange
	highlights?: string[]
	description?: string
}

export type ExperienceIcon = "database" | "network" | "scales" | "census"

export interface ExperienceEntry {
	company: string
	icon: ExperienceIcon
	roles: ExperienceRole[]
}

export const experience: ExperienceEntry[] = [
	{
		company: "Pareto ABC",
		icon: "database",
		roles: [{
			title: "Senior Software Engineer · Contract",
			dates: { start: "October 2026", startDate: "2026-10" },
			highlights: [
				"Execute data preservation, archival, and wind-down workflows for 200k+ user accounts across production PostgreSQL databases and AWS/GCP storage.",
				"Audit and remediate security vulnerabilities in Python and React/TypeScript dependencies while hardening production access and platform security.",
				"Lead cross-system technical handoffs, compliance documentation, and infrastructure consolidation across AWS/GCP resources and third-party integrations, including Persona and Tipalti.",
			],
		}],
	},
	{
		company: "Pareto AI",
		icon: "network",
		roles: [
			{
				title: "Engineering Manager",
				dates: { start: "April 2026", startDate: "2026-04", end: "October 2026", endDate: "2026-10" },
				highlights: [
					"Led platform engineering across 8+ engineers and TPMs, partnering with Product, Design, and Operations to ship RLHF and data-quality workflows for frontier AI labs.",
					"Spearheaded AI-assisted engineering workflows using MCP integrations, Claude Code, and automated QA to accelerate feature delivery, code review, and reviewer data-quality pipelines.",
					"Established regular 1:1s, architectural reviews, and sprint rituals to strengthen team morale and release reliability while reducing production regressions.",
					"Led the migration of payee data, payments, and tax forms to a new provider, adding real-time webhooks, embedded payee setup, and in-app payment history.",
				],
			},
			{
				title: "Senior Software Engineer",
				dates: { start: "January 2022", startDate: "2022-01", end: "April 2026", endDate: "2026-04" },
				highlights: [
					"Developed the end-to-end task reservation system, powering 2.3M+ production reservations with transaction-safe locking and worker limits.",
					"Cut API latency and eliminated timeouts through Django Silk N+1 fixes, admin optimizations, chunked exports, and exception/Celery alerting.",
					"Built automated compliance and fraud controls, including data-retention policies, background-check consent flows, and VPN/device-sharing detection to replace manual reviews with real-time flagging.",
					"Drove the migration from a legacy SCSS library to React Aria and Tailwind CSS across major views, improving accessibility and UI consistency while reducing technical debt.",
					"Architected a multi-step onboarding pipeline for a 200k+ user platform, automating identity verification, payment, and tax setup through provider webhooks.",
				],
			},
		],
	},
	{
		company: "CHH Law, P.C.",
		icon: "scales",
		roles: [{
			title: "Case Manager",
			dates: { start: "September 2016", startDate: "2016-09", end: "July 2021", endDate: "2021-07" },
			highlights: [
				"Managed 1,000+ cases across civil litigation, personal injury, family, business, and criminal law, drafting discovery and motions under attorney supervision.",
				"Coordinated 300+ personal injury cases from intake through settlement negotiations, resolving 95%+ without litigation.",
			],
		}],
	},
	{
		company: "U.S. Census Bureau",
		icon: "census",
		roles: [{
			title: "Enumerator · Contract",
			dates: { start: "April 2016", startDate: "2016-04", end: "June 2016", endDate: "2016-06" },
			highlights: [
				"Conducted interviews with 100+ households in English and Mandarin to collect census data.",
				"Educated families about how the data supports their community, helping address concerns from initially hesitant participants.",
				"Protected the confidentiality of collected information by creating a safe and secure environment.",
			],
		}],
	},
]

export interface Project {
	name: string
	image: string
	imageAlt: string
	description: string
	technologies: string
	sourceUrl: string
}

export const projects: Project[] = [
	{
		name: "OuiTube",
		image: "assets/images/ouitube-preview.svg",
		imageAlt: "Illustration of the OuiTube shared video player and chat",
		description: "A real-time watch party app for watching YouTube videos in sync with friends, with a shared video queue and chat.",
		technologies: "React · React Player · Node.js · Express · Socket.IO",
		sourceUrl: "https://github.com/atjohnfeng/OuiTube",
	},
	{
		name: "Readiscover",
		image: "assets/images/readiscover.webp",
		imageAlt: "Readiscover app preview",
		description: "A Goodreads-inspired social platform for logging, reviewing, and discovering books, with shelves for books you’ve read, are reading, or want to read.",
		technologies: "Ruby on Rails · React · Redux · PostgreSQL · JavaScript · AJAX / JBuilder · HTML / SCSS",
		sourceUrl: "https://github.com/atjohnfeng/Readiscover",
	},
	{
		name: "TagAlongs",
		image: "assets/images/tagalongs.webp",
		imageAlt: "TagAlongs app preview",
		description: "A companionship request app for people looking for safety and fellowship, from a walk to the grocery store to company along the way.",
		technologies: "MongoDB · Express · React · Node · Google Maps API · HTML / SCSS",
		sourceUrl: "https://github.com/Yu-HuanWu/TagAlongs",
	},
	{
		name: "Array Match",
		image: "assets/images/arraymatch.webp",
		imageAlt: "Array Match game preview",
		description: "An educational puzzle game where players manipulate a two-dimensional board by combining number cards with JavaScript array methods.",
		technologies: "JavaScript · Canvas API · Webpack / Babel · HTML / CSS",
		sourceUrl: "https://github.com/atjohnfeng/Array-match",
	},
]

export interface Skill {
	name: string
	iconClass: string
}

export interface SkillCategory {
	name: string
	skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
	{
		name: "Languages",
		skills: [
			{ name: "Python", iconClass: "devicon-python-plain colored text-lg" },
			{ name: "Java", iconClass: "devicon-java-plain colored text-lg" },
			{ name: "TypeScript", iconClass: "devicon-typescript-plain colored text-lg" },
			{ name: "JavaScript", iconClass: "devicon-javascript-plain colored text-lg" },
			{ name: "SQL", iconClass: "fas fa-database text-accent" },
			{ name: "Ruby on Rails", iconClass: "devicon-rails-plain colored text-lg" },
		],
	},
	{
		name: "Frontend",
		skills: [
			{ name: "React", iconClass: "devicon-react-original colored text-lg" },
			{ name: "Redux", iconClass: "devicon-redux-original colored text-lg" },
			{ name: "SWR", iconClass: "fas fa-sync-alt text-accent" },
			{ name: "React Router", iconClass: "devicon-reactrouter-plain colored text-lg" },
			{ name: "Formik", iconClass: "fas fa-list-alt text-accent" },
			{ name: "Vite", iconClass: "devicon-vite-plain colored text-lg" },
			{ name: "Storybook", iconClass: "devicon-storybook-plain colored text-lg" },
			{ name: "HTML", iconClass: "devicon-html5-plain colored text-lg" },
			{ name: "CSS", iconClass: "devicon-css3-plain colored text-lg" },
			{ name: "Tailwind", iconClass: "devicon-tailwindcss-plain colored text-lg" },
			{ name: "SCSS", iconClass: "devicon-sass-original colored text-lg" },
		],
	},
	{
		name: "Backend & Data",
		skills: [
			{ name: "Django", iconClass: "devicon-django-plain colored text-lg" },
			{ name: "Django REST Framework", iconClass: "fas fa-code text-accent" },
			{ name: "GraphQL", iconClass: "fas fa-project-diagram text-accent" },
			{ name: "Django Ninja", iconClass: "fas fa-bolt text-accent" },
			{ name: "Pydantic", iconClass: "fas fa-shield-alt text-accent" },
			{ name: "Celery", iconClass: "fas fa-cog text-accent" },
			{ name: "PostgreSQL", iconClass: "devicon-postgresql-plain colored text-lg" },
			{ name: "Redis", iconClass: "devicon-redis-plain colored text-lg" },
			{ name: "MongoDB", iconClass: "devicon-mongodb-plain colored text-lg" },
			{ name: "ClickHouse", iconClass: "devicon-clickhouse-plain colored text-lg" },
		],
	},
	{
		name: "Tools",
		skills: [
			{ name: "Claude Code", iconClass: "fas fa-robot text-accent" },
			{ name: "Cursor", iconClass: "fas fa-mouse-pointer text-accent" },
			{ name: "MCP", iconClass: "fas fa-plug text-accent" },
			{ name: "Vitest", iconClass: "devicon-vitest-plain colored text-lg" },
			{ name: "Playwright", iconClass: "devicon-playwright-plain colored text-lg" },
			{ name: "pytest", iconClass: "devicon-pytest-plain colored text-lg" },
			{ name: "GitHub Actions", iconClass: "devicon-githubactions-plain colored text-lg" },
			{ name: "Docker", iconClass: "devicon-docker-plain colored text-lg" },
			{ name: "AWS", iconClass: "devicon-amazonwebservices-plain colored text-lg" },
			{ name: "Vercel", iconClass: "devicon-vercel-plain colored text-lg" },
			{ name: "Datadog", iconClass: "devicon-datadog-plain colored text-lg" },
		],
	},
]
