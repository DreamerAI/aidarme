"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import {
	EnsoMark,
	HankoMark,
	SpiderLilyMark,
} from "@/components/UI/Effects/MangaAccents";
import { useLanguage } from "@/context/LanguageContext";
import { type Project, projectsData } from "@/data/projects";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
	project: Project;
};

export default function ProjectPageClient({ project }: Props) {
	const { t, language } = useLanguage();

	const currentIndex = projectsData.findIndex((p) => p.id === project.id);
	const nextProject =
		projectsData[(currentIndex + 1) % projectsData.length] ?? project;
	const prevProject =
		projectsData[
			(currentIndex - 1 + projectsData.length) % projectsData.length
		] ?? project;

	const category = language === "ru" ? project.categoryRu : project.category;
	const description =
		language === "ru" ? project.descriptionRu : project.description;

	return (
		<main className="relative min-h-screen bg-paper-100 text-ink-900 font-inter overflow-x-clip">
			<header className="flex items-center justify-between px-6 md:px-12 lg:px-20 pt-6 md:pt-10 pb-4 border-b border-paper-300">
				<Link
					href="/#projects"
					className="group inline-flex items-center gap-2 font-mono text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-ink-900 hover:text-accent-orange transition-colors"
				>
					<span className="transition-transform group-hover:-translate-x-1">
						←
					</span>
					<span>{t("projects.back")}</span>
				</Link>

				<div className="flex items-center gap-4 pr-16 md:pr-20 font-mono text-[0.65rem] tracking-[0.16em] uppercase text-wash-200 tabular-nums">
					<span>
						NO. {String(Math.max(0, currentIndex) + 1).padStart(2, "0")} /{" "}
						{String(projectsData.length).padStart(2, "0")}
					</span>
				</div>
			</header>

			<section className="relative mx-auto max-w-6xl px-6 md:px-12 lg:px-20 py-14 md:py-20">
				<SpiderLilyMark className="hidden lg:block absolute -right-4 top-10 w-44 h-44 text-ink-900/18" />

				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.65, ease: EASE }}
					className="relative z-10 pb-10 border-b border-ink-900/15"
				>
					<div className="flex flex-wrap items-center gap-3 mb-5">
						<HankoMark label={project.kanji ?? "作"} />
						<span className="font-mono text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-accent-orange">
							{category}
						</span>
						<span className="font-mono text-[0.68rem] tracking-[0.14em] uppercase text-wash-200 ml-auto">
							{project.year}
						</span>
					</div>

					<h1
						className="font-koulen text-[clamp(2rem,5.5vw,4.2rem)] leading-[1.02] font-semibold tracking-[-0.015em] uppercase text-ink-900"
						style={{
							viewTransitionName: `project-title-${project.id}`,
							width: "fit-content",
						}}
					>
						{project.title}
					</h1>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
					className="relative z-10 mt-10 aspect-16/10 w-full overflow-hidden border border-ink-900/15 bg-ink-900"
				>
					<Image
						src={project.image}
						alt={project.title}
						fill
						priority
						sizes="(max-width: 1024px) 100vw, 1100px"
						className="object-cover"
					/>
				</motion.div>

				<div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 py-12 md:py-16">
					<motion.div
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
						className="flex flex-col justify-between gap-10"
					>
						<div>
							<h2 className="font-inter text-[0.75rem] font-semibold tracking-[0.14em] uppercase text-wash-200 mb-5">
								{t("projects.aboutProject")}
							</h2>
							<p className="font-inter text-[1rem] md:text-[1.08rem] leading-[1.72] text-ink-800 max-w-[50ch]">
								{description}
							</p>
						</div>

						<div className="flex flex-wrap items-center gap-3 pt-4">
							{project.liveUrl && (
								<a
									href={project.liveUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="group inline-flex items-center gap-2 bg-ink-900 text-paper-100 px-5 py-3 font-mono text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors hover:bg-accent-orange"
								>
									<span>{language === "ru" ? "Открыть сайт" : "Live"}</span>
									<span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
										↗
									</span>
								</a>
							)}
							{project.githubUrl && (
								<a
									href={project.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="group inline-flex items-center gap-2 border border-ink-900/25 px-5 py-3 font-mono text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-ink-900 transition-colors hover:border-ink-900 hover:bg-paper-200"
								>
									<span>GitHub</span>
									<span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
										↗
									</span>
								</a>
							)}
						</div>
					</motion.div>

					<motion.aside
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
						className="relative border border-ink-900/15 bg-paper-200/55 p-7 md:p-9 flex flex-col justify-between overflow-hidden"
					>
						<EnsoMark className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 text-ink-900/10" />

						<div className="relative z-10 flex flex-col gap-6">
							<div className="flex items-baseline justify-between border-b border-paper-300 pb-3">
								<span className="font-inter text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-wash-200">
									{language === "ru" ? "Год" : "Year"}
								</span>
								<span className="font-mono text-sm font-semibold text-ink-900">
									{project.year}
								</span>
							</div>

							<div className="flex items-baseline justify-between border-b border-paper-300 pb-3">
								<span className="font-inter text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-wash-200">
									{language === "ru" ? "Формат" : "Category"}
								</span>
								<span className="font-inter text-sm font-medium text-ink-900 text-right">
									{category}
								</span>
							</div>

							<div>
								<h2 className="font-inter text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-wash-200 mb-3">
									{t("projects.technologies")}
								</h2>
								<div className="flex flex-wrap gap-2">
									{project.techStack.map((tech) => (
										<span
											key={tech}
											className="border border-ink-900/15 bg-paper-100 px-3 py-1 font-inter text-[0.8125rem] font-medium text-ink-900"
										>
											{tech}
										</span>
									))}
								</div>
							</div>
						</div>

						<div className="relative z-10 mt-10 pt-4 border-t border-paper-300 flex items-center justify-between">
							<span className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-wash-200">
								Archive Plate
							</span>
							<span
								className="font-koulen text-3xl text-ink-900/20 select-none"
								aria-hidden="true"
							>
								{project.kanji ?? "作"}
							</span>
						</div>
					</motion.aside>
				</div>

				<nav
					aria-label="Project navigation"
					className="relative z-10 mt-8 pt-6 border-t border-paper-300 flex items-center justify-between gap-4 font-mono text-[0.7rem] tracking-[0.14em] uppercase"
				>
					<Link
						href={`/projects/${prevProject.id}`}
						className="group flex flex-col items-start gap-1 text-ink-900 hover:text-accent-orange transition-colors"
					>
						<span className="text-[0.6rem] text-wash-200">
							← {language === "ru" ? "Предыдущий" : "Prev"}
						</span>
						<span className="font-koulen text-base md:text-lg font-semibold tracking-wide">
							{prevProject.title}
						</span>
					</Link>

					<Link
						href={`/projects/${nextProject.id}`}
						className="group flex flex-col items-end gap-1 text-ink-900 hover:text-accent-orange transition-colors text-right"
					>
						<span className="text-[0.6rem] text-wash-200">
							{language === "ru" ? "Следующий" : "Next"} →
						</span>
						<span className="font-koulen text-base md:text-lg font-semibold tracking-wide">
							{nextProject.title}
						</span>
					</Link>
				</nav>
			</section>
		</main>
	);
}
