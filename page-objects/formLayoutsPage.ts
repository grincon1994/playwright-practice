import {Page} from '@playwright/test'
import { HelperBase } from './helperBase';

export class FormLayoutsPage extends HelperBase{

    constructor(page:Page){
        super(page);
    }

    async submitUsingTheGridFormWithCredentialsAndSelectOption(email: string, password: string, optionText: string){
        const usingTheGridForm = this.page.locator('nb-card', {hasText: 'Using the Grid'});
        await usingTheGridForm.getByRole('textbox', {name: "Email"}).fill(email);
        await usingTheGridForm.getByRole('textbox', {name: "Password"}).fill(password);
        await usingTheGridForm.getByRole('radio', {name: optionText}).check({force:true});
        await usingTheGridForm.getByRole('button').click();
    }

    /**
     * this method fills out the inline form with user details
     * @param name first name of the user
     * @param email email for the user
     * @param rememberMe true or false if user session to be saved
     */

    async submitInLineFormWithNameEmailAndCheckbox(name: string, email: string, rememberMe: boolean){
        const inLineForm = this.page.locator('nb-card', {hasText: 'Inline form'});
        await inLineForm.getByRole('textbox', {name: "Jane Doe"}).fill(name);
        await inLineForm.getByRole('textbox', {name: "Email"}).fill(email);
        if(rememberMe){
            await inLineForm.getByRole('checkbox').check({force:true});
        }
        await inLineForm.getByRole('button').click();
    }
}