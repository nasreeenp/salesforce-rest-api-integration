const express = require("express");
const router = express.Router();

const getSalesforceToken = require("../services/salesforceService");


router.get("/test-salesforce", async (req,res)=>{

    try {

        const token = await getSalesforceToken();

        res.json({
            success:true,
            message:"Salesforce connected",
            accessToken: token.access_token,
            instanceUrl: token.instance_url
        });


    } catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

});


module.exports = router;