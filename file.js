'use strict';

let numberOfFilms = +prompt("Сколько фильмов вы уже посмотрели?", "");
let favoriteMovie = prompt('Один из последних просмотренных фильмов?', '')
let raitingMovie = +prompt('На сколько оцените его?', '')

let personalMovieDB = {
    count: [numberOfFilms],
    movies: {
        [favoriteMovie]: [raitingMovie]
    },
    actors: {},
    genres: [],
    privat: false,
}


console.log(personalMovieDB);