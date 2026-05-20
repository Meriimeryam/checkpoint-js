function insertionSortAnalyzer(arr, comparator) {
    let iterations = 0;
    let swaps = 0;

    for (let i = 1; i < arr.length; i++) {
        const element = arr[i]
        let prev = i - 1;
        while (prev >=0) {
            iterations++;
            if (comparator(arr[prev],element)>0) {
                arr[prev + 1] = arr[prev]
                swaps++;
                prev--;
            } else {
                break;
            }
        }
        arr[prev + 1] = element
    }
    return { "sortedArray":arr,iterations,swaps}
}
// const comparator = (a, b) => a - b;
// console.log(insertionSortAnalyzer([5, 2, 4, 6, 1, 3],comparator));
