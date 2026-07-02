const express = require('express');

const app = express();

app.use((req, res, next) => {
  console.log('This is the first middleware', req.method, req.url);
  next();
});
app.use((req, res, next) => {
  console.log('This is the second middleware', req.method, req.url);
  next()
});

app.get('/',(req,res,next)=>{
  console.log("Handling Routing")
  res.send(`<h1>Hello welcome to Response handling</h1>`)
})
app.get('/contact',(req,res,next)=>{
  res.send(`
    <h1>Welcome to contact page please give the details</h1>
    <form action="/contact" method="post">
    <input type="text" placeholder="Enter your name">
    <input type="email" placeholder="Enter your email">
    <button>Submit</button>
  </form>
    `)
})

app.post('/contact',(req, res, next)=>{
   res.send('<p>data is handble here</p>')
})
  
const port = 3001;

app.listen(port, () => {
  console.log(`Server is Start on http://localhost:${port}`);
});