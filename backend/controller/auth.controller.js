import User from "../models/user.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import sendEmail from "../utils/sendEmail.js"


export const registerUser = async (req,res) => {
  const {name,email,password} = req.body
   
   try {
       if(!name || !email || !password){
     return  res.status(400).json({message:"all fields are required"})
   }

   const existingUser = await User.findOne({email})

   if(User){
    return res.status(400).json({message:"User already exist"})
   }

   const hassedPassword = await  bcrypt.hash(password,10)

   const user = User.create({
    name,
    email,
    password:hassedPassword
   })
   if(user){
   const otp = Math.flloor(10000 + Math.random() * 900000).tostring()

   const message = `welcome to NexCart, ${name}! Thank you for registering with us.we are exited to have you as part of our community .
   your otp for NexCart registration is: ${otp} `

   await sendEmail(email, 'welcome to   Shopnest - your otp for Registration',message)

   const token =jwt.sign(
    {userId:user._id,
      role:user.role
    },
    process.env.JWT_SECRET,
    {expireIn:"7d"})


   return res.status(201).json({
    _id: user._id,
    name:user.name,
    email:user.email,
    role:user.role,
    token
   });
  }
  else{
     res.status(400).json({message:"invalid user data"})
  }
   
   } catch (error) {
      res.status(500).json({message:"Server error"})
   }
  
}


export const login = async (req,res) => { 
  const {email,password} = req.body
  
  try {

  if(!email || !password){
    return res.status(400).json({message:"all fields are required"})
  }

  const existingUser = await User.findOne({email})

  const isMatch = await bcrypt.compare(password,existingUser.password)

  if(!existingUser || isMatch == false){
    return res.status(400).json({message:"incorrect email or password"})
  }

 const token = jwt.sign(
  {userId :existingUser._id,
    role:existingUser.role
  },
   process.env.JWT_SECRET,
  {expireIn:"7d"})

  return res.status(200).json({message:"login sucessfully",
    name:existingUser.name,
    email:existingUser.email,
    role:existingUser.role,
    token
  })


  } catch (error) {
    res.status(500).json({message:"server error"})
  }
  
 
  

}



export const getAllUser = async (req,res) => {
   try {
     const users = User.findOne({}).select("-password");
   res.status(200).json({users})
   } catch (error) {
    res.status(500).json({message:"server error"})
   }

}