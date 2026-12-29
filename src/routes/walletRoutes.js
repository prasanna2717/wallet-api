const express = require("express");
const { protect } = require("../middlewares/auth");
const { getWallet, deposit, withdraw } = require("../controllers/walletController");

const router = express.Router();
router.get("/", protect, getWallet);
router.post("/deposit", protect, deposit);
router.post("/withdraw", protect, withdraw);
module.exports = router;