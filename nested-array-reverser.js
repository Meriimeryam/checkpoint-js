function nestedArrayReverser(words) {
    return words.flat(Infinity).reverse().join(" ")
}



// console.log(nestedArrayReverser([
//     ["hello", "world"],
//     ["this", "is"],
//     ["a", "test"],
//   ]))