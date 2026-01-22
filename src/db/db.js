const mongoose = require("mongoose");

function connectDB() {
    mongoose.connect(process.env.DB_URI)
.then(() => {
    console.log("connected to db");
})
.catch((err) => {
    console.log("db connection error: ", err);
});
}

module.exports = connectDB;