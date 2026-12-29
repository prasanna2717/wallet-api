const express = require("express");
const { protect } = require("../middlewares/auth");
const { getWallet, deposit, withdraw,transfer } = require("../controllers/walletController");

const router = express.Router();
router.get("/", protect, getWallet);
router.post("/deposit", protect, deposit);
router.post("/withdraw", protect, withdraw);
router.post("/transfer", protect, transfer)
module.exports = router;