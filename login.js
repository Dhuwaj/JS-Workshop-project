function openPopup() {
    document.getElementById("box").style.display = "block";
}

function closePopup() {
    document.getElementById("box").style.display = "none";
    
}

function login() {
    document.getElementById("msg").style.color = "green";
    document.getElementById("msg").innerText = "Login Accepted!";
}
