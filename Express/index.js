import express from 'express'
import dotenv from 'dotenv'
import { createConnnection } from './DB/connection.js'
const app = express()
const port = 3000
dotenv.config()


app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
createConnnection()
// app.get("/", (req, res) => {
//     // res.send("Hello World")
//     res.status(200).json({data:"this is my data"})
// })
app.get("/", (req, res) => {
    // res.send("Hello World")
    res.status(200).json({data:"this is my data"})
    
})

app.use(express.json())
app.post("/", (req, res) => {
    // res.send("Hello World")
    console.log(req.body);
    res.send("data recieved")
})
import {router} from './routes/route.js'
app.use("/auth",router)
