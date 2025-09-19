import express from "express";
const router = express.Router();
import User from "../models/user.js"; 
import "dotenv/config";
import authenticationToken from "./userAuth.js";


//Add Book to Favourites
router.put("/add-book-to-favourite", authenticationToken, async(req, res) => {
    try {
        const { bookid, id } = req.headers;
        const userData = await User.findById(id);
        const isBookfavourite = userData.favourites.includes(bookid);
        if(isBookfavourite){
            return res.status(200).json({ message: "Book is already in favourites" });
        }
        await User.findByIdAndUpdate(id, { $push: { favourites: bookid }});
        return res.status(200).json({ message: "Book added to favourites" });
    } catch (error) {
        console.error("Add Book to Favourites error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});


// Remove book from Favourites

router.put("/remove-book-from-favourite", authenticationToken, async(req, res) => {
    try {
        const { bookid, id } = req.headers;
        const userData = await User.findById(id);
        const isBookfavourite = userData.favourites.includes(bookid);
        if(isBookfavourite){
            await User.findByIdAndUpdate(id, { $pull: { favourites: bookid }});
        }
        
        return res.status(200).json({ message: "Book removed from favourites" });
    } catch (error) {
        console.error("Remove Book from Favourites error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

//Get All Favourite Books
router.get("/get-favourite-books", authenticationToken, async(req, res) => {
    try {
        const {id} = req.headers;
        const userData = await User.findById(id).populate("favourites");
        const favouriteBooks = userData.favourites;
        return res.json({
            status: "Success",
            data: favouriteBooks,
        });
    } catch (error) {
        console.error("Get All Favourite Books error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
export default router;