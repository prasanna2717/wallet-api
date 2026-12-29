const express = require("express");
const { protect } = require("../middlewares/auth");
const { getWallet, deposit, withdraw,transfer,getTransactions } = require("../controllers/walletController");

const router = express.Router();
router.get("/", protect, getWallet);
router.post("/deposit", protect, deposit);
router.post("/withdraw", protect, withdraw);
router.post("/transfer", protect, transfer)
router.get("/transactions", protect, getTransactions);
module.exports = router;