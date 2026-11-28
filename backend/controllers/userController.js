const { prisma } = require('../lib/prisma')
const {z, success} = require('zod')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv')

const registerSchema = z.object({
    email : z.email(),
    name : z.string().min(5,"Username must have more than 5 letters"),
    password : z.string().min(8,"Password must have at least 8 letters")
})

const registerUser = async(req , res) => {
    try {

        const result = registerSchema.safeParse(req.body)

        if(!result.success){
            return res.status(400).json({
                message : "Invalid Data",
                success : false,
                error : result.error.issues
            })
        }

        const  {email , name , password}= result.data

        const existingUser = await prisma.user.findUnique({
            where :{
                email
            }
        })

        if(existingUser){
            return res.status(400).json({
                message : "Email already Registered",
                success : false
            })
        }

        const genSalt = await bcrypt.genSalt(10)

        const hashPassword = await bcrypt.hash(password , genSalt)

        const response = await prisma.user.create({
            data : {
                email ,
                name ,
                password : hashPassword
            }
        })

        res.status(201).json({
            message : "user Registered Successfully",
            success : true
        })
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

const loginSchema = z.object({
    email : z.email(),
    password : z.string().min(8,"Password must at least 8 letters")
})

const login = async(req , res) => {
    try {
        const result = loginSchema.safeParse(req.body)

        if(!result.success){
            return res.status(400).json({
                message : "Invalid Data",
                success : false,
                error : result.error.issues
            })
        }

        const  {email , password}= result.data

        const existingUser = await prisma.user.findUnique({
            where : {
                email
            }
        })

        if(!existingUser){
            return res.status(400).json({
                message : "Please Sign up First",
                success : false
            })
        }

        const isMatch = await bcrypt.compare(password , existingUser.password)

        if(!isMatch){
            return res.status(400).json({
                message : "Invalid Password",
                success : false
            })
        }

        const token = jwt.sign({id : existingUser.id , email : existingUser.email , name : existingUser.name} , process.env.ENCRYPT , {
            expiresIn : "30d"
        })

        res.cookie('chatToken' , token , {
            maxAge : 1000 * 60 * 60 * 24 * 30,
            httpOnly : true
        })

        return res.status(200).json({
            message : "user Login Successfully",
            success : true,
            data : {
                id :existingUser.id,
                email : existingUser.email,
                name : existingUser.name
            },
            token : token
        })
        
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

const getAllUser = async (req , res) => {
    try {
        const myId = req.params.id
        const response = await prisma.user.findMany({
            where : {
                id :{
                    not : Number(myId)
                }
            }
        })

        if(response.length === 0){
            return res.status(404).json({
            message : "User Not Found",
            success : false
            })
        }

        return res.status(200).json({
            message : "User Found",
            success : true,
            data : response
        })


    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

const getUser = async (req , res) => {
    try {
        const {id} = req.params

        const response = await prisma.user.findUnique({
            where : {id : Number(id)}
        })

        if(!response){
            return res.status(404).json({
            message : "User Not Found",
            success : false
            })
        }

        return res.status(200).json({
            message : "User Found",
            success : true,
            data : response
        })
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

module.exports = { registerUser , login , getAllUser , getUser}