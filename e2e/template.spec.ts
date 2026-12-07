import { expect, test } from "@playwright/test";

test("visits each portfolio section and keeps the theme on its translated route", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang","zh-CN");
  await expect(page).toHaveTitle(/鱼梦江湖/);
  await page.getByRole("button",{name:"菜单",exact:true}).click();
  const nav=page.getByRole("navigation",{name:"主导航"});
  for(const [title,path] of [["关于我","about"],["足迹","footprints"],["作品","works"],["探索","explore"]]){
    await nav.getByRole("link",{name:title,exact:true}).click();
    await expect(page).toHaveURL(new RegExp("/"+path+"$"));
    await expect(page.locator("main h1")).toHaveText(title+".");
    if(path==="works") await expect(page.getByRole("heading",{name:/鱼搭/})).toBeVisible();
  }
  await page.getByRole("button",{name:"深色模式"}).click();
  await page.getByRole("link",{name:"English",exact:true}).click();
  await expect(page).toHaveURL(/\/en\/explore$/);
  await expect(page.locator("html")).toHaveAttribute("lang","en");
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
});

test("only shows one desktop menu on home, selects a badge and flips by keyboard",async({page})=>{
  await page.goto("/");
  const badgeChooser=page.getByRole("button",{name:"菜单",exact:true});
  await expect(page.locator(".pf-brand, .pf-desktop-nav, .pf-footer")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(await page.evaluate(() => innerHeight));
  await badgeChooser.click();
  await page.locator(".pf-choice").filter({hasText:"线圈"}).click();
  await expect(page.locator(".lab-art")).toHaveAttribute("data-edition","loop");
  await expect(badgeChooser).toHaveAttribute("aria-expanded","false");
  await expect(page.getByRole("button",{name:"复位", exact:true})).toHaveCount(0);
  await page.locator(".lab-stage").press("Enter");
  await expect(page.locator(".lab-back")).toHaveAttribute("aria-hidden","false");
});

test("mobile menu switches cards without horizontal overflow",async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto("/");
  await page.getByRole("button",{name:"菜单",exact:true}).click();
  await page.locator(".pf-choice").filter({hasText:"线圈"}).click();
  await expect(page.locator(".lab-art")).toHaveAttribute("data-edition","loop");
  await expect(page.getByRole("button",{name:"菜单",exact:true})).toBeVisible();
  const size=await page.locator("html").evaluate(e=>({width:e.clientWidth,scroll:e.scrollWidth}));
  expect(size.scroll).toBe(size.width);
});

test("returns a noindex 404 page and protected response headers", async ({ page, request }) => {
  const missingResponse = await page.goto("/missing-page");
  expect(missingResponse?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  const health = await request.get("/health");
  expect(health.ok()).toBeTruthy();
  expect(await health.json()).toEqual({ status: "ok" });
  const home = await request.get("/");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home.headers()["x-frame-options"]).toBe("DENY");
  expect(home.headers()["strict-transport-security"]).toContain("max-age=31536000");
});
