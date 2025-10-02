const { readFileSync, writeFileSync} = require("fs");

const first = readFileSync("./contents/first.txt","utf8");
const second = readFileSync("./contents/second.txt","utf8");

console.log(first, second);


    writeFileSync("./contents/result.txt",`Here is the results: 1st - ${first}, 2nd - ${second}.`,{ flag: "a" }); // flag "a" appends to the file
    const result = readFileSync("./contents/result.txt","utf8");
    console.log(result);
