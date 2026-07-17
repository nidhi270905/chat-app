import mongoose from "mongoose";

export const connectDB = async () => {
  try { 

    mongoose.connection.on("connected", () => {
        console.log("DATABASE CONNECTED");
        console.log("MONGO URL:", process.env.MONGO_URL);
    });

    await mongoose.connect(process.env.MONGO_URL);
    
}
  catch (error) {
      console.error("Error connecting to MongoDB:", error);
       // Exit the process with an error code
    }
  };

  export default connectDB; 


  