const User = require("../models/User");
const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");

const getAllUsers = async (req, res) => {
  const wallets = await Wallet.find().populate("user", "name email role");
  const users = wallets.map(w => ({
    id: w.user._id,
    name: w.user.name,
    email: w.user.email,
    role: w.user.role,
    balance: w.balance
  }));
  res.status(200).json({ count: users.length, users });
};

const getAllTransactions = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;

  const [transactions, total] = await Promise.all([
    Transaction.find().populate("user", "name email").sort({ createdAt: -1 }).skip(skip).limit(limit),
    Transaction.countDocuments()
  ]);

  res.status(200).json({ page, limit, total, totalPages: Math.ceil(total / limit), transactions });
};

module.exports = { getAllUsers, getAllTransactions };