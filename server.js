
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

const dataFile = path.join(__dirname, "notes.json");

// Read notes
function readNotes() {
    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, "[]");
    }
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

// Save notes
function saveNotes(notes) {
    fs.writeFileSync(dataFile, JSON.stringify(notes, null, 2));
}

// Get all notes
app.get("/notes", (req, res) => {
    res.json(readNotes());
});

// Add a new note
app.post("/notes", (req, res) => {
    const notes = readNotes();

    const newNote = {
        id: Date.now().toString(),
        title: req.body.title,
        content: req.body.content,
        date: new Date().toLocaleString()
    };

    notes.push(newNote);
    saveNotes(notes);

    res.status(201).json(newNote);
});

// Delete a note
app.delete("/notes/:id", (req, res) => {
    const notes = readNotes();
    const updatedNotes = notes.filter(
        note => note.id !== req.params.id
    );

    saveNotes(updatedNotes);
    res.json({ message: "Note deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
