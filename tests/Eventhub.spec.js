const { test, expect } = require("@playwright/test")
const { POM } = require("../utills/POM")
const testdata = require("../Testdata/Multipleuser.json")

// Run the same EventHub booking flow for each user in the test data.
for (const data of testdata) {
    test(`Eventest -${data.username}`, async ({ browser }) => {
        // Give each test its own browser context to keep user sessions isolated.
        const context = await browser.newContext();
        try{
        const page = await context.newPage();
        const POMCall = new POM(page);

        // Sign in, verify the account, select the event, and complete its booking.
        await POMCall.loginPage.openLoginPage();
        await POMCall.loginPage.login(data.username, data.passwords);
        await POMCall.dashboardPage.verifyLoggedInUser(data.email);
        await POMCall.dashboardPage.searchAndOpenEvent(data.Eventname);
        await POMCall.bookingPage.bookTickets(data.Name, data.email, data.Mobilenumber);
        }
        finally
        {
            // Always close the context, even if an earlier test step fails.
            await context.close();
        }

    })
}