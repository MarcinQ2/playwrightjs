import { setWorldConstructor } from "@cucumber/cucumber";
import { Browser, chromium, Page } from "playwright/test";


export class CustomWorld {
    browser!: Browser;
    page!: Page;

    private readonly cache = new Map<Function, unknown>

    async init() {
        this.browser = await chromium.launch({headless: false});
        this.page = await this.browser.newPage();
    }

    get<T>(PO: new (page: Page) => T): T
    {
        if (!this.cache.has(PO)) {
            this.cache.set(PO, new PO(this.page));
        }
        return this.cache.get(PO) as T;
    }

    async close() {
        await this.browser.close()
    }
}

setWorldConstructor(CustomWorld)