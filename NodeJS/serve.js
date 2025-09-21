
import fs from 'fs'
import http from 'http'

const url='hello/hi';
let server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end("Server is  running")
    }

})
const port =3000;
server.listen(port, () => {
    console.log(`server is running on ${port}`)
})