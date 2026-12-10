import {
    getMovies,
    searchMovies,
    getMoviesByGenre,
    TMDB_IMAGE_URL
} from "./api.js";

// to select HTML from index.html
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
    if (moviesArray.length === 0) {
        movieContainer.textContent = "No movies found.";
        return;
    }
    searchMessage.textContent = `Found ${moviesArray.length} movies.`;
    moviesArray.forEach(movie => {

        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.poster_path
                ? TMDB_IMAGE_URL + movie.poster_path
                : "images/no-poster.jpg"}"
                alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p>${movie.overview || "No description available."}</p>

            <p>Release: ${movie.release_date || "N/A"}</p>

            <p>Rating: ${movie.vote_average?.toFixed(1) || "N/A"}</p>

             <button class="favorite-btn" type="button">
                🌟 Add to Favorites
            </button>
        `;

        movieContainer.appendChild(card);

        //To save movie to favorites file.
        card.querySelector(".favorite-btn")
        .addEventListener("click", () =>  {
            saveFavorite(movie);
        });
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