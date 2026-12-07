// Measure CSS pixels, not scaled art coordinates. Finger taps can drift more
// than mouse clicks, but dragging is never tied to a particular axis.
export function movedBeyondSlop(dx: number, dy: number, touch: boolean) {
	return Math.hypot(dx, dy) >= (touch ? 8 : 5);
}
