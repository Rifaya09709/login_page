const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())

var username = "Safiyathul Rifaya"
var password = 1213

app.use(express.urlencoded({extended:true}))

app.get("/login",function(req, res) {
    console.log(req.query.username)
 if(req.query.username===username && req.query.password==password){
    res.send("LOGIN SUCCESSFULL")
 }
 else{
    res.send("LOGIN FAILED")
 }
    
})

app.listen(5000,function(){
    console.log("server started...")
})