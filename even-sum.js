function evenSum(nums) {
    let res = 0;
    for (let i = 0; i <= nums; i++) {
        if (i%2===0) {
            res+=i
        }
    }
    return res
}
