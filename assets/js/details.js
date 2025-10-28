function displayMovieDetails(movie, credits) {
    const container = document.getElementById("movie-details-container");
    
    
    const img = new Image();
    img.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
    img.alt = movie.title;
    img.className = 'movie-poster';
    
   
    img.onerror = function() {
        this.src = 'https://via.placeholder.com/500x750?text=No+Poster+Available';
    };
    
    container.innerHTML = `
        <div class="movie-header">
            ${img.outerHTML}
            <div class="movie-info">
                <h1>${movie.title}</h1>
                <p class="meta">⭐ ${movie.vote_average} | ${movie.release_date}</p>
            </div>
        </div>
        <div class="movie-content">
            <h3>Overview</h3>
            <p>${movie.overview || 'No overview available.'}</p>
            
            <h3>Details</h3>
            <p>Runtime: ${movie.runtime} minutes</p>
            <p>Genres: ${movie.genres.map(g => g.name).join(', ')}</p>
        </div>
    `;
}