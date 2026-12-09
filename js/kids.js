import{
    getMovies,
    getMoviesByGenre,
    searchMovies,
    TMDB_IMAGE_URL
} from "./api.js";

const container = document.querySelector("#kids-movie-container");
const message = document.querySelector("#kids-message");

//To display movies using callback
function displayMovies(movies){
    container.innerHTML = "";

    if (!movies.length) {
        message.textContent = "No movies found.";
        return;
    }

    message.textContent = "";

    movies.forEach(movie => {
        //To create a new HTML card for the movie
        const card = document.createElement("div");
        card.classList.add("movie-car");

        card.innerHTML = `
            <img src="${movie.poster_path ? TMDB_IMAGE_URL + movie.poster_path : "images/no-poster.jpg"}"
                 alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p>${movie.overview || "No description available."}</p>

            <p>Release: ${movie.release_date || "N/A"}</p>

            <p>Rating: ${movie.vote_average?.toFixed(1) || "N/A"}</p>
        `;

        container.appendChild(card);

    });
}
getMovies(displayMovies); 

document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        getMoviesByGenre(button.dataset.genre, displayMovies);
    });
});

document.querySelector("#kids-search-form").addEventListener("submit", event => {
    event.preventDefault();
    const search = document.querySelector("#kids-search-input").value.trim();
    if (search) {
        searchMovies(search, displayMovies);
    }

});

// To load header and footer using AJAX 
function loadHTML(id, file) {

    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.querySelector(`#${id}`).innerHTML = data;
        })
        .catch(error => console.log("Error loading page:", error));
 }

//to load header and footer 
loadHTML("header", "ajax/header.html");
loadHTML("footer", "ajax/footer.html");