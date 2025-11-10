var express = require('express');
var router = express.Router();
const OrszagController = require("../controller/Orszag_controller")


router.get("/", OrszagController.getAll)

module.exports = router;