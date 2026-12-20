"use client";

import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL = "abdykayimovaidar@gmail.com";

export const PokeballButton = () => {
	const { language } = useLanguage();
	const ref = useRef<HTMLButtonElement>(null);
	const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const [position, setPosition] = useState({ x: 0, y: 0 });
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		return () => {
			if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
		};
	}, []);

	const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
		if (!ref.current) return;
		const { clientX, clientY } = e;
		const { left, top, width, height } = ref.current.getBoundingClientRect();
		const x = (clientX - (left - position.x + width / 2)) * 0.35;
		const y = (clientY - (top - position.y + height / 2)) * 0.35;
		setPosition({ x, y });
	};

	const handleMouseLeave = () => {
		setPosition({ x: 0, y: 0 });
	};

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
		} catch {
			window.location.href = `mailto:${EMAIL}`;
			return;
		}
		setCopied(true);
		if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
		resetTimerRef.current = setTimeout(() => setCopied(false), 2000);
	};

	const copiedLabel = language === "ru" ? "СКОПИРОВАНО" : "COPIED";

	return (
		<div className="relative flex flex-col items-center gap-4">
			<motion.button
				type="button"
				ref={ref}
				onClick={handleCopy}
				onMouseMove={handleMouseMove}
				onMouseLeave={handleMouseLeave}
				animate={{ x: position.x, y: position.y }}
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.94 }}
				transition={{ type: "spring", stiffness: 180, damping: 16, mass: 0.12 }}
				aria-label={language === "ru" ? "Скопировать email" : "Copy email"}
				className="relative w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center overflow-hidden group z-10 cursor-pointer shadow-[6px_6px_0px_0px_rgba(15,15,16,0.14)] hover:shadow-[10px_10px_0px_0px_rgba(15,15,16,0.2)] transition-shadow duration-300"
			>
				<svg
					viewBox="0 0 100 100"
					className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:rotate-12"
					aria-hidden="true"
				>
					<circle
						cx="50"
						cy="50"
						r="47"
						fill="#f4f2ee"
						stroke="#0b0b0c"
						strokeWidth="5"
					/>
					<path
						d="M 3 50 A 47 47 0 0 1 97 50 Z"
						className="fill-ink-900 group-hover:fill-accent-orange transition-colors duration-400"
					/>
					<path
						d="M 3 50 A 47 47 0 0 1 97 50"
						fill="none"
						stroke="#0b0b0c"
						strokeWidth="5"
					/>
					<line
						x1="3"
						y1="50"
						x2="97"
						y2="50"
						stroke="#0b0b0c"
						strokeWidth="5"
					/>
					<circle
						cx="50"
						cy="50"
						r="13"
						fill="#f4f2ee"
						stroke="#0b0b0c"
						strokeWidth="5"
					/>
					<circle
						cx="50"
						cy="50"
						r="4"
						className="fill-ink-900 group-hover:fill-accent-orange transition-colors duration-300 origin-center group-hover:scale-125"
					/>
				</svg>

				{copied && (
					<span className="absolute top-[20%] left-1/2 -translate-x-1/2 font-koulen text-lg md:text-2xl pointer-events-none text-paper-100 z-20">
						✓
					</span>
				)}
			</motion.button>

			<div className="h-6 flex items-center justify-center">
				<AnimatePresence mode="wait">
					{copied ? (
						<motion.span
							key="copied"
							initial={{ opacity: 0, y: 6, rotate: -3 }}
							animate={{ opacity: 1, y: 0, rotate: -1 }}
							exit={{ opacity: 0, y: -4 }}
							transition={{ duration: 0.2 }}
							className="inline-block border-2 border-accent-orange bg-accent-orange/10 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold tracking-[0.16em] text-accent-orange"
						>
							{copiedLabel} - {EMAIL}
						</motion.span>
					) : (
						<motion.span
							key="email"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="font-mono text-[0.65rem] tracking-[0.14em] text-wash-200"
						>
							{EMAIL}
						</motion.span>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
};
