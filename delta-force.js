
/* =================================
   GAMEHUB - DELTA FORCE COMMUNITY
================================= */  

 (function () {

    const buttons = document.querySelectorAll(".add-friend-btn");

    const STORAGE_KEY = "gamehub_delta_friends";

    let friends = [];

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        friends = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(friends)) {
            friends = [];
        }
    } catch (error) {
        console.error("Could not load friend requests:", error);
    }

    buttons.forEach(function (button) {

        const player = button.dataset.player;

        if (friends.includes(player)) {
            button.textContent = "Request Sent";
            button.disabled = true;
        }

        button.addEventListener("click", function () {

            if (friends.includes(player)) return;

            friends.push(player);

            try {
                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(friends)
                );

                button.textContent = "Request Sent";
                button.disabled = true;

            } catch (error) {
                friends.pop();
                alert("Could not save your request in this browser.");
                console.error(error);
            }

        });

    });

    console.log("Delta Force community initialized!");

})();
console.log(
    "Add Friend buttons found:",
    document.querySelectorAll(".add-friend-btn").length
);
