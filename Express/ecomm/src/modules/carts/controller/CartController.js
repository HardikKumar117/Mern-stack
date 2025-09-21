import { Response } from "../../../shared/response.js"

export const getCartByUserId=async (req,res)=>{
    const {userId}=req.user
    const cart= await cartService.getCartByUserId(userId)
    new Response(res,"Success",201);
}

export const addToCart=(req,res)=>{}