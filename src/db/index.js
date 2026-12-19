import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


const connectDB = async () => {
    try {

      const connectionInstances =  await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)

      console.log(`\n MongoDb is connected !  DB HOST :  ${connectionInstances.connection.host}`)
        
    } catch (error) {

        console.log("Mondogb has encountered an error" , error)

        process.exit(1) 
         // read about this for good knowledge
         //check for the innstances
        
    }
}

export  default connectDB
