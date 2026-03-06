import express from 'express'
import mongoose from 'mongoose';

const app = express();

const port =3434;


app.listen(port,()=>{
    console.log(`Server is running on: http://localhost:${port}`);
    
})

const dbconnection = async ()=>{
    await mongoose.connect("mongodb://localhost:27017/backend")
    console.log("database connected successfully");
}

app.get("/",(req,res) =>{
     req.body 
})