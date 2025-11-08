import express from 'express';
import connectDB from '../config/db.js';
import authRoutes from "../routes/auth.routes.js"
import booksRoutes from "../routes/book.route.js"
import orderRoutes from "../routes/order.route.js"
import aiRoutes from "../routes/ai.routes.js";
const app=express();


app.use(express.json());

connectDB();
app.use("/api/auth",authRoutes)
app.use("/api/order", orderRoutes)
app.use("/api/books",booksRoutes)
app.use("/api/ai",aiRoutes)

const PORT=3000;

app.get("/",(req,res)=>{
    res.send("Book store API is running");
});





app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`);
});