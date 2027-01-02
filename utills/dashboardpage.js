const { expect } = require("@playwright/test");

class DashboardPage {

    constructor(page) {
        this.page = page;
        this.loginaccountname = page.locator('span#user-email-display');
        this.logoutbutton = page.getByRole('button', { name: 'Logout', exact: true });
        this.events = page.locator('div.p-4.flex')

    }

    async verifyLoggedInUser(email) {
        await expect(this.loginaccountname).toHaveText(email,{ignoreCase:true});
        await expect(this.logoutbutton).toBeVisible()
        await this.page.waitForLoadState('load');

    }

    async searchAndOpenEvent(eventName) {
        const eventload = await this.events.locator('h3').first();
        await expect(eventload).toBeVisible();
        const eventcount = await this.events.count();
        let eventFound = false;
        for (let i = 0; i < eventcount; i++) {
            const eventnames = await this.events.nth(i).locator('h3').first().textContent();
            let event = this.events.nth(i);
            if (eventnames.trim() === eventName) {
                await event.locator(".flex.items-center").getByRole('link', { name: 'Book Now' }).click();
                eventFound = true;
                console.log("Event Found:", eventName);
                break;
            }

        }
        expect(eventFound).toBeTruthy();


    }
    async logout() {
        await this.logoutbutton.click();
    }

}

module.exports = { DashboardPage }