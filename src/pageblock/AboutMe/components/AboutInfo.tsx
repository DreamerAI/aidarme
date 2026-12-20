"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LANGUAGES, STATS, TECH_STACK } from "@/data/about";
import { useLanguage } from "@/context/LanguageContext";
import { AnimatedNumber } from "./AnimatedNumber";
import { TepigTooltip } from "./TepigTooltip";

const EASE = [0.22, 1, 0.36, 1] as const;

type TabKey = "profile" | "stack" | "languages";

export const AboutInfo = ({ inView }: { inView: boolean }) => {
	const { t, language } = useLanguage();
	const [activeTab, setActiveTab] = useState<TabKey>("profile");

	const tabs: { key: TabKey; num: string; label: string }[] = [
		{ key: "profile", num: "01", label: t("about.sections.profile") },
		{ key: "stack", num: "02", label: t("about.sections.techStack") },
		{ key: "languages", num: "03", label: t("about.sections.languages") },
	];

	return (
		<div className="flex-1 min-w-0 flex flex-col">
			<div
				role="tablist"
				aria-label={t("about.sectionTitle")}
				className="flex items-center gap-6 sm:gap-8 border-b border-paper-300 mb-8 overflow-x-auto no-scrollbar"
			>
				{tabs.map((tab) => {
					const isActive = tab.key === activeTab;
					return (
						<button
							key={tab.key}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => setActiveTab(tab.key)}
							className={`relative shrink-0 flex items-baseline gap-2 py-3 font-inter text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
								isActive
									? "text-ink-900"
									: "text-wash-200 hover:text-ink-900"
							}`}
						>
							<span
								className={`text-[0.68rem] tabular-nums ${
									isActive ? "text-accent-orange" : "opacity-60"
								}`}
							>
								{tab.num}
							</span>
							<span>{tab.label}</span>
							{isActive && (
								<motion.span
									layoutId="about-tab-line"
									transition={{
										type: "spring",
										stiffness: 380,
										damping: 32,
									}}
									className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent-orange"
								/>
							)}
						</button>
					);
				})}
			</div>

			<div className="min-h-[260px]">
				<AnimatePresence mode="wait">
					{activeTab === "profile" && (
						<motion.div
							key={`profile-${language}`}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: 0.28, ease: EASE }}
							className="flex flex-col gap-10"
						>
							<p className="font-inter text-[0.96rem] md:text-[1.02rem] leading-[1.72] text-ink-800 max-w-[54ch]">
								{t("about.bio")}{" "}
								<TepigTooltip>{t("about.pokemon")}</TepigTooltip>.
							</p>

							<div className="grid grid-cols-3 gap-6 max-w-md pt-6 border-t border-paper-300">
								{STATS.map((stat) => (
									<div key={stat.key} className="flex flex-col gap-1.5">
										<span className="font-koulen text-[1.8rem] md:text-[2.2rem] leading-none text-ink-900 tabular-nums font-semibold">
											<AnimatedNumber value={stat.value} inView={inView} />
										</span>
										<span className="font-inter text-[0.6875rem] font-medium tracking-[0.08em] uppercase text-wash-200 leading-snug whitespace-pre-line">
											{t(`about.stats.${stat.key}`)}
										</span>
									</div>
								))}
							</div>
						</motion.div>
					)}

					{activeTab === "stack" && (
						<motion.div
							key={`stack-${language}`}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: 0.28, ease: EASE }}
							className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6"
						>
							{TECH_STACK.map((group) => (
								<div key={group.key} className="flex flex-col gap-2">
									<span className="font-inter text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-wash-200">
										{t(`about.techLabel.${group.key}`)}
									</span>
									<div className="flex flex-wrap gap-1.5">
										{group.items.map((item) => (
											<span
												key={item}
												className="border border-ink-900/12 bg-paper-200/50 px-2.5 py-1 font-inter text-[0.8125rem] font-medium text-ink-900 transition-colors duration-200 hover:border-accent-orange hover:text-accent-orange cursor-default"
											>
												{item}
											</span>
										))}
									</div>
								</div>
							))}
						</motion.div>
					)}

					{activeTab === "languages" && (
						<motion.div
							key={`languages-${language}`}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: 0.28, ease: EASE }}
							className="grid grid-cols-2 gap-x-8 sm:gap-x-12 w-full"
						>
							{LANGUAGES.map((lang) => (
								<div
									key={lang.code}
									className="flex items-baseline justify-between py-4 border-b border-paper-300/80"
								>
									<span className="font-koulen text-xl md:text-2xl font-semibold tracking-wide text-ink-900">
										{lang.code}
									</span>
									<span className="font-inter text-sm font-medium text-wash-200 uppercase tracking-[0.12em]">
										{t(`about.langLevels.${lang.levelKey}`)}
									</span>
								</div>
							))}
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
};
