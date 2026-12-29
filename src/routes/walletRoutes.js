const express = require("express");
const { protect } = require("../middlewares/auth");
const { getWallet } = require("../controllers/walletController");

const router = express.Router();
router.get("/", protect, getWallet);

module.exports = router;