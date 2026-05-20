function bubbleSortAnalyzer(arr, comparator) {
    let iterations = 0;
    let swaps = 0;
    let swapped;
    // console.log("arr before: ",arr);
    
    for (let i = 0; i < arr.length; i++) {
        swapped=false
        for (let j = 0 ; j < arr.length-1-i; j++) {
            iterations++;
            // console.log("arr: ",arr);
            if (comparator(arr[j], arr[j+1]) > 0) {
                swaps++;
                let temp = arr[j]
                arr[j] = arr[j+1]
                arr[j + 1] = temp;
                swapped = true
                
            }
            
        }
        if (!swapped) {
            break
        }
        
    }

    return {"sortedArray":arr,iterations,swaps}
}
const comparator = (a, b) => b - a;

const result = bubbleSortAnalyzer([4, 2, 7, 1, 3], comparator);//{ sortedArray: [ 7, 4, 3, 2, 1 ], iterations: 10, swaps: 4 } iteration should be 9

console.log(result);