// const path = require("node:path");

// const fs = require("node:fs");
// const { error } = require("node:console");

// const EventEmitter = require("node:events");
// const emitter = new EventEmitter();

// const os = require("node:os");

//1) console.log(path.delimiter("/home/user/project/index.js"));

//2) console.log(path.basename("/user/files/report.pdf"));

//3) console.log(path.format({ dir: "/folder", name: "app", ext: ".js" }));

//4) console.log(path.extname("/docs/readme.md"));

//5) console.log(path.parse("/home/app/main.js"));

//6) console.log(path.isAbsolute("/home/user/file.txt"));

//7) console.log(path.join("src", "components", "App.js"));

//8) console.log(path.resolve("./index.js"));

//9) console.log(path.join("/foo", "bar", "baz/asdf", "quux"));

//10) unlink(/path/to/file.txt,(err) =>{
//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("The file.txt is deleted.");
// })

/* 11)
try {
  fs.mkdirSync("folder");
  console.log("done");
} catch (error) {
  console.log(error.message);
}
*/

/* 12)
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");
*/

/*13)
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");
*/

/*14)
function folder() {
  try {
    const x = fs.readFileSync("notes.txt", "utf-8");
    console.log("the file content => ", x);
  } catch (error) {
    console.log(error);
  }
}
folder();
*/

/*15)
function writeAsync(path, content) {
  fs.writeFile(path, content, (err) => {
    if (err) {
      console.log(err);
      return;
    }
    console.log("Success");
  });
}
writeAsync("./async.txt", "Async save");
*/

/*16)
function x(path) {
  return fs.existsSync(path);
}

console.log(x("./notes.txt"));
*/

/*17)
x = os.platform();
y = os.arch();
console.log(`{platform : ${x}  &&  arch : ${y}}`);
*/
