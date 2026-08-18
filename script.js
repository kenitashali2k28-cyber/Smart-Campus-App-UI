// SPLASH → LOGIN

function showLogin() {
    document.getElementById("splash").style.display = "none";
    document.getElementById("login").style.display = "flex";
}


// LOGIN → MAIN APP

function login() {

    const registerNumber = document.getElementById("regNo").value.trim();

    if (registerNumber === "") {
        alert("Please enter your Register Number");
        return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
}


// PAGE NAVIGATION

function openPage(pageName, button = null) {

    // Hide all pages
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Remove active navigation
    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(function(item) {
        item.classList.remove("active");
    });

    // Add active navigation
    if (button) {
        button.classList.add("active");
    }
}


// AI CHATBOT

function sendMessage() {

    const input = document.getElementById("chatInput");
    const chatBox = document.getElementById("chatBox");

    const userMessage = input.value.trim();

    if (userMessage === "") {
        return;
    }

    // Display user message

    const userDiv = document.createElement("div");

    userDiv.className = "message user";
    userDiv.textContent = userMessage;

    chatBox.appendChild(userDiv);


    // Generate demo response

    const message = userMessage.toLowerCase();

    let reply =
        "I can help you with timetable, exams, library, bus tracking and campus services.";


    if (message.includes("timetable")) {

        reply =
            "Today's first class is C Programming at 9:00 AM in Room 204.";

    }

    else if (message.includes("exam")) {

        reply =
            "Your next internal assessment is scheduled for September 10, 2026.";

    }

    else if (message.includes("library")) {

        reply =
            "The library is located near the Academic Block. Use Campus Map for navigation.";

    }

    else if (message.includes("bus")) {

        reply =
            "Your college bus is currently on Main Road and is expected to arrive in about 12 minutes.";

    }

    else if (message.includes("attendance")) {

        reply =
            "Your current overall attendance is 87%. Keep maintaining your attendance.";

    }

    else if (message.includes("hello") || message.includes("hi")) {

        reply =
            "Hello Shali! 👋 How can I help you today?";

    }


    // Display bot response after small delay

    setTimeout(function() {

        const botDiv = document.createElement("div");

        botDiv.className = "message bot";
        botDiv.textContent = reply;

        chatBox.appendChild(botDiv);

        chatBox.scrollTop = chatBox.scrollHeight;

    }, 500);


    input.value = "";
}


// COMPLAINT SUBMISSION

function submitComplaint() {

    alert(
        "Complaint submitted successfully!\n\nComplaint ID: SC1025"
    );

}


// ENTER KEY FOR CHATBOT

document.addEventListener("DOMContentLoaded", function() {

    const input = document.getElementById("chatInput");

    if (input) {

        input.addEventListener("keypress", function(event) {

            if (event.key === "Enter") {
                sendMessage();
            }

        });

    }

});