const express = require("express");
const app = express();
const path = require("path");
const port = 3000;
const User = require("./model/model.js");
const methodOverride = require("method-override");
const mongoose = require("mongoose");

mongoose.connect('mongodb://127.0.0.1:27017/practical').then(()=>{
    console.log("connected successfully");
}).catch((err)=>{
    console.log(err);
});


app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));


//root api
app.get("/" , async (req,res)=>{
    let users = await User.find();
    res.render("index.ejs", {users});
});

app.get("/add", (req, res) => {
    res.render("add.ejs");
});


app.post("/add", async (req, res) => {
    let { name, email, phone } = req.body;

    let user = new User({ name, email, phone });
    await user.save();
    res.redirect("/");
});

app.get("/edit/:id" , async (req,res)=>{
    let id = req.params.id;
    let user = await User.findById(id);
    res.render("edit.ejs" , {user});
});

app.put("/edit/:id" , async (req,res)=>{
    let id = req.params.id;
    let {name , email , phone} = req.body;
    await User.findByIdAndUpdate(id , {name , email , phone});
    res.redirect("/");
});


app.delete("/delete/:id" , async (req,res)=>{
    let id = req.params.id;
    await User.findByIdAndDelete(id);
    res.redirect("/");
});

app.listen(port , ()=>{
    console.log(`listining to the port ${port}`);
});