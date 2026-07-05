const hotelContainer = document.getElementById("hotelContainer");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");
const cityButtons = document.querySelectorAll(".city-btn");
const showAllBtn = document.getElementById("showAllBtn");
const priceFilter = document.getElementById("priceFilter");
const ratingFilter = document.getElementById("ratingFilter");

let hotels = [];
let displayedHotels = [];

window.addEventListener("DOMContentLoaded", loadHotels);

async function loadHotels() {
    loader.classList.remove("hidden");
    errorMessage.classList.add("hidden");
    hotelContainer.innerHTML = "";

    try {
        const response = await getAllHotels();

        if (!response) {
            throw new Error("No response");
        }

        if (Array.isArray(response)) {
            hotels = response;
        } else if (Array.isArray(response.data)) {
            hotels = response.data;
        } else if (Array.isArray(response.results)) {
            hotels = response.results;
        } else {
            hotels = [];
        }

        displayedHotels = [...hotels];

        displayHotels(displayedHotels);

    } catch (error) {
        console.error(error);
        loader.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }
}

function displayHotels(hotelList) {

    loader.classList.add("hidden");
    errorMessage.classList.add("hidden");
    hotelContainer.innerHTML = "";

    if (!hotelList.length) {
        hotelContainer.innerHTML = `
            <div class="no-data">
                No Hotels Found
            </div>
        `;
        return;
    }

    hotelList.forEach(hotel => {

        hotelContainer.innerHTML += `
            <div class="hotel-card">

                <img
                    src="${hotel.thumbnail}"
                    alt="${hotel.name}"
                    loading="lazy"
                    decoding="async"
                >

                <div class="hotel-content">

                    <h3>${hotel.name}</h3>

                    <p>📍 ${hotel.location}</p>

                    <p>⭐ ${hotel.rating}</p>

                    <p>₹ ${Number(hotel.price).toFixed(2)}</p>

                    <button
                        class="view-btn"
                        onclick="viewHotel(${hotel.id})">
                        View Details
                    </button>

                </div>

            </div>
        `;

    });

}

function viewHotel(id) {
    window.location.href = `hotel-details.html?id=${id}`;
}

searchInput.addEventListener("input", function () {

    const value = this.value.trim().toLowerCase();

    displayedHotels = hotels.filter(hotel =>
        hotel.name.toLowerCase().includes(value) ||
        hotel.location.toLowerCase().includes(value)
    );

    displayHotels(displayedHotels);

});

cityButtons.forEach(button => {

    button.addEventListener("click", () => {

        const city = button.dataset.city;

        if (!city) {
            displayedHotels = [...hotels];
        } else {
            displayedHotels = hotels.filter(hotel =>
                hotel.location.toLowerCase() === city.toLowerCase()
            );
        }

        displayHotels(displayedHotels);

    });

});

showAllBtn.addEventListener("click", () => {

    displayedHotels = [...hotels];
    searchInput.value = "";
    priceFilter.value = "";
    ratingFilter.value = "";

    displayHotels(displayedHotels);

});

priceFilter.addEventListener("change", function () {

    displayedHotels = [...displayedHotels];

    if (this.value === "low") {

        displayedHotels.sort((a, b) =>
            Number(a.price) - Number(b.price)
        );

    } else if (this.value === "high") {

        displayedHotels.sort((a, b) =>
            Number(b.price) - Number(a.price)
        );

    }

    displayHotels(displayedHotels);

});

ratingFilter.addEventListener("change", function () {

    if (this.value === "") {
        displayedHotels = [...hotels];
    } else {

        const rating = Number(this.value);

        displayedHotels = hotels.filter(hotel =>
            Number(hotel.rating) >= rating
        );

    }

    displayHotels(displayedHotels);

});