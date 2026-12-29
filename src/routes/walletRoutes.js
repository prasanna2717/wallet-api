const express = require("express");
const { protect } = require("../middlewares/auth");
const { getWallet, deposit } = require("../controllers/walletController");

const router = express.Router();
router.get("/", protect, getWallet);
router.post("/deposit", protect, deposit);
module.exports = router;