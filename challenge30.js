function repeatText(text, times = 1) {
    let result = "";

    for (let i = 0; i < times; i++) {
        result += text;
    }

    return result;
}

console.log(repeatText("Hi", 3));