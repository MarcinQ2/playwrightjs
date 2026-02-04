import { expect, Locator, Page } from "playwright/test";

export class SearchPage {
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchResultMessage: Locator;
    readonly searchResultContent: Locator;

    constructor(private readonly page: Page) {
        this.searchInput = this.page.locator('#keyword');
        this.searchButton = this.page.locator('#search_button');
        this.searchResultMessage = this.page.locator('.contentpanel h4').nth(1).locator(' + *');
        this.searchResultContent = this.page.locator('.list-inline > div');
    }

    async openSearchPage(){
        await this.page.goto('/index.php?rt=product/search&category_id=0')
    }

    async searchPhrase(value:string) {
        await this.searchInput.fill(value);
        await this.searchButton.click();
    }

    async emptySearchResult() {
        expect(this.searchResultMessage).toContainText('There is no product that matches the search criteria.')
    }

    async searchResultExists() {
        console.log(this.searchResultContent.count())
        expect(await this.searchResultContent.count()).toBeGreaterThan(1);
    }
}