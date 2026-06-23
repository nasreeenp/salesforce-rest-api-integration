const salesforceRequest = require("../services/salesforceApiService");


// GET ALL ACCOUNTS
exports.getAccounts = async (req,res)=>{

    try{

        const data = await salesforceRequest(
            "GET",
            "/services/data/v62.0/query/?q=SELECT+Id,Name,Industry+FROM+Account"
        );


        res.json(data.records);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
// Create Account in Salesforce

exports.createAccount = async (req, res) => {
  

    try {
      console.log("Request Body:", req.body);

        const { Name, Industry } = req.body;


        const result = await salesforceRequest(
            "POST",
            "/services/data/v62.0/sobjects/Account",
            {
                Name,
                Industry
            }
        );


        res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: result
        });


    } catch (error) {

        console.log(error.response?.data || error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
exports.updateAccount = async (req, res) => {

    try {

        const accountId = req.params.id;

        const result = await salesforceRequest(
            "PATCH",
            `/services/data/v62.0/sobjects/Account/${accountId}`,
            req.body
        );


        res.status(200).json({
            success: true,
            message: "Account updated successfully",
            data: result
        });


    } catch(error) {

        console.log(error.response?.data || error.message);

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};
exports.deleteAccount = async (req, res) => {

    try {

        const accountId = req.params.id;

        await salesforceRequest(
            "DELETE",
            `/services/data/v62.0/sobjects/Account/${accountId}`
        );


        res.status(200).json({
            success: true,
            message: "Account deleted successfully"
        });


    } catch(error) {

        console.log(error.response?.data || error.message);

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};