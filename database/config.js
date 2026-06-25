// getting-started.js
import mongoose from "mongoose";

connectDB().catch((err) => console.log(err));

async function connectDB() {
  try {
    // await mongoose.connect("mongodb://127.0.0.1:27017/matchcotas");
    await mongoose.connect(process.env.DB_CONNECT);
  } catch (error) {
    console.log(error);
  }
}

export default connectDB;
