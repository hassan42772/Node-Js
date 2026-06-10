const http = require('http');

const server = http.createServer((req, res) => {
  console.log('Request received', req.url  , req.method , req.headers);
  if (req.url === "/") {
  res.setHeader('Content-Type', 'text/html');
  res.write('<!DOCTYPE html>');
  res.write('<html>');
  res.write('<head><title>My First Server</title></head>');
  res.write('<body>');
  res.write('<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>');
  res.write('<h1>Hello, World!</h1>');
  res.write('<p>This is my first Node.js server.</p>');
  res.write('</body>');
  res.write('</html>');
  return res.end();
  }
  else if (req.url === "/about") {
    res.setHeader('Content-Type', 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head><title>About Page</title></head>');
    res.write('<body>');
     res.write('<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>');
    res.write('<h1>About Us</h1>');
    res.write('<p>This is the about page of my first Node.js server.</p>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
  } 
  else if (req.url === "/contact") {
    res.setHeader('Content-Type', 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head><title>Contact Page</title></head>');
    res.write('<body>');
    res.write('<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>');
    res.write('<h1>Contact Us</h1>');
    res.write('<p>This is the contact page of my first Node.js server.</p>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
  }
  else{
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html');
    res.write('<!DOCTYPE html>');
    res.write('<html>');
    res.write('<head><title>404 Not Found</title></head>');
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
