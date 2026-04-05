const products = [
    {
        name: "Ноутбук ASUS ROG",
        price: 89990,
        category: "Электроника"
    },
    {
        name: "Смартфон Xiaomi 13",
        price: 49990,
        category: "Электроника"
    },
    {
        name: "Беспроводные наушники Sony",
        price: 12990,
        category: "Электроника"
    },
    {
        name: "Джинсы Levi's 501",
        price: 7990,
        category: "Одежда"
    },
    {
        name: "Футболка хлопковая",
        price: 1990,
        category: "Одежда"
    },
    {
        name: "Кроссовки Nike Air",
        price: 11990,
        category: "Обувь"
    },
    {
        name: "Книга 'JavaScript для детей'",
        price: 1500,
        category: "Книги"
    },
    {
        name: "Кружка керамическая",
        price: 890,
        category: "Посуда"
    },
    {
        name: "Кофеварка De'Longhi",
        price: 24990,
        category: "Бытовая техника"
    },
    {
        name: "Мягкая игрушка медведь",
        price: 2500,
        category: "Детские товары"
    }
]

let x = products[1].category
console.log(x)

// Принять название категории, вернуть суммарную цену всех товаров из этой категории
const getTotalPriceByCategory = (products) => {
    let category = prompt("Введите категорию товара: ")
    category = category.toLowerCase()

     return products.reduce((acc, elem) => {
        if (elem.category.toLowerCase() === category)
        return acc + elem.price
    else 
        return acc
    }, 0)
    
}   

console.log(getTotalPriceByCategory(products))