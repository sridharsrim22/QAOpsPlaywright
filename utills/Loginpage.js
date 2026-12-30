class Loginpage {
    constructor(page) {
        this.page = page;
        this.username = page.getByPlaceholder('you@email.com');
        this.passwords = page.getByPlaceholder('••••••')
        this.loginbutton = page.getByRole('button', { name: 'Sign In', exact: true })

    }

    async launchurl() {
        await this.page.goto('https://eventhub.rahulshettyacademy.com/login');

    }

    async getloginpage(username, passwords) {

        await this.username.fill(username);
        await this.passwords.fill(passwords);
        await this.loginbutton.click();
        await this.page.waitForLoadState('load');

    }
}

module.exports = { Loginpage }