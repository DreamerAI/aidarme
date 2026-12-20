"use client";

import { motion } from "motion/react";
import { type Language, useLanguage } from "@/context/LanguageContext";

const OPTIONS: Language[] = ["en", "ru"];

export const LanguageSelector = () => {
	const { language, setLanguage } = useLanguage();

	return (
		<nav
			aria-label="Language switcher"
			className="fixed top-6 right-6 md:top-10 md:right-10 z-100 flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.18em] uppercase select-none text-paper-100 mix-blend-difference"
		>
			{OPTIONS.map((option, index) => {
				const isActive = language === option;
				return (
					<div key={option} className="flex items-center gap-3">
						{index > 0 && (
							<span className="opacity-35 pointer-events-none" aria-hidden="true">
								/
							</span>
						)}
						<button
							type="button"
							onClick={() => setLanguage(option)}
							aria-pressed={isActive}
							className={`relative py-1 cursor-pointer transition-opacity duration-300 ${
								isActive ? "opacity-100 font-semibold" : "opacity-45 hover:opacity-80"
							}`}
						>
							{option}
							{isActive && (
								<motion.span
									layoutId="lang-underline"
									transition={{
										type: "spring",
										stiffness: 380,
										damping: 32,
									}}
									className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-paper-100"
								/>
							)}
						</button>
					</div>
				);
			})}
		</nav>
	);
};
