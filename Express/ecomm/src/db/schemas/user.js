import mongoose,{Schema}from'mongoose'
const userschema =mongoose.Schema({
    user_id:{type:Schema.Types.String,required:true},
    user_name:Schema.Types.String,
    password:{type:Schema.Types.String,required:true},
    email:Schema.Types.String,
    phone_number:Schema.Types.String,
    role:{
        type:Schema.Types.String,
        enum:['User',"Admin","Seller"],
        required:true
    }
})
export const user= new mongoose.model("users",userschema)