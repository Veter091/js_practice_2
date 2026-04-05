const categories = {
  name: "Electronics",
  subcategories: [
    {
      name: "Phones",
      subcategories: [
        { name: "Smartphones", subcategories: [] },
        { name: "Feature Phones", subcategories: [] }
      ]
    },
    {
      name: "Computers",
      subcategories: [
        { name: "Laptops", subcategories: [] },
        { name: "Desktops", subcategories: [] }
      ]
    }
  ]
}

// let x = categories.subcategories[0].subcategories[0] // {name: 'Smartphones', subcategories: Array(0)}
// console.log(x)
// let y = categories.subcategories[0].name
// console.log(y)

// принимает название категории и дерево, ищет нужную категорию с помощью рекурсии, возвращает объект категорий, иначе null 
const findCategory = (name, categories) => {
    if (name === categories.name) return categories

    for (let i = 0; i < categories.subcategories.length; i++) {
      const result = findCategory(name, categories.subcategories[i])
      if (result !== null) {
        return result
        }
    }
    return null
}

console.log(findCategory("Electronics", categories))


