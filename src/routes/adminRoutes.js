const express = require("express");
const { protect, authorize } = require("../middlewares/auth");
const { getAllUsers, getAllTransactions } = require("../controllers/adminController");

const router = express.Router();
router.use(protect, authorize("admin"));   // keela ulla ellaa routes ku apply

router.get("/users", getAllUsers);
router.get("/transactions", getAllTransactions);

module.exports = router;