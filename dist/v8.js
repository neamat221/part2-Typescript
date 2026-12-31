const print = (x) => {
    if (Array.isArray(x)) {
        for (let value of x) {
            console.log(value);
        }
    }
    else if (typeof x === "string") {
        console.log(x);
    }
    else {
        console.log("Null value");
    }
};
print(["React", "Node", "TypeScript", "neamat"]);
const compare = (x, y) => {
    if (x === y) {
        console.log(x, y);
    }
};
const getArea = (shape) => {
    if (shape.kind === "Circle") {
        console.log(Math.PI * shape.radius ** 2);
    }
    else {
        console.log(shape.sideLength ** 2);
    }
};
// Function call
getArea({ kind: "Circle", radius: 5 });
getArea({ kind: "Square", sideLength: 4 });
export {};
//# sourceMappingURL=v8.js.map