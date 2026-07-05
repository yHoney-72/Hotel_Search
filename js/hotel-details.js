
const params = new URLSearchParams(window.location.search);
const hotelId = params.get("id");
const mainContent = document.getElementById("main-content");

loadHotelDetails();

async function loadHotelDetails() {

    if (!hotelId) {
        mainContent.innerHTML = "<h2>No hotel specified.</h2>";
        return;
    }

    // Try fetching the single hotel first
    let response = await getHotelById(hotelId);

    if (!response) {
        // Fallback: fetch all hotels and find the item
        const all = await getAllHotels();
        if (!all) {
            mainContent.innerHTML = "<h2>Unable to load hotel details.</h2>";
            return;
        }

        if (Array.isArray(all)) {
            response = all.find(item => String(item.id) === String(hotelId));
        } else if (Array.isArray(all.data)) {
            response = all.data.find(item => String(item.id) === String(hotelId));
        } else if (Array.isArray(all.results)) {
            response = all.results.find(item => String(item.id) === String(hotelId));
        }
    }

    // Normalize hotel object
    let hotel = null;
    if (!response) {
        hotel = null;
    } else if (Array.isArray(response)) {
        hotel = response.find(item => String(item.id) === String(hotelId));
    } else if (response && response.data && response.data.id) {
        hotel = response.data;
    } else if (response && response.id) {
        hotel = response;
    } else if (response && response.hotel) {
        hotel = response.hotel;
    } else {
        hotel = response;
    }

    if (!hotel) {
        mainContent.innerHTML = "<h2>Hotel not found.</h2>";
        return;
    }

    displayHotelDetails(hotel);

}

function displayHotelDetails(hotel) {

    const photos = hotel.photos
        .map(photo => `<img src="${photo}" alt="${hotel.name}">`)
        .join("");

    mainContent.innerHTML = `
        <section class="container">

            <br>

            <button class="view-btn" onclick="history.back()">
                ← Back
            </button>

            <br><br>

            <img src="${hotel.thumbnail}" alt="${hotel.name}" class="hotel-banner">

            <br>

            <h1>${hotel.name}</h1>

            <p><strong>📍 Location:</strong> ${hotel.location}</p>

            <p><strong>⭐ Rating:</strong> ${hotel.rating}</p>

            <p><strong>💰 Price:</strong> ₹${Number(hotel.price).toFixed(2)}</p>

            <br>

            <p>${hotel.description}</p>

            <br>

            <h2>Photos</h2>

            <div class="photo-gallery">
                ${photos}
            </div>

            <br><br>

        </section>
    `;

}