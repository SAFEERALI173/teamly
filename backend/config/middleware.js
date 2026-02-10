const jwt = require("jsonwebtoken")

const checkAuth = async (req,res,next) => {
    try {
        let token = req.headers.authorization
        // bearer 8das80d98a9sd89a7s9d7a98s7d9as7d987a
        token = token?.split(" ")[1]
        const user = await jwt.verify(token,"Authentication_Class_Created_Project")
        console.log(user)
        if(user){
            next()
        }else{
            res.status(401).json({
                message:"Unauthorized"
            })
        }
    } catch (error) {
        console.log(error)
    }
}

const checkAdmin = async (req,res,next) => {
    try {
        let token = req.headers.authorization
        // bearer 8das80d98a9sd89a7s9d7a98s7d9as7d987a
        token = token?.split(" ")[1]
        const user = await jwt.verify(token,"Authentication_Class_Created_Project")
        console.log(user)
        if(user._doc.userType === "admin"){
            next()
        }else{
            res.status(401).json({
                message:"Unauthorized"
            })
        }
    } catch (error) {
        console.log(error)
    }
}

module.exports = {checkAdmin,checkAuth}