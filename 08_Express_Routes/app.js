const express=require("express"),app=express();
app.set("view engine","ejs");app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>res.render("home",{message:"Welcome to Express"}));
app.get("/about",(req,res)=>res.send("About page"));
app.get("/contact",(req,res)=>res.send("Contact page"));
app.get("/hello/:name",(req,res)=>res.send("Hello "+req.params.name));
app.get("/feedback",(req,res)=>res.render("feedback",{result:""}));
app.post("/feedback",(req,res)=>res.render("feedback",{result:"Thank you, "+req.body.name+"!"}));
app.listen(3000,()=>console.log("Server running at http://localhost:3000"));
