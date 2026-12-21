"use client";

import { useLenis } from "lenis/react";
import {
	AnimatePresence,
	type AnimationPlaybackControls,
	animate,
	motion,
	useMotionValue,
	useTransform,
} from "motion/react";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/context/LanguageContext";

export type BusinessCard3DModalProps = {
	open: boolean;
	onClose: () => void;
};

const EMAIL = "abdykayimovaidar@gmail.com";
const PHONE = "+996 (558) 70-75-50";
const TELEGRAM = "@Shiroi_Tenshi";
const GITHUB = "github.com/DreamerAI";
const LINKEDIN = "linkedin.com/in/dreamerai";

// High-res native card dimensions (exact 1.75:1) so zoomed card never upscales a low-res bitmap
const CARD_NATIVE_W = 840;
const CARD_NATIVE_H = 480;
const CARD_HALF_THICKNESS = 6;
const CARD_THICKNESS = CARD_HALF_THICKNESS * 2;
const CARD_SLICES: Array<{ z: number; bg: string }> = [
	{ z: -5.2, bg: "#cbc4b5" },
	{ z: -3.9, bg: "#d2cbbe" },
	{ z: -2.6, bg: "#dad3c5" },
	{ z: -1.3, bg: "#e1dacb" },
	{ z: 0, bg: "#d5cec0" },
	{ z: 1.3, bg: "#e2dbcd" },
	{ z: 2.6, bg: "#e6e0d2" },
	{ z: 3.9, bg: "#ebe5d8" },
	{ z: 5.2, bg: "#ece6d9" },
];

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.45;
const ZOOM_STEP = 0.12;

const INITIAL_ROTATE_X = 12;
const INITIAL_ROTATE_Y = -22;
const REST_ROTATE_X = 7;
const REST_ROTATE_Y = -14;

const DRAG_SENSITIVITY = 0.42;
const CLICK_THRESHOLD_PX = 6;
const VELOCITY_SAMPLE_WINDOW_MS = 95;
const FRICTION_PER_FRAME = 0.945;
const STOP_VELOCITY_THRESHOLD = 0.015;

// Zero-blur offset shadows keep letterpress engraving razor-sharp at every zoom level
const DEBOSSED_INK_STYLE: React.CSSProperties = {
	textShadow:
		"0.9px 0.9px 0 rgba(255,255,255,0.92), -0.6px -0.6px 0 rgba(11,11,12,0.22)",
};

const DEBOSSED_MUTED_STYLE: React.CSSProperties = {
	textShadow: "0.8px 0.8px 0 rgba(255,255,255,0.88)",
};

const DEBOSSED_CRIMSON_STYLE: React.CSSProperties = {
	textShadow:
		"0.8px 0.8px 0 rgba(255,255,255,0.78), -0.5px -0.5px 0 rgba(72,10,14,0.24)",
};

const EMBOSSED_DARK_FACE_STYLE: React.CSSProperties = {
	textShadow: "0 -0.8px 0 rgba(255,255,255,0.18), 0 1.4px 0 rgba(0,0,0,0.65)",
};

const EMBOSSED_DARK_MUTED_STYLE: React.CSSProperties = {
	textShadow: "0 1px 0 rgba(0,0,0,0.75)",
};

function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

function degToRad(deg: number): number {
	return (deg * Math.PI) / 180;
}

function nearestEquivalent(current: number, base: number): number {
	return base + Math.round((current - base) / 360) * 360;
}

function computeBaseFit(viewportWidth: number, viewportHeight: number): number {
	const maxW = viewportWidth * 0.88;
	const maxH = Math.max(240, viewportHeight - 210);
	const fitByW = maxW / CARD_NATIVE_W;
	const fitByH = maxH / CARD_NATIVE_H;
	return clamp(Math.min(fitByW, fitByH, 0.72), 0.34, 0.72);
}

type VelocitySample = {
	x: number;
	y: number;
	t: number;
};

const IconClose = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-4 w-4"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.6"
		strokeLinecap="round"
		aria-hidden="true"
	>
		<path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
	</svg>
);

const IconFlip = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-3.5 w-3.5"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.6"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="M2.5 8a5.5 5.5 0 0 1 9.4-3.9L13.5 5.5" />
		<path d="M13.5 2.5v3h-3" />
		<path d="M13.5 8a5.5 5.5 0 0 1-9.4 3.9L2.5 10.5" />
		<path d="M2.5 13.5v-3h3" />
	</svg>
);

const IconReset = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-3.5 w-3.5"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.6"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="M3 8a5 5 0 1 0 1.46-3.54L2.5 6.5" />
		<path d="M2.5 3v3.5H6" />
	</svg>
);

const IconMinus = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-3 w-3"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.8"
		strokeLinecap="round"
		aria-hidden="true"
	>
		<path d="M3.5 8h9" />
	</svg>
);

const IconPlus = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-3 w-3"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.8"
		strokeLinecap="round"
		aria-hidden="true"
	>
		<path d="M8 3.5v9M3.5 8h9" />
	</svg>
);

const IconCopy = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-3 w-3"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.6"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<rect x="5.5" y="5.5" width="8" height="8" rx="1.2" />
		<path d="M10.5 5.5V3.7a1.2 1.2 0 0 0-1.2-1.2H3.7a1.2 1.2 0 0 0-1.2 1.2v5.6a1.2 1.2 0 0 0 1.2 1.2h1.8" />
	</svg>
);

const IconCheck = () => (
	<svg
		viewBox="0 0 16 16"
		className="h-3 w-3 text-accent-orange"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="M3 8.5l3.2 3.2L13 4.8" />
	</svg>
);

export default function BusinessCard3DModal({
	open,
	onClose,
}: BusinessCard3DModalProps) {
	const { language } = useLanguage();
	const lenis = useLenis();
	const isRu = language === "ru";

	const [mounted, setMounted] = useState(false);
	const [zoomPercent, setZoomPercent] = useState(100);
	const [copied, setCopied] = useState(false);
	const [isDragging, setIsDragging] = useState(false);
	const [baseFit, setBaseFit] = useState(0.66);

	const dialogRef = useRef<HTMLDivElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);
	const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const rotateX = useMotionValue(INITIAL_ROTATE_X);
	const rotateY = useMotionValue(INITIAL_ROTATE_Y);
	const scaleMV = useMotionValue(1);
	const baseFitMV = useMotionValue(0.66);

	const zoomTargetRef = useRef(1);
	const activeAnimsRef = useRef<AnimationPlaybackControls[]>([]);
	const momentumRafRef = useRef<number | null>(null);
	const lastFrameTimeRef = useRef<number>(0);
	const velocityRef = useRef({ vx: 0, vy: 0 });

	const pointerRef = useRef<{
		active: boolean;
		pointerId: number | null;
		startX: number;
		startY: number;
		lastX: number;
		lastY: number;
		moved: boolean;
		startedOnCard: boolean;
		samples: VelocitySample[];
	}>({
		active: false,
		pointerId: null,
		startX: 0,
		startY: 0,
		lastX: 0,
		lastY: 0,
		moved: false,
		startedOnCard: false,
		samples: [],
	});

	// Final scale stays <= ~1.04x of the 840x480 native card canvas so glyphs stay sharp
	const cardTransform = useTransform(
		[rotateX, rotateY, scaleMV, baseFitMV],
		([rx, ry, s, fit]: number[]) =>
			`scale(${(s * fit).toFixed(4)}) rotateX(${rx}deg) rotateY(${ry}deg)`,
	);

	const frontSheenBg = useTransform(
		[rotateX, rotateY],
		([rx, ry]: number[]) => {
			const rxRad = degToRad(rx);
			const ryRad = degToRad(ry);
			const sx = 50 + Math.sin(ryRad) * 62;
			const sy = 44 - Math.sin(rxRad) * 62;
			const facing = Math.max(0, Math.cos(rxRad) * Math.cos(ryRad));
			const intensity = 0.06 + facing * 0.2;
			const edgeGlint = 0.03 + (1 - facing) * 0.12;
			return `radial-gradient(ellipse 76% 68% at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(255,253,246,${intensity.toFixed(3)}) 0%, rgba(255,252,244,${(intensity * 0.3).toFixed(3)}) 42%, rgba(11,11,12,${edgeGlint.toFixed(3)}) 100%)`;
		},
	);

	const backSheenBg = useTransform([rotateX, rotateY], ([rx, ry]: number[]) => {
		const rxRad = degToRad(rx);
		const ryRad = degToRad(ry + 180);
		const sx = 50 + Math.sin(ryRad) * 58;
		const sy = 44 - Math.sin(rxRad) * 58;
		const facing = Math.max(0, Math.cos(rxRad) * Math.cos(ryRad));
		const intensity = 0.04 + facing * 0.13;
		return `radial-gradient(ellipse 74% 64% at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(244,242,238,${intensity.toFixed(3)}) 0%, rgba(244,242,238,${(intensity * 0.2).toFixed(3)}) 46%, rgba(0,0,0,0.22) 100%)`;
	});

	const frontRimOpacity = useTransform(
		[rotateX, rotateY],
		([rx, ry]: number[]) => {
			const gl =
				Math.abs(Math.sin(degToRad(rx))) * 0.45 +
				Math.abs(Math.sin(degToRad(ry))) * 0.55;
			return clamp(0.18 + gl * 0.48, 0.18, 0.66);
		},
	);

	const watermarkShadow = useTransform(
		[rotateX, rotateY],
		([rx, ry]: number[]) => {
			const lx = Math.sin(degToRad(ry)) * 1.6;
			const ly = -Math.sin(degToRad(rx)) * 1.4;
			return `${(1.2 + lx * 0.6).toFixed(2)}px ${(1.2 + ly * 0.6).toFixed(2)}px 0 rgba(255,255,255,0.85), ${(-1.0 - lx * 0.5).toFixed(2)}px ${(-1.0 - ly * 0.5).toFixed(2)}px 0 rgba(11,11,12,0.12)`;
		},
	);

	const shadowX = useTransform(
		rotateY,
		(ry: number) => Math.sin(degToRad(ry)) * 42,
	);
	const shadowScaleX = useTransform(
		[rotateY, scaleMV],
		([ry, s]: number[]) => (0.38 + Math.abs(Math.cos(degToRad(ry))) * 0.62) * s,
	);
	const shadowScaleY = useTransform(
		[rotateX, scaleMV],
		([rx, s]: number[]) => (0.62 + Math.abs(Math.cos(degToRad(rx))) * 0.38) * s,
	);
	const shadowOpacity = useTransform(
		[rotateX, rotateY],
		([rx, ry]: number[]) => {
			const openness =
				Math.abs(Math.cos(degToRad(rx))) * 0.35 +
				Math.abs(Math.cos(degToRad(ry))) * 0.65;
			return 0.24 + openness * 0.32;
		},
	);

	const stopAnimations = useCallback(() => {
		for (const anim of activeAnimsRef.current) {
			anim.stop();
		}
		activeAnimsRef.current = [];
	}, []);

	const stopMomentum = useCallback(() => {
		if (momentumRafRef.current !== null) {
			cancelAnimationFrame(momentumRafRef.current);
			momentumRafRef.current = null;
		}
		velocityRef.current = { vx: 0, vy: 0 };
	}, []);

	const startMomentum = useCallback(
		(initialVx: number, initialVy: number) => {
			stopMomentum();
			if (Math.hypot(initialVx, initialVy) < STOP_VELOCITY_THRESHOLD) return;

			velocityRef.current = { vx: initialVx, vy: initialVy };
			lastFrameTimeRef.current = performance.now();

			const step = (now: number) => {
				const dt = Math.min(48, Math.max(4, now - lastFrameTimeRef.current));
				lastFrameTimeRef.current = now;

				const { vx, vy } = velocityRef.current;
				const frameScale = dt / 16.6667;

				rotateY.set(rotateY.get() + vx * dt);
				rotateX.set(rotateX.get() + vy * dt);

				const decay = FRICTION_PER_FRAME ** frameScale;
				const nextVx = vx * decay;
				const nextVy = vy * decay;
				velocityRef.current = { vx: nextVx, vy: nextVy };

				if (Math.hypot(nextVx, nextVy) < STOP_VELOCITY_THRESHOLD) {
					momentumRafRef.current = null;
					return;
				}
				momentumRafRef.current = requestAnimationFrame(step);
			};

			momentumRafRef.current = requestAnimationFrame(step);
		},
		[rotateX, rotateY, stopMomentum],
	);

	const setZoom = useCallback(
		(nextZoom: number) => {
			const clamped = clamp(
				Math.round(nextZoom * 100) / 100,
				MIN_ZOOM,
				MAX_ZOOM,
			);
			zoomTargetRef.current = clamped;
			setZoomPercent(Math.round(clamped * 100));
			const anim = animate(scaleMV, clamped, {
				duration: 0.22,
				ease: [0.22, 1, 0.36, 1],
			});
			activeAnimsRef.current.push(anim);
		},
		[scaleMV],
	);

	const handleFlip = useCallback(() => {
		stopMomentum();
		stopAnimations();

		const currentX = rotateX.get();
		const currentY = rotateY.get();
		const nearestHalfTurn = Math.round(currentY / 180) * 180;
		const targetY = nearestHalfTurn + 180;
		const targetX = nearestEquivalent(currentX, REST_ROTATE_X);

		activeAnimsRef.current = [
			animate(rotateY, targetY, {
				duration: 0.72,
				ease: [0.22, 1, 0.36, 1],
			}),
			animate(rotateX, targetX, {
				duration: 0.72,
				ease: [0.22, 1, 0.36, 1],
			}),
		];
	}, [rotateX, rotateY, stopAnimations, stopMomentum]);

	const handleReset = useCallback(() => {
		stopMomentum();
		stopAnimations();

		const targetX = nearestEquivalent(rotateX.get(), REST_ROTATE_X);
		const targetY = nearestEquivalent(rotateY.get(), REST_ROTATE_Y);
		zoomTargetRef.current = 1;
		setZoomPercent(100);

		activeAnimsRef.current = [
			animate(rotateX, targetX, {
				duration: 0.64,
				ease: [0.22, 1, 0.36, 1],
			}),
			animate(rotateY, targetY, {
				duration: 0.64,
				ease: [0.22, 1, 0.36, 1],
			}),
			animate(scaleMV, 1, {
				duration: 0.45,
				ease: [0.22, 1, 0.36, 1],
			}),
		];
	}, [rotateX, rotateY, scaleMV, stopAnimations, stopMomentum]);

	const handleCopyEmail = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
		} catch {
			return;
		}
		setCopied(true);
		if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
	}, []);

	useEffect(() => {
		setMounted(true);
		const updateFit = () => {
			const nextFit = computeBaseFit(window.innerWidth, window.innerHeight);
			setBaseFit(nextFit);
			baseFitMV.set(nextFit);
		};
		updateFit();
		window.addEventListener("resize", updateFit);
		return () => {
			window.removeEventListener("resize", updateFit);
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		};
	}, [baseFitMV]);

	useEffect(() => {
		if (!open) return;

		previousFocusRef.current = document.activeElement as HTMLElement | null;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		lenis?.stop();

		stopMomentum();
		stopAnimations();
		rotateX.set(INITIAL_ROTATE_X);
		rotateY.set(INITIAL_ROTATE_Y);
		scaleMV.set(0.92);
		zoomTargetRef.current = 1;
		setZoomPercent(100);
		setCopied(false);

		activeAnimsRef.current = [
			animate(rotateX, REST_ROTATE_X, {
				duration: 0.9,
				ease: [0.22, 1, 0.36, 1],
			}),
			animate(rotateY, REST_ROTATE_Y, {
				duration: 0.95,
				ease: [0.22, 1, 0.36, 1],
			}),
			animate(scaleMV, 1, {
				duration: 0.72,
				ease: [0.22, 1, 0.36, 1],
			}),
		];

		const focusTimer = setTimeout(() => {
			closeButtonRef.current?.focus({ preventScroll: true });
		}, 40);

		return () => {
			clearTimeout(focusTimer);
			stopMomentum();
			stopAnimations();
			document.body.style.overflow = prevOverflow;
			lenis?.start();
			previousFocusRef.current?.focus?.({ preventScroll: true });
		};
	}, [open, lenis, rotateX, rotateY, scaleMV, stopAnimations, stopMomentum]);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;

			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}

			const lower = event.key.toLowerCase();
			if (lower === "f") {
				event.preventDefault();
				handleFlip();
			} else if (lower === "r") {
				event.preventDefault();
				handleReset();
			} else if (event.key === "+" || event.key === "=") {
				event.preventDefault();
				setZoom(zoomTargetRef.current + ZOOM_STEP);
			} else if (event.key === "-" || event.key === "_") {
				event.preventDefault();
				setZoom(zoomTargetRef.current - ZOOM_STEP);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose, handleFlip, handleReset, setZoom]);

	useEffect(() => {
		if (!open || !mounted) return;
		const el = dialogRef.current;
		if (!el) return;

		const handleWheel = (event: WheelEvent) => {
			event.preventDefault();
			const delta = -event.deltaY * 0.0011;
			setZoom(zoomTargetRef.current + delta);
		};

		el.addEventListener("wheel", handleWheel, { passive: false });
		return () => el.removeEventListener("wheel", handleWheel);
	}, [open, mounted, setZoom]);

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0 && event.pointerType === "mouse") return;
		if ((event.target as HTMLElement).closest("[data-modal-control='true']")) {
			return;
		}

		stopMomentum();
		stopAnimations();

		const startedOnCard = Boolean(
			cardRef.current?.contains(event.target as Node),
		);

		pointerRef.current = {
			active: true,
			pointerId: event.pointerId,
			startX: event.clientX,
			startY: event.clientY,
			lastX: event.clientX,
			lastY: event.clientY,
			moved: false,
			startedOnCard,
			samples: [{ x: event.clientX, y: event.clientY, t: performance.now() }],
		};

		setIsDragging(true);
		stageRef.current?.setPointerCapture(event.pointerId);
	};

	const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
		const p = pointerRef.current;
		if (!p.active || p.pointerId !== event.pointerId) return;

		const dx = event.clientX - p.lastX;
		const dy = event.clientY - p.lastY;
		p.lastX = event.clientX;
		p.lastY = event.clientY;

		if (
			!p.moved &&
			Math.hypot(event.clientX - p.startX, event.clientY - p.startY) >=
				CLICK_THRESHOLD_PX
		) {
			p.moved = true;
		}

		rotateY.set(rotateY.get() + dx * DRAG_SENSITIVITY);
		rotateX.set(rotateX.get() - dy * DRAG_SENSITIVITY);

		const now = performance.now();
		p.samples.push({ x: event.clientX, y: event.clientY, t: now });
		while (
			p.samples.length > 2 &&
			now - p.samples[0].t > VELOCITY_SAMPLE_WINDOW_MS
		) {
			p.samples.shift();
		}
	};

	const finishPointerInteraction = (
		event: React.PointerEvent<HTMLDivElement>,
		cancelled: boolean,
	) => {
		const p = pointerRef.current;
		if (!p.active || p.pointerId !== event.pointerId) return;

		if (stageRef.current?.hasPointerCapture(event.pointerId)) {
			stageRef.current.releasePointerCapture(event.pointerId);
		}

		const wasMoved = p.moved;
		const startedOnCard = p.startedOnCard;
		const samples = p.samples;

		p.active = false;
		p.pointerId = null;
		p.samples = [];
		setIsDragging(false);

		if (cancelled) return;

		if (!wasMoved && !startedOnCard) {
			onClose();
			return;
		}

		if (wasMoved && samples.length >= 2) {
			const now = performance.now();
			const first = samples[0];
			const last = samples[samples.length - 1];
			const dt = last.t - first.t;
			const stale = now - last.t > 120;

			if (!stale && dt > 6) {
				const vx = clamp(
					((last.x - first.x) * DRAG_SENSITIVITY) / dt,
					-0.65,
					0.65,
				);
				const vy = clamp(
					(-(last.y - first.y) * DRAG_SENSITIVITY) / dt,
					-0.65,
					0.65,
				);
				startMomentum(vx, vy);
			}
		}
	};

	const handleCardDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
		event.stopPropagation();
		if (pointerRef.current.moved) return;
		handleFlip();
	};

	if (!mounted) return null;

	const labels = {
		dialog: isRu
			? "3D визитка Айдара Абдыкайымова"
			: "Aidar Abdykaiymov 3D business card",
		close: isRu ? "Закрыть визитку" : "Close business card",
		flip: isRu ? "Перевернуть" : "Flip",
		reset: isRu ? "Сброс" : "Reset",
		zoomOut: isRu ? "Уменьшить масштаб" : "Zoom out",
		zoomIn: isRu ? "Увеличить масштаб" : "Zoom in",
		copy: isRu ? "Скопировать email" : "Copy email",
		copied: isRu ? "Скопировано" : "Copied",
		hint: isRu
			? "Тяните для вращения / Двойной клик для поворота / Колесо для масштаба"
			: "Drag to rotate / Double-click to flip / Scroll to zoom",
		sheetTag: isRu ? "ВИЗИТКА / NO. 0498" : "CARD / NO. 0498",
	};

	const visualCardWidth = Math.round(CARD_NATIVE_W * baseFit);
	const visualCardHeight = Math.round(CARD_NATIVE_H * baseFit);

	return createPortal(
		<AnimatePresence>
			{open && (
				<motion.div
					ref={dialogRef}
					role="dialog"
					aria-modal="true"
					aria-label={labels.dialog}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
					className="fixed inset-0 z-[200] flex flex-col bg-ink-900/90 backdrop-blur-md text-paper-100 select-none overflow-hidden"
				>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(244,242,238,0.065)_0%,rgba(11,11,12,0.12)_48%,rgba(11,11,12,0.68)_100%)]"
					/>

					<div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
						<span className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-paper-100/55">
							{labels.sheetTag}
						</span>
						<button
							ref={closeButtonRef}
							type="button"
							data-modal-control="true"
							onClick={onClose}
							aria-label={labels.close}
							className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper-100/18 bg-ink-900/60 text-paper-100/80 transition-colors duration-200 hover:border-paper-100/45 hover:text-paper-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-orange cursor-pointer"
						>
							<IconClose />
						</button>
					</div>

					<div
						ref={stageRef}
						onPointerDown={handlePointerDown}
						onPointerMove={handlePointerMove}
						onPointerUp={(e) => finishPointerInteraction(e, false)}
						onPointerCancel={(e) => finishPointerInteraction(e, true)}
						className={`relative z-10 flex flex-1 flex-col items-center justify-center touch-none px-4 py-20 ${
							isDragging ? "cursor-grabbing" : "cursor-grab"
						}`}
					>
						<motion.div
							initial={{ y: 18, scale: 0.96 }}
							animate={{ y: 0, scale: 1 }}
							exit={{ y: 12, scale: 0.95 }}
							transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
							className="relative flex flex-col items-center justify-center"
						>
							<div
								className="relative flex items-center justify-center"
								style={{
									width: visualCardWidth,
									height: visualCardHeight,
									perspective: "1600px",
								}}
							>
								<motion.div
									ref={cardRef}
									onDoubleClick={handleCardDoubleClick}
									style={{
										width: CARD_NATIVE_W,
										height: CARD_NATIVE_H,
										transform: cardTransform,
										transformStyle: "preserve-3d",
										WebkitFontSmoothing: "antialiased",
									}}
									className="relative shrink-0"
								>
									{CARD_SLICES.map((slice) => (
										<div
											key={slice.z}
											aria-hidden="true"
											className="pointer-events-none absolute inset-0 rounded-[4px]"
											style={{
												backgroundColor: slice.bg,
												transform: `translateZ(${slice.z}px)`,
											}}
										/>
									))}

									<div
										aria-hidden="true"
										className="pointer-events-none absolute left-[3px] right-[3px] top-0"
										style={{
											height: `${CARD_THICKNESS}px`,
											transform: "translateY(-50%) rotateX(90deg)",
											backfaceVisibility: "hidden",
											background:
												"linear-gradient(180deg, #eae4d6 0%, #dcd6c8 50%, #c8c1b2 100%)",
										}}
									/>
									<div
										aria-hidden="true"
										className="pointer-events-none absolute left-[3px] right-[3px] bottom-0"
										style={{
											height: `${CARD_THICKNESS}px`,
											transform: "translateY(50%) rotateX(-90deg)",
											backfaceVisibility: "hidden",
											background:
												"linear-gradient(0deg, #cfc8b8 0%, #c2baa9 55%, #b2aa9a 100%)",
										}}
									/>
									<div
										aria-hidden="true"
										className="pointer-events-none absolute top-[3px] bottom-[3px] left-0"
										style={{
											width: `${CARD_THICKNESS}px`,
											transform: "translateX(-50%) rotateY(-90deg)",
											backfaceVisibility: "hidden",
											background:
												"linear-gradient(90deg, #dfd9cc 0%, #cfc8b9 55%, #beb7a7 100%)",
										}}
									/>
									<div
										aria-hidden="true"
										className="pointer-events-none absolute top-[3px] bottom-[3px] right-0"
										style={{
											width: `${CARD_THICKNESS}px`,
											transform: "translateX(50%) rotateY(90deg)",
											backfaceVisibility: "hidden",
											background:
												"linear-gradient(270deg, #d7d0c1 0%, #c8c1b2 55%, #b7afa0 100%)",
										}}
									/>

									<div
										className="absolute inset-0 overflow-hidden rounded-[4px]"
										style={{
											transform: `translateZ(${CARD_HALF_THICKNESS + 0.15}px)`,
											backfaceVisibility: "hidden",
											background:
												"linear-gradient(148deg, #f5f1e6 0%, #eee8da 50%, #e6dfcf 100%)",
											boxShadow:
												"inset 0 0 0 1px rgba(255,255,255,0.72), inset 0 -1px 2px rgba(11,11,12,0.08)",
										}}
									>
										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-multiply"
											style={{
												backgroundImage: "url('/grain.png')",
												backgroundRepeat: "repeat",
												backgroundSize: "220px 220px",
											}}
										/>

										<motion.div
											aria-hidden="true"
											style={{ textShadow: watermarkShadow }}
											className="pointer-events-none absolute inset-0 flex items-center justify-center font-koulen text-[240px] leading-none tracking-[-0.04em] text-[#ebe5d8] opacity-70"
										>
											A.
										</motion.div>

										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-[22px] rounded-[2px]"
											style={{
												border: "1px solid rgba(11,11,12,0.09)",
												boxShadow:
													"inset 1px 1px 0 rgba(11,11,12,0.07), inset -1px -1px 0 rgba(255,255,255,0.88), 1px 1px 0 rgba(255,255,255,0.75)",
											}}
										/>

										<div className="relative z-10 flex h-full flex-col justify-between p-[50px] text-[#1a1816]">
											<div className="flex items-start justify-between gap-6 font-mono text-[15px] tracking-[0.14em]">
												<span
													className="font-medium text-[#2d2925] tabular-nums"
													style={DEBOSSED_MUTED_STYLE}
												>
													{PHONE}
												</span>
												<span
													className="font-semibold uppercase text-accent-orange tracking-[0.18em]"
													style={DEBOSSED_CRIMSON_STYLE}
												>
													NO. 0498
												</span>
											</div>

											<div className="flex flex-col items-center text-center">
												<h2
													className="font-koulen text-[32px] font-bold tracking-[0.04em] uppercase text-[#171513] whitespace-nowrap leading-tight"
													style={DEBOSSED_INK_STYLE}
												>
													AIDAR ABDYKAIYMOV
												</h2>
												<p
													className="mt-3 font-inter text-[14px] font-semibold uppercase tracking-[0.34em] text-[#3d3934]"
													style={DEBOSSED_MUTED_STYLE}
												>
													FRONTEND DEVELOPER
												</p>
												<span
													aria-hidden="true"
													className="mt-4 block h-[2px] w-12 bg-accent-orange/85"
													style={{
														boxShadow: "0 1px 0 rgba(255,255,255,0.8)",
													}}
												/>
											</div>

											<div className="pt-4 border-t border-[#1e1c1a]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.82)] flex flex-col gap-2">
												<div
													className="flex items-center justify-between gap-4 font-mono text-[14px] font-medium tracking-[0.04em] text-[#24211e]"
													style={DEBOSSED_MUTED_STYLE}
												>
													<span>{EMAIL}</span>
													<span className="shrink-0">{TELEGRAM}</span>
												</div>
												<div
													className="flex items-center justify-between gap-4 font-mono text-[12.5px] tracking-[0.08em] text-[#5c564e]"
													style={DEBOSSED_MUTED_STYLE}
												>
													<span>{GITHUB}</span>
													<span>{LINKEDIN}</span>
												</div>
											</div>
										</div>

										<motion.div
											aria-hidden="true"
											className="pointer-events-none absolute inset-0"
											style={{ background: frontSheenBg }}
										/>

										<motion.div
											aria-hidden="true"
											className="pointer-events-none absolute inset-0 rounded-[4px]"
											style={{
												opacity: frontRimOpacity,
												boxShadow:
													"inset 1.5px 1.5px 0 rgba(255,255,255,0.75), inset -1.5px -1.5px 0 rgba(11,11,12,0.16)",
											}}
										/>
									</div>

									<div
										className="absolute inset-0 overflow-hidden rounded-[4px]"
										style={{
											transform: `rotateY(180deg) translateZ(${CARD_HALF_THICKNESS + 0.15}px)`,
											backfaceVisibility: "hidden",
											background:
												"linear-gradient(148deg, #18181b 0%, #111113 55%, #0b0b0d 100%)",
											boxShadow:
												"inset 0 0 0 1px rgba(255,255,255,0.07), inset 0 -1px 3px rgba(0,0,0,0.45)",
										}}
									>
										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-0 opacity-[0.055] mix-blend-screen"
											style={{
												backgroundImage: "url('/grain.png')",
												backgroundRepeat: "repeat",
												backgroundSize: "220px 220px",
											}}
										/>

										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-[22px] rounded-[2px]"
											style={{
												border: "1px solid rgba(244,242,238,0.11)",
												boxShadow:
													"inset 1px 1px 0 rgba(0,0,0,0.65), inset -1px -1px 0 rgba(255,255,255,0.06)",
											}}
										/>

										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-0 flex items-center justify-center"
										>
											<div
												className="h-[62%] aspect-square rounded-full"
												style={{
													border: "1px solid rgba(244,242,238,0.055)",
													boxShadow:
														"inset 1px 1px 2px rgba(0,0,0,0.5), 1px 1px 0 rgba(255,255,255,0.04)",
												}}
											/>
										</div>

										<div className="relative z-10 flex h-full flex-col justify-between p-[50px]">
											<div className="h-4" aria-hidden="true" />

											<div className="flex items-center justify-center">
												<span
													className="font-koulen text-[66px] font-bold tracking-[0.08em] uppercase text-[#f4f2ee] leading-none"
													style={EMBOSSED_DARK_FACE_STYLE}
												>
													AIDAR
													<span className="text-accent-orange">.</span>
												</span>
											</div>

											<div
												className="flex items-center justify-between font-mono text-[13.5px] tracking-[0.18em] uppercase text-[#a8a298]"
												style={EMBOSSED_DARK_MUTED_STYLE}
											>
												<span>GITHUB.COM/DREAMERAI</span>
												<span className="tabular-nums">2026</span>
											</div>
										</div>

										<motion.div
											aria-hidden="true"
											className="pointer-events-none absolute inset-0"
											style={{ background: backSheenBg }}
										/>
									</div>
								</motion.div>
							</div>

							<motion.div
								aria-hidden="true"
								className="pointer-events-none mt-9 sm:mt-11 h-5 w-[min(78vw,460px)] rounded-full blur-2xl"
								style={{
									background:
										"radial-gradient(ellipse at center, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.34) 55%, rgba(0,0,0,0) 78%)",
									x: shadowX,
									scaleX: shadowScaleX,
									scaleY: shadowScaleY,
									opacity: shadowOpacity,
								}}
							/>
						</motion.div>
					</div>

					<div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-6 md:pb-8">
						<div
							data-modal-control="true"
							className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-full border border-paper-100/14 bg-ink-900/75 px-2 py-1.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
						>
							<button
								type="button"
								onClick={handleFlip}
								className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-paper-100/85 transition-colors hover:bg-paper-100/10 hover:text-paper-100 focus-visible:outline-2 focus-visible:outline-accent-orange cursor-pointer"
							>
								<IconFlip />
								<span>{labels.flip}</span>
								<kbd className="hidden sm:inline-block rounded border border-paper-100/16 px-1 py-0 text-[0.6rem] text-paper-100/45">
									F
								</kbd>
							</button>

							<button
								type="button"
								onClick={handleReset}
								className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-paper-100/85 transition-colors hover:bg-paper-100/10 hover:text-paper-100 focus-visible:outline-2 focus-visible:outline-accent-orange cursor-pointer"
							>
								<IconReset />
								<span>{labels.reset}</span>
								<kbd className="hidden sm:inline-block rounded border border-paper-100/16 px-1 py-0 text-[0.6rem] text-paper-100/45">
									R
								</kbd>
							</button>

							<span
								aria-hidden="true"
								className="mx-1 h-4 w-[1px] bg-paper-100/14"
							/>

							<button
								type="button"
								onClick={() => setZoom(zoomTargetRef.current - ZOOM_STEP)}
								aria-label={labels.zoomOut}
								disabled={zoomPercent <= Math.round(MIN_ZOOM * 100)}
								className="inline-flex h-7 w-7 items-center justify-center rounded-full text-paper-100/80 transition-colors hover:bg-paper-100/10 hover:text-paper-100 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-accent-orange cursor-pointer disabled:cursor-default"
							>
								<IconMinus />
							</button>

							<span className="w-10 text-center font-mono text-[0.6875rem] tabular-nums tracking-[0.06em] text-paper-100/70">
								{zoomPercent}%
							</span>

							<button
								type="button"
								onClick={() => setZoom(zoomTargetRef.current + ZOOM_STEP)}
								aria-label={labels.zoomIn}
								disabled={zoomPercent >= Math.round(MAX_ZOOM * 100)}
								className="inline-flex h-7 w-7 items-center justify-center rounded-full text-paper-100/80 transition-colors hover:bg-paper-100/10 hover:text-paper-100 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-accent-orange cursor-pointer disabled:cursor-default"
							>
								<IconPlus />
							</button>

							<span
								aria-hidden="true"
								className="mx-1 h-4 w-[1px] bg-paper-100/14"
							/>

							<button
								type="button"
								onClick={handleCopyEmail}
								aria-live="polite"
								className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.1em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-accent-orange cursor-pointer ${
									copied
										? "bg-accent-orange/20 text-paper-100"
										: "text-paper-100/85 hover:bg-paper-100/10 hover:text-paper-100"
								}`}
							>
								{copied ? <IconCheck /> : <IconCopy />}
								<span>{copied ? labels.copied : labels.copy}</span>
							</button>
						</div>

						<p className="text-center font-mono text-[0.625rem] tracking-[0.14em] uppercase text-paper-100/45">
							{labels.hint}
						</p>
					</div>
				</motion.div>
			)}
		</AnimatePresence>,
		document.body,
	);
}
