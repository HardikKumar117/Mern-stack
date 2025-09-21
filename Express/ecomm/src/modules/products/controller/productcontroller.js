import { Product } from "../../../db/schemas/product.js";
import { Response } from "../../../shared/response.js";
import { productSchema } from "../validator/product_validator.js";
import {v4 as uuidv4} from 'uuid'
export const getAllProducts=(req,res)=>{}

export const addProduct=async(req,res)=>{
  try{
  const body = req.body;
  const { error, value } = productSchema.validate(body);
  if(error){console.log("error",error)}
  console.log("product_controller");
  
  const productId = uuidv4();

  const product = new Product({
    product_id: productId,
    product_title: value.title,
    product_description: value.description,
    product_image: value.image,
    product_price: value.price,
    product_brand: value.brand,
    product_discounted_price: value.discountedPrice,
    product_instock: true,
    product_category: value.category,
  });

  await product.save();
  console.log("this is the product",product)
 new Response(res, "Product Added SuccessFully", { product }, 201)}
  catch(err){console.log("error",err)
    return res.status(500).json({message:"Server error"})
  }

 ;
}

export const deleteProduct=(req,res)=>{}

export const updatePrice=(req,res)=>{}

export const getProductById=(req,res)=>{
  const {productId}=req.params;
}

export const getProductByCategory=(req,res)=>{}

export const filterByPrice=(req,res)=>{}

export const searchProductByTitle=(req,res)=>{}

export const updateProduct=(req,res)=>{}