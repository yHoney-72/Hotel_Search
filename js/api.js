const BASE_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

async function request(url, options = {}) {
    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error(error);
        return null;
    }
}

async function getAllHotels() {
    return await request(BASE_URL);
}

async function getHotelById(id) {
    return await request(`${BASE_URL}${id}/`);
}

async function searchHotels(search) {
    return await request(`${BASE_URL}?search=${encodeURIComponent(search)}`);
}

async function filterByName(name) {
    return await request(`${BASE_URL}?name=${encodeURIComponent(name)}`);
}

async function filterByLocation(location) {
    return await request(`${BASE_URL}?location=${encodeURIComponent(location)}`);
}

async function filterByPrice(price) {
    return await request(`${BASE_URL}?price=${price}`);
}

async function filterByPriceRange(minPrice, maxPrice) {
    return await request(`${BASE_URL}?min_price=${minPrice}&max_price=${maxPrice}`);
}

async function filterByRating(rating) {
    return await request(`${BASE_URL}?rating=${rating}`);
}

async function filterByRatingRange(minRating, maxRating) {
    return await request(`${BASE_URL}?min_rating=${minRating}&max_rating=${maxRating}`);
}

async function sortHotels(orderBy) {
    return await request(`${BASE_URL}?ordering=${orderBy}`);
}

async function paginateHotels(limit, skip) {
    return await request(`${BASE_URL}?limit=${limit}&skip=${skip}`);
}