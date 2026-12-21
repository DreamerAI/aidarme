"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { EnsoMark, HankoMark } from "@/components/UI/Effects/MangaAccents";
import { TransitionLink } from "@/components/utils/TransitionLinks";
import { type Language, useLanguage } from "@/context/LanguageContext";
import { type Project, projectsData } from "@/data/projects";

const EASE = [0.22, 1, 0.36, 1] as const;

type TurnState = {
	targetIndex: number;
	direction: 1 | -1;
};

type PageFaceProps = {
	project: Project;
	index: number;
	language: Language;
	t: (key: string) => string;
	enableViewTransition?: boolean;
};

const LeftPageFace = ({
	project,
	index,
	language,
	enableViewTransition = false,
}: Omit<PageFaceProps, "t">) => {
	const category = language === "ru" ? project.categoryRu : project.category;

	return (
		<div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9 lg:p-10 border-b lg:border-b-0 lg:border-r border-paper-300 bg-paper-200 overflow-hidden">
			<EnsoMark className="pointer-events-none absolute -right-8 -bottom-8 w-40 h-40 text-ink-900/8" />

			<div className="relative z-10 flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.14em] uppercase text-wash-200">
				<span>NO. {String(index + 1).padStart(2, "0")}</span>
				<span>{project.year}</span>
			</div>

			<div className="relative z-10 my-5 w-full aspect-16/10 overflow-hidden border border-ink-900/15 bg-ink-900">
				<Image
					src={project.image}
					alt={project.title}
					fill
					sizes="(max-width: 1024px) 90vw, 46vw"
					className="object-cover"
				/>
			</div>

			<div className="relative z-10 flex items-end justify-between gap-4">
				<div>
					<span className="block font-mono text-[0.6875rem] tracking-[0.14em] uppercase text-accent-orange mb-1.5">
						{category}
					</span>
					<h3
						className="font-koulen text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.06] font-semibold tracking-[-0.01em] uppercase text-ink-900"
						style={
							enableViewTransition
								? { viewTransitionName: `project-title-${project.id}` }
								: undefined
						}
					>
						{project.title}
					</h3>
				</div>
				<span
					className="font-koulen text-2xl text-ink-900/25 select-none shrink-0"
					aria-hidden="true"
				>
					{project.kanji ?? "作"}
				</span>
			</div>
		</div>
	);
};

const RightPageFace = ({ project, language, t }: PageFaceProps) => {
	const description =
		language === "ru" ? project.descriptionRu : project.description;

	return (
		<div className="flex h-full w-full flex-col justify-between p-7 sm:p-10 lg:p-12 bg-paper-100 overflow-hidden">
			<div>
				<p className="font-inter text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-wash-200 mb-4">
					{t("projects.aboutProject")}
				</p>
				<p className="font-inter text-[0.95rem] md:text-[1rem] leading-[1.68] text-ink-800 max-w-[46ch]">
					{description}
				</p>

				<div className="mt-7 pt-5 border-t border-paper-300">
					<p className="font-inter text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-wash-200 mb-3">
						{t("projects.technologies")}
					</p>
					<div className="flex flex-wrap gap-1.5">
						{project.techStack.map((tech) => (
							<span
								key={tech}
								className="border border-ink-900/15 bg-paper-200/55 px-2.5 py-1 font-inter text-[0.8125rem] font-medium text-ink-900"
							>
								{tech}
							</span>
						))}
					</div>
				</div>
			</div>

			<div className="mt-8 pt-5 border-t border-paper-300 flex flex-wrap items-center gap-3">
				{project.liveUrl && (
					<a
						href={project.liveUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="group inline-flex items-center gap-2 bg-ink-900 text-paper-100 px-4 py-2.5 font-mono text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors hover:bg-accent-orange"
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
						className="group inline-flex items-center gap-2 border border-ink-900/25 px-4 py-2.5 font-mono text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-ink-900 transition-colors hover:border-ink-900 hover:bg-paper-200"
					>
						<span>GitHub</span>
						<span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
							↗
						</span>
					</a>
				)}
				<TransitionLink
					href={`/projects/${project.id}`}
					className="ml-auto font-mono text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-wash-200 hover:text-accent-orange transition-colors"
				>
					{t("projects.view")} →
				</TransitionLink>
			</div>
		</div>
	);
};

export const Projects = () => {
	const { t, language } = useLanguage();
	const [activeIndex, setActiveIndex] = useState(0);
	const [turn, setTurn] = useState<TurnState | null>(null);
	const [mobileDir, setMobileDir] = useState(1);

	const currentProject = projectsData[activeIndex] ?? projectsData[0];
	const targetProject = turn
		? (projectsData[turn.targetIndex] ?? currentProject)
		: currentProject;
	const displayIndex = turn ? turn.targetIndex : activeIndex;

	const baseLeftIndex =
		turn && turn.direction === -1 ? turn.targetIndex : activeIndex;
	const baseRightIndex =
		turn && turn.direction === 1 ? turn.targetIndex : activeIndex;
	const baseLeftProject = projectsData[baseLeftIndex] ?? currentProject;
	const baseRightProject = projectsData[baseRightIndex] ?? currentProject;

	const goTo = (nextIndex: number) => {
		if (turn) return;
		const wrapped =
			(nextIndex + projectsData.length) % projectsData.length;
		if (wrapped === activeIndex) return;
		const direction: 1 | -1 = nextIndex > activeIndex ? 1 : -1;
		setMobileDir(direction);
		if (typeof window !== "undefined" && window.innerWidth < 1024) {
			setActiveIndex(wrapped);
			return;
		}
		setTurn({ targetIndex: wrapped, direction });
	};

	const finishTurn = () => {
		if (!turn) return;
		setActiveIndex(turn.targetIndex);
		setTurn(null);
	};

	return (
		<section
			id="projects"
			className="relative w-full min-h-screen bg-ink-900 text-paper-100 px-6 py-16 md:px-10 md:py-24 lg:px-14 xl:px-20 font-inter overflow-x-clip flex flex-col justify-center"
		>
			<div className="flex items-center justify-between border-b border-paper-100/15 pb-3 mb-10 md:mb-14 font-mono text-[0.6875rem] tracking-[0.14em] uppercase text-wash-100">
				<span>SHEET 03</span>
				<span>{t("projects.sectionTitle")}</span>
			</div>

			<div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10 md:mb-14">
				<motion.h2
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: EASE }}
					viewport={{ once: true }}
					className="font-koulen text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.01em] uppercase"
				>
					{t("projects.mainTitle")}
				</motion.h2>

				<div className="flex items-center gap-4 font-mono text-xs tracking-[0.16em] uppercase text-wash-100 tabular-nums">
					<HankoMark
						label={(projectsData[displayIndex] ?? currentProject).kanji ?? "作"}
					/>
					<span>
						<span className="text-paper-100 font-semibold">
							{String(displayIndex + 1).padStart(2, "0")}
						</span>
						<span className="mx-1.5 opacity-40">/</span>
						<span>{String(projectsData.length).padStart(2, "0")}</span>
					</span>
				</div>
			</div>

			<div className="relative mx-auto w-full max-w-6xl">
				<div
					className="hidden lg:block relative w-full h-[500px] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.6)]"
					style={{ perspective: "2200px" }}
				>
					<div className="grid h-full w-full grid-cols-2 border border-ink-900/20 bg-paper-100 text-ink-900">
						<LeftPageFace
							project={baseLeftProject}
							index={baseLeftIndex}
							language={language}
							enableViewTransition={!turn}
						/>
						<RightPageFace
							project={baseRightProject}
							index={baseRightIndex}
							language={language}
							t={t}
						/>
					</div>

					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-10 w-10 bg-linear-to-r from-ink-900/12 via-ink-900/6 to-transparent"
					/>

					{turn && (
						<motion.div
							key={`leaf-${activeIndex}-${turn.targetIndex}`}
							initial={{ rotateY: 0 }}
							animate={{ rotateY: turn.direction === 1 ? -180 : 180 }}
							transition={{ duration: 0.72, ease: EASE }}
							onAnimationComplete={finishTurn}
							style={{
								transformStyle: "preserve-3d",
								transformOrigin:
									turn.direction === 1 ? "left center" : "right center",
							}}
							className={`absolute inset-y-0 z-20 w-1/2 text-ink-900 ${
								turn.direction === 1 ? "left-1/2" : "left-0"
							}`}
						>
							<div
								style={{ backfaceVisibility: "hidden" }}
								className="absolute inset-0"
							>
								{turn.direction === 1 ? (
									<RightPageFace
										project={currentProject}
										index={activeIndex}
										language={language}
										t={t}
									/>
								) : (
									<LeftPageFace
										project={currentProject}
										index={activeIndex}
										language={language}
									/>
								)}
								<motion.div
									aria-hidden="true"
									initial={{ opacity: 0 }}
									animate={{ opacity: [0, 0.22, 0.35] }}
									transition={{ duration: 0.72, ease: EASE }}
									className="pointer-events-none absolute inset-0 bg-ink-900"
								/>
							</div>

							<div
								style={{
									backfaceVisibility: "hidden",
									transform: "rotateY(180deg)",
								}}
								className="absolute inset-0"
							>
								{turn.direction === 1 ? (
									<LeftPageFace
										project={targetProject}
										index={turn.targetIndex}
										language={language}
									/>
								) : (
									<RightPageFace
										project={targetProject}
										index={turn.targetIndex}
										language={language}
										t={t}
									/>
								)}
								<motion.div
									aria-hidden="true"
									initial={{ opacity: 0.28 }}
									animate={{ opacity: [0.28, 0.14, 0] }}
									transition={{ duration: 0.72, ease: EASE }}
									className="pointer-events-none absolute inset-0 bg-ink-900"
								/>
							</div>
						</motion.div>
					)}
				</div>

				<div className="lg:hidden" style={{ perspective: "1400px" }}>
					<AnimatePresence mode="wait" custom={mobileDir}>
						<motion.article
							key={`${currentProject.id}-${language}`}
							custom={mobileDir}
							initial={{
								opacity: 0,
								rotateY: mobileDir > 0 ? 18 : -18,
								x: mobileDir > 0 ? 16 : -16,
							}}
							animate={{
								opacity: 1,
								rotateY: 0,
								x: 0,
								transition: { duration: 0.42, ease: EASE },
							}}
							exit={{
								opacity: 0,
								rotateY: mobileDir > 0 ? -16 : 16,
								x: mobileDir > 0 ? -14 : 14,
								transition: { duration: 0.26, ease: EASE },
							}}
							onAnimationComplete={() => {
								if (turn) finishTurn();
							}}
							className="border border-ink-900/20 bg-paper-100 text-ink-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)]"
						>
							<LeftPageFace
								project={currentProject}
								index={activeIndex}
								language={language}
								enableViewTransition
							/>
							<RightPageFace
								project={currentProject}
								index={activeIndex}
								language={language}
								t={t}
							/>
						</motion.article>
					</AnimatePresence>
				</div>

				<div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[0.7rem] tracking-[0.14em] uppercase">
					<button
						type="button"
						onClick={() => goTo(activeIndex - 1)}
						disabled={Boolean(turn)}
						className="py-1.5 text-paper-100 hover:text-accent-orange disabled:opacity-40 transition-colors cursor-pointer"
					>
						← {language === "ru" ? "Пред" : "Prev"}
					</button>

					<div className="flex items-center gap-2">
						{projectsData.map((item, idx) => {
							const isActive = idx === displayIndex;
							return (
								<button
									key={item.id}
									type="button"
									onClick={() => goTo(idx)}
									disabled={Boolean(turn)}
									aria-label={item.title}
									className={`h-8 min-w-8 px-2 font-mono text-[0.65rem] tracking-[0.1em] transition-colors cursor-pointer border disabled:cursor-wait ${
										isActive
											? "border-accent-orange bg-accent-orange text-paper-100 font-semibold"
											: "border-paper-100/20 text-wash-100 hover:border-paper-100/60 hover:text-paper-100"
									}`}
								>
									{String(idx + 1).padStart(2, "0")}
								</button>
							);
						})}
					</div>

					<button
						type="button"
						onClick={() => goTo(activeIndex + 1)}
						disabled={Boolean(turn)}
						className="py-1.5 text-paper-100 hover:text-accent-orange disabled:opacity-40 transition-colors cursor-pointer"
					>
						{language === "ru" ? "След" : "Next"} →
					</button>
				</div>
			</div>
		</section>
	);
};
