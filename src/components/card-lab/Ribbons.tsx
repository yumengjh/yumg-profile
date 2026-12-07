import { useId, useMemo } from "react";
import type { Model } from "./art";
import { createRig, type Frame, project, specs } from "./rig";

const F = "#ff482c",
	G = "#2aee00",
	B = "#160be9",
	Y = "#ffcb37";
type P = [number, number, number];
const fmt = ([x, y]: P) => `${x.toFixed(2)} ${y.toFixed(2)}`;
function spline(ps: P[]) {
	return ps.length < 2
		? ""
		: `M${fmt(ps[0])}` +
				ps
					.slice(1, -1)
					.map(
						(p, i) =>
							` Q${fmt(p)} ${fmt([(p[0] + ps[i + 2][0]) / 2, (p[1] + ps[i + 2][1]) / 2, 1])}`,
					)
					.join("") +
				` L${fmt(ps[ps.length - 1])}`;
}
export function ribbonLayout(f: Frame, model: Model, scale: number) {
	const paths: Record<string, string> = {},
		clips: Record<string, string> = {};
	f.lines.forEach((line, i) => {
		const ps = line.map((p) => project(p, scale));
		const basis = (j: number) => {
			const a = ps[Math.max(0, j - 1)],
				b = ps[Math.min(ps.length - 1, j + 1)];
			const dx = b[0] - a[0],
				dy = b[1] - a[1],
				d = Math.hypot(dx, dy) || 1;
			return {
				nx: dy / d,
				ny: -dx / d,
				angle: (Math.atan2(dy, dx) * 180) / Math.PI,
			};
		};
		const ring = (points: P[], w: (j: number) => number, start = 0) => {
			const edge = (side: number) =>
				points.map(([x, y, k], i) => {
					const { nx, ny } = basis(i + start),
						d = w(i) * k * 0.5 * side;
					return [x + nx * d, y + ny * d, k] as P;
				});
			return (
				spline(edge(1)) +
				" " +
				spline(edge(-1).reverse()).replace(/^M/, "L") +
				" Z"
			);
		};
		const twist = Math.abs(f.pose.x[0]); // width shifts as fabric twists down the run
		const width = (j: number) =>
			specs[model].width *
			(model === "hybrid" ? (j === 12 ? 0.51 : j === 11 ? 0.85 : 1) : 1) *
			(1 - (model === "loop" ? 0.12 : 0.32) * (1 - twist) * (j / 12) ** 2);
		if (model === "loop") {
			paths["body" + i] = ring(ps.slice(0, 10), width);
			paths["tab" + i] = ring(ps.slice(8, 11), (j) => [30, 30, 11][j], 8);
			paths["cord" + i] = spline(ps.slice(10));
		} else {
			paths["body" + i] = ring(ps, width);
		}
		paths["guide" + i] = spline(ps);
		const attach = (name: string, j: number, ox = 0, oy = 0) => {
			const [x, y, k] = ps[j],
				a = basis(j).angle - (i === 0 ? 65 : 115);
			clips[name] =
				`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(2)}) scale(${k.toFixed(3)}) translate(${ox} ${oy})`;
		};
		if (model === "hybrid" && i === 0) {
			attach("glasses", 6, -54, 13);
			attach("pin2", 10);
		}
		if (model === "hybrid" && i === 1) {
			attach("pens", 5, 11, 24);
			attach("pin0", 3);
			attach("pin1", 7);
		}
	});
	return { paths, clips };
}
export function paintRibbons(svg: SVGSVGElement) {
	const rope = Array.from(
		svg.querySelectorAll<SVGElement>("[data-rope]"),
		(el) => ({ el, key: el.dataset.rope ?? "", value: el.getAttribute("d") }),
	);
	const accessories = Array.from(
		svg.querySelectorAll<SVGElement>("[data-clip]"),
		(el) => ({
			el,
			key: el.dataset.clip ?? "",
			value: el.getAttribute("transform"),
		}),
	);
	return (frame: Frame, model: Model, scale: number) => {
		const { paths, clips } = ribbonLayout(frame, model, scale);
		for (const entry of rope) {
			const next = paths[entry.key] ?? "";
			if (next !== entry.value) {
				entry.el.setAttribute("d", next);
				entry.value = next;
			}
		}
		for (const entry of accessories) {
			const next = clips[entry.key] ?? "";
			if (next !== entry.value) {
				entry.el.setAttribute("transform", next);
				entry.value = next;
			}
		}
	};
}
export function Ribbons({
	model,
	svgRef,
}: {
	model: Model;
	svgRef: React.Ref<SVGSVGElement>;
}) {
	const id = useId();
	const { paths, clips } = useMemo(
		() => ribbonLayout(createRig(model).frame(), model, 1),
		[model],
	);
	const fabric = model === "hybrid" ? G : B;
	return (
		<svg
			ref={svgRef}
			className="lab-straps"
			viewBox="0 0 520 640"
			aria-hidden="true"
		>
			<defs>
				<pattern
					id={id + "weave"}
					width="3"
					height="3"
					patternUnits="userSpaceOnUse"
				>
					<path
						d="M.4 0v3M0 1h3"
						stroke="#000"
						strokeOpacity=".13"
						strokeWidth=".45"
					/>
				</pattern>
			</defs>
			{model === "hybrid" && (
				<g data-clip="pens" transform={clips.pens}>
					<g transform="translate(-303 -143) rotate(-34 308 139)">
						{[298, 326].map((x, j) => (
							<g key={x} transform={`translate(0 ${j * -19})`}>
								<rect x={x} y="61" width="17" height="194" rx="8" fill={Y} />
								<path d={`M${x} 80h17v163h-17z`} fill={F} />
								<path d={`M${x + 2} 250h13l-6.5 24Z`} fill={Y} />
								<path d={`M${x + 6} 266h5l-2.5 8Z`} fill={G} />
							</g>
						))}
					</g>
				</g>
			)}
			{[1, 0].map((i) => (
				<g key={i}>
					{model === "loop" && (
						<path
							data-rope={"cord" + i}
							d={paths["cord" + i]}
							stroke={F}
							strokeWidth="11"
							strokeLinecap="round"
							fill="none"
						/>
					)}
					<defs>
						<path
							id={id + "strap" + i}
							data-rope={"body" + i}
							d={paths["body" + i]}
						/>
					</defs>
					<use
						href={"#" + id + "strap" + i}
						fill={
							i === 1 ? (model === "hybrid" ? "#23c900" : "#1309c9") : fabric
						}
					/>
					<use
						className="lab-weave"
						href={"#" + id + "strap" + i}
						fill={`url(#${id}weave)`}
					/>
					<path
						id={id + "guide" + i}
						data-rope={"guide" + i}
						d={paths["guide" + i]}
						fill="none"
					/>
					{model === "loop" && (
						<path data-rope={"tab" + i} d={paths["tab" + i]} fill={G} />
					)}
					<text
						fill={model === "hybrid" ? "#142292" : G}
						fontWeight="950"
						fontSize={model === "loop" ? 13 : 16}
						textAnchor="start"
						dy="4.5"
						letterSpacing="1.35"
					>
						<textPath
							href={"#" + id + "guide" + i}
							startOffset={model === "loop" ? "17%" : "14%"}
						>
							{model === "loop"
								? i === 0
									? "YUMG / 鱼梦"
									: "YUMENGJH"
								: i === 0
									? "YUMG · YUMENGJH · 鱼梦"
									: "YUMENG · YUMG"}
						</textPath>
					</text>
				</g>
			))}
			{model === "hybrid" && (
				<>
					<g data-clip="glasses" transform={clips.glasses}>
						<g
							strokeLinejoin="round"
							strokeLinecap="round"
							fill="none"
							transform="rotate(21) scale(.86)"
						>
							<path
								d="M-19 108L42 -75M26 112 Q-60 20 12 -76"
								stroke={Y}
								strokeWidth="12"
							/>
							<path
								d="M-43 -72Q14 -93 29 -58Q49 -7 -4 8Q-58 27 -51 -24Z M-52 52Q-41 27-10 33Q38 38 27 77Q21 118 -12 113Q-73 120 -60 86Z M-34 15l-4 22"
								stroke={F}
								strokeWidth="4"
							/>
						</g>
					</g>
					{["pin0", "pin1", "pin2"].map((name) => (
						<g key={name} data-clip={name} transform={clips[name]}>
							<circle r="17" fill={Y} />
							<path
								d="M-8 0H8M0 -8V8"
								stroke={F}
								strokeWidth="4.8"
								strokeLinecap="round"
							/>
						</g>
					))}
				</>
			)}
		</svg>
	);
}
