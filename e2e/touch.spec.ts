import { expect, type Page, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 720 }, hasTouch: true, isMobile: true });

async function finger(page: Page, selector: string, relativeY = 0.55) {
	const target = page.locator(selector).first();
	await expect(target).toBeVisible();
	const box = await target.boundingBox();
	if (!box) throw new Error("Card touch area is not visible");
	const x = Math.round(box.x + box.width / 2);
	const y = Math.round(box.y + box.height * relativeY);
	const session = await page.context().newCDPSession(page);
	const send = (type: "touchStart" | "touchMove" | "touchEnd", dx = 0, dy = 0) =>
		session.send("Input.dispatchTouchEvent", {
			type,
			touchPoints: type === "touchEnd" ? [] : [{ x: x + dx, y: y + dy }],
		});
	return { send, x, y };
}

const surface = ".lab-front [data-card-touch]";

test.beforeEach(async ({ page }) => {
	await page.goto("/");
	// Wait until the rigid body's first client-side transform has been painted.
	await expect(page.locator(".lab-swing")).toHaveAttribute("style", /transform:/);
});

test("keeps instructions below the first viewport and scrolls from the card itself", async ({
	page,
}) => {
	await expect(page.locator(".lab-hint")).not.toBeInViewport();
	const fingerOnCard = await finger(page, `${surface}:is(path)`);
	const { send, x, y } = fingerOnCard;
	expect(
		await page.evaluate(
			({ x, y }) => Boolean(document.elementFromPoint(x, y)?.closest("[data-card-touch]")),
			{ x, y },
		),
	).toBeTruthy();
	await send("touchStart");
	for (const dy of [-10, -27, -46, -73, -110]) {
		await send("touchMove", 2, dy);
	}
	await send("touchEnd");
	await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(34);
	await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "true");
});

test("sideways swipe swings the card without scrolling or flipping", async ({ page }) => {
	const { send } = await finger(page, `${surface}:is(path)`);
	await send("touchStart");
	for (const dx of [10, 21, 36, 58]) {
		await send("touchMove", dx, -2);
	}
	await expect(page.locator(".lab-stage")).toHaveClass(/is-held/);
	await send("touchEnd");
	await expect(page.locator(".lab-stage")).not.toHaveClass(/is-held/);
	await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "true");
	expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("small tap flips the badge, while pulling its clasp can move vertically", async ({
	page,
}) => {
	const clasp = await finger(page, ".lab-front .lab-clasp", 0.5);
	expect(
		await page.evaluate(
			({ x, y }) => document.elementFromPoint(x, y)?.hasAttribute("data-card-clasp"),
			{ x: clasp.x, y: clasp.y },
		),
	).toBeTruthy();
	await clasp.send("touchStart");
	for (const dy of [10, 26, 44]) {
		await clasp.send("touchMove", 1, dy);
	}
	await expect(page.locator(".lab-stage")).toHaveClass(/is-held/);
	await clasp.send("touchEnd");
	await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "true");
	expect(await page.evaluate(() => window.scrollY)).toBe(0);

	await page.reload();
	await expect(page.locator(".lab-swing")).toHaveAttribute("style", /transform:/);
	const { send } = await finger(page, `${surface}:is(path)`);
	await send("touchStart");
	await send("touchEnd");
	await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "false");
});

test("the coil edition also keeps vertical gestures for page scrolling", async ({
	page,
}) => {
	await page.getByRole("button", { name: "菜单", exact: true }).click();
	await page.locator(".pf-choice").filter({ hasText: "线圈" }).click();
	await expect(page.locator(".lab-art")).toHaveAttribute("data-edition", "loop");
	await expect(page.locator(".lab-swing")).toHaveAttribute("style", /transform:/);
	const { send } = await finger(page, `${surface}:is(path)`);
	await send("touchStart");
	for (const dy of [-12, -28, -49, -76, -113]) {
		await send("touchMove", 1, dy);
	}
	await send("touchEnd");
	await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(34);
	await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "true");
});
