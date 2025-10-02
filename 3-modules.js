// in commonjs every file is module by default
// modules - encapsulated code - only share minimal

const names = require("./4-names");
console.log(names);
const sayHi = require("./5-utils");
const data = require("./6-alternative-flavours");
require("./7-mind-granade");

// sayHi(names.judas);
// sayHi(names.peter);
// sayHi(names.john);