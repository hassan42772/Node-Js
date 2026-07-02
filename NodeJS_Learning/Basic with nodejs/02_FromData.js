const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res) => {
  console.log('Request received', req.url);
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html');
    res.write(`
      <html>
        <head>
          <title>My Node.js Server</title>
        </head>
        <body>
          <form action="/submit" method="POST">
            <label for="name">Name:</label>
            <input type="text" id="name" name="name">
            <label for="age">Age:</label>
            <input type="text" id="age" name="age">
            <button type="submit">Submit</button>
          </form>
        </body>
      </html>
    `)
  return res.end();
  }
  else if (req.url === '/submit' && req.method === 'POST') {
    const body = [];
    req.on('data', (chunk) => {
      console.log('Received data chunk:', chunk);
      body.push(chunk);
    });
    req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString();
      console.log('Parsed body:', parsedBody);
      const data = new URLSearchParams(parsedBody);
      const jsonData = {};
      for (const [key , value] of data) {
        jsonData[key] = value;
      }
      const jsonString = JSON.stringify(jsonData);
      console.log('JSON data:', jsonString);

      fs.writeFileSync('data.txt', jsonString);
    });
    res.statusCode = 302;
    res.setHeader('location', '/');
    return res.end();
  }

});
const PORT = 3000;
server.listen(PORT , () => {
  console.log(`Server is listening on port http://localhost:${PORT}`);
});