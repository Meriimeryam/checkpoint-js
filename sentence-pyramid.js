function sentencePyramid(sentence) {
    const words = sentence.trim().split(/\s+/)

    for (let i = 0; i <= words.length; i++) {
        console.log(words.slice(0,i??1).join(" "));
    }
}
sentencePyramid(" This is                a simple sentence pyramid");