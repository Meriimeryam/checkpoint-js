function mergeAndTransform(objects, transforms) {
    let finalObject={}
    let transformationsCount = 0;
    let keysAdded = 0;
    let keysOverwritten = 0;
    //Merge 

    // finalObject=Object.assign({},...objects)

    for (const obj of objects) {
        for (const key in obj) {
            // if (!Object.hasOwn(obj, key)) continue;
            if (key in finalObject) {
                keysOverwritten++;
            } else {
                keysAdded++; 
            }

            finalObject[key]=obj[key]
            
        }
    }
    for (const fn of transforms) {
        const beforeKeys = new Set(Object.keys(finalObject));

        finalObject = fn(finalObject);
        transformationsCount++;
        
        const afterKeys = new Set(Object.keys(finalObject))
        
        // for (const key of afterKeys) {
        //     if (!beforeKeys.has(key)) {
        //         keysAdded++;
        //     }
        // }
        // for (const key of beforeKeys) {
        //     if (key in finalObject && finalObject[key] !== undefined) {
        //         keysOverwritten++;
        //     }
        // }
    }
    return {
        finalObject,
        transformationsCount,
        keysAdded,
        keysOverwritten
}

}

const objArray = [{ a: 1, b: 2 }, { b: 3, c: 4 }, { d: 5 }];

const transforms = [
  (obj) => ({ ...obj, a: obj.a * 10 }),
  (obj) => {
    const { b, ...rest } = obj;
    return rest;
  },
  (obj) => (obj.e ? obj : { ...obj, e: "newKey" }),
];

const result = mergeAndTransform(objArray, transforms);

console.log(result);
///OUTPUT
// {
//   finalObject: { a: 10, c: 4, d: 5, e: 'newKey' },
//   transformationsCount: 3,
//   keysAdded: 2,
//   keysOverwritten: 1
// }
