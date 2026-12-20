"use client";

import type React from "react";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import translationsData from "@/data/translations.json";

export type Language = "en" | "ru";

type TranslationValue =
	| string
	| string[]
	| { [key: string]: TranslationValue };

type LanguageContextType = {
	language: Language;
	setLanguage: (lang: Language) => void;
	t: (key: string) => string;
	tList: (key: string) => string[];
};

const LanguageContext = createContext<LanguageContextType | undefined>(
	undefined,
);

export const useLanguage = () => {
	const context = useContext(LanguageContext);
	if (!context) {
		throw new Error("useLanguage must be used within a LanguageProvider");
	}
	return context;
};

const translations = translationsData as Record<Language, TranslationValue>;

const resolveTranslation = (
	language: Language,
	keys: string[],
): TranslationValue | undefined => {
	let current = translations[language];

	for (const key of keys) {
		if (
			typeof current !== "object" ||
			Array.isArray(current) ||
			!(key in current)
		) {
			return undefined;
		}

		current = current[key];
	}

	return current;
};

export const LanguageProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [language, setLanguageState] = useState<Language>("en");
	const [mounted, setMounted] = useState(false);
	const [pulseKey, setPulseKey] = useState(0);
	const [showPulse, setShowPulse] = useState(false);
	const pulseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		const savedLang = localStorage.getItem("portfolio_lang") as Language | null;
		if (savedLang === "en" || savedLang === "ru") {
			setLanguageState(savedLang);
		} else {
			const browserLang = navigator.language || "";
			if (browserLang.toLowerCase().startsWith("ru")) {
				setLanguageState("ru");
			} else {
				setLanguageState("en");
			}
		}
		setMounted(true);

		return () => {
			if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
		};
	}, []);

	const setLanguage = useCallback(
		(lang: Language) => {
			if (lang === language) return;
			setLanguageState(lang);
			localStorage.setItem("portfolio_lang", lang);

			setShowPulse(true);
			setPulseKey((k) => k + 1);
			if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
			pulseTimerRef.current = setTimeout(() => setShowPulse(false), 520);
		},
		[language],
	);

	const getTranslation = useCallback(
		(keyPath: string) => {
			const keys = keyPath.split(".");
			return (
				resolveTranslation(language, keys) ??
				resolveTranslation("en", keys)
			);
		},
		[language],
	);

	const t = useCallback(
		(keyPath: string) => {
			const translation = getTranslation(keyPath);
			return typeof translation === "string" ? translation : keyPath;
		},
		[getTranslation],
	);

	const tList = useCallback(
		(keyPath: string) => {
			const translation = getTranslation(keyPath);
			return Array.isArray(translation) ? translation : [];
		},
		[getTranslation],
	);

	useEffect(() => {
		if (mounted) {
			document.documentElement.lang = language;
			document.title = t("metadata.title");
			const metaDesc = document.querySelector('meta[name="description"]');
			if (metaDesc) {
				metaDesc.setAttribute("content", t("metadata.description"));
			}
		}
	}, [mounted, language, t]);

	return (
		<LanguageContext.Provider value={{ language, setLanguage, t, tList }}>
			{showPulse && (
				<span
					key={pulseKey}
					aria-hidden="true"
					className="pointer-events-none fixed top-0 left-0 right-0 z-[120] h-[2px] origin-left bg-accent-orange animate-[lang-ink-sweep_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]"
				/>
			)}
			{children}
		</LanguageContext.Provider>
	);
};
