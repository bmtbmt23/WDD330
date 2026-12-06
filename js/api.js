import{
    TMDB_API_KEY,
    TMDB_BASE_URL,
    TMDB_IMAGE_URL,
    OMDB_API_KEY,
    OMDB_BASE_URL
} from "./apikey.js";


export async function getMovies(callback){
    try{
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/popular?
            api_key=${TMDB_API_KEY}`
        );
        if (!response.ok){
            throw new Error("Unable to access...");
        }
        const data = await response.json();
        callback(data.results);
    }catch(error){
        console.error("Movie with error:", error);
        callback([]);
    }
}

export async function getMoviesByGenre(genre, callback) {
    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genre}&sort_by=popularity.desc`
        );

        if (!response.ok) {
            throw new Error("Unable to access...");
        }

        const data = await response.json();

        callback(data.results);

    } catch (error) {
        console.error(error);
        callback([]);
    }
}

export {TMDB_IMAGE_URL}; 