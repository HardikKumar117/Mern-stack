import mongoose from 'mongoose'

const paymentSchema=new mongoose.Schema({
    order_id:String,
    payment_id:String,
    payment_amount:String,
    payment_mode:String,
    

},{timestamps})
export const Payment=mongoose.model("Payment",paymentSchema);