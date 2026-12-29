const Wallet = require("../models/Wallet");

const getWallet = async (req, res) => {
  const wallet = await Wallet.findOne({ user: req.user.id });
  if (!wallet) {
    return res.status(404).json({ message: "Wallet not found" });
  }
  res.status(200).json({ balance: wallet.balance, currency: wallet.currency });
};

module.exports = { getWallet };