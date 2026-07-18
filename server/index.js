const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const chatRoutes = require("./routes/chat");

app.use("/chat", chatRoutes);

app.listen(5000, () => {
  console.log("Server Started on Port 5000");
});