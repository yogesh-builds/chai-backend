import asyncHandler from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import {User} from "../models/user.model.js";
import {uploaderOnCloudinary} from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async(req,res) => {
    // res.status(200).json({
    //     message : "API chal gyi oyeee"
    // })
    // collekt the user details
    // validate the given details
    // check if user already exist
    // check for image and avatar and save them in cloudinary
    // create user object and send it to db 
    // remove password and refresh token field from response
    // check for user creation
    // return res




    const {fullname, email, userName, password} = req.body
    console.log("email:", email, "username:", userName);

    //now we are going to check if user has given empty input for any field
    if(
        [fullname, email, userName, password].some((field) => 
        field?.trim() === "")
    ){
        throw new ApiError(400, "All fields are  required")
    }

    // now we will check if user already exists
    const userAlreadyExist = await User.findOne({
        $or : [{email, userName}]
    })

    if (userAlreadyExist) {
        throw new ApiError(409, "User with email or username already exist")
    }

    // now we'll check the image and avatar
    const AvatarLocalPath = req.files?.avatar?.[0]?.path;    //this .files access is exclusively given by multer whereas all other methods like .body etc. is provided by express
    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;   //change: ".?" is addes after coverImage

    if (!AvatarLocalPath) {
        throw new ApiError(401, "Avatar is mandatory")
    }

    const avatar = await uploaderOnCloudinary(AvatarLocalPath)
    const converImage = await uploaderOnCloudinary(coverImageLocalPath)

    if (!avatar) {
        throw new ApiError(401, "Avatar is mandatory")
    }

    // now we'll create an object for the user and make a db entry for it

    const user = await User.create({
        fullname,
        avatar: avatar.url,
        coverImage: converImage?.url,
        userName: userName.toLowerCase(),
        email,
        password
    })

    //check if the user object is successfully stores in db
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"         //this is to not save password and refreshToken in db
    )

    if (!createdUser) {
        throw new ApiError(501, "Something went wrong while registering the user")
    }

    // now send back the response
    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered Successfully")
    )

})



export {registerUser}