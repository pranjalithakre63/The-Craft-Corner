function showAbout() {
    document.querySelector(".home").style.display = "none";
    document.querySelector(".gallery").style.display = "none";
    document.querySelector(".contact").style.display = "none";
    document.querySelector(".thankyou").style.display = "none";
    document.querySelector(".about").style.display = "block";
}

function showHome() {
    document.querySelector(".about").style.display = "none";
    document.querySelector(".gallery").style.display = "none";
    document.querySelector(".contact").style.display = "none";
    document.querySelector(".thankyou").style.display = "none";

    document.querySelector(".contact form").reset();

    document.querySelector(".home").style.display = "block";
}

function showGallery() {
    document.querySelector(".home").style.display = "none";
    document.querySelector(".about").style.display = "none";
    document.querySelector(".contact").style.display = "none";
    document.querySelector(".thankyou").style.display = "none";
    document.querySelector(".gallery").style.display = "block";
}

function showContact() {
    document.querySelector(".home").style.display = "none";
    document.querySelector(".about").style.display = "none";
    document.querySelector(".gallery").style.display = "none";
    document.querySelector(".thankyou").style.display = "none";
    document.querySelector(".contact").style.display = "block";
}

function showMessage() {
    showGallery();
}

function sendMessage(event) {
    event.preventDefault();

    let name = document.querySelector(".contact input").value;

    document.getElementById("userName").innerText = "Hello, " + name + "!";

    document.querySelector(".home").style.display = "none";
    document.querySelector(".about").style.display = "none";
    document.querySelector(".gallery").style.display = "none";
    document.querySelector(".contact").style.display = "none";
    document.querySelector(".thankyou").style.display = "flex";
}

function openImage(img) {
    document.getElementById("imagePopup").style.display = "flex";
    document.getElementById("popupImage").src = img.src;
}

function closeImage() {
    document.getElementById("imagePopup").style.display = "none";
}