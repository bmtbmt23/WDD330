
import {
    getMovies,
    getMoviesByGenre,
    searchMovies,
    TMDB_IMAGE_URL
} from "./api.js";

// to select HTML from kids.html
const container = document.querySelector("#kids-movie-container");
const message = document.querySelector("#kids-message");

// Using array to store movies information from the API
let kidsMoviesArray = [];

// To display movies using callback
function displayMovies(movies) {

    // To save API results
    kidsMoviesArray = movies;

    // To clear previous movies
    container.innerHTML = "";

    if (kidsMoviesArray.length === 0) {
        message.textContent = "No movies found.";
        return;
    }

    message.textContent = `Found ${kidsMoviesArray.length} movies.`;

    movies.forEach(movie => {

        // To create a new HTML card for the movie
        const card = document.createElement("div");
        card.classList.add("movie-card");

        // To display movie images and information from TMDB API
        card.innerHTML = `
            <img src="${movie.poster_path
                ? TMDB_IMAGE_URL + movie.poster_path
                : "../images/no-poster.jpg"}"
                alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p>${movie.overview || "No description available."}</p>

            <p>Release: ${movie.release_date || "N/A"}</p>

            <p>Rating: ${movie.vote_average?.toFixed(1) ?? "N/A"}</p>

            <button class="favorite-btn" type="button">
                🌟 Add to Favorites
            </button>
        `;

        // FIX: Add movie card to the Kids movie container
        container.appendChild(card);

        // To save movie to favorites file
        card.querySelector(".favorite-btn")
            .addEventListener("click", () => {
                saveFavorite(movie);
            });

    });
}

// To load movies
message.textContent = "Loading Movies...";
getMovies(displayMovies);


// Search movies by category
document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", () => {

        message.textContent = "Loading Movies...";

        getMoviesByGenre(button.dataset.genre, displayMovies);
    });

});


// To search movies using callback
document.querySelector("#kids-search-form").addEventListener("submit", event => {

    event.preventDefault();

    const search = document.querySelector("#kids-search-input").value.trim();

    if (search) {

        message.textContent = "Searching movies...";

        searchMovies(search, displayMovies);
    }

});
