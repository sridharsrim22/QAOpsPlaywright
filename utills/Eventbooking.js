const { expect } = require("@playwright/test")
class EventBookingPage {
    constructor(page) {
        this.page = page;
        this.bookigasserts = page.getByRole('heading', { name: 'Book Tickets', exact: true });
        this.ticketprice = page.locator('p').filter({ hasText: '$' });
        this.bookingname = page.getByPlaceholder('Your full name')
        this.email = page.getByPlaceholder('you@email.com')
        this.phonenumber = page.getByPlaceholder('+91 98765 43210')
        this.bookingconfirmationbutton = page.getByRole('button', { name: 'Confirm Booking', exact: true })
        this.ticketadd = page.getByRole('button', { name: '+', exact: true });
    }

    async bookTickets(fullName, email, mobileNumber) {
        await expect(this.bookigasserts).toBeVisible();
        const price = await this.ticketprice.innerText();
        console.log(price);
        let totalheadcount;
        for (let i = 1; i < 5; i++) {
            await this.ticketadd.click();
            totalheadcount = i + 1;

        }
        console.log("Total Head count:" + totalheadcount);
        await this.bookingname.fill(fullName);
        await this.email.fill(email);
        await this.phonenumber.fill(mobileNumber);
        await this.bookingconfirmationbutton.click();


    }
}

module.exports = { EventBookingPage }




