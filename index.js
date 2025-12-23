 const unknownServer= require("express")

 const server = unknownServer()


 server.use("/products",(req,res,next)=>{
  console.log( `${req.method} request made to ${req.originalUrl}`)
  next();
 })
 server.use("/categories",(req,res,next)=>{
  console.log(  `${req.method}  request made to ${req.originalUrl}`)
  next();
 })
server.get("/products",(req,res)=>{
  res.send(`Here is the list of all products.`)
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
 
//  server.get("/products/:userid",(req,res)=>{
//   const username = req.params.userid;
//   const role = req.query.role;
//   res.send(`Welcome ${username}, your role is ${role}`)
//  })
 

let port = 4000;
 server.listen(port,()=>{
    console.log(`the surver is running at http://localhost:${port}`)
 })