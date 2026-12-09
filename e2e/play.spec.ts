import { test, expect, type Page } from '@playwright/test';

/**
 * The block roguelike playtest build (public/games/block-roguelike/) is
 * downloaded by /play and by nothing else: no other page links, prefetches,
 * preloads or bundles it.
 */

const GAME_PATH = '/games/block-roguelike/';

/** Every request the page makes for the game's files. */
function recordGameRequests(page: Page): string[] {
  const hits: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.startsWith(GAME_PATH)) hits.push(request.url());
  });
  return hits;
}

for (const route of ['/', '/fit']) {
  test(`${route} downloads none of the game`, async ({ page }) => {
    const hits = recordGameRequests(page);
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    await page.mouse.wheel(0, 20000);
    await page.waitForLoadState('networkidle');
    expect(hits).toEqual([]);
    expect(await page.locator(`a[href^="${GAME_PATH}"], iframe[src^="${GAME_PATH}"]`).count()).toBe(0);
  });
}

test('/play loads the game in a frame', async ({ page }) => {
  const hits = recordGameRequests(page);
  await page.goto('/play');
  const frame = page.frameLocator('iframe[title="Block Roguelike"]');
  await expect(frame.locator('canvas')).toBeVisible({ timeout: 15_000 });
  expect(hits.some((url) => /\/assets\/index-[\w-]+\.js$/.test(url))).toBe(true);
});
