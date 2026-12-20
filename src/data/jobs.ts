export type Job = {
	id: string;
	role: string;
	roleRu: string;
	company: string;
	date: string;
	dateRu: string;
	location?: string;
	locationRu?: string;
	description: string[];
	descriptionRu: string[];
	achievements: string[];
	technologies: string[];
};

export const jobsData: Job[] = [
	{
		id: "1",
		role: "Frontend Developer",
		roleRu: "Фронтенд-разработчик",
		company: "Digital Goods Store (NDA)",
		date: "Jan 2026 - Present",
		dateRu: "Янв 2026 - Наст. время",
		location: "REMOTE",
		locationRu: "УДАЛЁННО",
		description: [
			"Develop and maintain a modular architecture for web applications built with React, Next.js and TypeScript.",
			"Developed a CRM and an admin panel with role-based access control.",
			"Worked with large, complex forms.",
			"Added unit tests with Vitest and E2E tests to prevent regressions, improving application stability.",
			"Refactored legacy modules, improving UI performance and maintainability.",
			"Introduced project documentation for developers and AI agents.",
			"Review code and enforce coding and architecture standards; build UI components in Storybook and share knowledge in Confluence.",
		],
		descriptionRu: [
			"Разрабатываю и поддерживаю модульную архитектуру веб-приложений на React, Next.js и TypeScript.",
			"Сделал CRM и админ-панель с ролевым доступом.",
			"Работал с большими и сложными формами.",
			"Добавил юнит-тесты на Vitest и E2E-тесты, чтобы ловить регрессии и повышать стабильность приложения.",
			"Рефакторил легаси-модули, улучшая производительность UI и удобство поддержки.",
			"Ввёл проектную документацию для разработчиков и AI-агентов.",
			"Провожу код-ревью, слежу за стандартами архитектуры; делаю UI-компоненты в Storybook и делюсь знаниями в Confluence.",
		],
		achievements: [],
		technologies: ["React", "Next.js", "TypeScript", "Vitest", "Storybook"],
	},
	{
		id: "2",
		role: "Frontend Developer",
		roleRu: "Фронтенд-разработчик",
		company: "Combotech",
		date: "Jan 2024 - Nov 2025",
		dateRu: "Янв 2024 - Ноя 2025",
		location: "REMOTE",
		locationRu: "УДАЛЁННО",
		description: [
			"Built a React component library and design system in a monorepo, speeding up new module development by about 30% across multiple projects.",
			"Reduced UI load time by 15% through component memoization and other React optimizations.",
			"Mentored new developers and wrote a developer guide for the design system, cutting onboarding time by 20%.",
			"Worked on migrating a major frontend app from Vue.js to React, making it easier to maintain and scale and speeding up new development.",
			"Reviewed frontend code and enforced architecture standards, especially in the UI kit.",
		],
		descriptionRu: [
			"Собрал библиотеку React-компонентов и дизайн-систему в монорепозитории, что ускорило разработку новых модулей примерно на 30% в нескольких проектах.",
			"Снизил время загрузки UI на 15% за счёт мемоизации компонентов и других оптимизаций в React.",
			"Менторил новых разработчиков и написал гайд по дизайн-системе, сократив онбординг на 20%.",
			"Участвовал в миграции крупного фронтенд-приложения с Vue.js на React, упростив поддержку и ускорив дальнейшую разработку.",
			"Проводил код-ревью и поддерживал стандарты архитектуры, особенно в UI-ките.",
		],
		achievements: [],
		technologies: ["React", "Vue.js", "Monorepo", "UI Kit"],
	},
	{
		id: "3",
		role: "Frontend Developer",
		roleRu: "Фронтенд-разработчик",
		company: "Discopus",
		date: "Jan 2023 - Dec 2023",
		dateRu: "Янв 2023 - Дек 2023",
		location: "REMOTE",
		locationRu: "УДАЛЁННО",
		description: [
			"Reduced page load time by 20% by optimizing rendering and caching strategies.",
			"Implemented subscription-based access and paywall logic for an image editing module.",
			"Worked with designers and backend engineers to turn complex product requirements into frontend architecture.",
		],
		descriptionRu: [
			"Снизил время загрузки страниц на 20% за счёт оптимизации рендеринга и стратегий кэширования.",
			"Реализовал подписочную модель доступа и логику пейволлов для модуля редактирования изображений.",
			"Работал с дизайнерами и бэкенд-разработчиками, переводя сложные продуктовые требования в архитектуру фронтенда.",
		],
		achievements: [],
		technologies: ["React", "TypeScript"],
	},
];
