import mongoose from "mongoose";
import "dotenv/config";
const connection = async() => {
    try {
        await mongoose.connect(`${process.env.URI}`);
        console.log("DB Connected");
    } catch (error) {
        console.log(error);
    }
};

connection();