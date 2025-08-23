import dotenv from "dotenv";
import express from "express";
import path from "path";
import sequelize from "./config/database.js";

dotenv.config();

const { sequelize, User } = require("./models/Status.js");

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/download", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});
