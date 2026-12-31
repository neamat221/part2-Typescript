// const fetchUser = async () => {
//   const res = await fetch("/api/v1");

//   const data = await res.json();
//   return res;
// };

// const userData = await fetchUser();

interface User {
  id: number;
  name: string;
  email: string;
}

const fetchUser = async (): Promise<User[]> => {
  const res = await fetch("/api/v1");

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  const data: User[] = await res.json();

  return data;
};

const userData = await fetchUser();

console.log(userData);
