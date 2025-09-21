import { Product } from "../../../db/schemas/product"

export const productService={
    getProductsByProductId:async (id)=>{
        const product=await Product.findOne({product_id:id});
        if(!product){
            throw new Error("Product not found");
        }
        return product

    }
}