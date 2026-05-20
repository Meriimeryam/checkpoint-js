// const grid = [
//   ["c", "a", "t"],
//   ["a", "a", "t"],
//   ["r", "a", "t"],
//   ["d", "o", "g"],
// ];

function gridWordsFinder(grid, words) {
    if (grid.length===0) {
        return []
    }
    const horz = grid.map((row)=>row.join(""))
    const vert =[] 
    for (let i = 0; i < grid[0].length; i++) {
        vert.push(grid.map((row)=>row[i]).join(""))
    }
    // console.log("horz",horz);
    // console.log("vert",vert);
    
    const res = words.filter((word, i) => horz.join("")
        .includes(word) || vert.join("").includes(word))
    
    return res    
}

// console.log(
//   gridWordsFinder(grid, ["cat", "dog", "rat", "tar", "car", "rac", "g"]),
// );
// console.log(gridWordsFinder(grid, []));