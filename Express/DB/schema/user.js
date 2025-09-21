import mongoose from 'mongoose'

const userSchema=new mongoose.Schema({
    name:String,
    password:String,
    email:String,
})
export const user=mongoose.model("users",userSchema);
