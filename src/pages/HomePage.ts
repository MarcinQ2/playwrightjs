import { expect, Locator, Page } from "playwright/test";

export class HomePage {
    readonly homeLogo: Locator;
    readonly navBar: Locator;

    constructor(private readonly page: Page) {
        this.homeLogo = this.page.locator('[title*="Automation Test Store"]');
        this.navBar = this.page.locator('#categorymenu ul.nav-pills > li');
    }

    async openMainPage(){
        await this.page.goto('/')
    }

    async checkLogoIsDisplayed(){
        await expect(this.homeLogo).toBeVisible();
    }

    async checkNavbarCount(couter: number) {
        expect(await this.navBar.count()).toEqual(couter);
    }

    async checkNavbarContainsContent() {
        const count: number = await this.navBar.count();

        for(let i=0; i < count; i++) {
            let box = await this.navBar.nth(i).boundingBox()
            if(!box) throw new Error('No boundaring box')

            await this.page.mouse.move(0, box.y)
            await this.page.mouse.move(
                box.x + box.width /2,
                box.y + box.height /2,
                {steps: 20}
            )
            
            await this.navBar.nth(i).locator('ul li').nth(0).waitFor({state: 'visible', timeout: 2000})
            await expect(this.navBar.nth(i).locator('ul li').nth(0)).toBeVisible();
        }
    }

}