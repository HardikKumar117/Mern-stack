import { required } from 'joi';
import mongoose, { Mongoose } from 'mongoose'

const cartItemSchema=new mongoose.Schema({
    product_id:{
        type:String,
        required:true,
        ref:"Product"
    },
    quantity:{type:number,default:1},
    price:number,
})

const cartSchema=new mongoose.Schema({
    user_id:{
        type:String,
        required:true,
        ref:"user"
    },
    cart_id:String,
    cart_items:[cartItemSchema],
    cart_price:String,
    total_items:String,
    isDeleted:{
        type:Boolean,
        default:false
    },
    status:{enum:["pending","purchased","abandoned"]}

})
export const Cart=mongoose.model("cart",cartSchema);