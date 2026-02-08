require('dotenv').config()
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");
const app = require("./src/app")
const mongoose = require("mongoose")
// in this file you will run the database connection function thats why we use the dotenv require line 


const connectToDB= require("./src/config/database")



connectToDB()
app.listen(3000,()=>{
    console.log("Your server has been started")
})