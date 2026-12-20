"use client";

import {
	motion,
	useMotionValue,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import type React from "react";
import { useRef } from "react";
import {
	EnsoMark,
	SpiderLilyMark,
} from "@/components/UI/Effects/MangaAccents";
import { SceneContent } from "./components/SceneContent";

const SLANT = 16;

export const WelcomePageV2 = () => {
	const containerRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start start", "end end"],
	});

	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const smoothX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
		stiffness: 180,
		damping: 26,
	});
	const smoothY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), {
		stiffness: 180,
		damping: 26,
	});
	const artMouseX = useSpring(useTransform(mouseX, [-0.5, 0.5], [22, -22]), {
		stiffness: 120,
		damping: 24,
	});
	const artMouseY = useSpring(useTransform(mouseY, [-0.5, 0.5], [16, -16]), {
		stiffness: 120,
		damping: 24,
	});

	const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
		mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
	};

	const handleMouseLeave = () => {
		mouseX.set(0);
		mouseY.set(0);
	};

	const nameScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.88]);
	const nameXDesktop = useTransform(scrollYProgress, [0, 0.3], ["0%", "-24%"]);
	const nameYMobile = useTransform(scrollYProgress, [0, 0.3], ["0%", "-34%"]);

	const titlesProgress = useTransform(scrollYProgress, [0.3, 0.9], [0, 1], {
		clamp: true,
	});
	const titlesOpacity = useTransform(titlesProgress, [0, 0.05], [0, 1]);

	const wipeProgress = useTransform(scrollYProgress, [0.38, 1], [0, 1], {
		clamp: true,
	});

	const edgeLeftY = useTransform(
		wipeProgress,
		(v) => (1 - v) * (100 + SLANT),
	);
	const edgeRightY = useTransform(
		wipeProgress,
		(v) => (1 - v) * (100 + SLANT) - SLANT,
	);

	const wipeClipPath = useTransform(wipeProgress, (v) => {
		const left = (1 - v) * (100 + SLANT);
		const right = left - SLANT;
		return `polygon(0% ${left}%, 100% ${right}%, 100% 100%, 0% 100%)`;
	});

	const lightTextClipPath = useTransform(wipeProgress, (v) => {
		const left = (1 - v) * (100 + SLANT);
		const right = left - SLANT;
		return `polygon(0% 0%, 100% 0%, 100% ${right}%, 0% ${left}%)`;
	});

	const wipeEdgeOpacity = useTransform(
		wipeProgress,
		[0, 0.04, 0.96, 1],
		[0, 1, 1, 0],
	);

	const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
	const heroArtScrollY = useTransform(scrollYProgress, [0, 1], [0, -60]);

	const sceneProps = {
		nameScale,
		nameXDesktop,
		nameYMobile,
		titlesProgress,
		titlesOpacity,
		parallaxX: smoothX,
		parallaxY: smoothY,
		scrollHintOpacity,
	};

	return (
		<motion.div
			id="home"
			ref={containerRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			className="relative h-[180vh] w-full isolate"
		>
			<div className="sticky top-0 h-screen w-full overflow-hidden bg-ink-900">
				<motion.div
					style={{ clipPath: lightTextClipPath }}
					className="absolute inset-0 z-10 text-paper-100 pointer-events-none"
				>
					<motion.div
						style={{ x: artMouseX, y: heroArtScrollY }}
						className="pointer-events-none absolute -right-6 -bottom-6 md:right-8 md:bottom-8 select-none will-change-transform"
						aria-hidden="true"
					>
						<SpiderLilyMark className="w-44 h-44 md:w-64 md:h-64 text-paper-100/25" />
					</motion.div>
					<motion.div
						style={{ x: smoothX, y: artMouseY }}
						className="pointer-events-none absolute left-8 bottom-12 md:left-14 md:bottom-16 select-none will-change-transform"
						aria-hidden="true"
					>
						<EnsoMark className="w-16 h-16 md:w-20 md:h-20 text-paper-100/18" />
					</motion.div>
					<SceneContent {...sceneProps} variant="dark" />
				</motion.div>

				<motion.div
					style={{ clipPath: wipeClipPath }}
					className="absolute inset-0 z-10 bg-paper-100 text-ink-900"
				>
					<SceneContent {...sceneProps} variant="light" />
				</motion.div>

				<motion.svg
					viewBox="0 0 100 100"
					preserveAspectRatio="none"
					style={{ opacity: wipeEdgeOpacity }}
					className="pointer-events-none absolute inset-0 z-20 h-full w-full"
					aria-hidden="true"
				>
					<motion.line
						x1="0"
						x2="100"
						y1={edgeLeftY}
						y2={edgeRightY}
						stroke="#b51d25"
						strokeWidth="2"
						vectorEffect="non-scaling-stroke"
					/>
				</motion.svg>
			</div>
		</motion.div>
	);
};
