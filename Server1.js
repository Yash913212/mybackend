const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Middleware to read JSON
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/crudDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});