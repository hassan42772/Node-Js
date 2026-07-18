const express = require("express");
const userRouter = require('./Routes/userRoutes');
const hostRouter = require("./Routes/hostRoutes");
const app = express();


// Parse form data
app.use(express.urlencoded({ extended: true }));

app.use("/user",userRouter)
app.use("/host",hostRouter)
app.use((req,res,next)=>{
  res.status(404).send(`<h1>page not fount</h1>`)
})
// Start Serve
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});