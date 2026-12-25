const express = require('express')
const validationMiddleware = require('../middlewares/validation.middleware.js')
const authController = require('../controllers/auth.controller.js')

const router = express.Router()


router.post('/register', validationMiddleware.registerValidationRules, authController.registerUser)

router.post('/login', validationMiddleware.loginValidationRules, authController.loginUser)

router.post('/logout', authController.logoutUser)


module.exports = router