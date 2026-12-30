const { expect } = require("@playwright/test");

class dashboardpage {

    constructor(page) {
        this.page = page;
        this.loginaccountname = page.locator('span#user-email-display');
        this.logoutbutton = page.getByRole('button', { name: 'Logout', exact: true });
        this.events = page.locator('div.p-4.flex')

    }

    async userverification(email) {
        await expect(this.loginaccountname).toHaveText(email,{ignoreCase:true});
        await expect(this.logoutbutton).toBeVisible()
        await this.page.waitForLoadState('load');

    }

    async Eventsearch(Eventname) {
        const eventload = await this.events.locator('h3').first();
        await expect(eventload).toBeVisible();
        const eventcount = await this.events.count();
        let Eventfound = false;
        for (let i = 0; i < eventcount; i++) {
            const eventnames = await this.events.nth(i).locator('h3').first().textContent();
            let event = this.events.nth(i);
            if (eventnames.trim() === Eventname) {
                await event.locator(".flex.items-center").getByRole('link', { name: 'Book Now' }).click();
                Eventfound = true;
                console.log("Event Found:", Eventname);
                break;
            }

        }
        expect(Eventfound).toBeTruthy();


    }
    async logout() {
        await this.logoutbutton.click();
    }

}

module.exports = { dashboardpage }