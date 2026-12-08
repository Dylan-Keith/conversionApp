import { units, prefix } from "./fullUnit";

//I would like to add something that pulls the users input as x
const originalValue = "";
const originalUnit = "Base";
const targetUnit = "c";

const result =
    originalValue * (units[originalUnit] / units[targetUnit]);

console.log(result);
console.log(prefix);