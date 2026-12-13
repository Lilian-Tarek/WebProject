const rooms = [
  {
    id: 1,
    name: "Single Economy",
    type: "Single",
    price: 100,
    capacity: 1,
    image: "../Images/room-1.jpeg",
  },
  {
    id: 2,
    name: "Single Basic",
    type: "Single",
    price: 150,
    capacity: 1,
    image: "../Images/room-2.jpeg",
  },
  {
    id: 3,
    name: "Single Standard",
    type: "Single",
    price: 250,
    capacity: 1,
    image: "../Images/room-3.jpeg",
  },
  {
    id: 4,
    name: "Single Deluxe",
    type: "Single",
    price: 300,
    capacity: 1,
    image: "../Images/room-4.jpeg",
  },
  {
    id: 5,
    name: "Double Economy",
    type: "Double",
    price: 200,
    capacity: 2,
    image: "../Images/room-5.jpeg",
  },
  {
    id: 6,
    name: "Double Basic",
    type: "Double",
    price: 250,
    capacity: 2,
    image: "../Images/room-6.jpeg",
  },
  {
    id: 7,
    name: "Double Standard",
    type: "Double",
    price: 300,
    capacity: 2,
    image: "../Images/room-7.jpeg",
  },
  {
    id: 8,
    name: "Double Deluxe",
    type: "Double",
    price: 400,
    capacity: 2,
    image: "../Images/room-8.jpeg",
  },
  {
    id: 9,
    name: "Family Economy",
    type: "Family",
    price: 300,
    capacity: 3,
    image: "../Images/room-9.jpeg",
  },
  {
    id: 10,
    name: "Family Basic",
    type: "Family",
    price: 350,
    capacity: 4,
    image: "../Images/room-10.jpeg",
  },
  {
    id: 11,
    name: "Family Standard",
    type: "Family",
    price: 400,
    capacity: 5,
    image: "../Images/room-11.jpeg",
  },
  {
    id: 12,
    name: "Family Deluxe",
    type: "Family",
    price: 500,
    capacity: 6,
    image: "../Images/room-12.jpeg",
  },
];


const titleInput = document.getElementById("title");
const typeInput = document.getElementById("type");
const guestsInput = document.getElementById("guests");
const priceInput = document.getElementById("price");

const container = document.getElementById("roomsContainer");

function displayRooms() {
  let title = titleInput.value.toLowerCase();
  let type = typeInput.value;
  let guests = Number(guestsInput.value);
  let price = priceInput.value;

  container.innerHTML = "";

  let found = [];

  for (let i = 0; i < rooms.length; i++) {
    if (
      rooms[i].name.toLowerCase().includes(title) &&
      (type === "All" || rooms[i].type === type) &&
      (!guests || rooms[i].capacity >= guests) &&
      (price === "All" || rooms[i].price <= Number(price))
    ) {
      found.push(rooms[i]);
    }
  }

  if (found.length === 0) {
    container.innerHTML = "<p class='text-center'>No rooms found</p>";
  }

  for (let i = 0; i < found.length; i++) {
    container.innerHTML += `
      <div class="col-12 col-md-6 col-lg-4 mb-4">
        <div class="card h-100">
          <img src="${found[i].image}" class="card-img-top" alt="${found[i].name}">
          <div class="card-body">
            <h2 class="card-title fw-bold">${found[i].name}</h2>
            <hr/>
<div class="d-flex justify-content-between">
       <div class="d-flex flex-column gap-0">
            <p class="fw-medium fs-4 text-black m-0">$${found[i].price}</p> 
           <span class="text-secondary">per night</span> 
</div>
<p><i class="fa-solid fa-users fs-4 ms-2"></i>
            Up to ${found[i].capacity} </p></div>
            <a href="../RoomDetails/RoomDetails.html?id=${i}" class="btn btn-dark my-3">View Details <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    `;
  }
}

titleInput.addEventListener("input", displayRooms);
typeInput.addEventListener("change", displayRooms);
guestsInput.addEventListener("input", displayRooms);
priceInput.addEventListener("change", displayRooms);

displayRooms();
