import mongoose from 'mongoose'

export function createConnnection()
{mongoose.connect(process.env.MONGO_URI).then((data)=>console.log("connection established successfuly")).catch((err)=>console.log("error occurs"))}