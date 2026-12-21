import connectDatabase from "./db/index.js";
import dotenv from "dotenv"
import app from "./app.js";


dotenv.config({
    path:'./.env'
})

connectDatabase()
.then(()=>{

    app.listen(process.env.PORT || 8000 , ()=>{
        
        console.log(`Server is running on port ${process.env.PORT}`)
    })

})
.catch((error)=>{

    console.log("MONGO DB connection facing connection error" , error)

})

































// require ('dotenv').config({path : './env'}) // problems in consistency
// import "dotenv/config";
// import dotenv from "dotenv"
// dotenv.config({
//     path:'./.env'
// })

// import connectDB from "./db/index.js";

// connectDB();


// import mongoose from "mongoose"
// import { DB_NAME } from "./constants";
// import express from "express"
 

// ;(  async ()=> {

//   await  mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)

//     try {
        
//     } catch (error) {
        
//         console.log("Mongodb has encounterd an error : " , error)
        
//     }


    

// })()

























// ( async ()=> {

//     try {
        
//        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
  
  
//     } catch (error) {
        
//         console.log("error", error.message)
//     }

// })()
