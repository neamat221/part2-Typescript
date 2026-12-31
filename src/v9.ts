// const warp = <T>(value: T) => {
//   return [value];
// };

// const stringArr = warp<string>("ABC");
// const numberArr = warp<number>(123456789);

// stringArr.map(item) => item.touppercase

const warp = <T>(value: T): T[] => {
    return [value];
};

const stringArr = warp<string>("ABC");
const numberArr = warp<number>(123456789);

stringArr.map((item) => {
    console.log(item.toUpperCase());
});

numberArr.map((item) => {
    console.log(item.toFixed(2));
});