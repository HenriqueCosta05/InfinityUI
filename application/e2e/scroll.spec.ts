import { expect, test } from "@playwright/test";

test("infinite product feed stays smooth and DOM-bounded across a deep scroll", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByText("#0", { exact: false }).first()).toBeVisible();

  const viewport = page.getByTestId("product-feed-viewport");
  const countNodes = () =>
    viewport.evaluate((el) => el.querySelectorAll("*").length);

  expect(await countNodes()).toBeLessThan(150);

  for (let step = 0; step < 20; step += 1) {
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(50);
  }

  await expect(page.getByText("#0", { exact: false })).toHaveCount(0);
  expect(await countNodes()).toBeLessThan(150);
});
