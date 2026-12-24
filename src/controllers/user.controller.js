import asyncHandler from "../utils/asyncHandler.js"

const registerUser = asyncHandler(async(req,res) => {
    res.status(200).json({
        message : "API chal gyi oyeee"
    })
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
})



export {registerUser}