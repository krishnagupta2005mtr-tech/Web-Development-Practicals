const express=require("express"),app=express();app.use(express.json());app.use(express.static("public"));
let products=[{id:1,name:"T-shirt",price:499},{id:2,name:"Shoes",price:1499},{id:3,name:"Backpack",price:899}],orders=[],next=4;
app.get("/api/products",(q,s)=>s.json(products));app.post("/api/products",(q,s)=>{const p={id:next++,...q.body,price:Number(q.body.price)};products.push(p);s.status(201).json(p)});
app.put("/api/products/:id",(q,s)=>{let p=products.find(x=>x.id==q.params.id);if(!p)return s.sendStatus(404);Object.assign(p,q.body);s.json(p)});
app.post("/api/checkout",(q,s)=>{if(!q.body.items?.length)return s.status(400).json({error:"Cart is empty"});const order={id:Date.now(),items:q.body.items,total:q.body.items.reduce((n,x)=>n+x.price,0),status:"Demo payment successful"};orders.push(order);s.status(201).json(order)});
app.get("/api/orders",(q,s)=>s.json(orders));app.listen(3000,()=>console.log("E-commerce demo: http://localhost:3000"));
