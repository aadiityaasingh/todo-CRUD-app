const express = require("express");
const cookieParser = require("cookie-parser");
const taskRoutes = require("./routes/task.route.js");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req,res) => {
    res.send("this is working");
})

app.use("/api/tasks", taskRoutes);

module.exports =app;