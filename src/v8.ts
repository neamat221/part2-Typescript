import { Square } from "lucide-react";

const print = (x: string | string[] | null) => {
  if (Array.isArray(x)) {
    for (let value of x) {
      console.log(value);
    }
  } else if (typeof x === "string") {
    console.log(x);
  } else {
    console.log("Null value");
  }
};

print(["React", "Node", "TypeScript", "neamat"]);

const compare = (x: string | number, y: number | boolean) => {
  if (x === y) {
    console.log(x, y);
  }
};

// interface Circle {
//   kind: "cricle";
//   radius: "number";
// }
// interface Squre {
//   kind: "Squre";
//   sidelanfth: number;
// }

// const getArea = (shape: Circle | Square) => {
//   if (shape.kind === "Circle") {
//     console.log(shape.radius);
//   }
// };

interface Circle {
  kind: "Circle";
  radius: number;
}

interface Square {
  kind: "Square";
  sideLength: number;
}

const getArea = (shape: Circle | Square) => {
  if (shape.kind === "Circle") {
    console.log(Math.PI * shape.radius ** 2);
  } else {
    console.log(shape.sideLength ** 2);
  }
};

// Function call
getArea({ kind: "Circle", radius: 5 });
getArea({ kind: "Square", sideLength: 4 });
