const express=require('express')
require('dotenv').config()
const port=4000;
const app=express();

app.get('/',(req,res)=>{
    res.send("hello Abhishek")
})

app.get('/login',(req,res)=>{
    res.send("hello logged in sucessfully")
})

app.get('/signin',(req,res)=>{
    res.send("<h1>hi i am abhishek </h1>")
})

app.listen(process.env.PORT,()=>{
    console.log(`server started sucessfully ${port}`)
})