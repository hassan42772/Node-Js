const express = require('express');
const hostRouter = require('./hostRoutes');

const app = express();
const userRouter = express.Router();

// Home Route
userRouter.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Website</h1>
    <a href="/host/home-page">Home</a>
  `);
});



module.exports = userRouter;