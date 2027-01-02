const { test, expect } = require("@playwright/test")
const { POM } = require("../utills/POM")
const testdata = require("../Testdata/Multipleuser.json")
for (const data of testdata) {
    test(`Eventest -${data.username}`, async ({ browser }) => {
        const context = await browser.newContext();
        try{
        const page = await context.newPage();
        const POMCall = new POM(page);
        await POMCall.loginPage.openLoginPage();
        await POMCall.loginPage.login(data.username, data.passwords);
        await POMCall.dashboardPage.verifyLoggedInUser(data.email);
        await POMCall.dashboardPage.searchAndOpenEvent(data.Eventname);
        await POMCall.bookingPage.bookTickets(data.Name, data.email, data.Mobilenumber);
        }
        finally
        {
            await context.close();//New Event close the browser context after each test to ensure isolation and prevent resource leaks.
        }

    })
}