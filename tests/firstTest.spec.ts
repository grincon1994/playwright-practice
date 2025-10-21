import {test} from '@playwright/test'

//hooks can be used to run code before or after tests

// test.beforeAll(async () => {

// })

test.beforeEach(async ({page}) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
})


test('First Test', async ({page}) => {
   
    await page.getByText('Form Layouts').click()

})

test('Navigate to Datepicker page', async ({page}) => {
    await page.getByText('Datepicker').click()

})

test.describe.only('Suite 1', () => {
    test.beforeEach(async ({page}) => {
    await page.getByText('Charts').click()
    })


    test('First Test', async ({page}) => {

    await page.getByText('Form Layouts').click()

    })

    test('Navigate to Datepicker page', async ({page}) => {
    await page.getByText('Datepicker').click()

    })
})

test.describe('Suite 1', () => {
    test.beforeEach(async ({page}) => {
    await page.getByText('Forms').click()
    })


    test('First Test1', async ({page}) => {

    await page.getByText('Form Layouts').click()

    })

    test('Navigate to Datepicker page1', async ({page}) => {
    await page.getByText('Datepicker').click()

    })
})

