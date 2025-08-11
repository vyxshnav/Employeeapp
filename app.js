const express =require("express");
const { link } = require("fs");
require('dotenv').config()

const app =express()
const port = process.env.PORT || 3000;



app.set('view engine','ejs')
const path = require('path');
app.set('views',path.join(__dirname,'views'));
app.use(express.static('public'));
const navbar=[{link:'/basic',name:'Home'},
    {link:'/basic/form',name:'Add Employee'}]
  const connectDB=require('./connection') 
  const employeemodels=require('./models/employeeModels') 
const employeeroutes=require("./routes/employeeRoutes")(navbar);
connectDB()
app.use('/basic',employeeroutes)
app.listen(port,()=>{
    console.log(`server is running at ${port}`)
})