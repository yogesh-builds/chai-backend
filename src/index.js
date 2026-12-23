// import mongoose from "mongoose";
// import {DB_NAME} from "./constants.js";
import dotenv from "dotenv";;
import connectDB from "./db/index.js";
import dns from "node:dns";
import {app} from "./app.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]); // Google and Cloudflare DNS

dotenv.config({
    path: './env'
})

connectDB()

.then(() => {
    app.on("error", (error) => {
        console.error("ERROR: ", error);
        throw error;
    })
    
    app.listen(process.env.PORT || 8000, () => {
        console.log(`server is running on port ${process.env.PORT}`);
    })
})

.catch((err) => {
    console.log("MONGO db connection failed !!!", err);
})


/* 
import express from "express";
const app = express();

(async() => {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/&{DB_NAME}`)
        app.on("error", (error) => {
            console.error("ERROR: ", error);
            throw error;
        })

        app.listen(process.env.PORT, () => {
            console.log(`Server is listening on port ${process.env.PORT}`);
        })
    } catch (error) {
        console.error("ERROR: ", error);
    throw error;
    }
})();
*/
