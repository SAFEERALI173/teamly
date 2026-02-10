const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
    userName:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    fullName:{
        type:String,
        required:true
    },
    userType:{
        type:String,
        enum:["user","admin","superadmin"],
        default:"user"
    }
})


const UserModel = mongoose.model("users",UserSchema)

module.exports = UserModel