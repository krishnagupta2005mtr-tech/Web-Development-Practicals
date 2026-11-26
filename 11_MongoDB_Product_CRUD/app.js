const express=require("express"),mongoose=require("mongoose"),app=express();app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/productdb").then(()=>console.log("MongoDB connected")).catch(console.error);
const Product=mongoose.model("Product",new mongoose.Schema({name:{type:String,required:true},price:{type:Number,required:true},description:String}));
app.get("/products",async(req,res)=>res.json(await Product.find()));
app.get("/products/:id",async(req,res)=>{try{const p=await Product.findById(req.params.id);p?res.json(p):res.sendStatus(404)}catch{res.sendStatus(400)}});
app.post("/products",async(req,res)=>{try{res.status(201).json(await Product.create(req.body))}catch(e){res.status(400).json({error:e.message})}});
app.put("/products/:id",async(req,res)=>{try{const p=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});p?res.json(p):res.sendStatus(404)}catch{res.sendStatus(400)}});
app.delete("/products/:id",async(req,res)=>{try{const p=await Product.findByIdAndDelete(req.params.id);p?res.sendStatus(204):res.sendStatus(404)}catch{res.sendStatus(400)}});
app.listen(3000,()=>console.log("Mongo CRUD API on port 3000"));
