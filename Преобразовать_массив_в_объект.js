const array = [
    { name: 'width', value: 123 },
    { name: 'height', value: 222 }
    ]


// {width: 123, height: 222} - должно получиться из массива выше
const x = array[0].name
console.log(x)
const y = array[0].value
console.log(y)

const newObjFromArr = (array) => {
    const newObj = {}
    for (let item of array) {
        newObj[item.name] = item.value
    }
    
    return newObj
}

console.log(newObjFromArr(array))

// решение через reduce
const newObjFromArr2 = (array) => {
    const objReduce = array.reduce((accumulator, element) => {
        accumulator[element.name] = element.value
        return accumulator
    }, {})
    return objReduce
}

console.log(newObjFromArr2(array))