const http = require('http');
const fs = require('fs');
const server = http.createServer((req , res)=>{
  if(req.url === "/"){
    res.setHeader('Content-Type' , 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head>');
    res.write('<title>My Calculator</title>');
    res.write('</head>');
    res.write('<body>');
    res.write('<h1>Welcome to My Calculator</h1>');
    res.write('<p>For Using My Calculator, please Click the <a href="/calculate">here</a></p>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
  }
  else if(req.url === "/calculate"){
    res.setHeader('Content-Type' , 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head>');
    res.write('<title>Calculate</title>');
    res.write('</head>');
    res.write('<body>');
    res.write('<h1>Calculate</h1>');
    res.write('<form action="/result" method="POST">');
    res.write('<input type="number" name="num1" placeholder="Enter first number" required>');
    res.write('<input type="number" name="num2" placeholder="Enter second number" required>');
    res.write('<button type="submit">Calculate</button>');
    res.write('</form>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
  }
  else if(req.url === "/result" && req.method === "POST"){
    const body = [];
    req.on('data' , (chuck)=>{
      body.push(chuck);
    });
    req.on('end' , ()=>{
      const parsedBody = Buffer.concat(body).toString();
      const data = new URLSearchParams(parsedBody);
      const num1 = parseFloat(data.get('num1'));
      const num2 = parseFloat(data.get('num2'));
      const result = num1 + num2;
      console.log(`The result of ${num1} + ${num2} is ${result}`);
      fs.writeFileSync('data.txt', `The result of ${num1} + ${num2} is ${result}`);
      res.statusCode = 302;
      res.setHeader('Content-Type' , 'text/html');;
      res.write('<!DOCTYPE html>');
      res.write('<html>');
      res.write('<head>');
      res.write('<title>Result</title>');
      res.write('</head>');
      res.write('<body>');
      res.write('<h1>Result</h1>');
      res.write(`<p>The result of the calculation is: ${result}</p>`);
      res.write('</body>');
      res.write('</html>');
      return res.end();
    });
  }
  else{
    res.statusCode = 404;
    res.setHeader('Content-Type' , 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head>');
    res.write('<title>404 Not Found</title>');
    res.write('</head>');
    res.write('<body>');
    res.write('<h1>404 Not Found</h1>');
    res.write('<p>The page you are looking for does not exist.</p>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
  }
});
const PORT = 3000;
server.listen(PORT , ()=> {
  console.log(`Server is listening on port http://localhost:${PORT}`);
})