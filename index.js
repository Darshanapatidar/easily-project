const express=require('express')
const path=require('path');
const multer=require('multer');
//import express from 'express';
// import { renderform } from './controller.js';
const app=express()

//uploading file
const storage=multer.diskStorage({
    destination:function(req,file,cb){
        return cb(null,'./uploads');
    },
    filename:function(req,file,cb){
        return cb(null,`${Date.now()}-${file.originalname}`);
    },
});
const upload=multer({storage})
const bodyParser=require('body-parser');
app.use(bodyParser.json());
app.set('view engine','ejs')
app.use(bodyParser.urlencoded({extended:true}));
app.use('/public',express.static('public'))


app.get('/', (req,res)=>{
    res.render('../pages/home')
})

 app.get('/jobs', (req,res)=>{
     res.render('../pages/jobs')
 })

app.get('/login',(req,res)=>{
    res.render('../pages/login')
})
app.get('/postjob' , (req,res)=>{
    res.render('../pages/postjob')
})

 app.get("/jobs/1",(req,res)=>{
     res.render('../pages/job1')
 })
 app.get("/jobs/2",(req,res)=>{
    res.render('../pages/job2')
})
app.get("/jobs/3",(req,res)=>{
    res.render('../pages/job3')
})

//uploads file
app.get("/jobs/1",(req,res)=>{
    res.render('../pages/apply')
})
app.post('/upload',upload.single('profileImage'),(req,res)=>{
    console.log(req.body);
    console.log(req.file);
    return res.redirect('..pages/apply')
})



app.get('/jobs/1',(req,res)=>{
    res.redirect('../pages/apply')
})
app.get('/jobs/2',(req,res)=>{
    res.redirect('../pages/apply')
})
app.get('/jobs/3',(req,res)=>{
    res.redirect('../pages/apply')
})
app.get('/', (req,res)=>{
    res.redirect('../pages/experience')
})

app.listen(5000,()=>{
    console.log("start");
})
