export type TechStackGroup = {
	key: string;
	items: string[];
};

export const TECH_STACK: TechStackGroup[] = [
	{
		key: "languagesWeb",
		items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
	},
	{
		key: "frameworks",
		items: [
			"React (17, 18+)",
			"Next.js (App Router, SSR)",
			"Vue.js",
			"Nuxt",
			"Node.js",
		],
	},
	{
		key: "statemanage",
		items: ["Redux Toolkit", "Zustand", "Effector", "Patronum", "MobX", "Pinia"],
	},
	{
		key: "styling",
		items: [
			"Tailwind CSS",
			"SCSS",
			"CSS Modules",
			"Chakra UI (v2, v3)",
			"Framer Motion",
			"Storybook",
			"Figma",
		],
	},
	{
		key: "apis",
		items: ["REST", "GraphQL", "WebSocket"],
	},
	{
		key: "testing",
		items: ["Vitest", "Playwright"],
	},
	{
		key: "tools",
		items: [
			"Git",
			"GitLab",
			"Docker",
			"Vite",
			"Axios",
			"Ky",
			"Monorepo",
			"Jira",
			"Confluence",
			"CI/CD",
		],
	},
	{
		key: "aiTools",
		items: ["Claude", "Cursor", "GitHub Copilot", "Codex"],
	},
];

export const LANGUAGES = [
	{ code: "EN", levelKey: "c1" },
	{ code: "RU", levelKey: "native" },
	{ code: "KG", levelKey: "native" },
] as const satisfies ReadonlyArray<{ code: string; levelKey: string }>;

export const STATS = [
	{ value: "4+", key: "experience" },
	{ value: "15+", key: "projects" },
	{ value: "12", key: "clients" },
] as const;
