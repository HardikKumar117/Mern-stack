import joi from 'joi'

export const productSchema =joi.object({
    title:joi.string().min(3).alphanum().required(),
    description: joi.string().required(),
    image:joi.string().required(),
    price:joi.string(),
    brand:joi.string(),
    category:joi.string(),
    discountedPrice:joi.string().required(),
    inStock:joi.boolean(),

})
// product_id:String,
// product_title:String,
// product_description:String,
// product_image:String,
// product_price:String,
// product_brand:String,
// product_category:String,
// product_discounted_price:String,
// prdocut_instock:Boolean,