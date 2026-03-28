//Assign grades

myScore =

//Print Triangle with twos

console.log("Triangle")

let two = "2"

for (let i = 0; i < 10; i++) {
    if (i === 0) {
        console.log(two)
    }
    two = two + "2"
    console.log(two);
}

//Fibonacci sequence

console.log("Fibonacci")

let a = 0
let b = 1

for (let i = 0; i < 5; i++) {
    if (i === 0){
        console.log(a)
    }else if (i === 1){
        console.log(b)
    }
        let value = a + b;
        a = b;
        b = value
        console.log(b);
}

