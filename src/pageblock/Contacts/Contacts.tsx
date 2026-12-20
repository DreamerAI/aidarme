"use client";

import {
	motion,
	useMotionValue,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
	EnsoMark,
	HankoMark,
} from "@/components/UI/Effects/MangaAccents";
import { SOCIAL_LINKS } from "@/data/socials";
import { useLanguage } from "@/context/LanguageContext";
import { TitleReveal } from "./components/TitleReveal";
import { PokeballButton } from "./components/PokeballButton";

export const Contacts = () => {
	const { t } = useLanguage();
	const sectionRef = useRef<HTMLElement>(null);

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end end"],
	});

	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const artMouseX = useSpring(useTransform(mouseX, [-0.5, 0.5], [18, -18]), {
		stiffness: 110,
		damping: 24,
	});
	const artMouseY = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
		stiffness: 110,
		damping: 24,
	});

	const artScrollY = useTransform(scrollYProgress, [0, 1], ["-8%", "6%"]);
	const artScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.16]);

	useEffect(() => {
		const handlePointerMove = (event: PointerEvent) => {
			if (!sectionRef.current) return;
			const rect = sectionRef.current.getBoundingClientRect();
			mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
			mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
		};
		window.addEventListener("pointermove", handlePointerMove, {
			passive: true,
		});
		return () => window.removeEventListener("pointermove", handlePointerMove);
	}, [mouseX, mouseY]);

	return (
		<section
			id="contact"
			ref={sectionRef}
			className="relative w-full bg-main-white text-ink-900 pt-24 pb-10 px-6 md:px-20 flex flex-col justify-between min-h-screen overflow-hidden"
		>
			<motion.div
				style={{ x: artMouseX, y: artScrollY, scale: artScale }}
				className="pointer-events-none absolute -inset-6 select-none will-change-transform"
				aria-hidden="true"
			>
				<motion.div
					style={{ y: artMouseY }}
					animate={{ rotate: [0, 0.8, 0] }}
					transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
					className="relative h-full w-full"
				>
					<Image
						src="/images/paper-ink-wash.jpg"
						alt=""
						fill
						sizes="100vw"
						className="object-cover opacity-75 mix-blend-multiply"
					/>
				</motion.div>
			</motion.div>

			<div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-10">
				<div className="max-w-md">
					<div className="mb-3 flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.16em] uppercase text-wash-200">
						<span>SHEET 04 - CONTACT</span>
						<HankoMark label="縁" className="h-5 w-5 text-[0.58rem]" />
					</div>
					<h3 className="font-koulen text-xl md:text-3xl leading-[1.15] font-semibold mb-4 tracking-[-0.01em]">
						{t("contacts.headline")}
					</h3>
					<p className="font-inter text-ink-700 text-sm md:text-base leading-relaxed">
						{t("contacts.subheadline")}
					</p>
				</div>
			</div>

			<div className="relative z-10 flex flex-col items-center justify-center flex-1 my-20">
				<EnsoMark className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 w-28 h-28 text-ink-900/12" />
				<TitleReveal />
				<PokeballButton />
			</div>

			<div className="relative z-10 flex flex-col md:flex-row justify-between items-end border-t border-paper-300 pt-8 gap-6">
				<div className="flex flex-wrap gap-6 font-inter text-sm font-bold tracking-widest uppercase">
					{SOCIAL_LINKS.map((social) => (
						<a
							key={social.name}
							href={social.url}
							target={social.name === "Email" ? undefined : "_blank"}
							rel={social.name === "Email" ? undefined : "noopener noreferrer"}
							className="relative overflow-hidden group py-1"
						>
							<span className="block group-hover:-translate-y-[120%] transition-transform duration-300 ease-out">
								{social.name}
							</span>
							<span className="absolute inset-0 translate-y-[120%] group-hover:translate-y-0 transition-transform duration-300 ease-out text-accent-orange">
								{social.name}
							</span>
						</a>
					))}
				</div>

				<div className="font-inter text-[0.6rem] md:text-xs font-semibold tracking-widest text-wash-200 uppercase">
					© {new Date().getFullYear()} {t("contacts.copyright")}
				</div>
			</div>
		</section>
	);
};
