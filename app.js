require("dotenv").config();
function getName() {
  const arg = process.argv.find((arg) => arg.startsWith("--name="));

  if (arg) {
    return arg.split("=")[1];
  }
  return process.env.name || "Unknown user";
}
console.log(`Hello, ${getName()}!`);
