import { describe, expect, it } from "vitest";
import { movedBeyondSlop } from "./gesture";

describe("badge drag threshold", () => {
	it("keeps small finger drift as a tap", () => {
		expect(movedBeyondSlop(3, -4, true)).toBe(false);
	});
	it("allows vertical, horizontal and diagonal drags", () => {
		for (const [dx, dy] of [
			[0, 12],
			[0, -12],
			[14, 0],
			[6, 6],
		]) {
			expect(movedBeyondSlop(dx, dy, true)).toBe(true);
		}
	});
	it("keeps mouse drags responsive", () => {
		expect(movedBeyondSlop(-5, 0, false)).toBe(true);
	});
});
