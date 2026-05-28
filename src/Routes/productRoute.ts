import express  from "express";
import { getAllProducts } from "../Services/productServices";


const route = express.Router()

route.get('/', async(req,res)=>{
    const products = await getAllProducts()
    res.send(products)
})


export default route