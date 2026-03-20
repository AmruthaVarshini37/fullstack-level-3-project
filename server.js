const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// ================= DATABASE =================

// Connect MongoDB (make sure MongoDB is installed)
mongoose.connect("mongodb://127.0.0.1:27017/userDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);

// ================= ROUTES =================

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// API (Task 5)
app.get("/api/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// Form Submit (Save to DB)
app.post("/submit", async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.send("All fields required");
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.send("User saved to database");
});

// Login (Task 6)
app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (user) {
        res.send("Login Successful ✅");
    } else {
        res.send("Invalid Email or Password ❌");
    }
});

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});