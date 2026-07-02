const express = require('express');

const app = express();
const hostRouter = express.Router();
// Form Route
hostRouter.get("/home-page", (req, res) => {
  res.send(`
    <h1>Home Page</h1>
    <form action="/host/home-page" method="POST">
      <input type="text" name="username" placeholder="Enter your name" required>
      <br><br>
      <input type="email" name="email" placeholder="Enter your email" required>
      <br><br>
      <input type="submit" value="Submit">
    </form>
  `);
});

hostRouter.post("/home-page", (req, res) => {
  console.log("Form Data:", req.body);
  const {username , email} = req.body
  res.send(`
    <h1>Data Received</h1>
    <p>Name: ${username}</p>
    <p>Email: ${email}</p>
    <a href="/">Go Back</a>
  `);
});
module.exports = hostRouter;