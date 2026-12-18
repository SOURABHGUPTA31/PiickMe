
import mongoose, { connect } from "mongoose";

const connectDb = async (req,res) => {
   try {
      await mongoose.connect(process.env.MONGODB_URL);
      console.log("mongodb connected succesfully")
   } catch (error) {
       console.error("mongodb connection failed:" ,error.message)
       process.exit(1);
   }
};

export default connectDb