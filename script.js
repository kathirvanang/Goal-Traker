document.addEventListener("DOMContentLoaded", function () {

    // Popup elements
    var popupoverlay = document.querySelector(".popup-overlay");
    var popupbox = document.querySelector(".popup-box");
    var addpopupbutton = document.getElementById("addpopup-btn");

    // Show popup
    addpopupbutton.addEventListener("click", function () {
        popupoverlay.style.display = "block";
        popupbox.style.display = "block";
    });

    // Cancel popup
    var cancelpopup = document.getElementById("cancel-popup");

    cancelpopup.addEventListener("click", function (event) {
        event.preventDefault();
        popupoverlay.style.display = "none";
        popupbox.style.display = "none";
    });

    // Book elements
    var container = document.querySelector(".container");
    var addbook = document.getElementById("add-popup");
    var booktitleinput = document.getElementById("book-tilte-input");
    var bookauthorinput = document.getElementById("book-author-input");
    var shortdescriptioninput = document.getElementById("short-description-input");

    // Add book
    addbook.addEventListener("click", function (event) {
        event.preventDefault();

        var div = document.createElement("div");
        div.setAttribute("class", "book-container");

        div.innerHTML = `
            <h1>${booktitleinput.value}</h1>
            <h2>Author: ${bookauthorinput.value}</h2>
            <p>${shortdescriptioninput.value}</p>
            <button class="delete-btn">Delete</button>
        `;

        container.append(div);

        // Hide popup
        popupoverlay.style.display = "none";
        popupbox.style.display = "none";

        // Clear inputs
        booktitleinput.value = "";
        bookauthorinput.value = "";
        shortdescriptioninput.value = "";
    });

    // Delete book
    container.addEventListener("click", function (event) {
        if (event.target.classList.contains("delete-btn")) {
            event.target.parentElement.remove();
        }
    });

});

function deletebook(event){
    event.target.parentElement.remove()
}