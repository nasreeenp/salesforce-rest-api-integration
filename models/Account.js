const mongoose = require("mongoose");


const accountSchema = new mongoose.Schema({

    salesforceId:{
        type:String,
        required:true,
        unique:true
    },

    name:{
        type:String,
        required:true
    },

    industry:String

},{
    timestamps:true
});


module.exports = mongoose.model(
    "Account",
    accountSchema
);