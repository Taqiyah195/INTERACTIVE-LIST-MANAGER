const addBtn = document.getElementById("addBtn");
const itemInput = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");

// Add item dynamically
addBtn.addEventListener("click", function () {
    const text = itemInput.value.trim();

    if (text === "") {
        alert("Please enter an item");
        return;
    }

    // createElement()
    const li = document.createElement("li");
    li.textContent = text;

    // append()
    itemList.append(li);

    itemInput.value = "";
});

// Event Delegation for removing items
itemList.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.remove();  // remove()
    }
});