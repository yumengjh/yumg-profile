// Touch displacement is measured in CSS pixels, not scaled art coordinates.
export type Intent = "pending" | "drag" | "scroll";
export const tapSlop = 10;

export function touchIntent(dx: number, dy: number, onClasp: boolean): Intent {
	const x = Math.abs(dx);
	const y = Math.abs(dy);
	if (onClasp) return Math.hypot(x, y) >= 5 ? "drag" : "pending";
	if (x >= 8 && x > y * 1.35) return "drag";
	if (y >= 9 && y >= x * 0.85) return "scroll";
	// An ambiguous diagonal is never treated as a card grab.
	if (Math.hypot(x, y) >= 20) return "scroll";
	return "pending";
}
