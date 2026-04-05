const products = [
  { name: "Phone", category: "Electronics" },
  { name: "TV", category: "Electronics" },
  { name: "PS4", category: "Electronics" },
  { name: "Jeans", category: "Clothing" },
  { name: "Hat", category: "Clothing" },
  { name: "T-shirt", category: "Clothing" },
  { name: "Blender", category: "Home" }
]

// написать функцию вида:
// {
//   Electronics: 2,
//   Clothing: 2,
//   Home: 1
// }

// let x = products[0].category
// console.log(x)

// const countByCategory = (products) => {
//     const newObj = {}

//     for (let item of products) {
//         if (newObj[item.category] === undefined) {
//             newObj[item.category] = 0
//         }
//     }
//     const objRed = products.reduce((accumulator, item) => {
//         for (let key in accumulator) {
//             if (key === item.category) {
//                 accumulator[key]++
//             }
//         }
//         return accumulator
//     }, newObj)

//     return objRed
// }

// console.log(countByCategory(products))


const countByCategory2 = (products) => {
    const objRed2 = products.reduce((acc, item) => {
        if (acc[item.category] === undefined) {
        acc[item.category] = 1
    }
        else {
        acc[item.category]++
    }
    return acc
}, {})
return objRed2
}

console.log(countByCategory2(products))