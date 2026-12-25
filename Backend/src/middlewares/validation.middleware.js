const { body, validationResult } = require('express-validator')

const validateResult = async (req, res, next) => {

    const err = validationResult(req);

    if(!err.isEmpty()) {
        return res.status(400).json({ errors: err.array() })
    }

    next()
    
}

const registerValidationRules = [

    body('fullname')
        .notEmpty()
        .withMessage("Fullname cannot be empty")
        .isString()
        .withMessage("Fullname should be a string")
        .isLength({ min: 3 })
        .withMessage("Fullname should be at least 3 character long")
        .matches(/^[a-zA-Z]+([ '-]?[a-zA-Z]+)*$/)
        .withMessage("Only Letters Allowed"),

    body('email')
        .notEmpty()
        .withMessage("Email cannot be empty")
        .isEmail()
        .withMessage("Invalid Email")
        .normalizeEmail(),

    body('password')
        .notEmpty()
        .withMessage("Password cannot be empty")
        .isString()
        .withMessage("Password must be a string")
        .isLength({ min: 6 })
        .withMessage("Password must be 6 characters long"),
    
        validateResult
    
]

const loginValidationRules = [

    body('email')
        .notEmpty()
        .withMessage("Email cannot be empty")
        .isEmail()
        .withMessage("Invalid Email")
        .normalizeEmail(),

    body('password')
        .notEmpty()
        .withMessage("Password cannot be empty")
        .isString()
        .withMessage("Password must be a string")
        .isLength({ min: 6 })
        .withMessage("Password must be 6 characters long"),
    
        validateResult
    
]

module.exports = { registerValidationRules, loginValidationRules }