// const catMe = require('cat-me')
// // const catMw = require('cat-me')
 
// console.log(catMe())

// const http = require('http')

// const server = http.createServer((req, res)=>{
//     if(req.url == "/about"){
//         console.log(req.url)
//         res.end('this is about page')
//     }
//     if(req.url == "/profile"){
//         console.log(req.url)
//         res.end('this is profile page')
//     }
//     if(req.url == "/"){
//         console.log(req.url)
//         res.end('this is home page')
//     }
    
// })

// server.listen(3000)
//                           EXPRESS

const express = require('express')
const app = express()
const morgan = require('morgan')
// const mongoose = require("mongoose");
const userModel = require('./models/user')
const dbConnection = require('./config/db')
app.use(morgan('dev'))


//                          VIEW ENGNE  
app.set("view engine", 'ejs')

//                          MIDDLEWARE

// app.use((req, res, next)=>{
//     console.log("this is middleware")
//     return next()
// })
// middleware to use req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))
app.get('/', (req, res)=>{
    res.render('index')
})

app.get('/about',(req, res)=>{
    res.send('this is about page')
})

app.post('/get-form-data',(req,res)=>{
    console.log(req.body)
    res.send('data received')
})
//CRUD - CREATE
app.get('/register',(req,res)=>{
    res.render('register')
}) 
app.post('/register',async (req,res)=>{
    const {username, email, password, age} = req.body
    const newUser = await userModel.create({
        username: username,
        email: email,
        password: password,
        age: age
    })
    console.log(req.body)
    res.send(newUser)
})
//CRUD - READ
app.get('/get-users',(req, res)=>{
    userModel.find().then((users)=>{
        res.send(users)
    })
})
//CRUD - UPDATE
app.get('/update-user', async (req, res)=>{
    await userModel.findOneAndUpdate(
        {
        username: 'shizuka'
    },
    {
        email: 'shizuka@gmail.com'
    })
    res.send("user updated")
})
//CRUD - DELETE
app.get('/delete-user', async (req,res)=>{
    await userModel.findOneAndDelete(
        {
          username: 'shizuka' 
        })
        res.send("user deleted")
})
app.listen(3000)