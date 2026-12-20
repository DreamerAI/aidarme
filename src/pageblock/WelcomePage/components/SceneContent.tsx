"use client";

import { motion, type MotionValue } from "motion/react";
import type { CSSProperties } from "react";
import { HighlightedTitle } from "./HighlightedTitle";
import { useLanguage } from "@/context/LanguageContext";

const LETTERS = ["A", "I", "D", "A", "R", "."];
const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
	nameScale: MotionValue<number>;
	nameXDesktop: MotionValue<string>;
	nameYMobile: MotionValue<string>;
	titlesProgress: MotionValue<number>;
	titlesOpacity: MotionValue<number>;
	parallaxX: MotionValue<number>;
	parallaxY: MotionValue<number>;
	scrollHintOpacity: MotionValue<number>;
	variant: "dark" | "light";
};

export const SceneContent = ({
	nameScale,
	nameXDesktop,
	nameYMobile,
	titlesProgress,
	titlesOpacity,
	parallaxX,
	parallaxY,
	scrollHintOpacity,
	variant,
}: Props) => {
	const { t } = useLanguage();
	const mutedClass = variant === "dark" ? "text-wash-100" : "text-wash-200";
	const ruleClass =
		variant === "dark" ? "bg-paper-100/20" : "bg-ink-900/20";

	return (
		<div className="relative h-full w-full flex flex-col md:flex-row items-center justify-center overflow-hidden select-none px-6 md:px-10">
			<motion.div
				initial={{ opacity: 0, y: -6 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
				className={`pointer-events-none absolute top-7 left-6 md:top-10 md:left-10 font-mono text-[0.65rem] md:text-[0.7rem] tracking-[0.18em] uppercase ${mutedClass}`}
			>
				<span>NO. 0498</span>
			</motion.div>

			<motion.div
				style={{ x: parallaxX, y: parallaxY }}
				className="flex flex-col items-center md:items-start"
			>
				<motion.h1
					style={
						{
							"--name-scale": nameScale,
							"--name-x": nameXDesktop,
							"--name-y": nameYMobile,
						} as CSSProperties
					}
					className="welcome-name flex items-baseline leading-none text-center font-bold text-[3.2rem] sm:text-[4.6rem] md:text-[6.2rem] lg:text-[8.5rem] xl:text-[10rem] tracking-[-0.03em]"
				>
					{LETTERS.map((letter, index) => (
						<span
							key={`${letter}-${index}`}
							className="inline-block overflow-hidden"
						>
							<motion.span
								className={`inline-block ${letter === "." ? "text-accent-orange" : ""}`}
								initial={{ y: "105%", opacity: 0 }}
								animate={{ y: "0%", opacity: 1 }}
								transition={{
									duration: 0.8,
									delay: 0.08 + index * 0.055,
									ease: EASE,
								}}
							>
								{letter}
							</motion.span>
						</span>
					))}
				</motion.h1>

				<motion.div
					style={{ opacity: scrollHintOpacity }}
					className="mt-5 md:mt-3 flex flex-col items-center md:items-start gap-3 w-full max-w-[260px] md:max-w-[340px]"
				>
					<motion.span
						initial={{ scaleX: 0 }}
						animate={{ scaleX: 1 }}
						transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
						className={`block h-px w-full origin-left ${ruleClass}`}
						aria-hidden="true"
					/>
					<motion.p
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
						className={`font-mono text-[0.65rem] md:text-[0.7rem] tracking-[0.16em] uppercase text-center md:text-left ${mutedClass}`}
					>
						{t("welcome.subtitle")}
					</motion.p>
				</motion.div>
			</motion.div>

			<motion.div
				style={{ opacity: titlesOpacity, pointerEvents: titlesOpacity }}
				className="font-koulen uppercase text-lg md:text-2xl absolute bottom-[18%] md:bottom-auto md:right-16 lg:right-24 text-center md:text-left space-y-2 tracking-wide"
			>
				<HighlightedTitle
					text={t("welcome.title1")}
					progress={titlesProgress}
					range={[0.0, 0.33]}
				/>
				<HighlightedTitle
					text={t("welcome.title2")}
					progress={titlesProgress}
					range={[0.33, 0.66]}
				/>
				<HighlightedTitle
					text={t("welcome.title3")}
					progress={titlesProgress}
					range={[0.66, 1]}
				/>
			</motion.div>
		</div>
	);
};
