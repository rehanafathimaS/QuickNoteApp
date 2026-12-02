
// Load all notes when the page opens
document.addEventListener("DOMContentLoaded", loadNotes);

// Get and display notes
async function loadNotes() {
    try {
        const response = await fetch("/notes");
        const notes = await response.json();

        const notesList = document.getElementById("notesList");
        notesList.innerHTML = "";

        if (notes.length === 0) {
            notesList.innerHTML = "<p>No notes available. Add your first note!</p>";
            return;
        }

        notes.forEach(note => {
            const noteCard = document.createElement("div");
            noteCard.className = "note-card";

            const title = document.createElement("h3");
            title.textContent = note.title;

            const content = document.createElement("p");
            content.textContent = note.content;

            const date = document.createElement("small");
            date.textContent = "Created: " + note.date;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () => deleteNote(note.id));

            noteCard.append(title, content, date, deleteButton);
            notesList.appendChild(noteCard);
        });
    } catch (error) {
        console.error("Error loading notes:", error);
    }
}

// Add a new note
async function addNote() {
    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();

    if (!title || !content) {
        alert("Please enter both title and content!");
        return;
    }

    try {
        const response = await fetch("/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content })
        });

        if (!response.ok) {
            throw new Error("Failed to add note");
        }

        document.getElementById("noteTitle").value = "";
        document.getElementById("noteContent").value = "";

        loadNotes();
    } catch (error) {
        alert("Unable to add note. Please try again.");
        console.error(error);
    }
}

// Delete a note
async function deleteNote(id) {
    try {
        const response = await fetch(`/notes/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete note");
        }

        loadNotes();
    } catch (error) {
        alert("Unable to delete note.");
        console.error(error);
    }
}
