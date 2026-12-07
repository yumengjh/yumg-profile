import { Link } from "@tanstack/react-router";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { CardArt, type Model } from "./art";
import { tapSlop, touchIntent } from "./gesture";
import { paintRibbons, Ribbons } from "./Ribbons";
import {
	boardTransform,
	createRig,
	type Frame,
	frameMotion,
	specs,
} from "./rig";
import "./card-lab.css";

import { useCardChoice } from "../profile/card-choice";

type Drag = {
	pointer: number;
	x: number;
	y: number;
	px: number;
	py: number;
	t: number;
	vx: number;
	vy: number;
	scale: number;
	from: [number, number, number] | null;
	touch: boolean;
	onClasp: boolean;
};

export function CardLab({ en = false }: { en?: boolean }) {
	const { model } = useCardChoice();
	return <HangingCard key={model} model={model} en={en} />;
}

function HangingCard({ model, en }: { model: Model; en: boolean }) {
	const [back, setBack] = useState(false);
	const [held, setHeld] = useState(false);
	const [reduced, setReduced] = useState(false);
	const stage = useRef<HTMLDivElement>(null);
	const moving = useRef<HTMLDivElement>(null);
	const svg = useRef<SVGSVGElement>(null);
	const [rig] = useState(() => createRig(model));
	const wakeMotion = useRef<() => void>(() => {});
	const reducedRef = useRef(false);
	const backRef = useRef(false);
	const pointer = useRef<Drag | null>(null);
	useEffect(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => {
			reducedRef.current = query.matches;
			setReduced(query.matches);
		};
		sync();
		query.addEventListener("change", sync);
		return () => query.removeEventListener("change", sync);
	}, []);
	useEffect(() => {
		const host = stage.current,
			board = moving.current,
			ribbons = svg.current;
		if (!host || !board || !ribbons) return;
		const compact = window.matchMedia("(pointer: coarse), (max-width: 640px)");
		const paint = paintRibbons(ribbons);
		let ticket = 0,
			last = 0,
			scale = host.clientWidth / 520,
			inside = true,
			quietFor = 0,
			elapsed = 0,
			force = true;
		let previous: Frame | undefined;
		let drawn: Frame | undefined;
		const canAnimate = () => inside && !document.hidden;
		function pause() {
			if (ticket) cancelAnimationFrame(ticket);
			ticket = 0;
			last = 0;
			host?.removeAttribute("data-moving");
		}
		function frame(now: number) {
			ticket = 0;
			if (!board || !canAnimate() || scale <= 0) return;
			// 120Hz touch displays can call rAF twice per visible update. Reserve
			// visual work for ~60 updates/sec on coarse devices.
			const dt = last ? now - last : 16.67;
			if (compact.matches && last && dt < 14) {
				ticket = requestAnimationFrame(frame);
				return;
			}
			last = now;
			rig.tick(dt / 1000, backRef.current, reduced, compact.matches);
			const f = rig.frame();
			const movement = previous ? frameMotion(previous, f) : Infinity;
			previous = f;
			elapsed += dt;
			if (movement < 0.15) quietFor += dt;
			else quietFor = 0;
			if (force || !drawn || frameMotion(drawn, f) > 0.07) {
				board.style.transform = boardTransform(f.pose, specs[model].top, scale);
				if (!compact.matches)
					board.style.setProperty(
						"--board-light",
						String(0.84 + 0.16 * Math.abs(f.pose.z[2])),
					);
				paint(f, model, scale);
				drawn = f;
				force = false;
			}
			if (reduced || (quietFor > 250 && elapsed > 450)) {
				pause();
				return;
			}
			ticket = requestAnimationFrame(frame);
		}
		function wake() {
			if (!canAnimate()) return;
			if (!ticket) {
				last = 0;
				quietFor = 0;
				elapsed = 0;
				if (!reduced) host?.setAttribute("data-moving", "true");
				ticket = requestAnimationFrame(frame);
			}
		}
		wakeMotion.current = wake;
		const observed = new ResizeObserver(([entry]) => {
			const next = entry.contentRect.width / 520;
			if (Math.abs(next - scale) < 0.0005) return;
			scale = next;
			force = true;
			wake();
		});
		observed.observe(host);
		const viewport = new IntersectionObserver(
			([entry]) => {
				inside = entry.isIntersecting;
				if (inside) {
					if (
						force ||
						host.hasAttribute("data-moving") ||
						!drawn ||
						quietFor < 250
					)
						wake();
				} else pause();
			},
			{ threshold: 0.05 },
		);
		viewport.observe(host);
		const visibility = () => {
			if (document.hidden) pause();
			else if (force || !drawn || quietFor < 250) wake();
		};
		document.addEventListener("visibilitychange", visibility);
		compact.addEventListener("change", wake);
		wake();
		return () => {
			pause();
			observed.disconnect();
			viewport.disconnect();
			document.removeEventListener("visibilitychange", visibility);
			compact.removeEventListener("change", wake);
			wakeMotion.current = () => {};
		};
	}, [model, reduced, rig]);
	function side(to: boolean) {
		backRef.current = to;
		setBack(to);
		wakeMotion.current();
	}
	function start(e: PointerEvent<HTMLDivElement>) {
		const target = e.target as Element;
		if (e.pointerType === "touch" && !e.isPrimary) {
			if (pointer.current?.touch) {
				rig.release();
				pointer.current = null;
				setHeld(false);
				wakeMotion.current();
			}
			return;
		}
		if (target.closest("a") || e.button !== 0 || pointer.current) return;
		const onClasp = Boolean(target.closest("[data-card-clasp]"));
		if (!onClasp && !target.closest("[data-card-touch]")) return;
		const scale = e.currentTarget.clientWidth / 520;
		if (scale <= 0) return;
		pointer.current = {
			pointer: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			px: e.clientX,
			py: e.clientY,
			t: e.timeStamp,
			scale,
			from: null,
			touch: e.pointerType === "touch",
			onClasp,
			vx: 0,
			vy: 0,
		};
		if (e.pointerType !== "touch")
			e.currentTarget.setPointerCapture(e.pointerId);
	}
	function move(e: PointerEvent<HTMLDivElement>) {
		const d = pointer.current;
		if (!d || d.pointer !== e.pointerId) return;
		const dx = e.clientX - d.x;
		const dy = e.clientY - d.y;
		if (!d.from) {
			const intent = d.touch
				? touchIntent(dx, dy, d.onClasp)
				: Math.hypot(dx, dy) > 5
					? "drag"
					: "pending";
			if (intent === "pending") return;
			if (intent === "scroll") {
				pointer.current = null;
				return;
			}
			const bounds = e.currentTarget.getBoundingClientRect();
			d.from = rig.start(
				(d.x - bounds.x) / d.scale,
				(d.y - bounds.y) / d.scale,
			);
			// Transferring implicit touch capture emits lostpointercapture on the
			// original SVG/handle. Keep that capture; moving art is still tracked.
			setHeld(!reducedRef.current);
		}
		if (reducedRef.current) return;
		const dt = (Math.max(9, e.timeStamp - d.t) * d.scale) / 1000;
		d.vx = d.vx * 0.42 + ((e.clientX - d.px) / dt) * 0.58;
		d.vy = d.vy * 0.42 + ((e.clientY - d.py) / dt) * 0.58;
		d.t = e.timeStamp;
		d.px = e.clientX;
		d.py = e.clientY;
		rig.pull(d.from, dx / d.scale, dy / d.scale);
		wakeMotion.current();
	}
	function end(e: PointerEvent<HTMLDivElement>) {
		const d = pointer.current;
		if (!d || d.pointer !== e.pointerId) return;
		pointer.current = null;
		const released = e.type === "pointerup";
		const fresh = released && e.timeStamp - d.t < 100;
		if (d.from) {
			rig.release(fresh ? d.vx : 0, fresh ? d.vy : 0);
			setHeld(false);
			wakeMotion.current();
		} else if (
			released &&
			Math.hypot(e.clientX - d.x, e.clientY - d.y) < tapSlop
		) {
			side(!backRef.current);
		}
	}
	const help = en
		? "Tap to flip · Swipe sideways to swing"
		: "轻点翻面 · 左右拨动";
	const extra = en
		? "Scroll vertically over the card. Hold the clasp to pull in any direction."
		: "从牌面上下滑能滚页面；按住卡扣，可向任意方向拉动。";
	const interaction = en
		? "YUMG badge: drag to swing, press Enter or Space to flip"
		: "YUMG 卡片：拖动摆动，按回车或空格翻面";
	return (
		<main className="card-lab" id="main-content" data-model={model}>
			<h1 className="sr-only">{en ? "Mengliyu Xin" : "鱼梦江湖"} · YUMG</h1>
			<div className="lab-art" data-edition={model}>
				<div className="lab-backdrop" aria-hidden="true">
					<div className="lab-backdrop-dots" />
					<div className="lab-registration" />
				</div>
				{/* biome-ignore lint/a11y/useSemanticElements: Stage groups links. */}
				<div
					role="group"
					aria-label={interaction}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: The stage itself supports Enter and Space.
					tabIndex={0}
					ref={stage}
					className={`lab-stage ${held ? "is-held" : ""}`}
					onPointerDown={start}
					onPointerMove={move}
					onPointerUp={end}
					onPointerCancel={end}
					onLostPointerCapture={end}
					onKeyDown={(e) => {
						if (
							e.target === e.currentTarget &&
							(e.key === "Enter" || e.key === " ")
						) {
							e.preventDefault();
							if (!e.repeat) side(!backRef.current);
						}
					}}
				>
					<Ribbons model={model} svgRef={svg} />
					<div className="lab-swing" ref={moving} data-rig={model}>
						<div className="lab-face lab-front" aria-hidden={back} inert={back}>
							<CardArt model={model} en={en} />
							<div className="lab-clasp" data-card-clasp aria-hidden="true" />
						</div>
						<div
							className="lab-face lab-back"
							aria-hidden={!back}
							inert={!back}
						>
							<CardArt model={model} en={en} rear />
							<div className="lab-clasp" data-card-clasp aria-hidden="true" />
						</div>
					</div>
				</div>
			</div>
			<div className="lab-hint">
				<span className="lab-gesture-lead">{help}</span>
				<span>{extra}</span>
				<span className="sr-only" aria-live="polite">
					{back
						? en
							? "Card back"
							: "卡片背面"
						: en
							? "Card front"
							: "卡片正面"}
				</span>
				<Link to={en ? "/en/about" : "/about"}>
					{en ? "More about me" : "了解我"} <span aria-hidden="true">↗</span>
				</Link>
			</div>
		</main>
	);
}
