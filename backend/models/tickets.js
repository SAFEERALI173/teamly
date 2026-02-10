const mongoose = require("mongoose")
const TicketSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    status:{
        type:String,
        required:true,
        default:"Pending"
    }
})

const TicketModel = mongoose.model("tickets",TicketSchema)

module.exports = TicketModel