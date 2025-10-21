import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Tables & Data').click();
    await page.getByTitle("Smart Table").click();
})

test('dialog boxes', async ({page}) => {
    //when handling dialog boxes we have to create a listener for the dialog box using page.on method

    await page.on('dialog', dialog =>{
        expect(dialog.message()).toEqual('Are you sure you want to delete?');
        dialog.accept(); //to click ok
    })
    await page.getByRole("table").locator('tr', {hasText: 'mdo@gmail.com'}).locator('.nb-trash').click();
    await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com');
})