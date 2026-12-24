import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
//in the above import we gave import name "registerUser" because we wanted and we could give something else too.. so when we want to give custom import name then we need to export them using "default"
//also we have imported in curly braces so in the file it is coming from it should be exported "not" using default.
import {upload} from "../middlewares/multer.middleware.js";


const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser
)



export default router