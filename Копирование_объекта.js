const original = {
  name: "Alice",
  settings: {
    theme: "dark",
    languages: ["en", "ru"]
  }
}

// глубокая копия объекта 
const deepClone = (original) => {
    if (typeof original === "number" || typeof original === "string" || typeof original === "boolean" || typeof original === null) return original

    if (Array.isArray(original)) {
        const newArray = []
        for (const item of original) {
            newArray.push(deepClone(item))
        }
        return newArray
    }

    if (typeof original === 'object') {
        const newObj = {}
        for (let key in original) {
            newObj[key] = deepClone(original[key])

        }
        return newObj
    }
}

// const copy = deepClone(original)
// copy.settings.theme = "ligth"
// copy.settings.languages.push("fr")


// console.log(original.settings.theme)
// console.log(original.settings.languages)
console.log(deepClone(original))
// console.log(copy)