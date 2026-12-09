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


function displayMovies(movies) {
    movieContainer.innerHTML = "";
    if (movies.length === 0) {
        movieContainer.textContent = "No movies found.";
        return;
    }
    searchMessage.textContent = "";
    movies.forEach(movie => {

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
        `;

        movieContainer.appendChild(card);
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

// Load HTML using AJAX
async function loadHTML(elementID, file) {

    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error("Unable to load " + file);
        }

        const html = await response.text(); 
        document.querySelector(`#${elementID}`).innerHTML = html;

        if (elementID === "footer") {
            let d = new Date();
            document.getElementById("currentYear").innerHTML =
                `&copy;${d.getFullYear()} Bruna Beck`;
            document.getElementById("lastModified").textContent =
                `Last Modified: ${document.lastModified}`;
        }

    } catch (error) {
        console.error("AJAX loading error:", error);
    }
}

// Load header and footer
async function initializePage() {
    await loadHTML("header", "ajax/header.html");
    await loadHTML("footer", "ajax/footer.html");
}
initializePage();
