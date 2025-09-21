import joi from 'joi'

export const registerSchema =joi.object({
    username:joi.string().min(3).alphanum().required(),
    password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')),
    email:joi.string().required(),
    phone:joi.string(),
    role:joi.string().required()

})