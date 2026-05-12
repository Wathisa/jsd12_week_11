const express = require("express");
const cors = require("cors");

const app = express();
const port = 6767;

app.use(cors());

const users = [
  {
    name: "Ong",
    lastName: "Student",
    position: "Frontend Developer",
    id: "1",
  },
  {
    name: "Sign",
    lastName: "Student",
    position: "Backend Developer",
    id: "2",
  },
  {
    name: "Lin",
    lastName: "Student",
    position: "UX/UI Designer",
    id: "3",
  },
  {
    name: "Em",
    lastName: "Student",
    position: "Full Stack Developer",
    id: "4",
  },
  {
    name: "Toon",
    lastName: "Student",
    position: "Project Manager",
    id: "5",
  },
  {
    name: "Jay",
    lastName: "Student",
    position: "Software Tester",
    id: "6",
  },
  {
    name: "Gard",
    lastName: "Student",
    position: "Data Analyst",
    id: "7",
  },
];

app.get("/", (req, res) => {
  res.send("Hello goose goose duck");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(port, () => {
  console.log("Server is running on:", port, "😊");
});
