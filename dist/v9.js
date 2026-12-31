// const warp = <T>(value: T) => {
//   return [value];
// };
// const stringArr = warp<string>("ABC");
// const numberArr = warp<number>(123456789);
// stringArr.map(item) => item.touppercase
const warp = (value) => {
    return [value];
};
const stringArr = warp("ABC");
const numberArr = warp(123456789);
stringArr.map((item) => {
    console.log(item.toUpperCase());
});
numberArr.map((item) => {
    console.log(item.toFixed(2));
});
export {};
//# sourceMappingURL=v9.js.map