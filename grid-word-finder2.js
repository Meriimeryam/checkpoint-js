function gridWordFinder2(grid, word) {
    const horz = grid.map((r) => r.join(""))
    const vert = [];
    let direction;
    const res = [];

    if (word==="") {
        return res
    }

    for (let i = 0; i < grid[0].length; i++) {
        vert.push(grid.map(r=> r[i]).join(""))
    }

    horz.forEach((w,i)=> {
        if (w.includes(word)) {
            res.push(
                {x:w.indexOf(word), y:i,direction:"horizontal"}
            )
        }
    });

    vert.forEach((w, i) => {
        if (w.includes(word)) {
            res.push(
                {x:i, y:w.indexOf(word),direction:"vertical"}
            )
        }
    })


    // if (horz.filter((w, i) => w.includes(word)).length!==0) {
    //     res.push (...horz.filter((w, i) => w.includes(word)).map((w, i) => {
    //     return {x:w.indexOf(word), y:i,direction:"horizontal"}
    // }))
        
    // }
    // if (vert.filter((w, i) => w.includes(word)).length !== 0) {
    //     res.push (...vert.filter((w, i) => w.includes(word)).)
    // }
return res
}

// const grid = [
//   ["c", "a", "t"],
//   ["d", "o", "g"],
//   ["r", "a", "t"],
// ];

// console.log(gridWordFinder2(grid, "cat"));