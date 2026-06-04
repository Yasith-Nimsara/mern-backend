import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function createProduct(req, res){
    if(!isAdmin(req)){
        res.status(403).json(
            {
                "message" : "You are not authorized to create a product"
            }
        );
        return;
    }

    try{
        const productData = req.body
    
        const product = new Product(productData)

        await product.save();

        res.json(
            {
                "message" : "Product saved successfully"
            }
        )
    }catch(err){
        console.err(err)
        res.status(500).json(
            {
                "message" : "Product not saved"
            }
        )
    }
}

export async function getProducts(req, res){
    try{
        const products = await Product.find();
        res.json(products)
    }catch(err){
        console.err(err);
        res.status(500).json(
            {
                "message" : "Failed to retrive products"
            }
        );
    }
}

export async function getProductID(req, res){
    try{
        const productID = req.params.productID;
        const product = await Product.findOne(
            {
                productID : productID
            }
        )

        if(product == null){
            res.status(404).json(
                {
                    "message" : "Product not find by ID"
                }
            );
        }else{
            res.json(product);
        }
        
    }catch(err){
        console.err(err);
        res.status(500).json(
            {
                "message" : "Failed to retrive product by ID"
            }
        );
    }
}

export async function deleteProduct(req, res){
    if(!isAdmin(req)){
        res.status(403).json(
            {
                "message" : "You are not authorized to delete a product"
            }
        );
        return;
    }
    
    try{
        const productID = req.params.productID

        await Product.deleteOne(
            {
                productID : productID
            }
        )

        res.json(
            {
                "message" : "Product deleted successfully"
            }
        )
    }catch(err){
        console.err(err);
        res.status(500).json(
            {
                "message" : "Failed to delete product"
            }
        )
    }
}

export async function updateProduct(req, res){
    if(!isAdmin(req)){
        res.status(403).json(
            {
                "message" : "You are not authorized to update product"
            }
        );
        return;
    }

    try{
        const productID = req.params.productID;
        const updatedData = req.body;

        await Product.updateOne(
            {productID : productID},
            updatedData
        );

        res.json(
            {
                "message" : "Product updated successfully"
            }
        )
    }catch(err){
        console.err(err);
        res.status(500).json(
            {
                "message" : "Failed to update product"
            }
        );
    }
}