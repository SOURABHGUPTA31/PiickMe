import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/connectDb.js"
import authRouter from "./routes/authRoutes.js"
import productRoutes from "./routes/productRoutes.js"
dotenv.config()

connectDb();

const app = express()
app.use(cors())
app.use(express.json());

app.use("/api/auth",authRouter)
app.use("/api/products",productRoutes)





const port = process.env.Port || 5000

app.get("/",(req,res) => {
    res.send("shpnest Backend is working ")
})

app.listen(port,() => {
    console.log(`server is runing on port ${port}`)
})