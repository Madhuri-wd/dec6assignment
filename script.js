const container = document.getElementById("container");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");

// Add a new paragraph
addBtn.addEventListener("click", () => {
    const newPara = document.createElement("p");
    newPara.textContent = "This is a new paragraph.";
    container.appendChild(newPara);
});

// Remove the last paragraph
removeBtn.addEventListener("click", () => {
    if (container.lastChild) {
        container.removeChild(container.lastChild);
    }
});
