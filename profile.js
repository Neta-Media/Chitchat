
// CHITCHAT PROFILE SYSTEM

const photoInput = document.getElementById("photoInput");
const profilePicture = document.getElementById("profilePicture");

const profileForm = document.getElementById("profileForm");


// LOAD SAVED PROFILE

function loadProfile() {
    const savedName = localStorage.getItem("chitchat_name");
    const savedUsername = localStorage.getItem("chitchat_username");
    const savedBio = localStorage.getItem("chitchat_bio");
    const savedPhoto = localStorage.getItem("chitchat_photo");

    if (savedName) {
        document.getElementById("displayName").textContent = savedName;
        document.getElementById("fullName").value = savedName;
    }

    if (savedUsername) {
        document.getElementById("displayUsername").textContent =
            "@" + savedUsername;

        document.getElementById("username").value = savedUsername;
    }

    if (savedBio) {
        document.getElementById("displayBio").textContent = savedBio;
        document.getElementById("bio").value = savedBio;
    }

    if (savedPhoto) {
        profilePicture.src = savedPhoto;
    }

    const privacy = localStorage.getItem("chitchat_privacy");
    const notifications = localStorage.getItem("chitchat_notifications");

    if (privacy) {
        document.getElementById("privacy").value = privacy;
    }

    if (notifications !== null) {
        document.getElementById("notifications").checked =
            notifications === "true";
    }
}


// PROFILE PICTURE PREVIEW

photoInput.addEventListener("change", function(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Please choose an image smaller than 2MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {
        profilePicture.src = reader.result;

        localStorage.setItem(
            "chitchat_photo",
            reader.result
        );
    };

    reader.readAsDataURL(file);
});


// SAVE PROFILE DETAILS

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim();
    const bio = document.getElementById("bio").value.trim();

    if (!name || !username) {
        alert("Please enter your name and username.");
        return;
    }

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        alert("Username must be 3-20 characters and contain only letters, numbers or underscores.");
        return;
    }

    localStorage.setItem("chitchat_name", name);
    localStorage.setItem("chitchat_username", username);
    localStorage.setItem("chitchat_bio", bio);

    document.getElementById("displayName").textContent = name;
    document.getElementById("displayUsername").textContent =
        "@" + username;
    document.getElementById("displayBio").textContent =
        bio || "Welcome to my ChitChat profile!";

    alert("Your profile has been updated!");
});


// SAVE PERSONAL SETTINGS

document.getElementById("saveSettings").addEventListener("click", function() {
    const privacy = document.getElementById("privacy").value;
    const notifications = document.getElementById("notifications").checked;

    localStorage.setItem("chitchat_privacy", privacy);
    localStorage.setItem("chitchat_notifications", notifications);

    alert("Your personal settings have been saved!");
});


// START PROFILE

loadProfile();
