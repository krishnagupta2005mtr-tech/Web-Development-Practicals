const express=require("express"),app=express(),path=require("path");app.use(express.json());app.use(express.static("public"));
let products=[{id:1,name:"Headphones",price:1299,rating:4.5},{id:2,name:"Mouse",price:499,rating:4.2}];let id=3;
app.get("/api/products",(req,res)=>res.json(products));
app.post("/api/products",(req,res)=>{const {name,price,rating}=req.body;if(!name||price==null||rating==null)return res.status(400).json({error:"All fields required"});const p={id:id++,name,price:Number(price),rating:Number(rating)};products.push(p);res.status(201).json(p);});
app.listen(3000,()=>console.log("Open http://localhost:3000"));
