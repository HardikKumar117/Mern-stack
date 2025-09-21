// Nginx is a webserver -> used world wide to serve static files

const http=require("http");
const fs= require("fs");
const path=require("path");
const port =3000

const server=http.createServer((req,res)=>{
   const filepath= path.join(__dirname,req.url==="/"?"index.html":req.url);//path is defined to serve index,html on the first page
    const extName=String(path.extname(filepath)).toLowerCase()

    const mimeTypes={
        ".html":"text/html",
        ".css":"text/css",
        ".js":"text/javascript",
        ".png":"image"
    }// defining the types the site will support
    const contentType=mimeTypes[extName] || "application/octet-stream"// binary file

    fs.readFile(filepath,(err,content)=>{
        if(err){
            if(err.code==="ENOENT"){
                res.writeHead(404,{"Content-type":"text/html"})
                res.end("File Not Found")
            }
        }
        else{
            res.writeHead(200,{"Content-type":contentType})
            res.end(content)
        }
    })
})
server.listen(port,()=>{
    console.log(`server is  running on ${port}`)
})