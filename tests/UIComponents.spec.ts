import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Modal & Overlays').click();
    await page.getByTitle("Toastr").click();
})

test('checkbox', async ({page}) => {
    const checkbox1 = await page.getByRole('checkbox', {name:'Hide on click'}).uncheck({force:true});
    const checkbox2 = await page.getByRole('checkbox', {name:'Prevent arising of duplicate toast'}).uncheck({force:true});
    
    const allCheckboxes = await page.getByRole('checkbox');

    for(const box of await allCheckboxes.all()){
        await box.uncheck({force:true});
        await expect(box).not.toBeChecked();
    }

})


test('lists and dropdowns', async ({page}) => {
    const dropdown = await page.locator('nb-layout-header nb-select');
    await dropdown.click();

    page.getByRole('list') // it's used when element has ul tag 
    page.getByRole('listitem') // it's used when element has li tag

    //const optionList = await page.getByRole('list').locator('nb-option'); one way to do it 

    const optionList = await page.locator('nb-option-list nb-option'); // second way to do it
    await expect(optionList).toHaveText(["Light", "Dark", "Cosmic", "Corporate"]);
    await optionList.filter({hasText: 'Cosmic'}).click();
    await expect(page.locator('nb-layout-header')).toHaveCSS('background-color', 'rgb(50, 50, 89)');

    const colorList = {
        "Light": "rgb(255, 255, 255)",
        "Dark": "rgb(34, 43, 69)",
        "Cosmic": "rgb(50, 50, 89)",
        "Corporate": "rgb(255, 255, 255)"
    }

    for(const color in colorList){
        await dropdown.click();
        await optionList.filter({hasText: color}).click()
        await expect(page.locator('nb-layout-header')).toHaveCSS('background-color', colorList[color]);
    }


})