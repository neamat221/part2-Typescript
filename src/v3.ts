type id = " number";

type role = "admin" | "member";

interface User {
  name: string;
    id: ID;
  role: "admin" | "member";
}

const user: User = {
  id: 123,
  name: "nneamat",
  role: "admin",
};

//ToDo interfase

interface Animal {
  specise: string;
}

interface Cat extends Animal {
  bread: string;
}

const cat: Cat = {
  specise: "catus",
  bread: "Deshi Cat",
};

type Vehical = {
  brand: string;
};
type Car = Vehical & {
  modeel: string;
};
const car: Car = {
  modeel: "corola",
  brand: "marchitis",
};

//? interfase
interface Employee {
  name: string;
}
interface Employee {
  id: number;
}

const emlpyee: Employee = {
  id: 123,
  name: "neamat",
};

console.log(emlpyee);
