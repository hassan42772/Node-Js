const fs = require('fs');

const UserRequest = (req , res) => {
  if(req.url === "/"){
    res.setHeader('Content-Type' , 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head>');
    res.write('<title>Home</title>');
    res.write('</head>');
    res.write('<body>');
    res.write('<h1>Welcome to the Home Page</h1>');
    res.write('<p>Click <a href="/calculator">here</a> to use the calculator</p>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
  }
  else if(req.url === "/calculator"){
    res.setHeader('Content-Type' , 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head>');
    res.write('<title>Calculator</title>');
    res.write('</head>');
    res.write('<body>');
    res.write('<h1>Calculator</h1>');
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
      const num1 = Number(data.get('num1'));
      const num2 = Number(data.get('num2'));
      const result = num1 + num2;
       fs.writeFile('Sum.txt', `The result of ${num1} + ${num2} is ${result}`, (err) => {
        if (err) {
          console.error('Error writing to file:', err);
        }
      });
      res.setHeader('Content-Type' , 'text/html');
      res.write('<!DOCTYPE html>');
      res.write('<html>');
      res.write('<head>');
      res.write('<title>Result</title>');
      res.write('</head>');
      res.write('<body>');
      res.write('<h1>Result</h1>');
      res.write(`<p>The result of ${num1} + ${num2} is: ${result}</p>`);
      res.write('</body>');
      res.write('</html>');
      return res.end();
      
     
      res.StatusCode = 302;

    });
  }
}

module.exports = UserRequest;