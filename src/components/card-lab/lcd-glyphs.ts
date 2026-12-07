// One-bit glyph masks for the two LCD faces; Noto Sans CJK and DejaVu Sans Mono.
export const lcdGlyphs: Record<number, Record<string, [number, string]>> = {
	"16": {
		" ": [6, ""],
		",": [
			10,
			"M4 11h2v1h-2zM4 12h2v1h-2zM3 13h3v1h-3zM3 14h2v1h-2zM3 15h2v1h-2z",
		],
		".": [10, "M3 11h3v1h-3zM3 12h3v1h-3zM3 13h3v1h-3z"],
		A: [
			10,
			"M3 2h3v1h-3zM3 3h4v1h-4zM3 4h4v1h-4zM2 5h5v1h-5zM2 6h2v1h-2zM5 6h3v1h-3zM2 7h2v1h-2zM5 7h3v1h-3zM2 8h2v1h-2zM6 8h2v1h-2zM1 9h7v1h-7zM1 10h8v1h-8zM1 11h2v1h-2zM6 11h3v1h-3zM1 12h2v1h-2zM7 12h2v1h-2zM0 13h3v1h-3zM7 13h2v1h-2z",
		],
		D: [
			10,
			"M1 2h6v1h-6zM1 3h7v1h-7zM1 4h2v1h-2zM5 4h3v1h-3zM1 5h2v1h-2zM6 5h3v1h-3zM1 6h2v1h-2zM6 6h3v1h-3zM1 7h2v1h-2zM6 7h3v1h-3zM1 8h2v1h-2zM6 8h3v1h-3zM1 9h2v1h-2zM6 9h3v1h-3zM1 10h2v1h-2zM6 10h3v1h-3zM1 11h2v1h-2zM5 11h3v1h-3zM1 12h7v1h-7zM1 13h6v1h-6z",
		],
		E: [
			10,
			"M1 2h8v1h-8zM1 3h8v1h-8zM1 4h3v1h-3zM1 5h3v1h-3zM1 6h3v1h-3zM1 7h7v1h-7zM1 8h7v1h-7zM1 9h3v1h-3zM1 10h3v1h-3zM1 11h3v1h-3zM1 12h8v1h-8zM1 13h8v1h-8z",
		],
		G: [
			10,
			"M3 2h5v1h-5zM2 3h7v1h-7zM2 4h3v1h-3zM7 4h1v1h-1zM1 5h3v1h-3zM1 6h3v1h-3zM1 7h2v1h-2zM1 8h2v1h-2zM5 8h4v1h-4zM1 9h3v1h-3zM5 9h4v1h-4zM1 10h3v1h-3zM7 10h2v1h-2zM2 11h3v1h-3zM7 11h2v1h-2zM2 12h7v1h-7zM3 13h5v1h-5z",
		],
		H: [
			10,
			"M1 2h2v1h-2zM6 2h3v1h-3zM1 3h2v1h-2zM6 3h3v1h-3zM1 4h2v1h-2zM6 4h3v1h-3zM1 5h2v1h-2zM6 5h3v1h-3zM1 6h2v1h-2zM6 6h3v1h-3zM1 7h8v1h-8zM1 8h8v1h-8zM1 9h2v1h-2zM6 9h3v1h-3zM1 10h2v1h-2zM6 10h3v1h-3zM1 11h2v1h-2zM6 11h3v1h-3zM1 12h2v1h-2zM6 12h3v1h-3zM1 13h2v1h-2zM6 13h3v1h-3z",
		],
		I: [
			10,
			"M1 2h7v1h-7zM1 3h7v1h-7zM4 4h2v1h-2zM4 5h2v1h-2zM4 6h2v1h-2zM4 7h2v1h-2zM4 8h2v1h-2zM4 9h2v1h-2zM4 10h2v1h-2zM4 11h2v1h-2zM1 12h7v1h-7zM1 13h7v1h-7z",
		],
		M: [
			10,
			"M1 2h3v1h-3zM6 2h3v1h-3zM1 3h3v1h-3zM6 3h3v1h-3zM1 4h3v1h-3zM5 4h4v1h-4zM1 5h3v1h-3zM5 5h4v1h-4zM1 6h8v1h-8zM1 7h5v1h-5zM7 7h2v1h-2zM1 8h5v1h-5zM7 8h2v1h-2zM1 9h2v1h-2zM4 9h2v1h-2zM7 9h2v1h-2zM1 10h2v1h-2zM7 10h2v1h-2zM1 11h2v1h-2zM7 11h2v1h-2zM1 12h2v1h-2zM7 12h2v1h-2zM1 13h2v1h-2zM7 13h2v1h-2z",
		],
		N: [
			10,
			"M1 2h3v1h-3zM7 2h2v1h-2zM1 3h3v1h-3zM7 3h2v1h-2zM1 4h3v1h-3zM7 4h2v1h-2zM1 5h4v1h-4zM7 5h2v1h-2zM1 6h4v1h-4zM7 6h2v1h-2zM1 7h2v1h-2zM4 7h2v1h-2zM7 7h2v1h-2zM1 8h2v1h-2zM4 8h2v1h-2zM7 8h2v1h-2zM1 9h2v1h-2zM4 9h5v1h-5zM1 10h2v1h-2zM5 10h4v1h-4zM1 11h2v1h-2zM5 11h4v1h-4zM1 12h2v1h-2zM6 12h3v1h-3zM1 13h2v1h-2zM6 13h3v1h-3z",
		],
		U: [
			10,
			"M1 2h2v1h-2zM6 2h3v1h-3zM1 3h2v1h-2zM6 3h3v1h-3zM1 4h2v1h-2zM6 4h3v1h-3zM1 5h2v1h-2zM6 5h3v1h-3zM1 6h2v1h-2zM6 6h3v1h-3zM1 7h2v1h-2zM6 7h3v1h-3zM1 8h2v1h-2zM6 8h3v1h-3zM1 9h2v1h-2zM6 9h3v1h-3zM1 10h2v1h-2zM6 10h3v1h-3zM1 11h3v1h-3zM6 11h3v1h-3zM1 12h7v1h-7zM2 13h5v1h-5z",
		],
		Y: [
			10,
			"M0 2h3v1h-3zM7 2h2v1h-2zM1 3h2v1h-2zM6 3h3v1h-3zM1 4h3v1h-3zM6 4h2v1h-2zM2 5h2v1h-2zM5 5h3v1h-3zM2 6h5v1h-5zM3 7h4v1h-4zM3 8h3v1h-3zM4 9h2v1h-2zM4 10h2v1h-2zM4 11h2v1h-2zM4 12h2v1h-2zM4 13h2v1h-2z",
		],
		"’": [10, "M4 2h3v1h-3zM4 3h3v1h-3zM4 4h2v1h-2zM4 5h2v1h-2zM3 6h2v1h-2z"],
		"。": [
			16,
			"M2 10h3v1h-3zM1 11h2v1h-2zM4 11h1v1h-1zM0 12h2v1h-2zM4 12h2v1h-2zM0 13h2v1h-2zM4 13h2v1h-2zM1 14h2v1h-2zM4 14h1v1h-1zM1 15h4v1h-4z",
		],
		你: [
			16,
			"M3 0h2v1h-2zM7 0h2v1h-2zM3 1h2v1h-2zM7 1h2v1h-2zM3 2h2v1h-2zM6 2h3v1h-3zM2 3h3v1h-3zM6 3h9v1h-9zM2 4h2v1h-2zM5 4h11v1h-11zM1 5h3v1h-3zM5 5h2v1h-2zM9 5h2v1h-2zM13 5h2v1h-2zM0 6h4v1h-4zM5 6h2v1h-2zM9 6h2v1h-2zM13 6h2v1h-2zM0 7h4v1h-4zM9 7h2v1h-2zM2 8h2v1h-2zM6 8h5v1h-5zM12 8h2v1h-2zM2 9h2v1h-2zM6 9h2v1h-2zM9 9h2v1h-2zM12 9h3v1h-3zM2 10h2v1h-2zM6 10h2v1h-2zM9 10h2v1h-2zM13 10h2v1h-2zM2 11h2v1h-2zM5 11h3v1h-3zM9 11h2v1h-2zM13 11h2v1h-2zM2 12h2v1h-2zM5 12h2v1h-2zM9 12h2v1h-2zM13 12h2v1h-2zM2 13h2v1h-2zM6 13h1v1h-1zM9 13h2v1h-2zM13 13h2v1h-2zM2 14h2v1h-2zM8 14h3v1h-3zM2 15h2v1h-2zM8 15h3v1h-3z",
		],
		好: [
			16,
			"M2 0h2v1h-2zM2 1h2v1h-2zM7 1h8v1h-8zM2 2h2v1h-2zM8 2h7v1h-7zM0 3h7v1h-7zM11 3h3v1h-3zM0 4h7v1h-7zM11 4h2v1h-2zM1 5h3v1h-3zM5 5h2v1h-2zM10 5h3v1h-3zM1 6h2v1h-2zM5 6h2v1h-2zM10 6h2v1h-2zM1 7h2v1h-2zM5 7h11v1h-11zM1 8h2v1h-2zM4 8h12v1h-12zM1 9h5v1h-5zM10 9h2v1h-2zM2 10h4v1h-4zM10 10h2v1h-2zM3 11h3v1h-3zM10 11h2v1h-2zM2 12h5v1h-5zM10 12h2v1h-2zM1 13h3v1h-3zM5 13h2v1h-2zM10 13h2v1h-2zM0 14h3v1h-3zM8 14h4v1h-4zM1 15h1v1h-1zM8 15h4v1h-4z",
		],
		我: [
			16,
			"M5 0h2v1h-2zM9 0h2v1h-2zM1 1h13v1h-13zM1 2h6v1h-6zM9 2h2v1h-2zM12 2h3v1h-3zM4 3h2v1h-2zM9 3h2v1h-2zM13 3h2v1h-2zM4 4h2v1h-2zM9 4h2v1h-2zM1 5h14v1h-14zM1 6h14v1h-14zM4 7h2v1h-2zM9 7h2v1h-2zM13 7h1v1h-1zM4 8h4v1h-4zM9 8h2v1h-2zM12 8h3v1h-3zM1 9h7v1h-7zM9 9h5v1h-5zM1 10h7v1h-7zM10 10h3v1h-3zM1 11h5v1h-5zM9 11h4v1h-4zM14 11h1v1h-1zM4 12h2v1h-2zM8 12h4v1h-4zM14 12h2v1h-2zM4 13h2v1h-2zM7 13h6v1h-6zM14 13h2v1h-2zM1 14h5v1h-5zM7 14h2v1h-2zM11 14h4v1h-4zM2 15h3v1h-3zM12 15h3v1h-3z",
		],
		搭: [
			16,
			"M2 0h2v1h-2zM7 0h2v1h-2zM11 0h2v1h-2zM2 1h2v1h-2zM5 1h10v1h-10zM2 2h2v1h-2zM5 2h10v1h-10zM1 3h4v1h-4zM7 3h2v1h-2zM11 3h2v1h-2zM1 4h4v1h-4zM7 4h6v1h-6zM2 5h2v1h-2zM8 5h4v1h-4zM2 6h2v1h-2zM7 6h7v1h-7zM2 7h7v1h-7zM11 7h4v1h-4zM1 8h14v1h-14zM1 9h4v1h-4zM8 9h5v1h-5zM1 10h3v1h-3zM7 10h7v1h-7zM2 11h2v1h-2zM6 11h8v1h-8zM2 12h2v1h-2zM6 12h2v1h-2zM12 12h2v1h-2zM2 13h2v1h-2zM6 13h8v1h-8zM1 14h3v1h-3zM6 14h8v1h-8zM1 15h2v1h-2zM6 15h2v1h-2zM12 15h2v1h-2z",
		],
		是: [
			16,
			"M3 0h10v1h-10zM2 1h12v1h-12zM2 2h2v1h-2zM11 2h3v1h-3zM2 3h12v1h-12zM2 4h3v1h-3zM11 4h3v1h-3zM2 5h12v1h-12zM3 6h10v1h-10zM1 7h14v1h-14zM1 8h14v1h-14zM3 9h2v1h-2zM7 9h2v1h-2zM3 10h2v1h-2zM7 10h7v1h-7zM2 11h3v1h-3zM7 11h7v1h-7zM2 12h4v1h-4zM7 12h2v1h-2zM1 13h8v1h-8zM1 14h2v1h-2zM5 14h10v1h-10zM1 15h2v1h-2zM7 15h8v1h-8z",
		],
		梦: [
			16,
			"M3 0h2v1h-2zM10 0h2v1h-2zM1 1h14v1h-14zM1 2h14v1h-14zM2 3h4v1h-4zM9 3h5v1h-5zM2 4h5v1h-5zM9 4h6v1h-6zM1 5h15v1h-15zM1 6h1v1h-1zM3 6h2v1h-2zM8 6h1v1h-1zM10 6h2v1h-2zM14 6h1v1h-1zM4 7h1v1h-1zM6 7h2v1h-2zM11 7h1v1h-1zM5 8h8v1h-8zM3 9h11v1h-11zM1 10h5v1h-5zM10 10h3v1h-3zM2 11h6v1h-6zM9 11h3v1h-3zM5 12h6v1h-6zM4 13h6v1h-6zM1 14h7v1h-7zM2 15h3v1h-3z",
		],
		鱼: [
			16,
			"M4 0h3v1h-3zM4 1h7v1h-7zM3 2h9v1h-9zM2 3h3v1h-3zM8 3h3v1h-3zM1 4h13v1h-13zM1 5h13v1h-13zM2 6h2v1h-2zM7 6h2v1h-2zM12 6h2v1h-2zM2 7h12v1h-12zM2 8h12v1h-12zM2 9h2v1h-2zM7 9h2v1h-2zM12 9h2v1h-2zM2 10h12v1h-12zM2 11h12v1h-12zM1 13h14v1h-14zM1 14h14v1h-14z",
		],
		"，": [
			16,
			"M3 10h3v1h-3zM3 11h3v1h-3zM3 12h3v1h-3zM4 13h2v1h-2zM4 14h2v1h-2zM3 15h2v1h-2z",
		],
	},
	"13": {
		" ": [5, ""],
		".": [8, "M3 9h2v1h-2zM3 10h2v1h-2z"],
		"/": [
			8,
			"M5 2h2v1h-2zM5 3h2v1h-2zM4 4h2v1h-2zM4 5h2v1h-2zM4 6h1v1h-1zM3 7h2v1h-2zM3 8h1v1h-1zM2 9h2v1h-2zM2 10h1v1h-1zM1 11h2v1h-2zM1 12h1v1h-1z",
		],
		A: [
			8,
			"M3 2h2v1h-2zM2 3h4v1h-4zM2 4h4v1h-4zM2 5h4v1h-4zM1 6h2v1h-2zM5 6h1v1h-1zM1 7h6v1h-6zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h1v1h-1zM5 9h2v1h-2zM0 10h2v1h-2zM6 10h2v1h-2z",
		],
		B: [
			8,
			"M1 2h5v1h-5zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h5v1h-5zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h6v1h-6z",
		],
		D: [
			8,
			"M1 2h5v1h-5zM1 3h2v1h-2zM4 3h3v1h-3zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM4 9h3v1h-3zM1 10h5v1h-5z",
		],
		E: [
			8,
			"M1 2h6v1h-6zM1 3h2v1h-2zM1 4h2v1h-2zM1 5h2v1h-2zM1 6h6v1h-6zM1 7h2v1h-2zM1 8h2v1h-2zM1 9h2v1h-2zM1 10h6v1h-6z",
		],
		F: [
			8,
			"M1 2h6v1h-6zM1 3h2v1h-2zM1 4h2v1h-2zM1 5h2v1h-2zM1 6h6v1h-6zM1 7h2v1h-2zM1 8h2v1h-2zM1 9h2v1h-2zM1 10h2v1h-2z",
		],
		I: [
			8,
			"M1 2h6v1h-6zM3 3h2v1h-2zM3 4h2v1h-2zM3 5h2v1h-2zM3 6h2v1h-2zM3 7h2v1h-2zM3 8h2v1h-2zM3 9h2v1h-2zM1 10h6v1h-6z",
		],
		N: [
			8,
			"M1 2h2v1h-2zM5 2h2v1h-2zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h3v1h-3zM5 4h2v1h-2zM1 5h3v1h-3zM5 5h2v1h-2zM1 6h6v1h-6zM1 7h2v1h-2zM4 7h3v1h-3zM1 8h2v1h-2zM4 8h3v1h-3zM1 9h2v1h-2zM4 9h3v1h-3zM1 10h2v1h-2zM5 10h2v1h-2z",
		],
		O: [
			8,
			"M2 2h4v1h-4zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM0 6h3v1h-3zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM2 10h4v1h-4z",
		],
		P: [
			8,
			"M1 2h5v1h-5zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h5v1h-5zM1 8h2v1h-2zM1 9h2v1h-2zM1 10h2v1h-2z",
		],
		R: [
			8,
			"M1 2h5v1h-5zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM4 6h3v1h-3zM1 7h5v1h-5zM1 8h2v1h-2zM4 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h2v1h-2zM5 10h3v1h-3z",
		],
		U: [
			8,
			"M1 2h2v1h-2zM5 2h2v1h-2zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM2 10h4v1h-4z",
		],
		W: [
			8,
			"M0 2h2v1h-2zM6 2h2v1h-2zM0 3h2v1h-2zM6 3h2v1h-2zM0 4h2v1h-2zM3 4h2v1h-2zM6 4h2v1h-2zM0 5h2v1h-2zM3 5h2v1h-2zM6 5h2v1h-2zM0 6h7v1h-7zM1 7h6v1h-6zM1 8h6v1h-6zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h2v1h-2zM5 10h2v1h-2z",
		],
		Y: [
			8,
			"M0 2h2v1h-2zM5 2h3v1h-3zM1 3h2v1h-2zM5 3h2v1h-2zM1 4h2v1h-2zM4 4h3v1h-3zM2 5h4v1h-4zM2 6h3v1h-3zM3 7h2v1h-2zM3 8h2v1h-2zM3 9h2v1h-2zM3 10h2v1h-2z",
		],
		a: [
			8,
			"M2 4h4v1h-4zM1 5h1v1h-1zM5 5h2v1h-2zM5 6h2v1h-2zM1 7h6v1h-6zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h6v1h-6z",
		],
		b: [
			8,
			"M1 0h2v1h-2zM1 1h2v1h-2zM1 2h2v1h-2zM1 3h2v1h-2zM1 4h5v1h-5zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h5v1h-5z",
		],
		c: [
			8,
			"M3 4h3v1h-3zM2 5h2v1h-2zM6 5h1v1h-1zM1 6h2v1h-2zM1 7h2v1h-2zM1 8h2v1h-2zM2 9h2v1h-2zM6 9h1v1h-1zM2 10h4v1h-4z",
		],
		d: [
			8,
			"M5 0h2v1h-2zM5 1h2v1h-2zM5 2h2v1h-2zM5 3h2v1h-2zM2 4h5v1h-5zM1 5h2v1h-2zM4 5h3v1h-3zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM4 9h3v1h-3zM2 10h5v1h-5z",
		],
		e: [
			8,
			"M2 4h4v1h-4zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h6v1h-6zM1 8h2v1h-2zM1 9h2v1h-2zM6 9h1v1h-1zM2 10h4v1h-4z",
		],
		f: [
			8,
			"M4 0h3v1h-3zM3 1h2v1h-2zM3 2h2v1h-2zM3 3h2v1h-2zM1 4h6v1h-6zM3 5h2v1h-2zM3 6h2v1h-2zM3 7h2v1h-2zM3 8h2v1h-2zM3 9h2v1h-2zM3 10h2v1h-2z",
		],
		h: [
			8,
			"M1 0h2v1h-2zM1 1h2v1h-2zM1 2h2v1h-2zM1 3h2v1h-2zM1 4h5v1h-5zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h2v1h-2zM5 10h2v1h-2z",
		],
		i: [
			8,
			"M3 0h2v1h-2zM3 1h2v1h-2zM1 4h4v1h-4zM3 5h2v1h-2zM3 6h2v1h-2zM3 7h2v1h-2zM3 8h2v1h-2zM3 9h2v1h-2zM1 10h6v1h-6z",
		],
		k: [
			8,
			"M1 0h2v1h-2zM1 1h2v1h-2zM1 2h2v1h-2zM1 3h2v1h-2zM1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM4 5h2v1h-2zM1 6h4v1h-4zM1 7h4v1h-4zM1 8h2v1h-2zM4 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h2v1h-2zM5 10h2v1h-2z",
		],
		l: [
			8,
			"M0 0h4v1h-4zM2 1h2v1h-2zM2 2h2v1h-2zM2 3h2v1h-2zM2 4h2v1h-2zM2 5h2v1h-2zM2 6h2v1h-2zM2 7h2v1h-2zM2 8h2v1h-2zM3 9h2v1h-2zM3 10h4v1h-4z",
		],
		m: [
			8,
			"M0 4h7v1h-7zM0 5h2v1h-2zM3 5h2v1h-2zM6 5h1v1h-1zM0 6h2v1h-2zM3 6h2v1h-2zM6 6h1v1h-1zM0 7h2v1h-2zM3 7h2v1h-2zM6 7h1v1h-1zM0 8h2v1h-2zM3 8h2v1h-2zM6 8h1v1h-1zM0 9h2v1h-2zM3 9h2v1h-2zM6 9h1v1h-1zM0 10h2v1h-2zM3 10h2v1h-2zM6 10h1v1h-1z",
		],
		n: [
			8,
			"M1 4h5v1h-5zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h2v1h-2zM5 10h2v1h-2z",
		],
		o: [
			8,
			"M2 4h4v1h-4zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM2 10h4v1h-4z",
		],
		p: [
			8,
			"M1 4h5v1h-5zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM5 9h2v1h-2zM1 10h5v1h-5zM1 11h2v1h-2zM1 12h2v1h-2z",
		],
		r: [
			8,
			"M2 4h5v1h-5zM2 5h3v1h-3zM2 6h2v1h-2zM2 7h2v1h-2zM2 8h2v1h-2zM2 9h2v1h-2zM2 10h2v1h-2z",
		],
		s: [
			8,
			"M2 4h4v1h-4zM1 5h2v1h-2zM5 5h1v1h-1zM1 6h3v1h-3zM2 7h4v1h-4zM4 8h3v1h-3zM1 9h1v1h-1zM5 9h2v1h-2zM2 10h4v1h-4z",
		],
		t: [
			8,
			"M2 2h2v1h-2zM2 3h2v1h-2zM1 4h6v1h-6zM2 5h2v1h-2zM2 6h2v1h-2zM2 7h2v1h-2zM2 8h2v1h-2zM3 9h2v1h-2zM3 10h4v1h-4z",
		],
		u: [
			8,
			"M1 4h2v1h-2zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM1 7h2v1h-2zM5 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h2v1h-2zM4 9h3v1h-3zM2 10h5v1h-5z",
		],
		w: [
			8,
			"M0 4h2v1h-2zM6 4h2v1h-2zM0 5h2v1h-2zM6 5h2v1h-2zM0 6h2v1h-2zM3 6h2v1h-2zM6 6h1v1h-1zM1 7h1v1h-1zM3 7h2v1h-2zM6 7h1v1h-1zM1 8h6v1h-6zM1 9h6v1h-6zM1 10h2v1h-2zM5 10h2v1h-2z",
		],
		y: [
			8,
			"M0 4h3v1h-3zM5 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM2 7h4v1h-4zM2 8h4v1h-4zM2 9h4v1h-4zM3 10h2v1h-2zM3 11h2v1h-2zM2 12h3v1h-3z",
		],
		"、": [13, "M1 9h1v1h-1zM1 10h2v1h-2zM2 11h2v1h-2zM3 12h1v1h-1z"],
		"。": [
			13,
			"M2 8h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM0 10h1v1h-1zM4 10h1v1h-1zM1 11h1v1h-1zM3 11h1v1h-1zM2 12h1v1h-1z",
		],
		也: [
			13,
			"M6 0h2v1h-2zM3 1h1v1h-1zM6 1h2v1h-2zM3 2h1v1h-1zM6 2h2v1h-2zM10 2h1v1h-1zM3 3h1v1h-1zM6 3h5v1h-5zM3 4h5v1h-5zM10 4h1v1h-1zM1 5h4v1h-4zM6 5h2v1h-2zM10 5h1v1h-1zM1 6h3v1h-3zM6 6h2v1h-2zM10 6h1v1h-1zM3 7h1v1h-1zM6 7h2v1h-2zM10 7h1v1h-1zM3 8h1v1h-1zM6 8h5v1h-5zM3 9h1v1h-1zM6 9h2v1h-2zM11 9h1v1h-1zM3 10h1v1h-1zM11 10h1v1h-1zM3 11h1v1h-1zM11 11h1v1h-1zM3 12h9v1h-9z",
		],
		互: [
			13,
			"M1 1h11v1h-11zM4 2h1v1h-1zM3 3h2v1h-2zM3 4h7v1h-7zM3 5h1v1h-1zM9 5h1v1h-1zM3 6h1v1h-1zM9 6h1v1h-1zM3 7h1v1h-1zM9 7h1v1h-1zM3 8h7v1h-7zM8 9h2v1h-2zM8 10h1v1h-1zM1 11h11v1h-11z",
		],
		交: [
			13,
			"M5 0h2v1h-2zM6 1h1v1h-1zM1 2h11v1h-11zM4 3h1v1h-1zM3 4h2v1h-2zM8 4h2v1h-2zM2 5h2v1h-2zM10 5h1v1h-1zM1 6h2v1h-2zM4 6h1v1h-1zM8 6h1v1h-1zM11 6h1v1h-1zM4 7h2v1h-2zM8 7h1v1h-1zM5 8h1v1h-1zM7 8h1v1h-1zM5 9h3v1h-3zM4 10h5v1h-5zM2 11h3v1h-3zM8 11h4v1h-4zM1 12h2v1h-2zM10 12h2v1h-2z",
		],
		产: [
			13,
			"M6 0h1v1h-1zM6 1h1v1h-1zM1 2h11v1h-11zM4 3h1v1h-1zM9 3h1v1h-1zM4 4h1v1h-1zM8 4h1v1h-1zM1 5h11v1h-11zM1 6h2v1h-2zM1 7h2v1h-2zM1 8h2v1h-2zM1 9h2v1h-2zM1 10h1v1h-1zM1 11h1v1h-1zM1 12h1v1h-1z",
		],
		做: [
			13,
			"M3 0h1v1h-1zM5 0h1v1h-1zM9 0h1v1h-1zM2 1h2v1h-2zM5 1h1v1h-1zM9 1h1v1h-1zM2 2h1v1h-1zM5 2h1v1h-1zM8 2h2v1h-2zM2 3h11v1h-11zM1 4h2v1h-2zM5 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM0 5h3v1h-3zM5 5h1v1h-1zM7 5h3v1h-3zM11 5h1v1h-1zM2 6h1v1h-1zM4 6h8v1h-8zM2 7h1v1h-1zM4 7h1v1h-1zM7 7h1v1h-1zM9 7h2v1h-2zM2 8h1v1h-1zM4 8h1v1h-1zM7 8h1v1h-1zM9 8h2v1h-2zM2 9h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM9 9h2v1h-2zM2 10h1v1h-1zM4 10h7v1h-7zM2 11h1v1h-1zM4 11h1v1h-1zM7 11h2v1h-2zM11 11h1v1h-1zM2 12h1v1h-1zM7 12h1v1h-1z",
		],
		具: [
			13,
			"M3 1h8v1h-8zM3 2h1v1h-1zM9 2h2v1h-2zM3 3h8v1h-8zM3 4h1v1h-1zM9 4h2v1h-2zM3 5h8v1h-8zM3 6h1v1h-1zM9 6h2v1h-2zM3 7h8v1h-8zM3 8h1v1h-1zM9 8h2v1h-2zM1 9h11v1h-11zM3 10h2v1h-2zM8 10h2v1h-2zM2 11h2v1h-2zM9 11h3v1h-3zM1 12h1v1h-1zM11 12h1v1h-1z",
		],
		品: [
			13,
			"M3 1h7v1h-7zM3 2h1v1h-1zM9 2h1v1h-1zM3 3h1v1h-1zM9 3h1v1h-1zM3 4h7v1h-7zM1 7h5v1h-5zM7 7h5v1h-5zM1 8h1v1h-1zM5 8h1v1h-1zM7 8h1v1h-1zM11 8h1v1h-1zM1 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM11 9h1v1h-1zM1 10h1v1h-1zM5 10h1v1h-1zM7 10h1v1h-1zM11 10h1v1h-1zM1 11h5v1h-5zM7 11h5v1h-5zM1 12h1v1h-1zM5 12h1v1h-1zM7 12h1v1h-1zM11 12h1v1h-1z",
		],
		喜: [
			13,
			"M6 0h1v1h-1zM1 1h11v1h-11zM6 2h1v1h-1zM2 3h9v1h-9zM3 4h7v1h-7zM2 5h2v1h-2zM9 5h2v1h-2zM2 6h9v1h-9zM4 7h1v1h-1zM8 7h1v1h-1zM1 8h11v1h-11zM2 9h9v1h-9zM2 10h1v1h-1zM10 10h1v1h-1zM2 11h1v1h-1zM10 11h1v1h-1zM2 12h9v1h-9z",
		],
		在: [
			13,
			"M5 0h1v1h-1zM4 1h2v1h-2zM1 2h11v1h-11zM4 3h1v1h-1zM3 4h2v1h-2zM8 4h1v1h-1zM3 5h1v1h-1zM8 5h1v1h-1zM2 6h2v1h-2zM8 6h1v1h-1zM1 7h3v1h-3zM5 7h7v1h-7zM1 8h3v1h-3zM8 8h1v1h-1zM2 9h2v1h-2zM8 9h1v1h-1zM2 10h2v1h-2zM8 10h1v1h-1zM2 11h2v1h-2zM8 11h1v1h-1zM2 12h10v1h-10z",
		],
		字: [
			13,
			"M6 0h1v1h-1zM6 1h1v1h-1zM1 2h11v1h-11zM1 3h1v1h-1zM11 3h1v1h-1zM3 4h7v1h-7zM7 5h2v1h-2zM6 6h2v1h-2zM6 7h1v1h-1zM1 8h11v1h-11zM6 9h1v1h-1zM6 10h1v1h-1zM6 11h1v1h-1zM4 12h3v1h-3z",
		],
		工: [
			13,
			"M1 2h11v1h-11zM6 3h1v1h-1zM6 4h1v1h-1zM6 5h1v1h-1zM6 6h1v1h-1zM6 7h1v1h-1zM6 8h1v1h-1zM6 9h1v1h-1zM6 10h1v1h-1zM1 11h12v1h-12z",
		],
		常: [
			13,
			"M2 0h1v1h-1zM6 0h1v1h-1zM10 0h1v1h-1zM3 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM1 2h11v1h-11zM1 3h1v1h-1zM11 3h1v1h-1zM1 4h1v1h-1zM3 4h7v1h-7zM11 4h1v1h-1zM3 5h1v1h-1zM9 5h1v1h-1zM3 6h7v1h-7zM6 7h1v1h-1zM2 8h9v1h-9zM2 9h1v1h-1zM6 9h1v1h-1zM10 9h1v1h-1zM2 10h1v1h-1zM6 10h1v1h-1zM10 10h1v1h-1zM2 11h1v1h-1zM6 11h1v1h-1zM8 11h3v1h-3zM6 12h1v1h-1z",
		],
		开: [
			13,
			"M1 1h11v1h-11zM4 2h1v1h-1zM8 2h2v1h-2zM4 3h1v1h-1zM8 3h2v1h-2zM4 4h1v1h-1zM8 4h2v1h-2zM4 5h1v1h-1zM8 5h2v1h-2zM1 6h11v1h-11zM3 7h2v1h-2zM8 7h2v1h-2zM3 8h2v1h-2zM8 8h2v1h-2zM3 9h1v1h-1zM8 9h2v1h-2zM2 10h2v1h-2zM8 10h2v1h-2zM1 11h2v1h-2zM8 11h2v1h-2zM1 12h1v1h-1zM8 12h2v1h-2z",
		],
		我: [
			13,
			"M4 0h2v1h-2zM7 0h1v1h-1zM1 1h5v1h-5zM7 1h2v1h-2zM10 1h1v1h-1zM3 2h2v1h-2zM7 2h2v1h-2zM10 2h2v1h-2zM3 3h2v1h-2zM7 3h2v1h-2zM1 4h11v1h-11zM3 5h2v1h-2zM7 5h2v1h-2zM3 6h2v1h-2zM8 6h1v1h-1zM10 6h2v1h-2zM3 7h4v1h-4zM8 7h3v1h-3zM1 8h4v1h-4zM8 8h2v1h-2zM3 9h2v1h-2zM8 9h2v1h-2zM3 10h2v1h-2zM7 10h3v1h-3zM11 10h2v1h-2zM3 11h5v1h-5zM9 11h3v1h-3zM1 12h3v1h-3zM10 12h2v1h-2z",
		],
		打: [
			13,
			"M2 0h2v1h-2zM2 1h2v1h-2zM5 1h8v1h-8zM2 2h2v1h-2zM9 2h1v1h-1zM0 3h5v1h-5zM9 3h1v1h-1zM2 4h2v1h-2zM9 4h1v1h-1zM2 5h2v1h-2zM9 5h1v1h-1zM2 6h4v1h-4zM9 6h1v1h-1zM1 7h4v1h-4zM9 7h1v1h-1zM1 8h3v1h-3zM9 8h1v1h-1zM2 9h2v1h-2zM9 9h1v1h-1zM2 10h2v1h-2zM9 10h1v1h-1zM2 11h2v1h-2zM9 11h1v1h-1zM1 12h2v1h-2zM7 12h3v1h-3z",
		],
		探: [
			13,
			"M2 0h1v1h-1zM2 1h1v1h-1zM5 1h7v1h-7zM2 2h1v1h-1zM5 2h1v1h-1zM11 2h1v1h-1zM1 3h4v1h-4zM6 3h2v1h-2zM9 3h1v1h-1zM2 4h1v1h-1zM5 4h2v1h-2zM10 4h1v1h-1zM2 5h1v1h-1zM5 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM2 6h2v1h-2zM8 6h1v1h-1zM1 7h11v1h-11zM2 8h1v1h-1zM7 8h3v1h-3zM2 9h1v1h-1zM6 9h1v1h-1zM8 9h3v1h-3zM2 10h1v1h-1zM5 10h2v1h-2zM8 10h1v1h-1zM10 10h2v1h-2zM2 11h1v1h-1zM4 11h2v1h-2zM8 11h1v1h-1zM11 11h1v1h-1zM1 12h2v1h-2zM8 12h1v1h-1z",
		],
		搜: [
			13,
			"M2 0h1v1h-1zM8 0h1v1h-1zM2 1h1v1h-1zM5 1h7v1h-7zM2 2h1v1h-1zM5 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM0 3h7v1h-7zM8 3h4v1h-4zM2 4h1v1h-1zM5 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM2 5h1v1h-1zM5 5h7v1h-7zM2 6h3v1h-3zM8 6h1v1h-1zM1 7h3v1h-3zM8 7h1v1h-1zM1 8h2v1h-2zM5 8h7v1h-7zM2 9h1v1h-1zM6 9h1v1h-1zM10 9h1v1h-1zM2 10h1v1h-1zM7 10h3v1h-3zM2 11h1v1h-1zM6 11h5v1h-5zM1 12h2v1h-2zM4 12h3v1h-3zM10 12h2v1h-2z",
		],
		搭: [
			13,
			"M2 0h1v1h-1zM6 0h1v1h-1zM9 0h2v1h-2zM2 1h1v1h-1zM4 1h8v1h-8zM2 2h1v1h-1zM6 2h1v1h-1zM9 2h2v1h-2zM0 3h4v1h-4zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h1v1h-1zM2 4h1v1h-1zM7 4h3v1h-3zM2 5h1v1h-1zM5 5h2v1h-2zM9 5h2v1h-2zM2 6h10v1h-10zM1 7h2v1h-2zM2 8h1v1h-1zM5 8h6v1h-6zM2 9h1v1h-1zM5 9h2v1h-2zM10 9h1v1h-1zM2 10h1v1h-1zM5 10h2v1h-2zM10 10h1v1h-1zM2 11h1v1h-1zM5 11h6v1h-6zM1 12h2v1h-2zM5 12h1v1h-1zM10 12h1v1h-1z",
		],
		数: [
			13,
			"M3 0h1v1h-1zM8 0h1v1h-1zM1 1h1v1h-1zM3 1h1v1h-1zM5 1h1v1h-1zM8 1h1v1h-1zM2 2h2v1h-2zM5 2h1v1h-1zM8 2h1v1h-1zM1 3h11v1h-11zM2 4h4v1h-4zM7 4h2v1h-2zM10 4h1v1h-1zM1 5h3v1h-3zM5 5h4v1h-4zM10 5h1v1h-1zM3 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM1 7h5v1h-5zM8 7h3v1h-3zM2 8h1v1h-1zM5 8h1v1h-1zM9 8h1v1h-1zM2 9h4v1h-4zM8 9h3v1h-3zM3 10h2v1h-2zM8 10h1v1h-1zM10 10h1v1h-1zM1 11h3v1h-3zM5 11h3v1h-3zM10 11h2v1h-2zM1 12h1v1h-1zM6 12h1v1h-1zM11 12h1v1h-1z",
		],
		日: [
			13,
			"M2 1h9v1h-9zM2 2h1v1h-1zM10 2h1v1h-1zM2 3h1v1h-1zM10 3h1v1h-1zM2 4h1v1h-1zM10 4h1v1h-1zM2 5h1v1h-1zM10 5h1v1h-1zM2 6h9v1h-9zM2 7h1v1h-1zM10 7h1v1h-1zM2 8h1v1h-1zM10 8h1v1h-1zM2 9h1v1h-1zM10 9h1v1h-1zM2 10h1v1h-1zM10 10h1v1h-1zM2 11h9v1h-9zM2 12h1v1h-1zM10 12h1v1h-1z",
		],
		有: [
			13,
			"M5 0h1v1h-1zM4 1h2v1h-2zM1 2h11v1h-11zM4 3h1v1h-1zM3 4h8v1h-8zM2 5h2v1h-2zM10 5h1v1h-1zM1 6h3v1h-3zM10 6h1v1h-1zM1 7h1v1h-1zM3 7h8v1h-8zM3 8h1v1h-1zM10 8h1v1h-1zM3 9h8v1h-8zM3 10h1v1h-1zM10 10h1v1h-1zM3 11h1v1h-1zM10 11h1v1h-1zM3 12h1v1h-1zM8 12h3v1h-3z",
		],
		柜: [
			13,
			"M2 0h2v1h-2zM2 1h2v1h-2zM5 1h7v1h-7zM2 2h2v1h-2zM5 2h2v1h-2zM1 3h6v1h-6zM2 4h2v1h-2zM5 4h7v1h-7zM2 5h2v1h-2zM5 5h2v1h-2zM10 5h2v1h-2zM1 6h6v1h-6zM10 6h2v1h-2zM1 7h6v1h-6zM10 7h2v1h-2zM1 8h3v1h-3zM5 8h7v1h-7zM0 9h1v1h-1zM2 9h2v1h-2zM5 9h2v1h-2zM2 10h2v1h-2zM5 10h2v1h-2zM2 11h2v1h-2zM5 11h8v1h-8zM2 12h1v1h-1z",
		],
		欢: [
			13,
			"M7 0h1v1h-1zM7 1h1v1h-1zM1 2h5v1h-5zM7 2h5v1h-5zM4 3h1v1h-1zM6 3h1v1h-1zM11 3h1v1h-1zM1 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM1 5h2v1h-2zM4 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM2 6h3v1h-3zM8 6h1v1h-1zM3 7h1v1h-1zM8 7h2v1h-2zM2 8h3v1h-3zM7 8h3v1h-3zM2 9h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM1 10h2v1h-2zM4 10h1v1h-1zM6 10h2v1h-2zM10 10h1v1h-1zM0 11h2v1h-2zM5 11h2v1h-2zM10 11h2v1h-2zM5 12h1v1h-1zM11 12h1v1h-1z",
		],
		法: [
			13,
			"M1 0h2v1h-2zM8 0h1v1h-1zM2 1h2v1h-2zM8 1h1v1h-1zM5 2h7v1h-7zM8 3h1v1h-1zM1 4h2v1h-2zM8 4h1v1h-1zM2 5h1v1h-1zM8 5h1v1h-1zM4 6h8v1h-8zM7 7h1v1h-1zM3 8h1v1h-1zM6 8h2v1h-2zM2 9h2v1h-2zM6 9h1v1h-1zM9 9h2v1h-2zM2 10h1v1h-1zM5 10h2v1h-2zM10 10h1v1h-1zM1 11h2v1h-2zM5 11h7v1h-7zM1 12h1v1h-1zM11 12h1v1h-1z",
		],
		物: [
			13,
			"M3 0h1v1h-1zM7 0h1v1h-1zM1 1h1v1h-1zM3 1h1v1h-1zM6 1h2v1h-2zM1 2h1v1h-1zM3 2h1v1h-1zM6 2h6v1h-6zM1 3h6v1h-6zM8 3h1v1h-1zM10 3h2v1h-2zM0 4h2v1h-2zM3 4h1v1h-1zM5 4h1v1h-1zM7 4h1v1h-1zM9 4h3v1h-3zM3 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM3 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM1 7h4v1h-4zM6 7h1v1h-1zM9 7h1v1h-1zM11 7h1v1h-1zM0 8h4v1h-4zM5 8h2v1h-2zM8 8h1v1h-1zM11 8h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM11 9h1v1h-1zM3 10h1v1h-1zM7 10h1v1h-1zM11 10h1v1h-1zM3 11h1v1h-1zM6 11h2v1h-2zM10 11h2v1h-2zM3 12h1v1h-1zM6 12h1v1h-1zM9 12h2v1h-2z",
		],
		用: [
			13,
			"M2 1h10v1h-10zM2 2h1v1h-1zM6 2h1v1h-1zM10 2h2v1h-2zM2 3h1v1h-1zM6 3h1v1h-1zM10 3h2v1h-2zM2 4h10v1h-10zM2 5h1v1h-1zM6 5h1v1h-1zM10 5h2v1h-2zM2 6h1v1h-1zM6 6h1v1h-1zM10 6h2v1h-2zM2 7h1v1h-1zM6 7h1v1h-1zM10 7h2v1h-2zM2 8h10v1h-10zM2 9h1v1h-1zM6 9h1v1h-1zM10 9h2v1h-2zM1 10h2v1h-2zM6 10h1v1h-1zM10 10h2v1h-2zM1 11h1v1h-1zM6 11h1v1h-1zM10 11h2v1h-2zM0 12h2v1h-2zM6 12h1v1h-1zM8 12h3v1h-3z",
		],
		的: [
			13,
			"M3 0h1v1h-1zM7 0h2v1h-2zM3 1h1v1h-1zM7 1h1v1h-1zM1 2h5v1h-5zM7 2h5v1h-5zM1 3h1v1h-1zM5 3h3v1h-3zM11 3h1v1h-1zM1 4h1v1h-1zM5 4h2v1h-2zM11 4h1v1h-1zM1 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM11 5h1v1h-1zM1 6h5v1h-5zM7 6h2v1h-2zM11 6h1v1h-1zM1 7h1v1h-1zM5 7h1v1h-1zM8 7h2v1h-2zM11 7h1v1h-1zM1 8h1v1h-1zM5 8h1v1h-1zM9 8h1v1h-1zM11 8h1v1h-1zM1 9h1v1h-1zM5 9h1v1h-1zM11 9h1v1h-1zM1 10h5v1h-5zM10 10h2v1h-2zM1 11h1v1h-1zM10 11h2v1h-2zM8 12h3v1h-3z",
		],
		磨: [
			13,
			"M6 0h2v1h-2zM1 1h11v1h-11zM1 2h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM1 3h6v1h-6zM8 3h4v1h-4zM1 4h1v1h-1zM4 4h3v1h-3zM9 4h2v1h-2zM1 5h11v1h-11zM1 6h2v1h-2zM5 6h1v1h-1zM9 6h1v1h-1zM1 7h11v1h-11zM1 8h1v1h-1zM5 8h2v1h-2zM1 9h1v1h-1zM4 9h8v1h-8zM1 10h5v1h-5zM10 10h2v1h-2zM1 11h1v1h-1zM5 11h1v1h-1zM10 11h2v1h-2zM0 12h2v1h-2zM5 12h7v1h-7z",
		],
		穿: [
			13,
			"M6 0h1v1h-1zM1 1h11v1h-11zM1 2h1v1h-1zM11 2h1v1h-1zM1 3h1v1h-1zM3 3h2v1h-2zM8 3h2v1h-2zM11 3h1v1h-1zM2 4h2v1h-2zM10 4h1v1h-1zM2 5h10v1h-10zM8 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM2 8h10v1h-10zM6 9h3v1h-3zM4 10h2v1h-2zM8 10h1v1h-1zM1 11h3v1h-3zM8 11h1v1h-1zM6 12h3v1h-3z",
		],
		索: [
			13,
			"M6 0h1v1h-1zM1 1h11v1h-11zM6 2h1v1h-1zM1 3h11v1h-11zM1 4h1v1h-1zM5 4h1v1h-1zM11 4h1v1h-1zM1 5h1v1h-1zM4 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM2 6h6v1h-6zM4 7h2v1h-2zM9 7h1v1h-1zM2 8h9v1h-9zM6 9h1v1h-1zM11 9h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM8 10h2v1h-2zM1 11h2v1h-2zM6 11h1v1h-1zM10 11h2v1h-2zM1 12h1v1h-1zM4 12h3v1h-3zM11 12h1v1h-1z",
		],
		衣: [
			13,
			"M6 0h1v1h-1zM6 1h1v1h-1zM1 2h11v1h-11zM5 3h3v1h-3zM4 4h2v1h-2zM7 4h1v1h-1zM11 4h1v1h-1zM3 5h2v1h-2zM7 5h1v1h-1zM10 5h2v1h-2zM2 6h2v1h-2zM7 6h4v1h-4zM1 7h3v1h-3zM8 7h2v1h-2zM3 8h1v1h-1zM8 8h2v1h-2zM3 9h1v1h-1zM9 9h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h2v1h-2zM3 11h4v1h-4zM10 11h2v1h-2zM3 12h1v1h-1z",
		],
		鱼: [
			13,
			"M4 0h1v1h-1zM3 1h6v1h-6zM3 2h1v1h-1zM7 2h2v1h-2zM2 3h1v1h-1zM7 3h1v1h-1zM1 4h10v1h-10zM2 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM2 6h9v1h-9zM2 7h1v1h-1zM6 7h1v1h-1zM10 7h1v1h-1zM2 8h1v1h-1zM6 8h1v1h-1zM10 8h1v1h-1zM2 9h9v1h-9zM1 11h11v1h-11z",
		],
		"，": [13, "M2 9h2v1h-2zM2 10h2v1h-2zM3 11h1v1h-1zM2 12h1v1h-1z"],
		"：": [13, "M2 3h2v1h-2zM2 4h2v1h-2zM2 10h2v1h-2zM2 11h2v1h-2z"],
	},
	"9": {
		" ": [4, ""],
		"/": [
			6,
			"M4 1h1v1h-1zM3 2h1v1h-1zM3 3h1v1h-1zM2 4h1v1h-1zM2 5h1v1h-1zM1 6h1v1h-1zM1 7h1v1h-1z",
		],
		"0": [
			6,
			"M1 1h3v1h-3zM1 2h1v1h-1zM3 2h2v1h-2zM1 3h1v1h-1zM3 3h2v1h-2zM0 4h5v1h-5zM1 5h1v1h-1zM3 5h2v1h-2zM1 6h1v1h-1zM3 6h2v1h-2zM1 7h3v1h-3z",
		],
		"1": [
			6,
			"M1 1h3v1h-3zM2 2h2v1h-2zM2 3h2v1h-2zM2 4h2v1h-2zM2 5h2v1h-2zM2 6h2v1h-2zM1 7h4v1h-4z",
		],
		"2": [
			6,
			"M1 1h3v1h-3zM3 2h2v1h-2zM3 3h2v1h-2zM3 4h1v1h-1zM2 5h1v1h-1zM1 6h1v1h-1zM0 7h5v1h-5z",
		],
		"<": [6, "M4 3h1v1h-1zM1 4h3v1h-3zM0 5h2v1h-2zM1 6h3v1h-3zM4 7h1v1h-1z"],
		"@": [
			6,
			"M1 2h3v1h-3zM1 3h1v1h-1zM4 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM0 5h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM0 6h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM0 7h1v1h-1zM2 7h3v1h-3zM1 8h1v1h-1z",
		],
		C: [
			6,
			"M2 1h2v1h-2zM1 2h2v1h-2zM4 2h1v1h-1zM1 3h1v1h-1zM1 4h1v1h-1zM1 5h1v1h-1zM1 6h2v1h-2zM4 6h1v1h-1zM2 7h2v1h-2z",
		],
		E: [
			6,
			"M1 1h4v1h-4zM1 2h1v1h-1zM1 3h1v1h-1zM1 4h4v1h-4zM1 5h1v1h-1zM1 6h1v1h-1zM1 7h4v1h-4z",
		],
		F: [
			6,
			"M1 1h4v1h-4zM1 2h1v1h-1zM1 3h1v1h-1zM1 4h4v1h-4zM1 5h1v1h-1zM1 6h1v1h-1zM1 7h1v1h-1z",
		],
		G: [
			6,
			"M2 1h2v1h-2zM1 2h2v1h-2zM4 2h1v1h-1zM1 3h1v1h-1zM0 4h2v1h-2zM1 5h1v1h-1zM3 5h2v1h-2zM1 6h1v1h-1zM4 6h1v1h-1zM2 7h3v1h-3z",
		],
		I: [
			6,
			"M1 1h4v1h-4zM2 2h1v1h-1zM2 3h1v1h-1zM2 4h1v1h-1zM2 5h1v1h-1zM2 6h1v1h-1zM1 7h4v1h-4z",
		],
		J: [
			6,
			"M1 1h4v1h-4zM3 2h2v1h-2zM3 3h2v1h-2zM3 4h2v1h-2zM3 5h2v1h-2zM3 6h1v1h-1zM1 7h3v1h-3z",
		],
		L: [
			6,
			"M1 1h1v1h-1zM1 2h1v1h-1zM1 3h1v1h-1zM1 4h1v1h-1zM1 5h1v1h-1zM1 6h1v1h-1zM1 7h4v1h-4z",
		],
		M: [
			6,
			"M0 1h2v1h-2zM3 1h2v1h-2zM0 2h2v1h-2zM3 2h2v1h-2zM0 3h5v1h-5zM0 4h5v1h-5zM0 5h5v1h-5zM0 6h2v1h-2zM4 6h1v1h-1zM0 7h2v1h-2zM4 7h1v1h-1z",
		],
		O: [
			6,
			"M1 1h3v1h-3zM1 2h1v1h-1zM3 2h2v1h-2zM0 3h2v1h-2zM4 3h1v1h-1zM0 4h2v1h-2zM4 4h1v1h-1zM0 5h2v1h-2zM4 5h1v1h-1zM1 6h1v1h-1zM3 6h2v1h-2zM1 7h3v1h-3z",
		],
		P: [
			6,
			"M1 1h3v1h-3zM1 2h1v1h-1zM3 2h2v1h-2zM1 3h1v1h-1zM3 3h2v1h-2zM1 4h3v1h-3zM1 5h1v1h-1zM1 6h1v1h-1zM1 7h1v1h-1z",
		],
		R: [
			6,
			"M0 1h4v1h-4zM0 2h2v1h-2zM3 2h2v1h-2zM0 3h2v1h-2zM3 3h2v1h-2zM0 4h4v1h-4zM0 5h2v1h-2zM3 5h1v1h-1zM0 6h2v1h-2zM3 6h2v1h-2zM0 7h2v1h-2zM4 7h1v1h-1z",
		],
		T: [
			6,
			"M0 1h5v1h-5zM2 2h1v1h-1zM2 3h1v1h-1zM2 4h1v1h-1zM2 5h1v1h-1zM2 6h1v1h-1zM2 7h1v1h-1z",
		],
		U: [
			6,
			"M0 1h2v1h-2zM4 1h1v1h-1zM0 2h2v1h-2zM4 2h1v1h-1zM0 3h2v1h-2zM4 3h1v1h-1zM0 4h2v1h-2zM4 4h1v1h-1zM0 5h2v1h-2zM4 5h1v1h-1zM1 6h1v1h-1zM3 6h2v1h-2zM1 7h3v1h-3z",
		],
		Y: [
			6,
			"M0 1h2v1h-2zM4 1h1v1h-1zM1 2h1v1h-1zM3 2h2v1h-2zM1 3h3v1h-3zM2 4h2v1h-2zM2 5h1v1h-1zM2 6h1v1h-1zM2 7h1v1h-1z",
		],
		e: [
			6,
			"M1 3h3v1h-3zM1 4h1v1h-1zM3 4h2v1h-2zM0 5h5v1h-5zM0 6h2v1h-2zM1 7h4v1h-4z",
		],
		g: [
			6,
			"M1 3h4v1h-4zM0 4h2v1h-2zM3 4h2v1h-2zM0 5h2v1h-2zM3 5h2v1h-2zM0 6h2v1h-2zM3 6h2v1h-2zM1 7h4v1h-4zM3 8h2v1h-2z",
		],
		h: [
			6,
			"M1 0h1v1h-1zM1 1h1v1h-1zM1 2h1v1h-1zM1 3h3v1h-3zM1 4h1v1h-1zM3 4h2v1h-2zM1 5h1v1h-1zM3 5h2v1h-2zM1 6h1v1h-1zM3 6h2v1h-2zM1 7h1v1h-1zM3 7h2v1h-2z",
		],
		j: [
			6,
			"M2 0h2v1h-2zM2 1h2v1h-2zM1 3h3v1h-3zM2 4h2v1h-2zM2 5h2v1h-2zM2 6h2v1h-2zM2 7h2v1h-2zM2 8h2v1h-2z",
		],
		m: [
			6,
			"M0 3h5v1h-5zM0 4h3v1h-3zM4 4h1v1h-1zM0 5h3v1h-3zM4 5h1v1h-1zM0 6h3v1h-3zM4 6h1v1h-1zM0 7h3v1h-3zM4 7h1v1h-1z",
		],
		n: [
			6,
			"M1 3h3v1h-3zM1 4h1v1h-1zM3 4h2v1h-2zM1 5h1v1h-1zM3 5h2v1h-2zM1 6h1v1h-1zM3 6h2v1h-2zM1 7h1v1h-1zM3 7h2v1h-2z",
		],
		u: [
			6,
			"M1 3h1v1h-1zM3 3h2v1h-2zM1 4h1v1h-1zM3 4h2v1h-2zM1 5h1v1h-1zM3 5h2v1h-2zM1 6h1v1h-1zM3 6h2v1h-2zM1 7h4v1h-4z",
		],
		y: [
			6,
			"M0 3h2v1h-2zM4 3h1v1h-1zM1 4h1v1h-1zM3 4h2v1h-2zM1 5h3v1h-3zM1 6h3v1h-3zM2 7h2v1h-2zM2 8h1v1h-1z",
		],
		介: [
			9,
			"M4 0h1v1h-1zM3 1h3v1h-3zM1 2h2v1h-2zM6 2h2v1h-2zM0 3h2v1h-2zM7 3h2v1h-2zM2 4h1v1h-1zM6 4h1v1h-1zM2 5h1v1h-1zM6 5h1v1h-1zM2 6h1v1h-1zM6 6h1v1h-1zM1 7h1v1h-1zM6 7h1v1h-1z",
		],
		回: [
			9,
			"M1 0h7v1h-7zM1 1h1v1h-1zM7 1h1v1h-1zM1 2h1v1h-1zM3 2h3v1h-3zM7 2h1v1h-1zM1 3h1v1h-1zM3 3h1v1h-1zM5 3h1v1h-1zM7 3h1v1h-1zM1 4h1v1h-1zM3 4h1v1h-1zM5 4h1v1h-1zM7 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM1 7h1v1h-1zM7 7h1v1h-1zM1 8h7v1h-7z",
		],
		简: [
			9,
			"M1 0h2v1h-2zM5 0h1v1h-1zM1 1h7v1h-7zM1 2h1v1h-1zM4 2h1v1h-1zM1 3h7v1h-7zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM1 6h1v1h-1zM3 6h1v1h-1zM5 6h1v1h-1zM7 6h1v1h-1zM1 7h1v1h-1zM3 7h3v1h-3zM7 7h1v1h-1zM1 8h1v1h-1zM6 8h2v1h-2z",
		],
		返: [
			9,
			"M1 0h1v1h-1zM4 0h4v1h-4zM1 1h1v1h-1zM3 1h1v1h-1zM3 2h5v1h-5zM3 3h1v1h-1zM7 3h1v1h-1zM0 4h2v1h-2zM3 4h1v1h-1zM7 4h1v1h-1zM1 5h1v1h-1zM3 5h1v1h-1zM5 5h2v1h-2zM1 6h7v1h-7zM1 7h2v1h-2zM0 8h1v1h-1zM3 8h5v1h-5z",
		],
	},
};
