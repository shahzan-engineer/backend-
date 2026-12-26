import mongoose, { Schema } from "mongoose"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
const userSchema = new Schema({


    watchHistory: {

        type: Schema.Types.ObjectId,
        ref: "Video"

    },


    username: {
        type: String,
        required: true,
        lowercase: true,
        index: true,
        trim: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true

    },

    fullname: {
        type: String,
        required: true,
        trim: true,
        index: true,


    },

    avatar: {

        type: String,
        required: true,


    },

    password: {

        type: String,
        required: [true, "Password is required"]

        //isme padho ki chote bada special charaters kaise lete hai

    },
    coverImage: {

        type: String
    }

    ,

    refreshtoken: {

        type: String
    },




}, {
    timestamps: true
})


userSchema.pre("save", function (next) {
    
    if (!this.isModified("password")) return next()

    this.password = bcrypt.hash(this.password, 10)
    next()


})


userSchema.methods.isPasswordCorrect = async function(password){

  return   await  bcrypt.compare(password , this.password)

}
userSchema.methods.generateAccessToken  =  function(){
 
    return jwt.sign({

        _id  : this._id  ,
        email : this.emmail , 
        userName : this.username ,
        fullName : this.fullname ,



    },

    process.env.ACCESS_TOKEN_SECRET , {
      
        expiresIn : process.env.ACCESS_TOKEN_EXPIRY
    }
)

   
}
userSchema.methods.generateRefreshToken  = async function(){
    
    return jwt.sign({

        _id  : this._id  ,
       
    },

    process.env.REFRESH_TOKEN_SECRET , {
      
        expiresIn : process.env.REFRESH_TOKEN_EXPIRY
    }
)
}

 const User = mongoose.model("User", userSchema)

 export {User}