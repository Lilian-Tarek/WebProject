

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





