import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Modal & Overlays').click();
    await page.getByTitle("Tooltip").click();
})

test('tooltips', async ({page}) => {
    const tooltipCard = await page.locator('nb-card', {hasText: 'Tooltip Placements'})
    await tooltipCard.getByRole('button', {name: 'Top'}).hover();

    page.getByRole('tooltip') //it only works when you have a role tooltip created
    const tooltip = await page.locator('nb-tooltip').textContent();
    await expect(tooltip).toEqual('This is a tooltip');
})