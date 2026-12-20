import "./globals.css";
import type { Metadata } from "next";
import {
	IBM_Plex_Mono,
	Inter,
	Koulen,
	Oswald,
	Press_Start_2P,
} from "next/font/google";
import { GrainOverlay } from "@/components/GrainOverlay/GrainOverlay";
import { SmoothScrollLayout } from "@/layout/SmoothScrollLayout";
import { ViewTransitions } from "next-view-transitions";
import { YandexMetrica } from "@/components/Analytics/YandexMetrica";
import { LanguageProvider } from "@/context/LanguageContext";
import { LanguageSelector } from "@/components/UI/Navigation/LanguageSelector";

const inter = Inter({
	subsets: ["latin", "cyrillic"],
	variable: "--font-inter",
});
const koulen = Koulen({
	weight: "400",
	subsets: ["latin"],
	variable: "--font-koulen-face",
	adjustFontFallback: false,
});
const oswald = Oswald({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin", "cyrillic"],
	variable: "--font-display-ru",
});
const ibmPlexMono = IBM_Plex_Mono({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin", "cyrillic"],
	variable: "--font-ibm-plex-mono",
});
const pressStart2P = Press_Start_2P({
	weight: "400",
	subsets: ["latin", "cyrillic"],
	variable: "--font-press-start",
});

export const metadata: Metadata = {
	title: {
		default: "Aidar Abdykaiymov | Frontend Engineer & UI Designer",
		template: "%s | Aidar Abdykaiymov",
	},
	description:
		"Portfolio of Aidar Abdykaiymov (DreamerAI) - Frontend Engineer and UI/UX Designer. Exploring creative web development, high-performance web apps, and modern design.",
	keywords: [
		"Aidar Abdykaiymov",
		"DreamerAI",
		"Frontend Engineer",
		"Frontend Developer",
		"React Specialist",
		"UI Designer",
		"Web Developer",
		"Portfolio",
	],
	authors: [{ name: "Aidar Abdykaiymov" }],
	creator: "Aidar Abdykaiymov",
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://github.com/DreamerAI",
		title: "Aidar Abdykaiymov | Frontend Engineer & UI Designer",
		description:
			"Portfolio of Aidar Abdykaiymov (DreamerAI) - Frontend Engineer and UI/UX Designer.",
		siteName: "Aidar Abdykaiymov Portfolio",
	},
	twitter: {
		card: "summary_large_image",
		title: "Aidar Abdykaiymov | Frontend Engineer",
		description:
			"Portfolio of Aidar Abdykaiymov (DreamerAI) - Frontend Engineer and UI/UX Designer.",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<ViewTransitions>
			<html
				lang="en"
				className={`${koulen.variable} ${oswald.variable} ${inter.variable} ${ibmPlexMono.variable} ${pressStart2P.variable}`}
			>
				<body className="font-koulen">
					<LanguageProvider>
						<GrainOverlay />
						<LanguageSelector />
						<YandexMetrica />
						<SmoothScrollLayout>
							<div className="flex flex-col relative bg-black">{children}</div>
						</SmoothScrollLayout>
					</LanguageProvider>
				</body>
			</html>
		</ViewTransitions>
	);
}
