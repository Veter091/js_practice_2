const arr = [1, [2], [3, [4]]]

// flat(arr);        // [1, 2, 3, [4]]   глубина 1
// flat(arr, 1);     // [1, 2, 3, [4]]   глубина 1
// flat(arr, 2);     // [1, 2, 3, 4]     глубина 2


const getDeepArray = (arr, depth = 1) => {
    const deepArray = []

    if (depth === 0) return [...arr]
    
    for (let item of arr) {
        if (Array.isArray(item) && depth > 0) {
            const resultFunct = getDeepArray(item, depth - 1)
            deepArray.push(...resultFunct) // ... собираем остаточные параметры, разворачиваем массив отдельно по элементам
        }
        else {
            deepArray.push(item)
        }
    }
    return deepArray
}

console.log(getDeepArray(arr, 2))









