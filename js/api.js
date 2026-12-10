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
            `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=10751&include_adult=false&sort_by=popularity.desc`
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
            `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genre}&include_adult=false&sort_by=popularity.desc`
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

export async function searchMovies(search, callback) {
    try {

        const response = await fetch(
            `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(search)}&include_adult=false`
        );
        if (!response.ok) {
            throw new Error("Unable to search movies");
        }
        const data = await response.json();
        callback(data.results);
    } catch (error) {
        console.error("Search error:", error);
        callback([]);
    }
}
export { TMDB_IMAGE_URL };

export async function getOMbMovie(title){
    try{
        const response = await fetch(
            `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(title)}`
        );
        if (!response.ok){
            throw new Error("Not able to access OMDb");
        }
        const data = await response.json();
        if (data.Respose === "False"){
            throw new Error(data.Error);
        }
        return data;
    } catch (error) {
        console.error("OMDb error:", error);
        return null;
    }
}

export {TMDB_IMAGE_URL};