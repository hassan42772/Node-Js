const express = require('express');
const path = require('path')
const app = express();
const hostRouter = express.Router();
// Form Route
hostRouter.get("/home-page", (req, res) => {
  res.render('RegistationPage')
  // res.sendFile(path.join(__dirname, '../views/RegistationPage.html'));
});

hostRouter.post("/home-page", (req, res) => {
  console.log("Form Data:", req.body);
  const {name , email} = req.body
   res.render("ResponsePage", {
        name,
        email
    });
});
module.exports = hostRouter;