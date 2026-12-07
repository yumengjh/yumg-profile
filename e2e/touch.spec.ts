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

test("both portrait home routes are single-screen", async ({ page }) => {
	for (const [route, menu] of [["/", "菜单"], ["/en", "Menu"]]) {
		await page.goto(route);
		await expect(page.getByRole("button", { name: menu, exact: true })).toBeVisible();
		await expect(page.locator(".pf-brand, .pf-desktop-nav, .pf-footer, .lab-hint")).toHaveCount(0);
		expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(
			await page.evaluate(() => innerHeight),
		);
	}
});

for (const edition of ["hybrid", "loop"]) {
	test(`drags the ${edition} card up, down and sideways without page scroll`, async ({ page }) => {
		if (edition === "loop") {
			await page.getByRole("button", { name: "菜单", exact: true }).click();
			await page.locator(".pf-choice").filter({ hasText: "线圈" }).click();
			await expect(page.locator(".lab-art")).toHaveAttribute("data-edition", "loop");
		}
		await expect(page.locator(".lab-swing")).toHaveAttribute("style", /transform:/);
		const { send, x, y } = await finger(page, `${surface}:is(path)`);
		expect(await page.evaluate(
			({ x, y }) => Boolean(document.elementFromPoint(x, y)?.closest("[data-card-touch]")),
			{ x, y },
		)).toBeTruthy();
		await send("touchStart");
		for (const dy of [-10, -26, -48]) await send("touchMove", 0, dy);
		const stage = page.locator(".lab-stage");
		await expect(stage).toHaveClass(/is-held/);
		for (const [dx, dy] of [[0, -18], [0, 8], [0, 25], [14, 31], [40, 31]]) {
			await send("touchMove", dx, dy);
		}
		await expect(stage).toHaveClass(/is-held/);
		await send("touchEnd");
		await expect(stage).not.toHaveClass(/is-held/);
		await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "true");
		expect(await page.evaluate(() => scrollY)).toBe(0);
	});
}

test("a small touch still flips the badge", async ({ page }) => {
	const { send } = await finger(page, `${surface}:is(path)`);
	await send("touchStart");
	await send("touchMove", 2, 2);
	await send("touchEnd");
	await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden", "false");
	await expect(page.locator(".lab-swing")).toHaveAttribute("data-facing", "back");
	await expect(page.locator(".lab-back")).toBeVisible();
	await expect(page.locator(".lab-front")).toBeHidden();
});

test("the menu can scroll on a short screen and the works page can scroll normally", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 380 });
	await page.getByRole("button", { name: "菜单", exact: true }).click();
	const menu = page.locator(".pf-dropdown");
	const dimensions = await menu.evaluate((el) => ({ total: el.scrollHeight, shown: el.clientHeight }));
	expect(dimensions.total).toBeGreaterThan(dimensions.shown);
	await menu.evaluate((el) => { el.scrollTop = 80; });
	expect(await menu.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
	expect(await page.evaluate(() => scrollY)).toBe(0);
	await menu.getByRole("link", { name: "作品", exact: true }).click();
	await expect(page).toHaveURL(/\/works$/);
	await expect(page.locator("body")).not.toHaveAttribute("data-profile-home", "true");
	await page.evaluate(() => scrollTo(0, 140));
	await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(50);
});
