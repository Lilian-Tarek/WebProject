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

const params = new URLSearchParams(window.location.search);
let roomId = params.get("id");

const breadcrumbLink = document.getElementById('breadcrumb-link');
const img = document.getElementById("mainImage");
const firstThumbnail = document.getElementById('first-thumbnail');
const secondThumbnail = document.getElementById('scnd-thumbnail');
const thirdThumbnail = document.getElementById('third-thumbnail');
const fourthThumbnail = document.getElementById('frth-thumbnail');
const arr = [firstThumbnail, secondThumbnail, thirdThumbnail, fourthThumbnail];
const header = document.getElementById('header');
const price = document.getElementById('price');
const capacity = document.getElementById('capacity');
const savedId = roomId;
let edit = true;
const savedEdit = changeContent();

function changeContent(){
breadcrumbLink.innerHTML = rooms[roomId].name;
img.src = rooms[roomId].image;
header.innerHTML = rooms[roomId].name;
price.innerHTML = `$${rooms[roomId].price} <sub style="font-size: 16px; font-weight: 400">per night</sub>`;
capacity.innerHTML = rooms[roomId].capacity;

let roomName = rooms[roomId].image.slice(2,);

for(let i = 0 ; i < 4 ; i++){
  if (arr[i].src.includes(roomName)){
    edit = false;
    break;
  }
}

if(edit){
  firstThumbnail.src = rooms[roomId].image;
}
return edit;
}

let counter = 1;
const cntBtn = document.getElementById('cnt-btn');

function countUp(){
  if(counter !== 7)
  cntBtn.innerHTML = ++counter;
}
function countDown(){
  if(counter !== 1)
    cntBtn.innerHTML = --counter;
}


function changeImage(thumbnail) {
  // Update main image source
  const mainImg = document.getElementById("mainImage");
  mainImg.src = thumbnail.src.replace("w=600", "w=1200");
  
  // Update active border highlight
  document.querySelectorAll(".thumb-img").forEach((img) => {
    img.classList.remove("border", "border-2", "border-primary");
  });
  thumbnail.classList.add("border", "border-2", "border-success");
  thumbnail.style.setProperty("border-color", "#005c5c", "important");
}

function changeFirstImage(thumbnail) {
  changeImage(thumbnail);
  if(!savedEdit)
    roomId = 4;
  else
    roomId = savedId;
  changeContent();
}

function changeOtherImage(thumbnail,index) {
  changeImage(thumbnail);
  roomId = index;
  changeContent();
}

const bookingName = document.getElementById("bookingRoomName");
const bookingImage = document.getElementById("bookingImage");
const bookingPrice = document.getElementById("bookingPrice");
const nightPrice = document.getElementById("nightPrice");
const nightCount = document.getElementById("nightCount");
const totalPrice = document.getElementById("totalPrice");

function changeModal(){
bookingName.innerHTML = rooms[roomId].name;
bookingImage.src = rooms[roomId].image;
bookingPrice.innerHTML= `$${rooms[roomId].price}`;
nightPrice.innerHTML= `$${rooms[roomId].price}`;
nightCount.innerHTML= counter;
totalPrice.innerHTML= `$${counter * rooms[roomId].price}`;
}


