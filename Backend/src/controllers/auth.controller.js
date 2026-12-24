const userModel = require('../models/user.model.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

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

    res.status(201).json({
        message: "User registered successfully",
        user
    })
    
}

module.exports = { registerUser }