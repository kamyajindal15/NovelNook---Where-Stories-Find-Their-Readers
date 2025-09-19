import express from "express";
const router = express.Router();
import "dotenv/config";
import authenticationToken from "./userAuth.js";
import User from "../models/user.js"; 
import Book from "../models/book.js"; 
import Order from "../models/order.js";
import book from "../models/book.js";


// Place Order
router.post("/place-order", authenticationToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const { order } = req.body;
        for(const orderData of order) {
            const newOrder = new Order({ user: id, book: orderData._id });
            const orderDataFromDB = await newOrder.save();
            await User.findByIdAndUpdate(id, {
               $push: { orders: orderDataFromDB._id }, 
            });
            await User.findByIdAndUpdate(id, {
                $pull: { cart: orderData._id}
            });
        }
        return res.json({
            status: "Success",
            message: "Order Placed Successfully",
        });
    } catch (error) {
        console.error("Place Order error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
// Get Order History of User
router.get("/get-order-history", authenticationToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const userData = await User.findById(id).populate({
            path: "orders",
            populate: {path: "book"},
        });
        const orderData = userData.orders.reverse();
        return res.json({
            status: "Success",
            data: orderData,
        });
    } catch (error) {
        console.error("Order History of User error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

// Get All Orders
router.get("/get-all-orders", authenticationToken, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("book")  
            .populate("user") 
            .sort({ createdAt: -1 });

        return res.json({
            status: "Success",
            data: orders,
        });
    } catch (error) {
        console.error("Error fetching all orders: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});


// Update Order Status
router.put("/update-status/:id", authenticationToken, async (req, res) => {
    try {
        const { id } = req.params;
        await Order.findByIdAndUpdate(id, { status: req.body.status });
        return res.json({
            status: "Success",
            message: "Status Updated Successfully",
        });
    } catch (error) {
        console.error("Order History of User error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
export default router;