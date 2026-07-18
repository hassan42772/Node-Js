const express = require("express");
const usersRouter = require('./routes/usersRoutes');
const hostRouter = require("./routes/hostRouter");
const path = require('path')
const app = express();
app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
app.set("views",  "views");
app.use(express.urlencoded({extended :true}))
app.use(usersRouter)
app.use("/host",hostRouter)
app.use((req,res,next)=>{
  // res.status(404).sendFile(path.join(__dirname,'./views/404Page.html'))
  res.status(404).render('404Page')
})

let port = 3000
app.listen(3000 , () => {
  console.log(`Server is start here http://localhost:${port}`)
})