import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  total_price: {
    type: Number,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  branch_id: {
    type: String,
    required: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

const TransactionModel =
  mongoose.models.Transaction ||
  mongoose.model("Transaction", TransactionSchema);

export default TransactionModel;
