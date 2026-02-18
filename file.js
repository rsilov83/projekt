"use strict"


const personalMovieDB = {
    count: 0,
    movies: {},
    actors: {},
    genres: [],
    privat: false,
    start() {
        while (true) {
            let numberOfFilms = prompt('Сколько фильмов вы уже посмотрели?', '');
            if (numberOfFilms === null) {
                alert("Ok, maybe next time!");
                return;
            }
            let cleanNumberOfFilms = Number(numberOfFilms.trim());
            if (isNaN(cleanNumberOfFilms) || cleanNumberOfFilms <= 0) {
                alert("incorrect value!");
            } else {
                alert(`You watched: ${cleanNumberOfFilms}`);
                return this.count = cleanNumberOfFilms;
            }
        }
    },
    rememberMyFilms() {
        const { movies } = this;
        for (let i = 0; i < 2; i++) {
            const a = prompt('Один из последних просмотренных фильмов?', ''),
                b = prompt('На сколько оцените его?', '');

            if (a && b && a.length < 50) {
                movies[a] = b;
                console.log('done');
            } else {
                console.log('error');
                i--;
            }
        }
    },

    detectPersonalLevel() {
        if (this.count < 10) {
            console.log("Просмотрено довольно мало фильмов");
        } else if (this.count >= 10 && this.count < 30) {
            console.log("Вы классический зритель");
        } else if (this.count >= 30) {
            console.log("Вы киноман");
        } else {
            console.log("Произошла ошибка");
        }
    },

    writeYourGenres() {
        for (let i = 1; i <= 2; i++) {
            let genres = prompt(`Введите ваши любимые жанры через запятую`);
            if (genres === null || genres === "") {
                console.log("ВЫ ввели некорректные данные или не ввели их совсем!");
                i--;
            } else {
                this.genres = genres.split(", ");
                this.genres.sort();
            }
        }
        this.genres.forEach((item, i) => {
            console.log(`Любимый жанр #${i + 1} - Это ${item}`);
        })
    },
    showMyDB() {
        if (!this.privat) {
            return console.log(this);
        }
    },
    toggleVisibleMyDB() {
        this.privat = !this.privat;
    }

};
personalMovieDB.start();
personalMovieDB.rememberMyFilms();
personalMovieDB.detectPersonalLevel();
personalMovieDB.writeYourGenres();
personalMovieDB.showMyDB();
personalMovieDB.toggleVisibleMyDB();



