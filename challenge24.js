console.log(declared());

function declared() {
    return "A";
}

const expressed = function() {
    return "B";
};

console.log(expressed());