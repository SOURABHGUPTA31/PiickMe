import jwt, { decode } from "jsonwebtoken"
import User from "../models/user.model"

const  protect = async (req,res,next) => {
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).json({message:"Access denied"})
    }

    const token = authHeader.split(" ")[1]
     
    try {
        const decoded = jwt.verify(
            token,
            process.env.JET_SECRET
        )
       
        const user = await User.findById(decoded.userId)

        if(!user){
            return res.status(401).json({message:"user was not found"})
        }

        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).jsom({message:"Token is invalid or expired"})
    }

}

export default protect