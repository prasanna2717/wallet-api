const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    type: {
      type: String,
      enum: ["deposit", "withdraw", "transfer_in", "transfer_out"],
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: [1, "Amount must be at least 1"]
    },
    balanceAfter: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["success", "failed"],
      default: "success"
    },
    note: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);