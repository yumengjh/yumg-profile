import { useId } from "react";
import { Portrait } from "./Portrait";
export type Model = "hybrid" | "loop";

const ink = "#080909";
const white = "#fffefc";
const red = "#ff482c";

// Letterforms are original outlines (no font dependency); each baseline/outline can be edited independently.
const lettering = [
	"M40 32 Q47 25 54 33 L67 76 Q71 92 83 87 Q90 83 96 53 L102 28 L130 31 L116 89 Q101 155 69 175 Q44 190 33 173 Q25 158 43 141 L63 121 Q42 121 35 99 L16 43 Z",
	"M131 59 L158 50 L149 104 Q145 122 156 122 Q171 124 177 102 L188 49 L215 45 L203 109 L202 129 L177 135 L175 122 Q160 142 139 140 Q117 137 122 110 Z",
	"M214 51 L240 46 L238 61 Q256 36 277 43 Q289 47 291 61 Q311 34 330 39 Q352 44 345 74 L331 123 L305 126 L317 78 Q320 65 313 66 Q298 66 290 93 L282 128 L256 131 L268 83 Q270 68 262 70 Q247 71 238 96 L230 133 L204 137 Z",
	"M403 38 L428 30 L414 99 Q407 144 376 159 Q342 176 322 156 L340 137 Q351 145 365 140 Q379 134 383 113 Q369 129 353 121 Q333 110 342 82 Q350 53 369 43 Q388 33 400 48 Z M384 63 Q374 67 368 84 Q361 103 369 103 Q382 102 389 82 Q397 59 384 63 Z",
];
const swash =
	"M38 164 C116 166 154 141 230 144 L276 145 L292 132 L306 145 L326 126 L340 138 L363 119 L375 130 L397 113 L412 127 C355 146 284 158 209 162 C126 164 101 179 43 179 Z";

function Marks({
	outline,
	variant = "hybrid",
	rear = false,
}: {
	outline: string;
	variant?: Model;
	rear?: boolean;
}) {
	const poses: Record<Model, string[]> = {
		hybrid: [
			"rotate(5 70 105)",
			"translate(-3 -13) rotate(-9 165 95)",
			"translate(-5 0) rotate(3 270 95)",
			"translate(-2 -7) rotate(-8 381 90)",
		],
		loop: [
			"rotate(-12 70 105)",
			"translate(-7 -6) rotate(3 165 95)",
			"translate(-8 -4) rotate(-4 270 95)",
			"translate(-6 -8) rotate(-7 380 90)",
		],
	};
	return (
		<g strokeLinejoin="round" fillRule="evenodd">
			{(rear
				? [
						{ x: 8, y: 7, c: outline, w: 17 },
						{ x: 0, y: 0, c: outline, w: 15 },
					]
				: [
						{ x: 8, y: 7, c: outline, w: 17 },
						{ x: 0, y: 0, c: outline, w: 15 },
						{ x: 0, y: 0, c: white, w: 0 },
					]
			).map(({ x, y, c, w }) => (
				<g
					key={`${x}:${y}:${w}`}
					transform={`translate(${x} ${y})`}
					fill={c}
					stroke={c}
					strokeWidth={w}
				>
					{lettering.map((d, j) => (
						<path key={d} d={d} transform={poses[variant][j]} />
					))}
					<path d={swash} />
					<path d="M435 18l5 10 11 1-8 7 2 11-10-5-9 5 2-11-9-7 12-1z" />
				</g>
			))}
		</g>
	);
}

const hybridShell =
	"M57 380L160 308L216 256V241Q216 226 232 226H288Q304 226 304 242V262L371 295L463 379V542Q463 569 435 569H85Q57 569 57 541Z";
const coilShell =
	"M149 319H371Q381 319 381 331V547Q381 565 362 565H158Q139 565 139 547V331Q139 319 149 319Z";
const coilTop = "M155 225H365Q375 225 375 236V474H145V235Q145 225 155 225Z";
const mirror = "translate(520 0) scale(-1 1)";

export function CardArt({
	model,
	en,
	rear = false,
}: {
	model: Model;
	en: boolean;
	rear?: boolean;
}) {
	const id = useId();
	const title = en ? "Mengliyu Xin" : "鱼梦江湖";
	const alternate = en ? "鱼梦江湖" : "Mengliyu Xin";
	const short = en ? "YUMENG" : "鱼梦";
	const main = model === "hybrid";
	const matte = "#20211e";
	const alloy = `url(#${id}alloy)`;
	return (
		<svg
			viewBox="0 0 520 640"
			role={rear ? "group" : "img"}
			aria-label={`YUMG · ${title} · ${rear ? (en ? "Back" : "背面") : en ? "Front" : "正面"}`}
		>
			<defs>
				<linearGradient id={id + "alloy"} x1="0" y1="0" x2="0" y2="100%">
					<stop stopColor="#7b7b76" />
					<stop offset=".24" stopColor="#fbfaf3" />
					<stop offset=".53" stopColor="#a2a39c" />
					<stop offset=".75" stopColor="#e5e4dd" />
					<stop offset="1" stopColor="#656760" />
				</linearGradient>

				<linearGradient id={id + "neon"} x1="0" y1="0" x2="100%" y2="100%">
					<stop stopColor="#59fa20" />
					<stop offset=".58" stopColor="#29ec00" />
					<stop offset="1" stopColor="#1adb00" />
				</linearGradient>
			</defs>
			<g transform={main ? "translate(0 35)" : undefined}>
				<g transform={rear ? mirror : undefined} data-physical-outline={model}>
					{main ? (
						<>
							<rect
								x="231"
								data-card-touch=""
								y="220"
								width="58"
								height="31"
								rx="13"
								fill={rear ? "#272823" : "#2c2b29"}
								stroke={alloy}
								strokeWidth="2.2"
							/>
							<path
								d={hybridShell}
								data-card-touch=""
								fill={rear ? matte : ink}
								stroke={rear ? "#53554e" : "#171815"}
								strokeWidth="1.7"
								strokeLinejoin="round"
							/>
							<rect
								x="228"
								y="235"
								width="64"
								height="10"
								rx="5"
								fill={alloy}
							/>
							<path
								d="M235 240h50"
								stroke={rear ? "#595b55" : "#bbbbb3"}
								strokeWidth="2.5"
								strokeLinecap="round"
							/>
							<g transform="translate(48 259) rotate(-3 215 95) scale(.93 1.02)">
								<Marks
									outline={rear ? matte : ink}
									variant="hybrid"
									rear={rear}
								/>
							</g>
						</>
					) : (
						<>
							<path
								d={coilShell}
								data-card-touch=""
								fill={rear ? matte : ink}
								stroke={rear ? "#42443d" : "#292b24"}
								strokeWidth="1.6"
							/>
							<path
								d={coilTop}
								data-card-touch=""
								fill={rear ? matte : `url(#${id}neon)`}
								stroke={rear ? "#44473f" : "#50ff25"}
								strokeWidth="1.3"
							/>
							{rear ? (
								<path
									d="M155 226H365Q374 226 374 236V315H146V235Q146 226 155 226Z"
									fill={`url(#${id}neon)`}
								/>
							) : (
								<path d="M150 468H370" stroke="#252d20" strokeOpacity=".33" />
							)}
							<g transform="translate(103 329) rotate(-6 210 90) scale(.72 .94)">
								<Marks
									outline={rear ? matte : ink}
									variant="loop"
									rear={rear}
								/>
							</g>
							{[174, 228, 282, 336].map((x, i) => (
								<g key={x}>
									<circle
										cx={x}
										cy="250"
										r="13.2"
										fill={alloy}
										stroke="#224b15"
										strokeWidth="1.1"
									/>
									<circle cx={x} cy="248" r="8.5" fill="#152a10" />
									<path
										d={
											i === 0
												? `M159 215Q159 259 ${x} 247`
												: i === 3
													? `M${x} 247Q351 263 361 215`
													: `M${x} 247c11 18 14-45 30-32q4 3 6 10`
										}
										stroke={red}
										strokeWidth="11.7"
										fill="none"
										strokeLinecap="round"
									/>
									<path
										d={`M${x - 4} 252q4 2 8-1`}
										fill="none"
										stroke="#ffbaa0"
										strokeWidth="1.1"
										opacity=".69"
									/>
								</g>
							))}
						</>
					)}
				</g>
				{rear ? (
					<BackPrint
						main={main}
						title={title}
						alternate={alternate}
						short={short}
						en={en}
					/>
				) : main ? (
					<>
						<Portrait x={338} y={455} s={1.02} />
						<text
							x="387"
							y="562"
							fill={white}
							fontSize="9"
							fontWeight="900"
							textAnchor="middle"
							letterSpacing="2"
						>
							Y U M E N G
						</text>
						<g transform="translate(80 498)" fill={white}>
							<text fontSize="21" fontWeight="950">
								{title}
							</text>
							<text y="19" fontSize="10.5" fontWeight="820" letterSpacing="1">
								{alternate}
							</text>
							<text y="36" fontSize="9" fontWeight="850" letterSpacing="1.8">
								{en ? "FRONT-END / FULL STACK" : "前端 / 全栈开发者"}
							</text>
						</g>
					</>
				) : (
					<>
						<Portrait x={153} y={277} s={0.43} round />
						<g fill="#122a12" textAnchor="end">
							<text
								x="273"
								y="287"
								fontSize="8.8"
								fontWeight="850"
								letterSpacing=".7"
							>
								YUMENG
							</text>
							<text x="273" y="305" fontSize={en ? 12 : 15} fontWeight="950">
								{title}
							</text>
							<text
								x="362"
								y="288"
								fontSize="11"
								fontWeight="950"
								letterSpacing=".8"
							>
								YUMG
							</text>
							<text x="362" y="305" fontSize="8.7" fontWeight="850">
								@yumengjh
							</text>
						</g>
						<g fill={white} textAnchor="middle" fontWeight="850">
							<text x="260" y="514" fontSize="12" letterSpacing="1">
								{alternate}
							</text>
							<text x="260" y="536" fontSize="8.8" letterSpacing="1.65">
								{en ? "WEB ENGINEERING / APPLIED AI" : "Web 工程 / AI 应用探索"}
							</text>
						</g>
					</>
				)}
			</g>
		</svg>
	);
}
function BackPrint({
	main,
	title,
	alternate,
	short,
	en,
}: {
	main: boolean;
	title: string;
	alternate: string;
	short: string;
	en: boolean;
}) {
	const x = main ? 83 : 163;
	const y = main ? 394 : 341;
	const width = main ? 354 : 194;
	return (
		<g
			transform={`translate(${x} ${y})`}
			data-back-layout={main ? "hybrid" : "loop"}
		>
			{main ? (
				<>
					<path d="M0 -10h354" stroke="#bbbdb0" strokeOpacity=".58" />
					<text
						x="354"
						y="16"
						fill="#b4b6a8"
						fontSize="10"
						textAnchor="end"
						letterSpacing="1.2"
					>
						YUMENGJIANGH
					</text>
				</>
			) : (
				<g transform="translate(0 -50)" fill="#132512">
					<text fontSize="14" fontWeight="950" letterSpacing="1.5">
						YUMG
					</text>
					<text
						x="191"
						y="0"
						textAnchor="end"
						fontSize="10"
						fontWeight="900"
						letterSpacing="1"
					>
						@YUMENGJH
					</text>
					<path d="M0 14h191" stroke="#163710" opacity=".62" />
				</g>
			)}
			<text
				y="16"
				fill={main ? "#efeee5" : "#b8f79e"}
				fontSize={main ? 13 : 11}
				fontWeight="850"
				letterSpacing="2.9"
			>
				YUMG / {short}
			</text>
			<text
				y={main ? 68 : 59}
				fill={white}
				fontSize={main ? 34 : 22}
				fontWeight="920"
				letterSpacing={main ? "-.75" : "-.4"}
			>
				{title}
			</text>
			<text
				y={main ? 94 : 80}
				fill="#dadacf"
				fontSize={main ? 14 : 11}
				fontWeight="730"
				letterSpacing=".65"
			>
				{alternate}
			</text>
			{main ? (
				<Portrait x={260} y={33} s={0.98} />
			) : (
				<Portrait x={145} y={90} s={0.49} round />
			)}
			<path
				d={`M0 ${main ? 116 : 97}h${main ? 235 : 128}`}
				stroke="#a4a79a"
				strokeOpacity=".68"
			/>
			<g fill="#f0eee6" fontWeight="800" fontSize={main ? 12 : 10}>
				<a
					className="lab-art-link"
					href="https://github.com/yumengjh"
					aria-label="@yumengjh"
				>
					<text y={main ? 139 : 117}>@yumengjh</text>
				</a>
				{main ? (
					<text x="135" y="139" fill="#b7b9ac" fontSize="11" letterSpacing=".8">
						yumeng
					</text>
				) : (
					<text y="138" fill="#b7b9ac" fontSize="8.7" letterSpacing=".8">
						yumengjiangh
					</text>
				)}
			</g>
			<path
				d={`M0 ${main ? 155 : 170}h${width}`}
				stroke="#9da395"
				strokeOpacity=".38"
			/>
			<text
				y={main ? 169 : 189}
				x={width}
				textAnchor="end"
				fill="#b7b9ac"
				fontSize={main ? 8.3 : 8.9}
				letterSpacing="2"
				fontWeight="850"
			>
				{en ? "WEB ENGINEERING / APPLIED AI" : "Web 工程 / AI 应用探索"}
			</text>
		</g>
	);
}
