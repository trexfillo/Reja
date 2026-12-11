console.log("Starting Web Server");

const express = require("express");
const app = express();
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if (err) {
        console.log("ERROR:", err);
        return;
    } 
    user = JSON.parse(data);
})

// MongoDB connect

const db = require("./server").db("Reja");
const mongodb = require("mongodb");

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
    console.log("user entered /create-item");
    console.log(req.body);
    // console.log(req);
    // res.json({ test: "success" });
    // res.end("Success!");
    const new_reja = req.body.reja;
    // traditional request

    // db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
    //     if (err) {
    //         console.log(err);
    //         res.end("Something went wrong!");
    //     } else {
    //         res.end("Successfully added!");
    //     }
    // });

    // modern request(axios)
    db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
        console.log(data.ops);
        res.json(data.ops[0]);
    });
});

app.post("/delete-item", (req, res) => {
    console.log("user entered delete-item");
    const id = req.body.id;
    // console.log(id);
    // res.end("done");
    db.collection("plans").deleteOne({ _id: new mongodb.ObjectId(id) }, function(err, data) {
        res.json({ state: "success" });
    });
})

app.post("/edit-item", (req, res) => {
    console.log("user entered edit-item");
    const data = req.body;
    db.collection("plans").findOneAndUpdate({ _id: new mongodb.ObjectId(data.id)}, {$set: {reja: data.new_input}}, function (err, data) {
        res.json({ state: "success" });
    });
    // res.end("done");
});

app.post("/delete-all", (req, res) => {
     console.log("user entered delete-all");
     if (req.body.delete_all) {
        db.collection("plans").deleteMany(function () {
            res.json({state: "hamma rejalar o'chirildi"});
        })
     };
});

app.get("/author", (req, res) => {
    console.log("user entered /author");
    res.render("author", { user: user});
})

app.get("/", function(req, res) {
    console.log("user entered /");
    db.collection("plans").find().toArray((err, data) => {
        if (err) {
            console.log(err);
            res.end("Something went wrong!");
        } else {
            console.log(data);
            res.render("reja", { items: data });
        }
    });
});
app.get("/hello", function(req, res) {
    console.log("user entered /hello");
    res.end(`<h1 style="text-align: center; color: blue;">Hello world!</h1>`);
});
app.get("/gift", function(req, res) {
    console.log("user entered /gift");
    res.end("<h1>Siz sovg'alar bo'limidasiz!</h1>");
});


module.exports = app;