"use client";

import {
	motion,
	useInView,
	useMotionTemplate,
	useMotionValue,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import Image from "next/image";
import type React from "react";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
	HankoMark,
	SpiderLilyMark,
} from "@/components/UI/Effects/MangaAccents";
import { AboutInfo } from "./components/AboutInfo";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const fadeRight = {
	hidden: { opacity: 0, x: -24 },
	visible: (delay: number) => ({
		opacity: 1,
		x: 0,
		transition: { duration: 0.7, delay: delay + 0.08, ease: EASE },
	}),
};

const staggerContainer = {
	hidden: { opacity: 0 },
	visible: (delay = 0) => ({
		opacity: 1,
		transition: {
			staggerChildren: 0.06,
			delayChildren: delay,
		},
	}),
};

const itemFadeUp = {
	hidden: { opacity: 0, y: 15 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: EASE },
	},
};

export const AboutMe = () => {
	const { t } = useLanguage();
	const headerRef = useRef<HTMLDivElement>(null);
	const bodyRef = useRef<HTMLDivElement>(null);
	const headerInView = useInView(headerRef, { once: true, amount: 0.2 });
	const bodyInView = useInView(bodyRef, { once: true, amount: 0.08 });

	const sectionRef = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});
	const y = useTransform(scrollYProgress, [0, 1], [-20, 20]);
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
		damping: 30,
		stiffness: 200,
	});
	const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
		damping: 30,
		stiffness: 200,
	});
	const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), {
		damping: 26,
		stiffness: 180,
	});
	const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), {
		damping: 26,
		stiffness: 180,
	});
	const sheenOpacity = useSpring(0, { damping: 24, stiffness: 200 });
	const foilBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(244,242,238,0.48) 0%, rgba(181,29,37,0.14) 30%, rgba(11,11,12,0.08) 56%, transparent 74%)`;

	const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
		mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
		sheenOpacity.set(1);
	};

	const resetMousePosition = () => {
		mouseX.set(0);
		mouseY.set(0);
		sheenOpacity.set(0);
	};

	return (
		<section
			id="about"
			ref={sectionRef}
			className="relative w-full min-h-[85vh] bg-main-white text-ink-900 px-6 py-14 md:px-10 md:py-20 lg:px-14 xl:px-20 overflow-x-clip font-inter flex flex-col justify-center"
		>
			<SpiderLilyMark className="hidden lg:block absolute right-6 bottom-8 w-44 h-44 text-ink-900/22" />

			<div className="relative z-10 flex items-center justify-between border-b border-paper-300 pb-3 mb-8 md:mb-12 font-mono text-[0.6875rem] tracking-[0.14em] uppercase text-wash-200">
				<span>SHEET 01</span>
				<span>{t("about.sectionTitle")}</span>
			</div>

			<motion.div
				ref={headerRef}
				variants={staggerContainer}
				initial="hidden"
				animate={headerInView ? "visible" : "hidden"}
				className="relative z-10 flex justify-between items-start mb-8 lg:mb-12"
			>
				<h2 className="font-koulen text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.08] tracking-[-0.01em] uppercase flex flex-wrap gap-x-3">
					{t("about.name").split(" ").map((word, wordIndex) => (
						<span key={`${word}-${wordIndex}`} className="flex overflow-hidden">
							{word.split("").map((character, characterIndex) => (
								<motion.span
									key={`${character}-${characterIndex}`}
									variants={itemFadeUp}
								>
									{character}
								</motion.span>
							))}
						</span>
					))}
				</h2>

				<motion.div
					variants={itemFadeUp}
					className="hidden md:flex items-center gap-3"
				>
					<HankoMark label="零" />
					<span className="inline-block border-2 border-accent-orange px-2.5 py-1 font-mono text-xs font-bold tracking-[0.18em] text-accent-orange rotate-[-2deg]">
						NO. 0498
					</span>
				</motion.div>
			</motion.div>

			<div
				ref={bodyRef}
				className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20 items-start"
			>
				<motion.div
					variants={fadeRight}
					initial="hidden"
					animate={bodyInView ? "visible" : "hidden"}
					custom={0}
					style={{ y }}
					className="shrink-0 w-full max-w-68 mx-auto lg:mx-0 lg:w-68 xl:w-76 lg:max-w-none"
				>
					<motion.div
						onMouseMove={handleMouseMove}
						onMouseLeave={resetMousePosition}
						style={{ rotateX, rotateY, transformPerspective: 1000 }}
						className="group relative w-full border border-ink-900/15 bg-paper-200 p-2.5 shadow-[6px_6px_0px_0px_rgba(11,11,12,0.08)]"
					>
						<div className="relative w-full aspect-3/4 overflow-hidden bg-ink-900/5 grayscale-0 lg:grayscale-30 lg:group-hover:grayscale-0 transition-[filter] duration-600">
							<motion.div
								className="absolute inset-0 z-10 bg-main-white"
								initial={{ scaleY: 1 }}
								animate={bodyInView ? { scaleY: 0 } : { scaleY: 1 }}
								transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
								style={{ originY: 0 }}
							/>
							<Image
								src="/images/aidar.webp"
								alt={t("about.name")}
								fill
								className="object-cover"
								sizes="(max-width: 1024px) 280px, 310px"
								priority
							/>
							<motion.div
								className="pointer-events-none absolute inset-0 z-20 mix-blend-soft-light"
								style={{
									background: foilBackground,
									opacity: sheenOpacity,
								}}
								aria-hidden="true"
							/>
						</div>
						<div className="mt-2.5 flex items-center justify-between font-mono text-[0.6rem] font-semibold tracking-[0.14em] uppercase text-ink-900">
							<span>AIDAR A.</span>
							<span className="text-accent-orange">LV.24 / FE</span>
						</div>
					</motion.div>
				</motion.div>

				<AboutInfo inView={bodyInView} />
			</div>
		</section>
	);
};
