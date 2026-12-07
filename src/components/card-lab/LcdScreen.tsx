import { useEffect, useId, useRef, useState } from "react";
import { lcdGlyphs } from "./lcd-glyphs";

function Pixels({
	value,
	size,
	x,
	y,
	scale = 1,
	end = false,
}: {
	value: string;
	size: number;
	x: number;
	y: number;
	scale?: number;
	end?: boolean;
}) {
	let cursor = 0;
	const glyphs = Array.from(value, (character) => {
		const [width, d] = lcdGlyphs[size]?.[character] ?? [size / 2, ""];
		const origin = cursor;
		cursor += width;
		return { origin, d };
	});
	return (
		<g
			transform={`translate(${x - (end ? cursor * scale : 0)} ${y}) scale(${scale})`}
		>
			{glyphs.map(
				({ origin, d }) =>
					d && <path key={origin} transform={`translate(${origin} 0)`} d={d} />,
			)}
		</g>
	);
}

export function LcdScreen({ main, en }: { main: boolean; en: boolean }) {
	const id = useId();
	const [screen, setScreen] = useState<"profile" | "project">("profile");
	const isProject = screen === "project";
	const screenNode = useRef<SVGGElement>(null);
	const focusAfterNavigation = useRef(false);
	useEffect(() => {
		if (!focusAfterNavigation.current) return;
		focusAfterNavigation.current = false;
		screenNode.current
			?.querySelector<SVGElement>("[data-lcd-primary]")
			?.focus();
	}, [isProject]);
	function navigate(destination: "profile" | "project", keyboard: boolean) {
		focusAfterNavigation.current = keyboard;
		setScreen(destination);
	}
	const x = main ? 76 : 147;
	const y = main ? 366 : 326;
	const w = main ? 368 : 226;
	const h = main ? 188 : 229;
	const start = main ? 26 : 20;
	const end = w - start;
	const ink = "#26351b";
	const heading = isProject
		? en
			? "YUDA"
			: "鱼搭"
		: en
			? "HI, I’M YUMENG."
			: "你好，我是鱼梦。";
	const body = isProject
		? en
			? main
				? ["An AI wardrobe", "to find and style clothes."]
				: ["An AI wardrobe", "Find and style", "your clothes."]
			: ["我的 AI 数字衣柜。", "搜衣物、搭穿搭。"]
		: main
			? en
				? ["I build web products", "and useful AI tools."]
				: ["我做 Web 产品，", "也探索 AI 的日常用法。"]
			: en
				? ["I build for the web", "and make AI tools."]
				: ["我做 Web 产品，", "喜欢打磨交互，", "也做有用的 AI 工具。"];
	const action = isProject
		? en
			? "OPEN YUDA"
			: "打开鱼搭"
		: en
			? "YUDA / AI WARDROBE"
			: "在做：鱼搭 / AI 衣柜";
	const mainActionLabel = isProject
		? en
			? "Open the YUDA website"
			: "打开鱼搭网站"
		: en
			? "View YUDA on the screen"
			: "查看鱼搭项目";
	const backLabel = en ? "Back to profile" : "返回自我介绍";
	const projectY = main ? 128 : 166;
	return (
		<g
			transform={`translate(${x} ${y})`}
			data-back-layout={main ? "hybrid" : "loop"}
			data-lcd-screen={screen}
			ref={screenNode}
		>
			<title>{`${heading} ${body.join(" ")}`}</title>
			<defs>
				<linearGradient id={`${id}-lcd`} x1="0" y1="0" x2="100%" y2="100%">
					<stop stopColor={main ? "#c3cc95" : "#c8cbb0"} />
					<stop offset=".6" stopColor={main ? "#afb97e" : "#b9bf98"} />
					<stop offset="1" stopColor={main ? "#9ba969" : "#a6af84"} />
				</linearGradient>
				<linearGradient id={`${id}-frame`} x1="0" y1="0" x2="0" y2="100%">
					<stop stopColor="#52564f" />
					<stop offset=".14" stopColor="#363a35" />
					<stop offset="1" stopColor="#171a16" />
				</linearGradient>
				<pattern
					id={`${id}-matrix`}
					width="3"
					height="3"
					patternUnits="userSpaceOnUse"
				>
					<path d="M.2 .2h2.2v2.2H.2z" fill="#333c26" fillOpacity=".065" />
				</pattern>
			</defs>
			<g
				transform={`translate(${w / 2} ${main ? -24 : -29})`}
				textAnchor="middle"
				fontFamily="ui-monospace, monospace"
				fontSize={main ? 11 : 10}
				fontWeight="750"
				letterSpacing={main ? "1.8" : "1.25"}
				fill={main ? "#b4b7a5" : "#17341a"}
			>
				<text>YUMG · DOT MATRIX</text>
				<path
					d={main ? "M-105 -4h-24m234 0h24" : "M-92 11h184"}
					fill="none"
					stroke="currentColor"
					opacity=".36"
				/>
			</g>
			<rect
				width={w}
				height={h}
				rx="13"
				fill={`url(#${id}-frame)`}
				stroke="#51564c"
			/>
			<rect
				x="9"
				y="9"
				width={w - 18}
				height={h - 18}
				rx="7"
				fill="#262b20"
				stroke="#6d7460"
			/>
			<rect
				x="12"
				y="12"
				width={w - 24}
				height={h - 24}
				rx="5"
				fill={`url(#${id}-lcd)`}
				stroke="#313b27"
			/>
			<rect
				x="13"
				y="13"
				width={w - 26}
				height={h - 26}
				rx="4"
				fill={`url(#${id}-matrix)`}
			/>
			<path
				d={`M${w - 14} 16H17v${h - 32}`}
				fill="none"
				stroke="#5e6c44"
				opacity=".36"
				strokeWidth="3"
			/>
			<g fill={ink}>
				<Pixels
					value={isProject ? "YUMG / PROJECT" : "YUMG / PROFILE"}
					size={9}
					x={start}
					y={25}
					scale={main ? 1.15 : 1}
				/>
				<path
					d={`M${end - 25} 24h22v2h3v5h-3v2h-22zm2 2v5h18v-5z`}
					fillRule="evenodd"
				/>
				<path d={`M${end - 22} 27h4v3h-4zm5 0h4v3h-4zm5 0h4v3h-4z`} />
				<path
					d={`M${start} 41H${end}`}
					stroke={ink}
					strokeOpacity=".46"
					strokeDasharray="2 2"
				/>
				<Pixels
					value={heading}
					size={16}
					x={start}
					y={main ? 52 : 54}
					scale={main ? 1.78 : en ? 1.24 : 1.37}
				/>
				{body.map((line, i) => (
					<Pixels
						key={line}
						value={line}
						size={13}
						x={start}
						y={(main ? 88 : 89) + i * (main ? 20 : 23)}
						scale={main ? 1.36 : 1.22}
					/>
				))}
				{isProject ? (
					<a
						data-lcd-primary=""
						className="lcd-control"
						data-card-control=""
						href="https://yuda.yumg.cn/"
						aria-label={mainActionLabel}
					>
						<ActionRow {...{ start, end, projectY, ink, action, main }} />
					</a>
				) : (
					// biome-ignore lint/a11y/useSemanticElements: HTML buttons cannot sit in the SVG card plane.
					<g
						data-lcd-primary=""
						className="lcd-control"
						data-card-control=""
						role="button"
						tabIndex={0}
						aria-label={mainActionLabel}
						onClick={(e) => navigate("project", e.detail === 0)}
						onKeyDown={(e) => {
							if (e.key !== "Enter" && e.key !== " ") return;
							e.preventDefault();
							if (!e.repeat) navigate("project", true);
						}}
					>
						<ActionRow {...{ start, end, projectY, ink, action, main }} />
					</g>
				)}
				{isProject ? (
					// biome-ignore lint/a11y/useSemanticElements: HTML buttons cannot sit in the SVG card plane.
					<g
						className="lcd-control"
						data-card-control=""
						role="button"
						tabIndex={0}
						aria-label={backLabel}
						onClick={(e) => navigate("profile", e.detail === 0)}
						onKeyDown={(e) => {
							if (e.key !== "Enter" && e.key !== " ") return;
							e.preventDefault();
							if (!e.repeat) navigate("profile", true);
						}}
					>
						<rect
							className="lcd-target"
							x={start - 3}
							y={h - 33}
							width="119"
							height="21"
							fill="transparent"
						/>
						<Pixels
							value={en ? "< PROFILE" : "< 返回简介"}
							size={9}
							x={start}
							y={h - 28}
							scale={main ? 1.18 : 1.02}
						/>
					</g>
				) : (
					<a
						className="lcd-control"
						data-card-control=""
						href="https://github.com/yumengjh"
						aria-label="GitHub @yumengjh"
					>
						<rect
							className="lcd-target"
							x={start - 3}
							y={h - 33}
							width="113"
							height="21"
							fill="transparent"
						/>
						<Pixels
							value="@yumengjh"
							size={9}
							x={start}
							y={h - 28}
							scale={main ? 1.18 : 1.02}
						/>
					</a>
				)}
				<Pixels
					value={isProject ? "02 / 02" : "01 / 02"}
					size={9}
					x={end}
					y={h - 28}
					scale={main ? 1.18 : 1.02}
					end
				/>
			</g>
		</g>
	);
}

function ActionRow({
	start,
	end,
	projectY,
	ink,
	action,
	main,
}: {
	start: number;
	end: number;
	projectY: number;
	ink: string;
	action: string;
	main: boolean;
}) {
	return (
		<>
			<rect
				className="lcd-target"
				x={start - 4}
				y={projectY}
				width={end - start + 8}
				height="24"
				fill={ink}
			/>
			<g fill="#d2dbac">
				<Pixels
					value={action}
					size={13}
					x={start + 4}
					y={projectY + 5}
					scale={main ? 1.18 : 1.04}
				/>
				<path d={`M${end - 8} ${projectY + 7}h3v2h3v2h3v2h-3v2h-3v2h-3z`} />
			</g>
		</>
	);
}
