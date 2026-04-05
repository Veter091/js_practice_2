const books = [
    {
        title: "Мастер и Маргарита",
        author: "Михаил Булгаков",
        genres: ["роман", "мистика", "философский"],
        isRead: false
    },
    {
        title: "Преступление и наказание",
        author: "Фёдор Достоевский",
        genres: ["роман", "психологический", "классика"],
        isRead: false
    },
    {
        title: "451 градус по Фаренгейту",
        author: "Рэй Брэдбери",
        genres: ["антиутопия", "научная фантастика", "классика"],
        isRead: false
    },
    {
        title: "Гарри Поттер и философский камень",
        author: "Дж.К. Роулинг",
        genres: ["фэнтези", "приключения", "детская"],
        isRead: true
    },
    {
        title: "1984",
        author: "Джордж Оруэлл",
        genres: ["антиутопия", "политический", "классика"],
        isRead: false
    },
    {
        title: "Маленький принц",
        author: "Антуан де Сент-Экзюпери",
        genres: ["сказка", "философский", "детская"],
        isRead: true
    },
    {
        title: "Три товарища",
        author: "Эрих Мария Ремарк",
        genres: ["роман", "драма", "о войне"],
        isRead: false
    },
    {
        title: "Властелин колец: Братство кольца",
        author: "Дж.Р.Р. Толкин",
        genres: ["фэнтези", "приключения", "эпический"],
        isRead: true
    }
]



// // возвращает список книг с нужным жанром
// const getBooksByGenre = (genre) => {

//     const getNeedGenre = books.filter((element) => {
//         if (element.genres.includes(genre)) return element
//     })

//     if (getNeedGenre.length === 0) return console.log("Книг с таким жанром нет")

//     return getNeedGenre
// }

// console.log(getBooksByGenre("роман"))



// перебрать каждый элемент массива циклом и создать новый массив push туда title
const getBooksByGenre2 = (genre) => {
    const newArray = []
    for (let i = 0; i < books.length; i++) {
        if (books[i].genres.includes(genre)) {
            newArray.push(books[i].title)
        }
    }
    if (newArray.length === 0) {
        console.log("Книг с таким жанром нет")
    }

    return newArray
}

console.log(getBooksByGenre2("детская"))


// находит книгу по названию и меняет isRead = true
const markAsRead = (title) => {

    for (let i = 0; i < books.length; i++) {
        if (books[i].title === title) {
            books[i].isRead = true
        }
    }

    return books
}

console.log(markAsRead("451 градус по Фаренгейту"))