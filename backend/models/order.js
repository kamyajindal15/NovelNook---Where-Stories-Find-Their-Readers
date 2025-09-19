import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "books", 
      required: true,
    },
    status: {
      type: String,
      default: "Order Placed",
      enum: ["Order Placed", "Out For Delivery", "Delivered", "Canceled"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("order", orderSchema); 
