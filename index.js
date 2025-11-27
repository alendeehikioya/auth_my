const express = require('express')
const bodyParser = require('body-parser');
const PORT = 2100;
const authRoute = require('./controllers/authRoute');
const path = require('path');
const expressLayouts = require("express-ejs-layouts")

const server = express();

server.use(expressLayouts)
// server.set('layout', './layout')

server.set("view engine", "ejs");
server.set("views", path.join(__dirname, "views"))



server.use(express.urlencoded({extended:true}))
server.use(express.static("public"))
server.use("/",authRoute)

server.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`);
    
})