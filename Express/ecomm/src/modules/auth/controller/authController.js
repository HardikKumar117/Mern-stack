import { registerSchema } from "../validator/Register_validator.js"
import {v4 as uuidv4} from 'uuid'
import {user} from '../../../db/schemas/user.js'
import { hashPassword,comparePassword } from "../utils/hashPassword.js"
import { logger} from "../../../logger/logger.js"
import { loginSchema } from "../validator/LoginValidator.js"
import { AppError } from "../../../shared/AppError.js"
import { Response } from "../../../shared/response.js"
import { generateToken } from "../utils/tokens.js"

export const login=async (req,res)=>{
  const body=req.body;
  const {value,error}=loginSchema.validate(body);
  const {email}=value
  const userOne=await user.findOne({email})
  if(!userOne){
    throw new AppError(res,"UserNotFound")  }
  else{
    console.log(userOne)
    console.log(typeof value.password)
    console.log(typeof userOne.password)
    const passwordMatched=comparePassword(value.password,userOne.password);
    if(!passwordMatched){
        throw new AppError(res,"invalid password");
    }
    const token=generateToken(userOne.user_id);
    new Response(res,"login is successfull",{user:{userName:userOne.user_name},token: token},202);
  }

}
export const logout=(req,res)=>{
  
}
export const register=async(req,res)=>{
    try{const body=req.body
    const {value:validatedData,error}=registerSchema.validate(body);
    const userId=uuidv4();
    const hashedPassword=hashPassword(validatedData.password)
    const isExisting= await user.findOne({email:validatedData.email})
    if(isExisting){
       logger.error("User already exists")
    }
    const userOne= new user({
        user_id:userId,
        user_name:validatedData.user_name,
        email:validatedData.email,
        password:hashedPassword,
        phone_number:validatedData.phone,
        role:validatedData.role,
      
    })
    await userOne.save();
    logger.info(`entered user is ${userOne}`)  
}

    catch(err){
        logger.error("error has occured",err)
    }

}

export const getAllUsers=(req,res)=>{}

export const getUserById=(req,res)=>{}

export const deleteUser=(req,res)=>{}

export const updateUser=(req,res)=>{}

