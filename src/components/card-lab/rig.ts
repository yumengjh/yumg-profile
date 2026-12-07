import type { Model } from "./art";

type V = [number, number, number];
const v = (x = 0, y = 0, z = 0): V => [x, y, z];
const add = (a: V, b: V): V => v(a[0] + b[0], a[1] + b[1], a[2] + b[2]);
const sub = (a: V, b: V): V => v(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const mul = (a: V, s: number): V => v(a[0] * s, a[1] * s, a[2] * s);
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V =>
	v(
		a[1] * b[2] - a[2] * b[1],
		a[2] * b[0] - a[0] * b[2],
		a[0] * b[1] - a[1] * b[0],
	);
const len = (a: V) => Math.hypot(...a);
const unit = (a: V) => mul(a, 1 / Math.max(1e-6, len(a)));
const mix = (a: V, b: V, t: number) => add(a, mul(sub(b, a), t));
const clamp = (n: number, min: number, max: number) =>
	Math.max(min, Math.min(max, n));

export const specs = {
	hybrid: {
		top: 262,
		anchor: [127, 393],
		end: [249, 271],
		width: 50,
		mass: 1.17,
		length: 182,
	},
	loop: {
		top: 215,
		anchor: [159, 361],
		end: [159, 361],
		width: 30,
		mass: 1.45,
		length: 190,
	},
} as const;
const N = 12;
const half = 64;
const desktopStep = 1 / 120;
const compactStep = 1 / 90;
type Node = { p: V; prev: V; w: number };
const point = (p: V, w = 1): Node => ({ p, prev: [...p], w });
type Chain = { nodes: Node[]; lengths: number[] };
type Pose = { top: V; x: V; y: V; z: V };
type Contact = { target: V; local: V; active: boolean };
function basis(body: Node[]): Pose {
	const top = mix(body[0].p, body[1].p, 0.5);
	const x = unit(sub(body[1].p, body[0].p));
	const z = unit(cross(x, sub(body[2].p, top)));
	return { top, x, y: cross(z, x), z };
}
function spun(p: Pose, a: number): Pose {
	const c = Math.cos(a),
		s = Math.sin(a);
	return {
		...p,
		x: add(mul(p.x, c), mul(p.z, -s)),
		z: add(mul(p.x, s), mul(p.z, c)),
	};
}
function localToWorld(p: Pose, l: V): V {
	return add(p.top, add(mul(p.x, l[0]), add(mul(p.y, l[1]), mul(p.z, l[2]))));
}
function settleLink(a: Node, b: Node, rest: number) {
	const dx = b.p[0] - a.p[0],
		dy = b.p[1] - a.p[1],
		dz = b.p[2] - a.p[2];
	const d = Math.sqrt(dx * dx + dy * dy + dz * dz),
		sum = a.w + b.w;
	if (d < 1e-6 || sum === 0) return;
	const factor = (d - rest) / (d * sum);
	if (a.w) {
		const k = factor * a.w;
		a.p[0] += dx * k;
		a.p[1] += dy * k;
		a.p[2] += dz * k;
	}
	if (b.w) {
		const k = factor * b.w;
		b.p[0] -= dx * k;
		b.p[1] -= dy * k;
		b.p[2] -= dz * k;
	}
}
export function createRig(model: Model) {
	const s = specs[model];
	const body = [
		point(v(260 - half, s.top), 1 / s.mass),
		point(v(260 + half, s.top), 1 / s.mass),
		point(v(260, s.top + s.length), 0.55 / s.mass),
	];
	const chains: Chain[] = s.anchor.map((x, i) => {
		const start = v(x, -32),
			end = v(s.end[i], s.top);
		const nodes = Array.from({ length: N + 1 }, (_, j) => {
			const t = j / N;
			const p = mix(start, end, t);
			if (model === "hybrid")
				p[0] += (i === 0 ? 33 : -33) * Math.sin(t * Math.PI);
			return point(p, j === 0 ? 0 : 2.65);
		});
		return {
			nodes,
			lengths: nodes.slice(1).map((b, j) => len(sub(b.p, nodes[j].p)) * 1.002),
		};
	});
	const freeNodes = [...body, ...chains.flatMap((c) => c.nodes.slice(1))];
	// The coil strap ends are sewn to opposite sides, leaving a length of cord to
	// cross when the plaque turns. Keep the flip a driven rotation, not a graphic swap.
	let twist = 0,
		twistV = 0,
		acc = 0,
		lastStep = desktopStep;
	const diagonal = Math.hypot(half, s.length);
	let contact: Contact | null = null;
	const socket = (p: Pose, i: number) =>
		localToWorld(p, v(s.end[i] - 260, 0, 0));
	function tick(dt: number, back: boolean, reduced: boolean, compact = false) {
		if (reduced) {
			twist = back ? Math.PI : 0;
			twistV = 0;
			return;
		}
		const step = compact ? compactStep : desktopStep;
		lastStep = step;
		const iterations = compact ? 11 : 16;
		const g = 1060 * step * step;
		acc += Math.min(dt, 0.041);
		while (acc >= step) {
			acc -= step;
			twistV += (((back ? Math.PI : 0) - twist) * 110 - 20 * twistV) * step;
			twist += twistV * step;
			for (const n of freeNodes) {
				const drag = n.w > 2 ? 0.981 : contact?.active ? 0.88 : 0.982;
				const next = add(n.p, add(mul(sub(n.p, n.prev), drag), v(0, g)));
				n.prev = n.p;
				n.p = next;
			}
			for (let pass = 0; pass < iterations; pass++) {
				let p = basis(body);
				// A short swivel resists torsion without pinning pitch or roll. In
				// particular, crossed coil cords must not cancel a requested turn.
				const neutral = unit(cross(p.y, v(0, 0, 1)));
				const heading = Math.atan2(
					dot(p.x, cross(neutral, p.y)),
					dot(p.x, neutral),
				);
				const swingRange = contact?.active ? 0.77 : 0.52;
				const outside = heading - clamp(heading, -swingRange, swingRange);
				const correction =
					heading * (contact?.active ? 0.009 : 0.032) + outside * 0.17;
				const restrained = spun(p, correction);
				body[0].p = sub(p.top, mul(restrained.x, half));
				body[1].p = add(p.top, mul(restrained.x, half));
				if (contact?.active) {
					const actual = localToWorld(spun(p, twist), contact.local);
					const error = sub(contact.target, actual);
					body[2].p = add(body[2].p, mul(error, 0.17));
					for (let j = 0; j < 2; j++)
						body[j].p = add(body[j].p, mul(error, 0.037));
				}
				for (let i = 0; i < 2; i++) {
					const c = chains[i],
						ns = c.nodes;
					for (let j = 0; j < N; j++)
						settleLink(ns[j], ns[j + 1], c.lengths[j]);
					p = basis(body);
					// For the double cord, the left/right runs cross over in projection
					// while the disc rotates. Their tips always use the actual 3D sockets.
					const endpoint = socket(spun(p, twist), i);
					const n = ns[N],
						err = sub(n.p, endpoint);
					const t = clamp(
						0.5 + ((s.end[i] - 260) * Math.cos(twist)) / 128,
						0,
						1,
					);
					body[0].p = add(body[0].p, mul(err, 0.26 * (1 - t)));
					body[1].p = add(body[1].p, mul(err, 0.26 * t));
					n.p = sub(n.p, mul(err, 0.74));
				}
				settleLink(body[0], body[1], half * 2);
				settleLink(body[0], body[2], diagonal);
				settleLink(body[1], body[2], diagonal);
			}
		}
	}
	function pose() {
		return spun(basis(body), twist);
	}
	function start(sx: number, sy: number) {
		const p = pose();
		const d = sub(v(sx, sy, p.top[2]), p.top);
		const local = v(
			clamp(dot(d, p.x), -135, 135),
			clamp(dot(d, p.y), 55, s.length + 31),
			0,
		);
		contact = { local, target: localToWorld(p, local), active: false };
		return [...contact.target] as V;
	}
	function pull(from: V, dx: number, dy: number) {
		if (!contact) return;
		contact.active = true;
		// Pull slightly toward the camera; the offset grip naturally torques the rigid card.
		contact.target = add(
			from,
			v(
				clamp(dx, -212, 212),
				clamp(dy, -110, 103),
				clamp(Math.hypot(dx, dy) * 0.31, 0, 68),
			),
		);
	}
	function release(vx = 0, vy = 0) {
		if (contact?.active) {
			for (const [i, n] of body.entries()) {
				const lever = i === 2 ? 1 : 0.29;
				n.prev = sub(
					n.prev,
					v(
						clamp(vx, -1300, 1300) * lastStep * 0.29 * lever,
						clamp(vy, -1100, 1100) * lastStep * 0.26 * lever,
						Math.hypot(vx, vy) * lastStep * 0.045 * lever,
					),
				);
			}
		}
		contact = null;
	}
	function frame() {
		const p = pose();
		return {
			pose: p,
			lines: chains.map((c, i) => [
				...c.nodes.slice(0, -1).map((n) => n.p),
				socket(p, i),
			]),
		};
	}
	return { tick, frame, start, pull, release };
}
export type Rig = ReturnType<typeof createRig>;
export type Frame = ReturnType<Rig["frame"]>;
export function project(p: V, scale: number): V {
	const f = 1100 / Math.max(0.1, scale);
	const k = f / (f - p[2]);
	return v(260 + (p[0] - 260) * k, 320 + (p[1] - 320) * k, k);
}
export function boardTransform(p: Pose, top: number, scale: number) {
	const { x, y, z } = p;
	const base = sub(p.top, add(mul(x, 260), mul(y, top)));
	const a = [...x, 0, ...y, 0, ...z, 0, ...base.map((n) => n * scale), 1];
	return `matrix3d(${a.map((n) => n.toFixed(6)).join(",")})`;
}

/** Largest approximate movement in logical stage pixels, including ribbon shape. */
export function frameMotion(a: Frame, b: Frame) {
	let delta = 0;
	for (const key of ["top", "x", "y", "z"] as const) {
		for (let k = 0; k < 3; k++)
			delta = Math.max(
				delta,
				Math.abs(a.pose[key][k] - b.pose[key][k]) * (key === "top" ? 1 : 190),
			);
	}
	for (let i = 0; i < a.lines.length; i++) {
		for (let j = 0; j < a.lines[i].length; j++) {
			for (let k = 0; k < 3; k++)
				delta = Math.max(delta, Math.abs(a.lines[i][j][k] - b.lines[i][j][k]));
		}
	}
	return delta;
}
