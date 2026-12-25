const userModel = require('../models/user.model.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { sendWelcomeEmail } = require('../emails/emailHandler.js')

const registerUser = async (req, res) => {

    const { fullname, email, password } = req.body

    const isUserAlreadyRegistered = await userModel.findOne({ email })

    if(isUserAlreadyRegistered) {
        return res.status(409).json({ message: "User is Already Registered" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        fullname,
        email,
        password: hashedPassword
    })

    
    const token = jwt.sign({
        id: user._id,
        email: user.email
    }, process.env.JWT_SECRET)


    res.cookie('token', token)

    try{
        await sendWelcomeEmail(user.email, user.fullname, process.env.CLIENT_URL)
    }
    catch(err) {}

    res.status(201).json({
        message: "User registered successfully",
        user
    })
    
}

const loginUser = async (req, res) => {

    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if(!user){
        return res.status(404).json({ message: "User is not registered" })
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password)

    if(!isPasswordCorrect) {
        return res.status(401).json({ message: "Invalid Password" })
    }

    const token = jwt.sign({
        id: user._id,
        email: user.email
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(200).json({
        message: "Login Successful",
        user
    })
    
}

const logoutUser = async (req, res) => {
    
    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    res.clearCookie('token')

    res.status(200).json({ message: "User logged out successfully" })
    
}

module.exports = { registerUser, loginUser, logoutUser }