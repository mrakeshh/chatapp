import User from "../models/user.model.js"
import bycrypt from "bcryptjs"

export const signup = async (req, res)=>{
try {
    const {userName, email, password} = req.body
    const checkUserByUserName = await User.findOne({userName})
    if(checkUserByUserName){
        return res.status(400).json({message: "userName already exists"})
    }
    const checkUserByEmail = await User.findOne({email})
    if(checkUserByEmail){
        return res.status(400).json({message: "Email already exists"})
    }
    if(password.length < 6){
        return res.status(400).json({message: "password must be at least 6 characters"})
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        userName,
        email,
        password: hashedPassword,
    })
} catch (error) {
    
}
}