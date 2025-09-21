import mongoose from 'mongoose'

const orderSchema=new mongoose.Schema({
    order_id:String,
    cart_id:String,
    order_status:String,
    order_price:String,
    order_items:Array,
    payment_mode:String,
    is_paid:Boolean,

},{timestamps})
export const Order=mongoose.model("Order",orderSchema);