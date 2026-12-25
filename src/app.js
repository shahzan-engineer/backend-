import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"


const app = express()
app.use(cors({

    origin: process.env.CORS_ORIGIN,
    credentials: true

})); // ise padhna hai ache se hume ki yahi kyu krte hai cors ko app me aur app.use kyu krte hai 

app.use(express.json({ limit: "16kb" }))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))
app.use(cookieParser())
export default app; 



import userRouter from "./routes/user.routes.js";

app.use("/api/v1/users" , userRouter)
