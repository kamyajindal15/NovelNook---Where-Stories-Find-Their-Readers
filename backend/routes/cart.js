import express from "express";
const router = express.Router();
import User from "../models/user.js"; 
import "dotenv/config";
import authenticationToken from "./userAuth.js";


//Add Book to Cart
router.put("/add-to-cart", authenticationToken, async(req, res) => {
    try {
        const { bookid, id } = req.headers;
        const userData = await User.findById(id);
        const isBookInCart = userData.cart.includes(bookid);
        if(isBookInCart){
            return res.status(200).json({ message: "Book is already in cart" });
        }
        await User.findByIdAndUpdate(id, { $push: { cart: bookid }});
        return res.status(200).json({ message: "Book added to cart" });
    } catch (error) {
        console.error("Add Book to Cart error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});


// Remove book from Cart

router.put("/remove-from-cart/:bookid", authenticationToken, async(req, res) => {
    try {
        const { bookid } = req.params;
        const { id } = req.headers;
        await User.findByIdAndUpdate(id, {
            $pull: { cart: bookid },
        });
        return res.json({
            status: "Success",
            message: "Book removed from cart",
        });
    } catch (error) {
        console.error("Remove Book from Cart error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

//Get Cart
router.get("/get-user-cart", authenticationToken, async(req, res) => {
    try {
        const {id} = req.headers;
        const userData = await User.findById(id).populate("cart");
        const cart = userData.cart.reverse();
        return res.json({
            status: "Success",
            data: cart,
        });
    } catch (error) {
        console.error("Get Cart error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
export default router;