import { useId } from "react";

// Original miniature illustration: soft graphite tones, messy hair and a plaid overshirt.
export function Portrait({
	x,
	y,
	s = 1,
	round = false,
}: {
	x: number;
	y: number;
	s?: number;
	round?: boolean;
}) {
	const id = useId();
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`} data-portrait="yumeng">
			<defs>
				<clipPath id={id + "frame"}>
					<rect x="1" y="1" width="94" height="94" rx={round ? 47 : 5} />
				</clipPath>
				<pattern
					id={id + "plaid"}
					width="11"
					height="12"
					patternUnits="userSpaceOnUse"
					patternTransform="rotate(-10)"
				>
					<rect width="11" height="12" fill="#b8b7b2" />
					<path d="M0 3h11v4H0zM2 0h4v12H2z" fill="#424241" opacity=".58" />
					<path
						d="M0 8.5h11M7.6 0v12"
						stroke="#191919"
						strokeWidth=".62"
						opacity=".7"
					/>
				</pattern>
				<pattern
					id={id + "grain"}
					width="7"
					height="7"
					patternUnits="userSpaceOnUse"
				>
					<path
						d="M1 2h.2m3.2.7h.1m1.4 2.7h.1M2 6h.15"
						stroke="#777"
						strokeWidth=".7"
						strokeLinecap="round"
					/>
				</pattern>
				<linearGradient id={id + "face"} x1="0" y1="0" x2="0" y2="100%">
					<stop stopColor="#d7d6d0" />
					<stop offset=".66" stopColor="#faf9f3" />
					<stop offset="1" stopColor="#e5e3db" />
				</linearGradient>
			</defs>
			<rect width="96" height="96" rx={round ? 48 : 6} fill="#171717" />
			<g clipPath={`url(#${id}frame)`}>
				<path d="M0 0h96v96H0z" fill="#efeee9" />
				<path
					d="M10 19v-9h9M77 10h9v9M10 76v10h9M77 86h9V76"
					fill="none"
					stroke="#a4a39e"
					strokeWidth="1"
				/>
				<path
					d="M21 96l4-12q5-10 20-15h9q16 3 20 15l4 12Z"
					fill={`url(#${id}plaid)`}
					stroke="#262625"
					strokeWidth="2"
				/>
				<path d="M41 72Q49 79 57 72L55 96H41Z" fill="#222" />
				<path
					d="M45 65h10l1 9q-7 5-13 0Z"
					fill="#eae8e0"
					stroke="#383834"
					strokeWidth=".8"
				/>
				<path
					d="M41 72l-7 7 6 1-5 4 7 12m14-25l7 8-6 2 5 3-6 12"
					fill="none"
					stroke="#20201f"
					strokeWidth="1.1"
				/>
				<path
					d="M43 77q4 9 7 13 4-6 6-13"
					fill="none"
					stroke="#cbcac5"
					strokeWidth="1"
				/>
				<circle cx="50" cy="90" r="1.7" fill="#c7c6be" />
				<g transform="translate(49 0) scale(.88 1) translate(-49 0)">
					<path
						d="M28 46q-8-3-7 6t9 10m39-15q9-4 8 5t-9 10"
						fill="#eae9e3"
						stroke="#232322"
						strokeWidth="1.75"
					/>
					<path
						d="M28 37Q30 24 48 23Q67 24 71 38v14q-1 18-22 19-22 0-22-18Z"
						fill={`url(#${id}face)`}
						stroke="#232322"
						strokeWidth="1.8"
					/>
				</g>
				<path
					d="M25 51l-2-10-6 2 5-7-6 1 7-7-4-1 8-5-5-3 10-2-4-5 10 2-1-5 8 3 4-4 4 5 8-2 1 6 6-4-1 7 9-2-3 5 8 2-6 4 5 5-5 1 1 10-6 6 1-10-4-10q-3 2-6 8l-2-8q-4 4-5 11l-3-8q-4 5-6 11l-2-6-5 8-1-8-4 9Z"
					fill="#242424"
					stroke="#181818"
					strokeWidth="1.4"
					strokeLinejoin="round"
				/>
				<g stroke="#7b7a75" fill="none" strokeLinecap="round" opacity=".58">
					<path d="M24 30q10-2 18-12m-12 15q14-6 23-15m-17 18q15-8 22-17m-11 18q9-5 17-15m-8 13q7-7 16-7m-6 10q6-4 10-2" />
					<path
						d="M25 36l5-5m19-13l-7 6m-8-4l6 1m23 0q-3 4-2 7"
						strokeWidth="1.4"
					/>
				</g>
				<path
					d="M34 46q4-2 8-1m13 0q4-2 8 0"
					stroke="#5f5e5b"
					strokeWidth="1"
					fill="none"
					strokeLinecap="round"
				/>
				<ellipse cx="39" cy="53" rx="4.15" ry="5.65" fill="#111" />
				<ellipse cx="59" cy="53" rx="4.15" ry="5.65" fill="#111" />
				<path
					d="M46 63q3 1.3 5.5-.3"
					stroke="#55544f"
					strokeWidth="1"
					fill="none"
					strokeLinecap="round"
				/>
				<ellipse cx="35" cy="58" rx="3" ry="1.4" fill="#bbb9b0" />
				<ellipse cx="63" cy="58" rx="3" ry="1.4" fill="#bbb9b0" />
				<path d="M0 0h96v96H0z" fill={`url(#${id}grain)`} opacity=".39" />
			</g>
			<rect
				x="1"
				y="1"
				width="94"
				height="94"
				rx={round ? 47 : 5}
				fill="none"
				stroke="#171717"
				strokeOpacity=".12"
			/>
		</g>
	);
}
