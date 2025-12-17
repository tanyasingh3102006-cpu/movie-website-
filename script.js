let APIKey = "677ce260"; 
let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");

const getData = async (movie) => {
    try {
        let fetchData = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${APIKey}`);
        let movieData = await fetchData.json();

        document.querySelector(".card").innerHTML = "";

        if (movieData.Response === "True") {
            let div = document.createElement("div");
            div.classList.add("movieCard");
            div.innerHTML = `
                <img src="${movieData.Poster !== "N/A" ? movieData.Poster : 'default.jpg'}" 
                     alt="${movieData.Title}">
                <div class="cardText">
                    <h1><span>${movieData.Title}</span></h1>
                    <p>Year: <span>${movieData.Year}</span></p>
                    <p>Type: <span>${movieData.Type}</span></p>
                    <p>IMDB ID: <span>${movieData.imdbID}</span></p>
                    <p>
                      <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(movieData.Title + " trailer")}" 
                         target="_blank" 
                         style="color: blue; text-decoration: underline;">
                        📺 Watch Trailer
                      </a>
                    </p>
                </div>
            `;
            document.querySelector(".card").appendChild(div);
        } else {
            document.querySelector(".card").innerHTML = `<h1>No movie found!</h1>`;
        }
    } catch (error) {
        document.querySelector(".card").innerHTML = "<h1>Error fetching data</h1>";
        console.error("Error:", error);
    }
};

searchBtn.addEventListener("click", function () {
    let movieName = searchInput.value.trim();
    if (movieName) {
        getData(movieName);
    } else {
        document.querySelector(".card").innerHTML = "<h1>Please enter a movie name</h1>";
    }
});
