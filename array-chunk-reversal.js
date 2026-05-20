function reverseChunks(arr, chunkSize) {
    if (chunkSize<=0) {
        return arr;
    }
    const res=[]
    for (let i = 0; i < arr.length; i+=chunkSize) {
        res.push(...arr.slice(i,i+chunkSize).reverse())
    }
    return res
}

// console.log(reverseChunks([1, 2, 3, 4, 5, 6, 7], 3));
// console.log(reverseChunks([10, 20, 30, 40, 50], 2));
// console.log(reverseChunks([1, 2, 3, 4, 5], 4));