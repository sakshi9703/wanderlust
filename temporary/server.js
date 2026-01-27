const express = require("express");
const app = express();
const session = require("express-session");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true
};

app.use(session(sessionOptions));

app.use((req, res, next)=>{
    if(!req.session.flash){
        req.session.flash = {};
    }

    req.flash = (type, message) => {
        req.session.flash[type] = message;
    };

    req.locals.flash = {...req.session.flash};

    req.session.flash = {};

    next();
})

app.get("/register", (req, res)=>{
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    if(name === "anonymous"){
        req.flash("error", "user not registered");
    }else{
        req.flash("success", "user registered successfully!");
    }
    res.redirect("/hello");
})

app.get("/hello" , (req, res)=>{
    res.render("page.ejs", {name: req.session.name});
})

app.get("/test", (req, res)=>{
    res.send("test successful");
})


// app.get("/reqcount", (req, res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count =1;
//     }

//     res.send(`you sent a request ${req.session.count} times`);
// })

app.listen(3000, ()=>{
    console.log("connected to database 3000");
})