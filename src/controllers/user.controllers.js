import { asyncHandler } from "../utils/asyncHandler.js"
import { apiResponse } from "../utils/apiResponse.js"
import { apiError } from "../utils/apiError.js"
import { User } from "../models/user.models.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"

const registerUser = asyncHandler(async (req, res) => {

    //steps to how to make the user registered
    //check for the validation
    //check if the user is existed
    //check for the avatar , coverImage 
    //upload them on cloudinary 
    // store to data base 
    //check for the user creation
    // return the response 
    //aware the user that the user has been created

    const { username, fullname, email, password } = req.body

    if ([username, fullname, email, password].some((field) => (field?.trim() === ""))) {

        throw new apiError(400, "All fields are Required")
    }

    // Make sure jis function ke andar ye likha hai wo 'async' ho// Make sure jis function ke andar ye likha hai wo 'async' ho
    const existedUser = await User.findOne({
        $or: [{ username }, { email }]
    });

    if (existedUser) {
        throw new ApiError(409, "You already have an account");
    }




    const avatarLocalPath = req.files?.avatar[0]?.path //ise check krna hai 
    const coverImageLocalPath = req.files?.avatar[0].path


    if (!avatarLocalPath) {

        throw new apiError(400, "Avatar is required")

    }


    const avatar = await uploadOnCloudinary(avatarLocalPath)
    const coverImage = await uploadOnCloudinary(coverImageLocalPath)


    if (!avatar) {

        throw new apiError(400, "Avatar is required")
    }

    const user = await User.create({
        fullname,
        avatar: avatar.url,
        coverImage: coverImage.url || "",
        password,
        username: username.toLowerCase(),
        email
    })


    const createdUser = await User.findById(user._id).select(

        "-password -refreshToken"
    )

    if (!createdUser) {

        throw new apiError(500, "Error while registering the user")
    }


    return res.status(201).json(

        new apiResponse(200, createdUser, "User has been registered successfully")
    )

})


export default registerUser