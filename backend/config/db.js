const mongoose = require("mongoose")

const connectDB = ()=>{
    return new Promise((resolve,reject)=>{
        mongoose.connect("mongodb+srv://safeerali123:safeerali123@cluster0.0se1gdi.mongodb.net/").then(()=>{
            resolve()
        }).catch((err)=>{
            reject(err)
        })
    })
}

module.exports = connectDB