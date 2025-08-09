const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const assetRoutes = require('./routes/assetRoutes');

// const userRoutes = require('./routes/userRoutes')

const { getConnectionFromPool } = require("./config/connection");
const http = require("http");

const app = express(); 
const server = http.createServer(app); 


app.use(cookieParser());
app.use(bodyParser.json());
app.use(cors({ credentials: true, origin: "*" }));

app.use((req, res, next) => {
  res.header("Cache-Control", "no-cache, no-store, must-revalidate");
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Pragma", "no-cache");
  res.header("Expires", "0");
  next();
});

app.get("/", (req, res) => {
  res.send("Hello World IMS Backend! 14-4-2025 again 78");
});

getConnectionFromPool();


app.use('/assets', assetRoutes);



server.listen(2300, () => {
  console.log("Server is running on port 2300");
});
