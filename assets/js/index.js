document.addEventListener("DOMContentLoaded", function() {
    const API_KEY = "eba8b9a7199efdcb0ca1f96879b83c44";
    const BASE_URL = "https://api.themoviedb.org/3";
    const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";
    document.querySelector('a[href*="contact"]').addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'assets/HTML_pages/contact.html';
    });
    
    // DOM Elements
    const moviesGrid = document.getElementById("movies-grid");
    const sectionTitle = document.getElementById("section-title");
    const navLinks = document.querySelectorAll(".nav-link");

    // Movie categories
    const categories = {
        trending: {
            endpoint: "/trending/movie/day",
            title: "Trending Now",
            icon: "fa-fire"
        },
        popular: {
            endpoint: "/movie/popular",
            title: "Popular Movies",
            icon: "fa-star"
        },
        top_rated: {
            endpoint: "/movie/top_rated",
            title: "Top Rated",
            icon: "fa-trophy"
        },
        upcoming: {
            endpoint: "/movie/upcoming",
            title: "Upcoming Movies",
            icon: "fa-calendar-alt"
        }
    };

    // Initialize the page
    fetchMovies("trending");
    setupNavigation();

    // Fetch movies from API
    async function fetchMovies(category) {
        try {
            showLoading();
            
            const response = await fetch(`${BASE_URL}${categories[category].endpoint}?api_key=${API_KEY}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.results || data.results.length === 0) {
                showEmptyState();
                return;
            }
            
            updateUI(category, data.results);
        } catch (error) {
            console.error("Fetch error:", error);
            showError("Failed to load movies. Please try again.");
        }
    }

    // Display movies in the grid
    function displayMovies(movies) {
        moviesGrid.innerHTML = movies.map(movie => `
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="movie-card" onclick="viewMovieDetails(${movie.id})">
                    <img src="${getImageUrl(movie.poster_path)}" 
                         alt="${movie.title}"
                         class="img-fluid"
                         loading="lazy"
                         onerror="this.src='https://via.placeholder.com/500x750?text=No+Poster'">
                    <div class="movie-info">
                        <h3>${movie.title}</h3>
                        <p>${truncateText(movie.overview, 120)}</p>
                        <div class="movie-meta">
                            <span class="rating">⭐ ${movie.vote_average.toFixed(1)}</span>
                            <span>${formatDate(movie.release_date)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join("");
    }

    // Helper functions
    function getImageUrl(posterPath) {
        return posterPath ? `${IMG_BASE_URL}${posterPath}` : 'https://via.placeholder.com/500x750?text=No+Poster';
    }

    function truncateText(text, maxLength) {
        if (!text) return 'No overview available';
        return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
    }

    function formatDate(dateString) {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }

    function showLoading() {
        moviesGrid.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="spinner-border text-danger" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="text-white mt-3">Loading movies...</p>
            </div>
        `;
    }

    function showError(message) {
        moviesGrid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-exclamation-triangle text-danger fa-3x mb-3"></i>
                <h4 class="text-white mb-3">Oops! Something went wrong</h4>
                <p class="text-muted mb-4">${message}</p>
                <button onclick="location.reload()" class="btn btn-danger">
                    <i class="fas fa-sync-alt me-2"></i> Try Again
                </button>
            </div>
        `;
    }

    function showEmptyState() {
        moviesGrid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-film text-muted fa-3x mb-3"></i>
                <h4 class="text-white">No movies found</h4>
                <p class="text-muted">Try another category</p>
            </div>
        `;
    }

    function updateUI(category, movies) {
        sectionTitle.innerHTML = `
            <i class="fas ${categories[category].icon} me-2"></i>
            ${categories[category].title}
        `;
        displayMovies(movies);
    }

    function setupNavigation() {
        navLinks.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const category = e.currentTarget.dataset.category;
                
                // Update active link
                navLinks.forEach(navLink => {
                    navLink.classList.remove("active");
                    navLink.innerHTML = navLink.innerHTML.replace('text-white', 'text-secondary');
                });
                
                e.currentTarget.classList.add("active");
                e.currentTarget.innerHTML = e.currentTarget.innerHTML
                    .replace('text-secondary', 'text-white')
                    .replace(/<i class="fas fa-[^"]+/, `<i class="fas ${categories[category].icon}`);
                
                // Fetch movies for selected category
                fetchMovies(category);
            });
        });
    }

    // Make viewMovieDetails available globally
    window.viewMovieDetails = function(movieId) {
        window.location.href = `HTML_pages/details.html?id=${movieId}`;
    };
});