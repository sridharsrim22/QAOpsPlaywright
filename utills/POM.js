const { Loginpage } = require("../utills/Loginpage")
const { dashboardpage } = require("../utills/dashboardpage")
const { Eventbooking } = require("../utills/Eventbooking")
class POM {
    constructor(page) {
        this.page=page;
        this.Logins = new Loginpage(page)
        this.dashboard = new dashboardpage(page)
        this.Eventbook = new Eventbooking(page)
    }

    get getlogin()
    {
        return this.Logins;
    }

    get getdash()
    {
        return this.dashboard;
    }

    get getbook()
    {
        return this.Eventbook;
    }
}

module.exports={POM}