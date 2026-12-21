"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const TitleReveal = () => {
	const ref = useRef<HTMLHeadingElement>(null);
	const inView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
	const { tList } = useLanguage();

	return (
		<h2
			ref={ref}
			className="max-w-[92vw] font-koulen font-semibold uppercase text-center leading-[1.02] tracking-[-0.02em] mb-10 text-ink-900 flex flex-wrap justify-center gap-x-[0.28em] text-[clamp(2.2rem,7.5vw,5rem)]"
		>
			{tList("contacts.getInTouch").map((word, i) => (
				<span key={`${word}-${i}`} className="overflow-hidden inline-block">
					<motion.span
						className="inline-block"
						initial={{ y: "110%" }}
						animate={inView ? { y: "0%" } : { y: "110%" }}
						transition={{
							duration: 0.9,
							delay: i * 0.14,
							ease: [0.22, 1, 0.36, 1],
						}}
					>
						{word}
					</motion.span>
				</span>
			))}
		</h2>
	);
};
