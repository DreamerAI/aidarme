"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export const SpiderLilyMark = ({
	className = "",
}: {
	className?: string;
}) => (
	<motion.svg
		viewBox="0 0 120 120"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.25"
		strokeLinecap="round"
		aria-hidden="true"
		initial="hidden"
		whileInView="visible"
		viewport={{ once: true, margin: "-40px" }}
		className={`pointer-events-none select-none ${className}`}
	>
		<motion.path
			d="M60 116 C59 94, 62 76, 60 58"
			variants={{
				hidden: { pathLength: 0, opacity: 0 },
				visible: {
					pathLength: 1,
					opacity: 1,
					transition: { duration: 1.0, ease: EASE },
				},
			}}
		/>
		{[
			"M60 58 C48 44, 30 42, 16 50",
			"M60 58 C44 38, 28 24, 18 16",
			"M60 58 C56 36, 48 18, 44 8",
			"M60 58 C64 36, 72 18, 76 8",
			"M60 58 C76 38, 92 24, 102 16",
			"M60 58 C72 44, 90 42, 104 50",
		].map((d, index) => (
			<motion.path
				key={d}
				d={d}
				variants={{
					hidden: { pathLength: 0, opacity: 0 },
					visible: {
						pathLength: 1,
						opacity: 0.9,
						transition: {
							duration: 0.8,
							delay: 0.2 + index * 0.07,
							ease: EASE,
						},
					},
				}}
			/>
		))}
		{[
			"M60 58 C42 54, 24 62, 12 72",
			"M60 58 C78 54, 96 62, 108 72",
			"M60 58 C50 48, 36 34, 26 24",
			"M60 58 C70 48, 84 34, 94 24",
		].map((d, index) => (
			<motion.path
				key={d}
				d={d}
				strokeWidth="0.9"
				className="text-accent-orange"
				variants={{
					hidden: { pathLength: 0, opacity: 0 },
					visible: {
						pathLength: 1,
						opacity: 0.75,
						transition: {
							duration: 0.85,
							delay: 0.55 + index * 0.07,
							ease: EASE,
						},
					},
				}}
			/>
		))}
		{[
			[12, 72],
			[108, 72],
			[26, 24],
			[94, 24],
		].map(([cx, cy], index) => (
			<motion.circle
				key={`${cx}-${cy}`}
				cx={cx}
				cy={cy}
				r="1.8"
				fill="currentColor"
				stroke="none"
				className="text-accent-orange"
				variants={{
					hidden: { scale: 0, opacity: 0 },
					visible: {
						scale: 1,
						opacity: 0.85,
						transition: {
							duration: 0.35,
							delay: 1.05 + index * 0.06,
							ease: EASE,
						},
					},
				}}
			/>
		))}
	</motion.svg>
);

export const HankoMark = ({
	label = "A",
	className = "",
}: {
	label?: string;
	className?: string;
}) => (
	<motion.span
		initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
		whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
		viewport={{ once: true, margin: "-40px" }}
		transition={{ duration: 0.45, ease: EASE }}
		aria-hidden="true"
		className={`inline-flex h-6 w-6 items-center justify-center border-[1.5px] border-accent-orange font-mono text-[0.65rem] font-bold leading-none text-accent-orange select-none ${className}`}
	>
		{label}
	</motion.span>
);

export const EnsoMark = ({ className = "" }: { className?: string }) => (
	<motion.svg
		viewBox="0 0 100 100"
		fill="none"
		stroke="currentColor"
		strokeWidth="2.2"
		strokeLinecap="round"
		aria-hidden="true"
		initial="hidden"
		whileInView="visible"
		viewport={{ once: true, margin: "-20px" }}
		className={`pointer-events-none select-none ${className}`}
	>
		<motion.path
			d="M74 22 C58 8, 28 12, 16 32 C4 54, 12 80, 36 88 C60 96, 86 80, 88 54"
			variants={{
				hidden: { pathLength: 0, opacity: 0 },
				visible: {
					pathLength: 1,
					opacity: 1,
					transition: { duration: 1.3, ease: EASE },
				},
			}}
		/>
	</motion.svg>
);
