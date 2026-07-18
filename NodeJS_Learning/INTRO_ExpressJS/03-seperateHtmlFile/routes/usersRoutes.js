const express = require('express');
const hostRouter = require('./hostRouter');
const path = require('path')
const app = express();
const userRouter = express.Router();

// Home Route
userRouter.get("/", (req, res) => {
  // res.sendFile(path.join(__dirname , '../' ,'views' ,'homePage.html'));
  res.render('homePage')
});



module.exports = userRouter;