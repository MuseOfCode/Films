const filmsWatched = []


function Film(title, director, year, genre, rating){
    this.title = title,
    this.director = director,
    this.year = year,
    this.genre = genre,
    this.rating = rating
}

function addFilmToWatchList(title, director, year, genre, rating){
    const newFilm = new Film(title, director, year, genre, rating)
    newFilm.id = crypto.randomUUID()
    filmsWatched.push(newFilm)
}

addFilmToWatchList("Hereditary", "Ari Aster", "2018", "Psychological horror", "90%")
addFilmToWatchList("Mandy", "Panos Cosmatos", "2018", "Surrealist action horror", "91%")

function displayFilms(){

    const newDiv = document.createElement("div")
    filmsWatched.forEach((film) => {
        const p = document.createElement("p")
        p.textContent = `Title: ${film.title} Director: ${film.director}, Genre: ${film.genre}, Year: ${film.year}`
        newDiv.appendChild(p)
    })

    document.body.appendChild(newDiv)
}

displayFilms()