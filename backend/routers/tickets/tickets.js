const express = require("express")
const TicketModel = require("../../models/tickets")
const {checkAuth,checkAdmin} = require("../../config/middleware")

const route = express.Router()

route.get("/",checkAuth,async (req,res)=>{
    try {
        const result = await TicketModel.find({})
        res.json({
            data:result
        })
    } catch (error) {
    res.status(400).json({
        message:"Internal Server Error",
        error: error
    })        
    }
})

route.post("/",checkAdmin,(req,res)=>{

})

module.exports = route