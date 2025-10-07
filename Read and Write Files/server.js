// // ---------------------------Reading Files----------------------->
// // Synchronous reading
// // avoid in high performance or server applications as it blocks event loop

// const fs = require("fs");

// try {
//   const data = fs.readFileSync("example.txt", "utf-8");
//   console.log("file content:", data);
// } catch (error) {
//   console.error("Error reading file:", error);
// }
// Asychronous reading with fs.readFile
// //The fs.readFile method reads a file asynchronously and takes a callback function to handle the result.
// const fs = require("fs");

// fs.readFile("example.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error("Error reading file:", err);
//     return;
//   }
//   console.log("File content:", data);
// });

// Asychronous reading with fs.promises API with asych / await
// const fs = require("fs").promises;

// async function readFileAsync() {
//   try {
//     const data = await fs.readFile("example.txt", "utf8");
//     console.log("File content:", data);
//   } catch (err) {
//     console.error("Error reading file:", err);
//   }
// }
// readFileAsync();
// // ---------------------------Writing Files----------------------->
//Asynchronous Writing with fs.writeFile

// const fs = require("fs");

// const content = "Hello, this is boys";

// fs.writeFile('output.txt', content, 'utf8', (err) => {
//   if (err) {
//     console.error("Error writng file:", err);
//     return;
//   }
//   console.log("File written successfully");
// });

//Asynchronous Writing with fs.promises

// const fs = require("fs").promises;
// const content = "Hello mates this is boys";

// async function writeFileAsync() {
//   try {
//     await fs.writeFile("input.txt", content, "utf8");
//     console.log("File created successfully");
//   } catch (err) {
//     console.error("Error writing file:", err);
//   }
// }
// writeFileAsync();

// // ---------------------------Appending to Files----------------------->
// we use fs.appendFile and fs.appendFileSync
//Asynchronous Appending

// const fs = require("fs").promises;

// async function appendFileAsync() {
//   try {
//     await fs.appendFile(
//       "append.txt",
//       "/nThis is the new content added",
//       "utf8"
//     );
//     console.log("File successfully appended");
//   } catch (err) {
//     console.error("Error appending file:", err);
//   }
// }
// appendFileAsync();

// <----------------Practical Example: Read, Modify, and Write------------------------->
const fs = require("fs").promises;

async function processFile() {
  try {
    //Read the file
    const data = await fs.readFile("example.txt", "utf8");
    console.log("original file content", data);

    //modify content
    const modifiedFile = data.toUpperCase();

    //write to a new file
    await fs.writeFile("output.txt", modifiedFile, "utf8");
    console.log("modified content written in output.txt");
  } catch (err) {
    console.error("error:", err);
  }
}
processFile();

// Common errors:

// ENOENT: File not found.
// EACCES: Permission denied.
// EEXIST: File already exists (when writing with specific flags).
