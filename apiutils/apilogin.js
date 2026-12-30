class apilogin{
    constructor(apiContext,loginpayload)
    {
        this.apiContext=apiContext;
        this.loginpayload=loginpayload;

    }

    async getapialogin()
    {
        const apiloginresponse = await this.apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
        headers: {
            'content-type': "application/json",
        },
        data:this.loginpayload,
    })

    const jsonresponse = await apiloginresponse.json();
    const token = jsonresponse.token;
    return token;
    }
}

module.exports={apilogin}