const axios = require("axios");
const getSalesforceToken = require("./salesforceService");


const salesforceRequest = async (method, endpoint, data = null) => {

    const token = await getSalesforceToken();

    const response = await axios({
        method: method,
        url: `${token.instance_url}${endpoint}`,
        headers: {
            Authorization: `Bearer ${token.access_token}`,
            "Content-Type": "application/json"
        },
        data: data
    });

    return response.data;
};


module.exports = salesforceRequest;