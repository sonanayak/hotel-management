// ROOM DATA (30 Rooms)
const rooms = [
  {
    name: "Deluxe City View",
    price: "₹4,499 / night",
    img: "https://sitecore-cd-imgr.shangri-la.com/MediaFiles/E/3/6/%7BE364D47B-D479-4343-A312-2A46264193AE%7DCity%20view%20twin.jpg",
  },
  {
    name: "Premium Suite",
    price: "₹6,999 / night",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    name: "Royal King Room",
    price: "₹7,499 / night",
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39",
  },
  {
    name: "Luxury Ocean View",
    price: "₹8,999 / night",
    img: "https://www.sripanwa.com/images/villas/two-bedroom-pool-villa-ocean-sunset-view-phuket-sri-panwa-luxury-resort.jpg",
  },
  {
    name: "Honeymoon Suite",
    price: "₹9,499 / night",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
  },
  {
    name: "Executive Business Suite",
    price: "₹10,299 / night",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  },
  {
    name: "Twin Sharing Deluxe",
    price: "₹4,099 / night",
    img: "https://assets.simplotel.com/simplotel/image/upload/x_0,y_218,w_4288,h_2412,r_0,c_crop,q_80,fl_progressive/w_900,f_auto,c_fit/pride-ananya-resort-puri/4._Dlx_Twin_l0ffrg?1762905600077",
  },
  {
    name: "Couple Paradise Room",
    price: "₹5,299 / night",
    img: "https://images.unsplash.com/photo-1540518614846-7eded433c457",
  },
  {
    name: "Presidential Suite",
    price: "₹15,999 / night",
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
  },
  {
    name: "Skyline Penthouse",
    price: "₹12,999 / night",
    img: "https://thumbs.dreamstime.com/b/comfortable-sofa-chaise-lounge-inviting-relaxation-luxurious-penthouse-apartment-glowing-warmly-dusk-stunning-391098084.jpg",
  },
  {
    name: "Luxury Family Suite",
    price: "₹7,899 / night",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
  {
    name: "Garden View Deluxe",
    price: "₹4,299 / night",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  },
  {
    name: "Classic Heritage Room",
    price: "₹5,999 / night",
    img: "https://images.unsplash.com/photo-1554995207-c18c203602cb",
  },
  {
    name: "Modern Elite Room",
    price: "₹6,199 / night",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
  },
  {
    name: "Studio Apartment Room",
    price: "₹5,499 / night",
    img: "https://cdn.mos.cms.futurecdn.net/8q2tacjZ67d5UmKwGCM46H.jpg",
  },
  {
    name: "Lake Side Suite",
    price: "₹8,499 / night",
    img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/174519208.jpg?k=a0c5eaf1ea27aab9f4dceaf88bd3d0587ab32c674861b30aac4d36c6372cb0d8&o=",
  },
  {
    name: "Classic Double Bed",
    price: "₹3,899 / night",
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd",
  },
  {
    name: "Luxury King Suite",
    price: "₹9,799 / night",
    img: "https://images.unsplash.com/photo-1551516594-56cb78394645",
  },
  {
    name: "Private Pool Villa",
    price: "₹18,999 / night",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
  },
  {
    name: "Boutique Designer Room",
    price: "₹6,899 / night",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
  },
  {
    name: "Elite Diamond Suite",
    price: "₹14,999 / night",
    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/39/ec/2d/standart-room.jpg?w=900&h=500&s=1",
  },
  {
    name: "Budget Classic Room",
    price: "₹2,999 / night",
    img: "https://media.designcafe.com/wp-content/uploads/2021/11/22181653/an-earthy-theme-makes-for-the-perfect-classic-bedroom-design.jpg",
  },
  {
    name: "Sunset View Room",
    price: "₹5,999 / night",
    img: "https://images.stockcake.com/public/a/9/c/a9c1a056-25fd-4b7e-bfc1-6430ba420354_large/sunset-bedroom-view-stockcake.jpg",
  },
  {
    name: "Royal Diamond Villa",
    price: "₹19,999 / night",
    img: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a",
  },
  {
    name: "Business Class Single",
    price: "₹4,299 / night",
    img: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
  },
  {
    name: "Couple Romantic Suite",
    price: "₹11,499 / night",
    img: "https://media.designcafe.com/wp-content/uploads/2019/12/17054426/romantic-bedroom-design-ideas-for-married-couples.jpg",
  },
  {
    name: "Penthouse Sky Lounge",
    price: "₹16,999 / night",
    img: "https://i.pinimg.com/736x/fe/41/c8/fe41c8d861600aa87bc50f2b0fad1a1f.jpg",
  },
  {
    name: "Island Theme Room",
    price: "₹7,299 / night",
    img: "https://dropinblog.net/34246798/files/featured/Create_Beach-Themed_Coastal_Bedroom_Easily_For_Your_Living_Room-_Main_2.jpg",
  },
  {
    name: "Minimalist Zen Room",
    price: "₹6,099 / night",
    img: "https://nazmiyalantiquerugs.com/wp-content/uploads/2020/01/minimalist-interior-design-style-moroccan-rug-nazmiyal.jpg",
  },
  {
    name: "Grand Regal Suite",
    price: "₹13,499 / night",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  },
];

// Generate Room Cards
const roomsContainer = document.getElementById("roomsContainer");

rooms.forEach((room) => {
  const roomCard = document.createElement("div");
  roomCard.classList.add("room-card");

  roomCard.innerHTML = `
    <div class="room-img">
      <img src="${room.img}" alt="${room.name}">
    </div>
    <div class="room-details">
      <h3>${room.name}</h3>
      <div class="room-features">
        <span><i class="fas fa-bed"></i> King Bed</span>
        <span><i class="fas fa-wifi"></i> Free WiFi</span>
        <span><i class="fas fa-utensils"></i> Breakfast</span>
      </div>
      <p class="room-price">${room.price}</p>
      <button class="book-btn"><i class="fas fa-calendar-check"></i> Book Now</button>
    </div>
  `;

  roomsContainer.appendChild(roomCard);

  // Add event listener for modal booking
  roomCard.querySelector(".book-btn").addEventListener("click", () => {
    document.getElementById("roomType").value = room.name;
    document.getElementById("bookingModal").style.display = "block";
  });
});
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Booking confirmed! Thank you for choosing us.");
});

// Close Modal
document.getElementById("closeModal").onclick = () => {
  document.getElementById("bookingModal").style.display = "none";
};

// Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const modeText = document.body.classList.contains("dark-mode")
    ? "Light Mode"
    : "Dark Mode";

  document.getElementById("themeToggle").innerHTML = `
    <i class="fas fa-moon"></i> ${modeText}
  `;
});

// Close modal on outside click
window.onclick = (e) => {
  const modal = document.getElementById("bookingModal");
  if (e.target == modal) modal.style.display = "none";
};
