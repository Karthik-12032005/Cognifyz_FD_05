const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

let tasks = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home Route
app.get("/", (req, res) => {
    res.render("index", { tasks });
});

// Add Task API
app.post("/add-task", (req, res) => {

    const { task } = req.body;

    if(task.trim() !== ""){
        tasks.push(task);
    }

    res.json({ success: true });
});

// Update Task API
app.put("/update-task/:id", (req, res) => {

    const id = req.params.id;

    const { updatedTask } = req.body;

    if(updatedTask.trim() !== ""){
        tasks[id] = updatedTask;
    }

    res.json({ success: true });
});

// Delete Task API
app.delete("/delete-task/:id", (req, res) => {

    const id = req.params.id;

    tasks.splice(id, 1);

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});