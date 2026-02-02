//const catme=require("dog-me")
//console.log(catme());
//const http=require('http');


//const server=http.createServer((req,res)=>{
//res.end("this is from server")
//if(req.url=="/home"){
    //res.end("this is home page")
//}
//if(req.url=="/profile"){
   // res.end("this is profile page")
//}
//})

//server.listen(3000)

const express=require('express')

const app=express()

app.get('/',(req,res)=>{
    res.send("this is from express")
})
app.get('/home',(req,res)=>{
    res.send("this is express's home page")
})
app.get('/profile',(req,res)=>{
    res.send("this is express's profile page")
})
app.listen(3000,()=>{
    console.log("this port is running 3000")
})