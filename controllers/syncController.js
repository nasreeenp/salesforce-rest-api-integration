const salesforceRequest = require("../services/salesforceApiService");
const Account = require("../models/Account");


exports.syncAccounts = async (req,res)=>{

    try{

        // Get accounts from Salesforce
        const data = await salesforceRequest(
            "GET",
            "/services/data/v62.0/query/?q=SELECT+Id,Name,Industry+FROM+Account"
        );


        const accounts = data.records;


        // Save into MongoDB
        for(const acc of accounts){

            await Account.findOneAndUpdate(
    {
        salesforceId: acc.Id
    },
    {
        salesforceId: acc.Id,
        name: acc.Name,
        industry: acc.Industry
    },
    {
        upsert: true,
        returnDocument: "after"
    }
);

        }


        res.status(200).json({
            success:true,
            message:"Accounts synced successfully",
            count:accounts.length
        });


    }
    catch(error){

        console.log(error.message);

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};