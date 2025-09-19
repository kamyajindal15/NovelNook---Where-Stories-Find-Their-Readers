import express from "express";
const app = express();
import cors from 'cors';
import "dotenv/config";
import "./connection/connection.js"; 
import User from "./routes/user.js";
import Books from "./routes/book.js";
import Favourite from "./routes/favourite.js";
import Cart from "./routes/cart.js";
import Order from "./routes/order.js";
app.use(cors());
app.use(express.json());  
app.use("/api/v1", User); 
app.use("/api/v1", Books);
app.use("/api/v1", Favourite);
app.use("/api/v1", Cart);
app.use("/api/v1", Order);

app.listen(process.env.PORT, () => {
    console.log(`Server Started at Port ${process.env.PORT}`);
});
