const salaries = {
  Alice: 500,
  Bob: 700,
  Charlie: 300
}

// функция, которая вернет сумму всех зарплат
const getTotalSalary = (obj) => {
    let salary = 0
    for (let key in obj) {
        salary += obj[key]
    }
    return salary
}

console.log(getTotalSalary(salaries))

// решение с помощью object.values() и reduce()
const getTotalSalary2 = (obj) => {
    const objRed = Object.values(obj).reduce((acc, item) => {
        return acc + item
    }, 0)
    return objRed
}

console.log(getTotalSalary2(salaries))