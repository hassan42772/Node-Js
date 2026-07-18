const http = require('http');
const UserRequest = require('./User');

const server = http.createServer(UserRequest);

const PORT = 3000;
server.listen(PORT , ()=>{
  console.log(`Server is listening on port http://localhost:${PORT}`);
});