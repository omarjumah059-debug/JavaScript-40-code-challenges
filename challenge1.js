let age = 16;
let status;

if (age < 13) {
    status = "child";
} else if (age >= 13 && age <= 17) {
    status = "teen";
} else {
    status = "adult";
}

console.log(status);