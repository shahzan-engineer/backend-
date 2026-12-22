import mongoose, { Schema } from "mongoose"
import jwt from "jsonwebtoken";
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



export const User = mongoose.model("User", userSchema)