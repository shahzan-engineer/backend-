import { v2 as cloudinary } from "cloudinary"
import fs, { unlinkSync } from "fs"



cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: CLOUDINDARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET  // Click 'View API Keys' above to copy your API secret
});


const uploadOnCloudinary = async (localFilePath) => {

    try {

        if(!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath) , {
            resource_type  = "auto"
        }

    
        console.log("File has  been uploaded successfully on cloudinary" , response.url)
    
        return response;
    
    } catch (error) {

        fs.unlinkSync(localFilePath) //it will remove the locally saves termporily files as the upload operation is failed

        return null;


    }

}

export default uploadOnCloudinary

