// const fetchUser = async () => {
//   const res = await fetch("/api/v1");
const fetchUser = async () => {
    const res = await fetch("/api/v1");
    if (!res.ok) {
        throw new Error("Failed to fetch users");
    }
    const data = await res.json();
    return data;
};
const userData = await fetchUser();
console.log(userData);
export {};
//# sourceMappingURL=v10.js.map