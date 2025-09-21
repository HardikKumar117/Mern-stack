import mongoose from 'mongoose'
import {user} from '../DB/schema/user.js'
export const login=async (req,res)=>{
const body =req.body;
const user=await user.find()
console.log("THe user is",user)
if(user.name==="hardik"&& user.password=="1234"){

    return res.send("login success");
}
else{
    return res.send("login failed");}
}