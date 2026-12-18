
// ChitChat Group Chat System

const groupList = document.getElementById("groupList");
const groupSearch = document.getElementById("groupSearch");
const createGroupButton = document.getElementById("createGroupButton");

const activeGroupName = document.getElementById("activeGroupName");
const activeGroupAvatar = document.getElementById("activeGroupAvatar");
const groupMessages = document.getElementById("groupMessages");
const memberCount = document.getElementById("memberCount");

const groupMessageForm = document.getElementById("groupMessageForm");
const groupMessageInput = document.getElementById("groupMessageInput");
const groupInfoButton = document.getElementById("groupInfoButton");

let currentGroup = "Creative Circle";

// Switch groups
function openGroup(group) {
    document.querySelectorAll(".group-item").forEach(item => {
        item.classList.remove("active");
    });

    group.classList.add("active");

    currentGroup = group.dataset.name;

    activeGroupName.textContent = currentGroup;
    activeGroupAvatar.textContent = group.dataset.initials;

    groupMessages.innerHTML =
        '<div class="group-date">Today</div>';

    memberCount.textContent = "3 members";
}

// Existing group buttons
document.querySelectorAll(".group-item").forEach(group => {
    group.addEventListener("click", function() {
        openGroup(group);
    });
});

// Send group messages
groupMessageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = groupMessageInput.value.trim();

    if (text === "") return;

    const message = document.createElement("div");
    message.className = "group-message sent";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    const time = document.createElement("small");

    time.textContent = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    message.appendChild(paragraph);
    message.appendChild(time);

    groupMessages.appendChild(message);

    groupMessageInput.value = "";

    groupMessages.scrollTop = groupMessages.scrollHeight;
});

// Search groups
groupSearch.addEventListener("input", function() {
    const search = groupSearch.value.toLowerCase();

    document.querySelectorAll(".group-item").forEach(group => {
        const name = group.dataset.name.toLowerCase();

        group.style.display = name.includes(search) ? "flex" : "none";
    });
});

// Create a group
createGroupButton.addEventListener("click", function() {
    const name = prompt("Enter your new group name:");

    if (!name || !name.trim()) return;

    const cleanName = name.trim();

    const initials = cleanName
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

    const group = document.createElement("button");

    group.className = "group-item";
    group.dataset.name = cleanName;
    group.dataset.initials = initials;

    group.innerHTML = `
        <div class="group-avatar">${initials}</div>
        <div class="group-details">
            <strong></strong>
            <span>New group created</span>
        </div>
    `;

    group.querySelector("strong").textContent = cleanName;

    groupList.prepend(group);

    group.addEventListener("click", function() {
        openGroup(group);
    });

    group.click();
});

// Group information
groupInfoButton.addEventListener("click", function() {
    alert(
        "Group: " + currentGroup +
        "\nMembers: " + memberCount.textContent
    );
});

console.log("ChitChat Group Chat loaded!");
