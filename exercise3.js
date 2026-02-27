const userGrid = document.getElementById("userGrid");

const toggle_btn = document.getElementById("viewToggleBtn");

const delete_input = document.getElementById("deleteIdInput");

const delete_button = document.getElementById("deleteBtn");

const sortbygrp_button = document.getElementById("sortByGroupBtn");

const sortIDbtn = document.getElementById("sortByIdBtn");

let users = [];

async function retrieveData() {
    try {
        const response = await fetch(
            "https://69a1dec02e82ee536fa26d2a.mockapi.io/users_api",
        );
        const data = await response.json();
        users = data;
        render(users);

        console.log("Users have been stored:", users);
    } catch (error) {
        console.error("Could not fetch Users:", error);
    }
}

document.addEventListener("DOMContentLoaded", retrieveData);

function render(userList) {
    const user_template = userList.map(user => `
    <article class="user-card">
        <h3>${user.first_name ?? ""}</h3>
        <p>first_name: ${user.first_name ?? ""}</p>
        <p>user_group: ${user.user_group ?? ""}</p>
        <p>id: ${user.id ?? ""}</p>
    </article>
    `).join('');

    userGrid.innerHTML = user_template;
}

toggle_btn.addEventListener("click", () => {
    console.log(userGrid.classList.contains("grid-view"));
    if (userGrid.classList.contains('grid-view')) {
        userGrid.classList.remove('grid-view');
        userGrid.classList.add('list-view');
    }
    else {
        userGrid.classList.remove('list-view');
        userGrid.classList.add('grid-view');
    }
});

sortbygrp_button.addEventListener("click", () => {
    users.sort((a, b) => {
        const groupA = a.user_group ?? 0;
        const groupB = b.user_group ?? 0;

        return groupA - groupB;
    });

    render(users);
});

sortIDbtn.addEventListener("click", () => {
    users.sort((a, b) => {
        const ida = a.id;
        const idb = b.id;

        return ida - idb;

    });
    render(users)
});

delete_button.addEventListener("click", async () => {
    const idToDelete = delete_input.value.trim();

    if (!idToDelete) {
        console.error("Invalid ID: Please enter a user ID.");
        return;
    }

    
    const userIndex = users.findIndex(user => user.id == idToDelete);
    if (userIndex === -1) {
        console.error(`No matching user found with ID: ${idToDelete}`);
        return;
    }

    try {
        
        const response = await fetch(`https://69a1dec02e82ee536fa26d2a.mockapi.io/users_api/${idToDelete}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`API deletion failed: ${response.statusText}`);
        }

        
        users.splice(userIndex, 1);

        
        render(users);

        
        delete_Input.value = "";
        console.log(`User with ID ${idToDelete} successfully deleted.`);

    } catch (error) {
        console.error("Error during deletion process:", error.message);
    }
});


