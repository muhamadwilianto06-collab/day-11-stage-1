// const express = require("express");
import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "hbs");
app.set("views", "src/views/");

app.use("/assets", express.static("src/assets"));
app.use(express.urlencoded({ extended: false }));

//  app.get("/home", (req, res) => {
//   const phonenumber = 82306069612;
//  res.render("contact", phonenumber);
// });

app.get("/contact", contact);
app.post("/contact", handlecontact);
app.get("/", home);

app.get("/portofolio/:id", portofoliodetail);

// app.get("/home", (req, res) => {
//   res.render("index");
// });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

function home(req, res) {
  let data = [
    {
      id: 1,
      title: "project 1",
    },
    {
      id: 2,
      title: "project 2",
    },
    {
      id: 3,
      title: "project 3",
    },
    {
      id: 4,
      title: "project 4",
    },
  ];
  res.render("index", { data });
}

function contact(req, res) {
  const phonenumber = 82306069612;
  res.render("contact", { phonenumber });
}

let accounts = [];

function handlecontact(req, res) {
  // let name = req.body.name
  // let password = req.body.password;
  let { name, password } = req.body;

  console.log(name, password);

  let account = {
    name,
    password,
  };

  account.push(account);
  console.log(account);

  res.redirect("/");
}

function portofoliodetail(req, res) {
  let { id } = req.params;

  // array1.find((element) => element > 10);
  let result = data.fine((element) => element.id == id);
  // console.log(result);

  res.render("portofolio", { result });
}
