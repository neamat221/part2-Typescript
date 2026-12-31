const greetings = () => {
  console.log("Neamat Ullah is a bf of .........");
};

greetings();

// const variable = () => {
//   console.log("Neamat ullah Is A Ela BF");
// };
// variable();

const error = () => {
  console.log("owowo is a variabler in this ");
};
error();

type Identity = string | number;
const id: Identity = 652356521;
console.log(id);

type role = "user" | "admin" | "neamat";
const userrol: role = "neamat";
console.log(userrol);

//?gpt theke neo
//*owwo
type admin = {
  id: number;
  roll: "admin";
};

type member = {
  id: number;
  roll: "member";
};

type user1 = admin | member;

const user2: user1 = {
  id: 101,
  roll: "admin",
};

const user3: user1 = {
  id: 102,
  roll: "member",
};

console.log(user2);
console.log(user3);

