const express = require("express")
const {gethealth} = require("../controllers/healthController")
const router = express.Router()
router.get("/",gethealth);
module.exports = router