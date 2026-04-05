const users = [
    {
        id: 1,
        name: "Анна Иванова",
        email: "anna.ivanova@example.com"
    },
    {
        id: 2,
        name: "Пётр Петров",
        email: "petr.petrov@example.com"
    },
    {
        id: 3,
        name: "Мария Сидорова",
        email: "maria.sidorova@example.com"
    },
    {
        id: 4,
        name: "Иван Смирнов",
        email: "ivan.smirnov@example.com"
    },
    {
        id: 5,
        name: "Елена Козлова",
        email: "elena.kozlova@example.com"
    },
    {
        id: 6,
        name: "Дмитрий Новиков",
        email: "dmitry.novikov@example.com"
    },
    {
        id: 7,
        name: "Ольга Морозова",
        email: "olga.morozova@example.com"
    }
]

let x = users[3].id
console.log(x)

// Принимать массив, возвращать пользователя с нужным id
const findUserById = (users, id) => {

    const fnFind = users.find((element) => {
        if (element.id === id) return element    
    })
    if (!fnFind) return null
    return fnFind
}

console.log(findUserById(users, 9))
