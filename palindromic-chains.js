function palindromicChain(numbers) {
    const res = [];
    for (const nbr of numbers) {
        res.push(palindrom(nbr))
    }
    return res
}

function palindrom(nbr) {
    if (isPalindrom(nbr)) return nbr;
    
    let reverse; 
    let count = 0;

    while (count < 100) {
        reverse=  String(nbr).split('').reverse().join("")
        nbr += Number(reverse)
        // console.log("nbr: ", nbr);
        // console.log("reverse: ", reverse);
        if (isPalindrom(nbr)) {
            return nbr
        }
        count++
    }
    
    return 0
}

palindromicChain([12])
palindromicChain([1])
palindromicChain([1542])
palindromicChain([154])

function isPalindrom(n) {
    const nbrS = String(n)
    const reverse = nbrS.split('').reverse().join("")
    return nbrS===reverse
}



