import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";

const connectDB = async() => {
    // try{
    //     await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
    // } catch (error) {
    //     console.log("MongoDB connection FAILED: ", error);
    //     process.exit(1);  //we can use throw error too; but process.exit(1) will terminate the process and exit with failure code 1
    // }
    try{
        const ConnectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
        console.log(`\n MongoDB connected!! DB HOST: ${ConnectionInstance.connection.host} \n`);
    } catch (error) {
        console.log("MongoDB connection FAILED: ", error);
        process.exit(1);  //we can use throw error too; but process.exit(1) will terminate the process and exit with failure code 1
    }
}

export default connectDB;