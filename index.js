 const unknownServer= require("express")

 const server = unknownServer()

 server.get("/products",(req,res)=>{
   res.send("Here is the list of all products.")
 })
 server.post("/products",(req,res)=>{
    res.send("A new product has been added.")
    
 })
 server.get("/categories",(req,res)=>{
     res.send("Here is the list of all categories.")
 })
 server.post("/categories",(req,res)=>{
     res.send("A new category has been created.")
 })

  server.use( (req,res)=>{
    res.status(404)
    res.send(`<h1>Page Not Found</h1>`)
}) 

let port = 4000;
 server.listen(port,()=>{
    console.log(`the surver is running at http://localhost:${port}`)
 })