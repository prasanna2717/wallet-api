const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const User = require("../models/User")
const getWallet = async (req, res) => {
  const wallet = await Wallet.findOne({ user: req.user.id });
  if (!wallet) {
    return res.status(404).json({ message: "Wallet not found" });
  }
  res.status(200).json({ balance: wallet.balance, currency: wallet.currency });
};

const deposit = async (req, res) => {
  const amount = Number(req.body.amount);

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Amount must be greater than 0" });
  }
  if (amount > 100000) {
    return res.status(400).json({ message: "Max deposit is 100000 per transaction" });
  }

  const wallet = await Wallet.findOneAndUpdate(
    { user: req.user.id },
    { $inc: { balance: amount } },
    { new: true }
  );

  if (!wallet) {
    return res.status(404).json({ message: "Wallet not found" });
  }

  await Transaction.create({
    user: req.user.id,
    type: "deposit",
    amount,
    balanceAfter: wallet.balance
  });

  res.status(201).json({ message: "Deposit successful", balance: wallet.balance });
};
const withdraw = async (req, res) => {
  const amount = Number(req.body.amount);

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Amount must be greater than 0" });
  }

  const wallet = await Wallet.findOneAndUpdate(
    { user: req.user.id, balance: { $gte: amount } },
    { $inc: { balance: -amount } },
    { new: true }
  );

  if (!wallet) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  await Transaction.create({
    user: req.user.id,
    type: "withdraw",
    amount,
    balanceAfter: wallet.balance
  });

  res.status(200).json({ message: "Withdraw successful", balance: wallet.balance });
};
const transfer = async (req, res) => {
  const amount = Number(req.body.amount);
  const { toEmail } = req.body;

  if (!toEmail || !amount || amount <= 0) {
    return res.status(400).json({ message: "toEmail and a valid amount are required" });
  }

  const receiver = await User.findOne({ email: toEmail.toLowerCase() });
  if (!receiver) {
    return res.status(404).json({ message: "Receiver not found" });
  }
  if (receiver._id.toString() === req.user.id) {
    return res.status(400).json({ message: "Cannot transfer to yourself" });
  }

  // 1. Sender minus (withdraw maari)
  const senderWallet = await Wallet.findOneAndUpdate(
    { user: req.user.id, balance: { $gte: amount } },
    { $inc: { balance: -amount } },
    { new: true }
  );
  if (!senderWallet) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  // 2. Receiver plus (deposit maari)
  const receiverWallet = await Wallet.findOneAndUpdate(
    { user: receiver._id },
    { $inc: { balance: amount } },
    { new: true }
  );
  if (!receiverWallet) {
    // refund sender
    await Wallet.updateOne({ user: req.user.id }, { $inc: { balance: amount } });
    return res.status(500).json({ message: "Transfer failed, amount refunded" });
  }

  // 3. Two transaction records
  await Transaction.create([
    { user: req.user.id, type: "transfer_out", amount, balanceAfter: senderWallet.balance, note: `To ${receiver.email}` },
    { user: receiver._id, type: "transfer_in", amount, balanceAfter: receiverWallet.balance, note: `From sender ${req.user.id}` }
  ]);

  res.status(200).json({ message: "Transfer successful", balance: senderWallet.balance });
};
const getTransactions = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;

  const filter = { user: req.user.id };
  if (req.query.type) {
    filter.type = req.query.type;
  }

  const [transactions, total] = await Promise.all([
    Transaction.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Transaction.countDocuments(filter)
  ]);

  res.status(200).json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    transactions
  });
};

module.exports = { getWallet, deposit, withdraw, transfer, getTransactions };
