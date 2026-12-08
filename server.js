console.log("Starting Web Server");

const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if (err) {
        console.log("ERROR:", err);
        return;
    } 
    user = JSON.parse(data);
})

// 1: Entry code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// 2: Session code
// 3: Views code
// BSSR - Backend Server Side Rendering
app.set("views", "views");
app.set("view engine", "ejs");


// 4: Routing code
app.post("/create-item", (req, res) => {
    console.log(req.body);
    // console.log(req);
    res.json({ test: "success" });
});

app.get("/author", (req, res) => {
    res.render("author", { user: user});
})

app.get("/", function(req, res) {
    res.render("reja");
});
app.get("/hello", function(req, res) {
    res.end(`<h1 style="text-align: center; color: blue;">Hello world!</h1>`);
});
app.get("/gift", function(req, res) {
    res.end("<h1>Siz sovg'alar bo'limidasiz!</h1>");
});

const server = http.createServer(app);
const PORT = 3000;
server.listen(PORT, function() {
    console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
});