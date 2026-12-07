import { describe, expect, it } from "vitest";
import { createRig, specs } from "./rig";

describe("badge suspension", () => {
	for (const [model, compact] of [
		["hybrid", false],
		["loop", false],
		["hybrid", true],
		["loop", true],
	] as const) {
		it(`keeps both cords connected while dragging, releasing and flipping ${model} (compact=${compact})`, () => {
			const rig = createRig(model);
			const s = specs[model];
			const advance = (steps: number, back: boolean) => {
				for (let i = 0; i < steps; i++) {
					rig.tick(1 / 120, back, false, compact);
					const { pose, lines } = rig.frame();
					for (const [j, line] of lines.entries()) {
						expect(line[0]).toEqual([s.anchor[j], -32, 0]);
						const last = line[line.length - 1];
						const distance = s.end[j] - 260;
						expect(last).toEqual(
							pose.top.map((n, k) => n + pose.x[k] * distance),
						);
						expect(last.every(Number.isFinite)).toBe(true);
					}
				}
			};
			advance(140, false);
			const initial = rig.frame();
			const aim = rig.start(280, s.top + 130);
			rig.pull(aim, 145, -38);
			advance(39, false);
			const held = rig.frame();
			expect(held.pose.top[0] - initial.pose.top[0]).toBeGreaterThan(20);
			expect(held.lines[0][6][0] - initial.lines[0][6][0]).toBeGreaterThan(7);
			rig.release(-680, 200);
			advance(35, false);
			expect(
				Math.abs(rig.frame().pose.top[0] - held.pose.top[0]),
			).toBeGreaterThan(12);
			advance(370, true);
			expect(rig.frame().pose.z[2]).toBeLessThan(-0.92);
			advance(370, false);
			expect(rig.frame().pose.z[2]).toBeGreaterThan(0.92);
		});
	}
});
