type Status = "panding" | "approverd" | "rejected";
const someStatus: string = "panding";

const showStatus = (status: Status) => {
  console.log("your courrent applicitin is " + status);
};
showStatus(someStatus as Status);

//?no-null assertion

interface Coofig {
  port?: number;
}
const config: Coofig = {
  port: 5000,
};
const currentPort: number = config.port as number;
