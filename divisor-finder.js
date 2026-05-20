function divisors(n) {
    const res = [];
    n= n<0? -n:n
    for (let i = 1; i < n; i++) {
        if(n%i===0) res.push(i)
    }
    return res
}
// console.log(divisors(-15));
