

const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function (event) {

    const roomsSection = document.getElementById("rooms");

    // Check if Rooms Section exists
    if (roomsSection) {

        event.preventDefault();

        roomsSection.scrollIntoView({
            behavior: "smooth"
        });

    } else {

        event.preventDefault();

        alert("Our rooms section will be available soon!");

    }

});



const roomButtons = document.querySelectorAll(
    ".quick-view-btn, .view-details-btn"
);

roomButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const roomName = this.dataset.room;

        if (this.classList.contains("quick-view-btn")) {

            alert("Quick View: " + roomName);

        } else {

            alert("Room Details: " + roomName);

        }

    });

});


// ================= ABOUT SECTION BUTTON =================

const aboutBtn = document.getElementById("aboutBtn");

aboutBtn.addEventListener("click", function (event) {

    event.preventDefault();

    alert("Discover more about our resort!");

});


