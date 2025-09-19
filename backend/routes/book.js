import express from "express";
const router = express.Router();
import User from "../models/user.js"; 
import mongoose from "mongoose";
import "dotenv/config";
import Book from "../models/book.js";
import authenticationToken from "./userAuth.js";


// Add Book --admin
router.post("/add-book", authenticationToken, async(req, res) => {
    try {
        const {id} = req.headers;
        const user = await User.findById(id);
        if(user.role !== "admin"){
            return res.status(400).json({ message: "You are not authorized to perform admin work" })
        }
        const book = new Book({
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            description: req.body.description,
            language: req.body.language,
        });
        await book.save();
        res.status(200).json({ message: "Book Added Successfully" });
    } catch (error) {
        console.error("Add a Book error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

//Update Book
router.put("/update-book", authenticationToken, async(req, res) => {
    try {
        const {bookid} = req.headers;
        await Book.findByIdAndUpdate(bookid, {
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            description: req.body.description,
            language: req.body.language,
        });
        res.status(200).json({ message: "Book Updated Successfully" });
    } catch (error) {
        console.error("Update a Book error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

//Delete Book

router.delete("/delete-book", authenticationToken, async(req, res) => {
    try {
        const {bookid} = req.headers;
        await Book.findByIdAndDelete(bookid);
        res.status(200).json({ message: "Book Deleted Successfully" });
    } catch (error) {
        console.error("Delete a Book error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

// Get All Books
router.get("/get-all-books", async(req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        return res.json({ 
            status: "Success",
            data: books,
        });
    } catch (error) {
        console.error("Get All Books error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

//Get Recently Added Books(4)

router.get("/get-recent-books", async(req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 }).limit(4);
        return res.json({ 
            status: "Success",
            data: books,
        });
    } catch (error) {
        console.error("Get Recent Books error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});


// Get Book by ID
router.get("/get-book-by-id/:id", async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            console.error("Invalid ObjectId:", id);
            return res.status(400).json({ error: "Invalid book ID" });
        }

        const book = await Book.findById(id);
        if (!book) {
            console.error("Book Not Found for ID:", id);
            return res.status(404).json({ error: "Book not found" });
        }

        return res.json({ 
            status: "Success",
            data: book,
        });
    } catch (error) {
        console.error("Get a Book error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

export default router;