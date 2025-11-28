const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));


const USER_ID = "admin";
const USER_PASS = "12345";


app.post("/login", (req, res) => {
    const { userid, password } = req.body;

    if (userid === USER_ID && password === USER_PASS) {
        res.send("Login Successful! Welcome " + userid);
    } else {
        res.send("Invalid ID or Password!");
    }
});


app.listen(3000, () => console.log("Server running on http://localhost:3000"));


