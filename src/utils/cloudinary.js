import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINDARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary = async (localfilePath) => {

    try {

        if (!localfilePath) return "couldnt find the path"

        const response = await cloudinary.uploader.upload

            (localfilePath, {

                resource_type: "auto",


            })

        console.log("file has been uploded on cloudinary")

        console.log(response.url)
        
        return response ;

    } catch (error) {

        fs.unlinkSync(localfilePath)

    }
}


export default uploadOnCloudinary;