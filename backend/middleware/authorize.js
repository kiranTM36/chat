const jwt = require('jsonwebtoken')

const authorize = (req , res) => {
    const token = req.cookies('chatToken')
    // const {token} = req.body

    if(!token){
        return res.status(400).json({
            message : "Please Login First",
            success : false
        })
    }

    const decode = jwt.verify(token , process.env.ENCRYPT)

    req.user = decode
}

module.exports = authorize