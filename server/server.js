// const express = require('express')
// const app = express()
// const port = 3000

// app.get('/', (req, res) => res.send('Hello World!'))
// app.listen(port, () => console.log(`Example app listening on port ${port}!`))

// แบบ   "type": "module", setting ที่ package.json
import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoute from "./routes/auth.route.js"




const PORT = 8000
// Middlewares


const app = express()
app.use(cors())
app.use(morgan("dev"))
app.use(express.json())
// http://localhost:8000

// Routing
app.use("/auth",authRoute)


// app.post('/',(req, res)=>{
    
//     const {title, status} = req.body
//     console.log(title, status);
//     res.json({message : "Hello"})
    
// })
app.use((err,req,res,next)=>{
    // console.log(err);
    
    res.status(err.err || 500).json({
         message : err.message||"Error"
    })
})


app.listen(PORT, () => console.log(`Example app listening on port ${PORT}!`))