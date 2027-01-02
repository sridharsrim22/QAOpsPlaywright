const { test, expect } = require("@playwright/test")
const { POM } = require("../utills/POM")
const testdata = require("../Testdata/Multipleuser.json")
for (const data of testdata) {
    test(`Eventest -${data.username}`, async ({ browser }) => {
        const context = await browser.newContext();
        try{
        const page = await context.newPage();
        const POMCall = new POM(page);
        await POMCall.getlogin.launchurl();
        await POMCall.getlogin.getloginpage(data.username, data.passwords);
        await POMCall.getdash.userverification(data.email);
        await POMCall.getdash.Eventsearch(data.Eventname);
        await POMCall.getbook.getbooking(data.Name, data.email, data.Mobilenumber);
        }
        finally
        {
            await context.close();//Close the context after the test is completed to free up resources
        }

    })
}