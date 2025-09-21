import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
const port =1234
app=express()

app.listen(port,()=>{
    console.log(`server is running on${port}`)
})
app.use(express.json())
app.use("/auth",router)

