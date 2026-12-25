// CHANGE YOUR PASSWORD HERE
const SECRET_PASSWORD = "lorraine";

function login() {
    const password = document.getElementById("password").value;

    if (password === SECRET_PASSWORD) {
        document.getElementById("login").style.display = "none";
        document.getElementById("welcomePopup").style.display = "flex";
    } else {
        document.getElementById("loginError").textContent =
        "Oops! That's not the right password. Try again 💗";
    }
}

document.getElementById("password").addEventListener(
    "keydown", function(e) {
        if (e.key === "Enter") login();
    }
);

function closeWelcome() {
    document.getElementById("welcomePopup").style.display = "none";
    document.getElementById("website").style.display = "block";
}

function showSection(id) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function addNote() {
    const input = document.getElementById("newNote");
    const value = input.value.trim();

    if (!value) return;

    const note = document.createElement("div");
    note.className = "note";
    note.textContent = value;

    document.getElementById("notesList").appendChild(note);
    input.value = "";
}

// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["♡", "♥", "💕", "💗"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 500);

