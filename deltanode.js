require('dotenv').config();
const express=require('express');
const cors=require('cors')
const mysql=require('mysql2');




const app=express();
app.use(express.json());
app.use(cors());

app.get('/get-testingdata',(req,res)=>{
    res.json({condition:true ,data:[{age:50,name:'mag mg'}]})
})
const port=process.env.PORT;
app.listen(port,console.log('severing is running in port 300'))