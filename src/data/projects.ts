export type Project = {
	id: string;
	title: string;
	category: string;
	categoryRu: string;
	year: string;
	image: string;
	description: string;
	descriptionRu: string;
	techStack: string[];
	galleryImages: string[];
	githubUrl?: string;
	liveUrl?: string;
	kanji?: string;
};

export const projectsData: Project[] = [
	{
		id: "abelotest",
		title: "ABELOTEST",
		category: "Web Application",
		categoryRu: "Веб-приложение",
		year: "2026",
		image: "/images/paper-ink-wash.jpg",
		description:
			"A modern Next.js and TypeScript application built with Zustand state management and Axios API integration. Focused on clean architecture and fast client-side state updates.",
		descriptionRu:
			"Современное приложение на Next.js и TypeScript со стейт-менеджментом на Zustand и интеграцией API через Axios. С упором на чистую архитектуру и быстрое обновление состояния.",
		techStack: ["Next.js", "React", "TypeScript", "Zustand", "Axios"],
		galleryImages: ["/images/paper-ink-wash.jpg"],
		githubUrl: "https://github.com/DreamerAI/abelotest",
		kanji: "試",
	},
	{
		id: "saign",
		title: "sAIgn",
		category: "Hackathon · URFUHACK",
		categoryRu: "Хакатон URFUHACK",
		year: "2023",
		image: "/images/paper-ink-wash.jpg",
		description:
			"A hackathon web application designed to help people communicate with users who have hearing impairments. Combines webcam capture, QR sharing, and fast async state with React Query and Redux Toolkit.",
		descriptionRu:
			"Веб-приложение с хакатона для общения с людьми с нарушениями слуха. Объединяет работу с веб-камерой, обмен по QR-коду и управление состоянием на React Query и Redux Toolkit.",
		techStack: [
			"React",
			"TypeScript",
			"Redux Toolkit",
			"React Query",
			"Webcam",
		],
		galleryImages: ["/images/paper-ink-wash.jpg"],
		githubUrl: "https://github.com/DreamerAI/URFUHACK",
		kanji: "声",
	},
	{
		id: "weather-me",
		title: "WEATHER-ME",
		category: "Multilingual App",
		categoryRu: "Мультиязычный сервис",
		year: "2023",
		image: "/images/paper-ink-wash.jpg",
		description:
			"A TypeScript weather app with real-time timezone handling via moment-timezone, Redux Toolkit state management, toast notifications, and full EN/RU localization with i18next.",
		descriptionRu:
			"Приложение прогноза погоды на TypeScript с учётом часовых поясов, управлением состоянием через Redux Toolkit, уведомлениями и локализацией на i18next.",
		techStack: ["React", "TypeScript", "Redux Toolkit", "i18next", "Sass"],
		galleryImages: ["/images/paper-ink-wash.jpg"],
		githubUrl: "https://github.com/DreamerAI/Weather-Me",
		liveUrl: "https://weather-me-gamma.vercel.app",
		kanji: "空",
	},
	{
		id: "swarmtronics",
		title: "SWARMTRONICS",
		category: "Product Landing",
		categoryRu: "Продуктовый сайт",
		year: "2022",
		image: "/images/paper-ink-wash.jpg",
		description:
			"An interactive product website featuring Chart.js data visualizations, swipeable sections, smooth Framer Motion transitions, and responsive multi-route navigation.",
		descriptionRu:
			"Интерактивный продуктовый сайт с визуализацией данных на Chart.js, свайп-секциями, плавными анимациями Framer Motion и адаптивной навигацией.",
		techStack: ["React", "Chart.js", "Framer Motion", "React Router"],
		galleryImages: ["/images/paper-ink-wash.jpg"],
		githubUrl: "https://github.com/DreamerAI/swarmtronics",
		liveUrl: "https://swarmtronics.vercel.app",
		kanji: "機",
	},
	{
		id: "rasema2",
		title: "RASEMA",
		category: "Web Interface",
		categoryRu: "Веб-интерфейс",
		year: "2023",
		image: "/images/paper-ink-wash.jpg",
		description:
			"A fast React and Vite web project with multilingual i18next support and smooth Framer Motion transitions.",
		descriptionRu:
			"Быстрый веб-проект на React и Vite с мультиязычной поддержкой i18next и плавными переходами на Framer Motion.",
		techStack: ["React", "Vite", "Framer Motion", "i18next"],
		galleryImages: ["/images/paper-ink-wash.jpg"],
		githubUrl: "https://github.com/DreamerAI/rasema2",
		liveUrl: "https://rasema2.vercel.app",
		kanji: "風",
	},
];
