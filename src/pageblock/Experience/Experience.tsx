"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
	HankoMark,
	SpiderLilyMark,
} from "@/components/UI/Effects/MangaAccents";
import { useLanguage } from "@/context/LanguageContext";
import { jobsData } from "@/data/jobs";

const EASE = [0.22, 1, 0.36, 1] as const;

export const Experience = () => {
	const { t, language } = useLanguage();
	const [activeIndex, setActiveIndex] = useState(0);

	const activeJob = jobsData[activeIndex] ?? jobsData[0];
	const cvFile =
		language === "ru"
			? "Aidar_Abdykaiymov_CV_RU.pdf"
			: "Aidar_Abdykaiymov_CV.pdf";

	const descriptions =
		language === "ru" ? activeJob.descriptionRu : activeJob.description;
	const role = language === "ru" ? activeJob.roleRu : activeJob.role;
	const date = language === "ru" ? activeJob.dateRu : activeJob.date;
	const location =
		language === "ru"
			? activeJob.locationRu || t("experience.remote")
			: activeJob.location || "REMOTE";

	return (
		<section
			id="experience"
			className="relative w-full min-h-screen bg-main-white text-ink-900 px-6 py-14 md:px-10 md:py-20 lg:px-14 xl:px-20 font-inter overflow-x-clip"
		>
			<SpiderLilyMark className="hidden lg:block absolute -left-4 bottom-8 w-44 h-44 text-ink-900/20 rotate-12" />
			<div className="flex items-center justify-between border-b border-paper-300 pb-3 mb-10 md:mb-14 font-mono text-[0.6875rem] tracking-[0.14em] uppercase text-wash-200">
				<span>SHEET 02</span>
				<span>{t("experience.sectionTitle")}</span>
			</div>

			<div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-4">
				<motion.h2
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: EASE }}
					viewport={{ once: true }}
					className="font-koulen text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] uppercase tracking-[-0.01em] font-semibold"
				>
					{t("experience.mainTitle")}
				</motion.h2>

				<div className="flex items-center gap-4 font-mono text-xs tracking-[0.16em] uppercase text-wash-200 tabular-nums">
					<HankoMark label="歴" />
					<span>
						<span className="text-ink-900 font-semibold">
							{String(activeIndex + 1).padStart(2, "0")}
						</span>
						<span className="mx-1.5 opacity-40">/</span>
						<span>{String(jobsData.length).padStart(2, "0")}</span>
					</span>
				</div>
			</div>

			<div
				role="tablist"
				aria-label={t("experience.mainTitle")}
				className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar border-b border-paper-300 mb-8"
			>
				{jobsData.map((job, index) => {
					const isActive = index === activeIndex;
					return (
						<button
							key={job.id}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => setActiveIndex(index)}
							className={`relative shrink-0 px-3 py-3 text-left transition-colors cursor-pointer ${
								isActive ? "text-ink-900" : "text-wash-200"
							}`}
						>
							<span className="block font-mono text-[0.6rem] tracking-[0.14em] uppercase opacity-75">
								{String(index + 1).padStart(2, "0")}
							</span>
							<span className="block font-koulen text-sm font-semibold tracking-wide uppercase whitespace-nowrap">
								{job.company}
							</span>
							{isActive && (
								<motion.span
									layoutId="exp-mobile-tab"
									transition={{ type: "spring", stiffness: 360, damping: 32 }}
									className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent-orange"
								/>
							)}
						</button>
					);
				})}
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] xl:grid-cols-[330px_1fr] gap-10 lg:gap-16 xl:gap-24 items-start">
				<aside className="hidden lg:flex flex-col sticky top-24 gap-10 pr-6 border-r border-paper-300">
					<nav
						aria-label={t("experience.mainTitle")}
						className="flex flex-col gap-1"
					>
						{jobsData.map((job, index) => {
							const isActive = index === activeIndex;
							return (
								<button
									key={job.id}
									type="button"
									onClick={() => setActiveIndex(index)}
									aria-current={isActive ? "true" : undefined}
									className={`group relative w-full text-left pl-5 py-4 transition-colors duration-300 cursor-pointer ${
										isActive
											? "text-ink-900"
											: "text-wash-200 hover:text-ink-900"
									}`}
								>
									{isActive && (
										<motion.span
											layoutId="exp-active-bar"
											transition={{
												type: "spring",
												stiffness: 340,
												damping: 30,
											}}
											className="absolute left-0 top-3 bottom-3 w-[2px] bg-accent-orange"
										/>
									)}
									<div className="flex items-baseline justify-between gap-2 mb-1">
										<span className="font-mono text-[0.65rem] tracking-[0.16em] tabular-nums">
											{String(index + 1).padStart(2, "0")}
										</span>
										<span className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase opacity-75">
											{language === "ru" ? job.dateRu : job.date}
										</span>
									</div>
									<div className="font-koulen text-base font-semibold tracking-wide uppercase leading-snug">
										{job.company}
									</div>
									<div className="mt-1 text-xs text-wash-200">
										{language === "ru" ? job.roleRu : job.role}
									</div>
								</button>
							);
						})}
					</nav>

					<div className="pt-6 border-t border-paper-300 flex flex-col gap-4">
						<a
							href={cvFile}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-center justify-between border border-ink-900/20 bg-paper-200/50 px-4 py-3.5 transition-colors duration-300 hover:bg-ink-900 hover:text-paper-100 hover:border-ink-900"
						>
							<span className="font-mono text-[0.7rem] font-semibold tracking-[0.16em] uppercase">
								{t("experience.pdfLabel")}
							</span>
							<span className="font-mono text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
								↗
							</span>
						</a>
						<p className="text-[0.8125rem] leading-relaxed text-wash-200">
							{t("experience.freelanceDesc")}
						</p>
					</div>
				</aside>

				<div className="min-w-0">
					<AnimatePresence mode="wait">
						<motion.article
							key={`${activeJob.id}-${language}`}
							initial={{ opacity: 0, y: 12 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: 0.32, ease: EASE }}
							className="flex flex-col"
						>
							<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-ink-900/15">
								<div>
									<p className="font-mono text-[0.65rem] tracking-[0.16em] uppercase text-accent-orange mb-2">
										{role}
									</p>
									<h3 className="font-koulen text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.1] font-semibold tracking-[-0.01em] uppercase text-ink-900">
										{activeJob.company}
									</h3>
								</div>
								<div className="flex flex-col sm:items-end gap-1 font-mono text-[0.7rem] tracking-[0.12em] uppercase">
									<span className="font-semibold text-ink-900">{date}</span>
									<span className="text-wash-200">{location}</span>
								</div>
							</div>

							<ol className="divide-y divide-paper-300/80 mt-2">
								{descriptions.map((item, idx) => (
									<li
										key={item}
										className="grid grid-cols-[2.25rem_1fr] gap-3 py-5 items-baseline"
									>
										<span className="font-mono text-[0.7rem] font-semibold tracking-[0.1em] text-wash-200 tabular-nums">
											{String(idx + 1).padStart(2, "0")}
										</span>
										<p className="text-[0.95rem] md:text-[1rem] leading-[1.68] text-ink-800 max-w-2xl">
											{item}
										</p>
									</li>
								))}
							</ol>

							{activeJob.technologies.length > 0 && (
								<div className="mt-6 pt-5 border-t border-paper-300 flex flex-wrap items-center gap-2">
									{activeJob.technologies.map((tech) => (
										<span
											key={tech}
											className="border border-ink-900/15 bg-paper-200/50 px-3 py-1 font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase text-ink-900"
										>
											{tech}
										</span>
									))}
								</div>
							)}

							<div className="mt-10 pt-5 border-t border-paper-300 flex items-center justify-between font-mono text-[0.7rem] tracking-[0.14em] uppercase">
								<button
									type="button"
									onClick={() =>
										setActiveIndex((prev) => Math.max(0, prev - 1))
									}
									disabled={activeIndex === 0}
									className="py-1 text-ink-900 disabled:opacity-25 disabled:cursor-not-allowed hover:text-accent-orange transition-colors cursor-pointer"
								>
									← {language === "ru" ? "Назад" : "Prev"}
								</button>
								<button
									type="button"
									onClick={() =>
										setActiveIndex((prev) =>
											Math.min(jobsData.length - 1, prev + 1),
										)
									}
									disabled={activeIndex === jobsData.length - 1}
									className="py-1 text-ink-900 disabled:opacity-25 disabled:cursor-not-allowed hover:text-accent-orange transition-colors cursor-pointer"
								>
									{language === "ru" ? "Дальше" : "Next"} →
								</button>
							</div>
						</motion.article>
					</AnimatePresence>

					<div className="mt-10 pt-6 border-t border-paper-300 flex flex-col gap-3 lg:hidden">
						<a
							href={cvFile}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center justify-between border border-ink-900/20 bg-paper-200/60 px-4 py-3.5 text-ink-900 active:bg-ink-900 active:text-paper-100 transition-colors"
						>
							<span className="font-mono text-[0.7rem] font-semibold tracking-[0.16em] uppercase">
								{t("experience.pdfLabel")}
							</span>
							<span className="font-mono text-sm">↗</span>
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};
