const { test, expect } = require("@playwright/test");
const { POM } = require("../utills/POM");
const testdata = require("../Testdata/Multipleuser.json");

// Check login and event availability for each user in the test data.
for (const data of testdata) {
    test(`EventHub login and event search - ${data.username}`, async ({ page }) => {
        const pages = new POM(page);

        // Log in and confirm the expected user reached the dashboard.
        await pages.loginPage.openLoginPage();
        await pages.loginPage.login(data.username, data.passwords);
        await pages.dashboardPage.verifyLoggedInUser(data.email);

        // Confirm the requested event appears in the dashboard event list.
        const eventHeadings = page.locator('div.p-4.flex h3');
        await expect(eventHeadings.first()).toBeVisible();
        const eventTitles = await eventHeadings.allTextContents();
        expect(eventTitles.map(title => title.trim())).toContain(data.Eventname);
    });
}