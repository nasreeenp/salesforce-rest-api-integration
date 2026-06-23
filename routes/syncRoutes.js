const express = require("express");

const router = express.Router();

const {
    syncAccounts
} = require("../controllers/syncController");


router.post("/accounts", syncAccounts);


module.exports = router;