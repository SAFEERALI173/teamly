const express = require("express")
const connectDB = require("./config/db")
const AuthRoute = require("./routers/auth/auth")
const TicketRoute = require("./routers/tickets/tickets")

const App = express()
App.use(express.json())


App.get("/",(req,res)=>{
    res.send("Welcome")
})

App.use("/auth",AuthRoute)
App.use("/tickets",TicketRoute)


connectDB().then(()=>{
    App.listen(5000,()=>{
        console.log("Server Started")
    })
}).catch((err)=>{
    console.log(err)
})