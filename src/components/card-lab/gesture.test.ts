import { describe, expect, it } from "vitest";
import { touchIntent } from "./gesture";

describe("touch intent", () => {
	it("leaves small finger movement unclaimed", () => {
		expect(touchIntent(3, 4, false)).toBe("pending");
	});
	it("claims horizontal motion on the card", () => {
		expect(touchIntent(-16, 4, false)).toBe("drag");
	});
	it("reserves vertical and diagonal swipes for scrolling", () => {
		expect(touchIntent(4, -17, false)).toBe("scroll");
		expect(touchIntent(12, -12, false)).toBe("scroll");
	});
	it("lets the clasp pull straight down or up", () => {
		expect(touchIntent(0, 12, true)).toBe("drag");
		expect(touchIntent(0, -12, true)).toBe("drag");
	});
});
