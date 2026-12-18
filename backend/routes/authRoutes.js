import express from "express"
import { getAllUser, login, registerUser } from "../controller/auth.controller.js"
import protect from "../middleware/authMidleware.js"
import admin from "../middleware/authorization.midleware.js"

const authRouter = express.Router()

authRouter.post("/rigester",registerUser)
authRouter.post("/login",login)
authRouter.get("/allUser",protect,admin,getAllUser)


export default authRouter