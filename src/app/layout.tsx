import "./globals.css";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Onest, Unbounded } from "next/font/google";
import { GrainOverlay } from "@/components/GrainOverlay/GrainOverlay";
import { SmoothScrollLayout } from "@/layout/SmoothScrollLayout";
import { ViewTransitions } from "next-view-transitions";
import { YandexMetrica } from "@/components/Analytics/YandexMetrica";
import { LanguageProvider } from "@/context/LanguageContext";
import { LanguageSelector } from "@/components/UI/Navigation/LanguageSelector";

const inter = Onest({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin", "cyrillic"],
	variable: "--font-inter",
});
const display = Unbounded({
	weight: ["400", "500", "600", "700", "800"],
	subsets: ["latin", "cyrillic"],
	variable: "--font-display",
});
const ibmPlexMono = IBM_Plex_Mono({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin", "cyrillic"],
	variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://aidarme.vercel.app"),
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
	icons: {
		icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://aidarme.vercel.app",
		title: "Aidar Abdykaiymov | Frontend Engineer & UI Designer",
		description:
			"Portfolio of Aidar Abdykaiymov (DreamerAI) - Frontend Engineer and UI/UX Designer.",
		siteName: "Aidar Abdykaiymov Portfolio",
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "Aidar Abdykaiymov - portfolio",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Aidar Abdykaiymov | Frontend Engineer",
		description:
			"Portfolio of Aidar Abdykaiymov (DreamerAI) - Frontend Engineer and UI/UX Designer.",
		images: ["/og-image.png"],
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
				className={`${display.variable} ${inter.variable} ${ibmPlexMono.variable}`}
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
