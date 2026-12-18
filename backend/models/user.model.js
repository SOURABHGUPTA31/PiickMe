import mongoose, { model } from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
      type:String,
      unique:true,
      required:true
    },
    password:{
       type:String,
       required:true
    },
    role:{
      type:String,
      enum : ["admin","user"],
      default:user
    },
    verified:{
      type:Boolean,
      deafault:false
    }


},{timestamps:true})

const User = mongoose.model("User",userSchema)

export default User