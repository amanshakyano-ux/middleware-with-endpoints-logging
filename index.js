 const unknownServer= require("express")

 const server = unknownServer()

 server.get("/contact/:userid",(req,res)=>{
  const username = req.params.userid;
  const role = req.query.role;
  res.send(`Welcome ${username}, your role is ${role}`)
 })
 

let port = 4000;
 server.listen(port,()=>{
    console.log(`the surver is running at http://localhost:${port}`)
 })