const { Loginpage } = require("../utills/Loginpage")
const { DashboardPage } = require("../utills/dashboardpage")
const { EventBookingPage } = require("../utills/Eventbooking")
class POM {
    constructor(page) {
        this.page=page;
        this.Logins = new Loginpage(page)
        this.dashboard = new DashboardPage(page)
        this.eventBooking = new EventBookingPage(page)
    }

    get loginPage()
    {
        return this.Logins;
    }

    get dashboardPage()
    {
        return this.dashboard;
    }

    get bookingPage()
    {
        return this.eventBooking;
    }
}

module.exports={POM}