import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;
    abstract get url(): string;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(): Promise<void> {
        await this.page.goto(this.url);
    }

    // Common elements across all pages
    get signIn(): Locator {
        return this.page.getByTestId('nav-sign-in');
    }

    get accountMenu(): Locator {
        return this.page.getByTestId('nav-menu');
    }
}