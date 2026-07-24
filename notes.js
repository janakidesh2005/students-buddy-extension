document.getElementById("saveNote").addEventListener("click", () => {
  const noteInput = document.getElementById("noteInput");
  const note = noteInput.value.trim();

  if (note) {
    chrome.storage.local.get({ notes: [] }, (data) => {
      const notes = data.notes;
      notes.push(note);
      chrome.storage.local.set({ notes }, () => {
        renderNotes();
        noteInput.value = "";
      });
    });
  }
});

function renderNotes() {
  chrome.storage.local.get({ notes: [] }, (data) => {
    const noteList = document.getElementById("noteList");
    noteList.innerHTML = "";
    data.notes.forEach((note, index) => {
      const li = document.createElement("li");
      li.textContent = note;
      li.addEventListener("click", () => {
        data.notes.splice(index, 1);
        chrome.storage.local.set({ notes: data.notes }, renderNotes);
      });
      noteList.appendChild(li);
    });
  });
}

document.addEventListener("DOMContentLoaded", renderNotes);
