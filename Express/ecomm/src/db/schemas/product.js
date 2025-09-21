import mongoose from'mongoose'

    // id: 1,
    // title: "Sony WH-1000XM3...",
    // image: "https://storage...",
    // price: 773,
    // description: "Industry leading Active Noise...",
    // brand: "sony",
    // model: "WH-1000XM3",
    // color: "silver",
    // category: "audio",
    // discount: 11
const productschema =new mongoose.Schema({
    product_id:String,
    product_title:String,
    product_description:String,
    product_image:String,
    product_price:String,
    product_brand:String,
    product_category:String,
    product_discounted_price:String,
    product_instock:Boolean,
})
export const Product=new mongoose.model("product",productschema)