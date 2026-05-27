const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const Blog = require("./models/Blog");

const app = express();


mongoose.connect("mongodb://127.0.0.1:27017/blogApp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.redirect("/blogs");
});




app.get("/blogs", async (req, res) => {
    const blogs = await Blog.find();
    res.render("index", { blogs });
});


app.get("/blogs/new", (req, res) => {
    res.render("new");
});


app.post("/blogs", async (req, res) => {

    const newBlog = new Blog({
        title: req.body.title,
        image: req.body.image,
        content: req.body.content
    });

    await newBlog.save();

    res.redirect("/blogs");
});


app.get("/blogs/:id", async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    res.render("show", { blog });
});


app.get("/blogs/:id/edit", async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    res.render("edit", { blog });
});


app.put("/blogs/:id", async (req, res) => {

    await Blog.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        image: req.body.image,
        content: req.body.content
    });

    res.redirect(`/blogs/${req.params.id}`);
});


app.delete("/blogs/:id", async (req, res) => {

    await Blog.findByIdAndDelete(req.params.id);

    res.redirect("/blogs");
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});