function formatName(first, last = "") {
    return (first + " " + last).trim();
}

console.log(formatName("Omar", "Jumah"));
console.log(formatName("Omar"));