//To load Time and Date
let d = new Date();
document.getElementById("currentYear").innerHTML = `&copy;${d.getFullYear()} Bruna Beck`;
document.getElementById("lastModified").textContent = `lastModified: ${document.lastModified}`;

//To import and search Movies
import {getMovies, searchMovies} from ".api.js";

//To AJAX load header and footer 
async function loadHTML(elementID, file){
    try{
        const responde = await fetch(file);

        if(!responde.ok){
            throw new Error("Unable to load" + file);
        }
        const html = await Response.text();
        document.querySelector(`#${elementId}`).innerHTML = html;
    }catch (error){
        console.error(error);
    }
}

// To AJAX load websites
async function initializePage(){
    await loadHTML("header", "ajax/header.html");
    await loadHTML("footer", "ajax/footer.html");

    getMovies(displayMovies);
    loadFavorites();
}
initializePage();

/* To Import Movies Functions */
import {
    getMovies,
    searchMovies,
    getMoviesByGenre,
    TMDB_IMAGE_URL
} from "./api.js";

import {
    getFavorites,
    saveFavorite,
    removeFavorite
} from "./apikey.js";

const movieContainer = document.querySelector("#movie-container");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const searchMessage = document.querySelector("#search-message");
const categoryButtons = document.querySelectorAll(".category-btn");
const favoritesContainer = document.querySelector("#favorites-container");

function displayMovies(movies) {
    movieContainer.innerHTML = "";
    if (movies.length === 0) {
        movieContainer.textContent = "No movies found.";
        return;
    } 
}
