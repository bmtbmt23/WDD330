import {
    getMovies,
    searchMovies,
    getMoviesByGenre,
    TMDB_IMAGE_URL
} from "./api.js";

// to select HTML from index.html
const heroMovieContainer = document.querySelector("#hero-movie-container");
const movieContainer2 = document.querySelector("#movie-container2");
const movieContainer = document.querySelector("#movie-container");
const searchMessage = document.querySelector("#search-message");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const categoryButtons = document.querySelectorAll(".category-btn");

// Using array to store movies information from the API
let moviesArray = [];

function displayMovies(movies) {

    // To save API results
    moviesArray = movies;

    movieContainer.innerHTML = "";
    heroMovieContainer.innerHTML = "";
    movieContainer2.innerHTML = "";

    if (moviesArray.length === 0) {
        movieContainer.textContent = "No movies found.";
        searchMessage.textContent = "No movies found.";
        return;
    }

    searchMessage.textContent = `Found ${moviesArray.length} movies.`;

    // To display movies using callback
    moviesArray.forEach(movie => {

        const card = document.createElement("div");
        card.classList.add("movie-card");

        // To display movie images from TMDB API
        card.innerHTML = `
            <img src="${movie.poster_path
                ? TMDB_IMAGE_URL + movie.poster_path
                : "images/no-poster.jpg"}"
                alt="${movie.title}">
        `;

        // To display movie images inside Family Movie Night
        movieContainer.appendChild(card);
    });

    // To duplicate movie images for continuous animation
    moviesArray.forEach(movie => {

        const card = document.createElement("div");
        card.classList.add("movie-card");

        // To display duplicated movie images
        card.innerHTML = `
            <img src="${movie.poster_path
                ? TMDB_IMAGE_URL + movie.poster_path
                : "images/no-poster.jpg"}"
                alt="${movie.title}"
                aria-hidden="true">
        `;

        movieContainer.appendChild(card.cloneNode(true));
        heroMovieContainer.appendChild(card.cloneNode(true));
        movieContainer2.appendChild(card.cloneNode(true));
    });
}

// To load movies
searchMessage.textContent = "Loading movies...";
getMovies(displayMovies);

// To search movies using callback
searchForm.addEventListener("submit", event => {

    event.preventDefault();

    const search = searchInput.value.trim();

    if (search) {
        searchMessage.textContent = "Searching movies...";
        searchMovies(search, displayMovies);
    }
});

// Search movies by category
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        searchMessage.textContent = "Loading movies...";
        getMoviesByGenre(button.dataset.genre, displayMovies);
    });
});

const ageForm = document.querySelector("#age-form");

ageForm.addEventListener("submit", event => {

    event.preventDefault();

    const childAge = document.querySelector("#child-age").value;

    if (childAge) {

        localStorage.setItem("childAge", childAge);

        searchMessage.textContent =
            `Age ${childAge} profile selected.`;
    }
});