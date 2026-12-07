import { expect, test } from "@playwright/test";

test("the keyboard uses the screen without flipping the card", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/en");
	const stage = page.locator(".lab-stage");
	const screen = page.locator("[data-lcd-screen]");
	const view = page.getByRole("button", { name: "View YUDA on the screen" });
	await expect(view).toBeHidden();
	await stage.press("Enter");
	await expect(view).toBeVisible();
	await view.press("Space");
	await expect(screen).toHaveAttribute("data-lcd-screen", "project");
	const open = page.getByRole("link", { name: "Open the YUDA website" });
	await expect(open).toHaveAttribute("href", "https://yuda.yumg.cn/");
	await expect(open).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(page.getByRole("button", { name: "Back to profile" })).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(screen).toHaveAttribute("data-lcd-screen", "profile");
	await expect(view).toBeFocused();
	await expect(page.locator(".lab-swing")).toHaveAttribute("data-facing", "back");
});

test.describe("LCD touch controls", () => {
	test.use({ viewport: { width: 390, height: 720 }, hasTouch: true, isMobile: true });

	for (const edition of ["hybrid", "loop"]) {
		test(`taps the ${edition} LCD without triggering drag or flipping`, async ({ page }) => {
			await page.emulateMedia({ reducedMotion: "reduce" });
			await page.goto("/");
			if (edition === "loop") {
				await page.getByRole("button", { name: "菜单", exact: true }).tap();
				await page.getByRole("link", { name: /线圈/ }).tap();
			}
			const swing = page.locator(".lab-swing");
			await expect(swing).toHaveAttribute("data-facing", "front");
			const area = await page.locator('.lab-front path[data-card-touch]').first().boundingBox();
			if (!area) throw new Error("Card touch area is not visible");
			await page.touchscreen.tap(area.x + area.width / 2, area.y + area.height * 0.62);
			await expect(swing).toHaveAttribute("data-facing", "back");
			await page.getByRole("button", { name: "查看鱼搭项目" }).tap();
			await expect(page.locator("[data-lcd-screen]")).toHaveAttribute("data-lcd-screen", "project");
			await expect(swing).toHaveAttribute("data-facing", "back");
			await page.getByRole("button", { name: "返回自我介绍" }).tap();
			await expect(page.locator("[data-lcd-screen]")).toHaveAttribute("data-lcd-screen", "profile");
			await expect(swing).toHaveAttribute("data-facing", "back");
			expect(await page.evaluate(() => window.scrollY)).toBe(0);
		});
	}
});
