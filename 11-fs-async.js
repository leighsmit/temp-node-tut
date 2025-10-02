const { readFile, writeFile, write } = require("fs");

readFile("./contents/first.txt","utf8",(err, result)=>{
    if (err) {
        console.log(err);
        return;
    }
    const first = result;
    readFile("./contents/second.txt","utf8",(err, result2)=>{
        if (err) {
            console.log(err);
            return;
        }
        const second = result2;
        writeFile("./contents/result-async",`Here is the result: ${first}, ${second}`, (err, result)=>{
            if (err) {
                console.log(err);
                return;
            }
            console.log(result);
        });
    });
})