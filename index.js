const fs = require("fs");
const path = require("path");

const INPUT = path.join(__dirname, "sample-data.txt");
const OUTPUT = path.join(__dirname, "sample-copy.txt");

function readWholeFile() {
    fs.readFile(INPUT, (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return;
        }

        console.log(`readFile: loaded ${data.length} bytes into memory at once`);
    });
}

function streamFile() {
    const readable = fs.createReadStream(INPUT);
    const writable = fs.createWriteStream(OUTPUT);

    readable.pipe(writable);

    writable.on("finish", () => {
        console.log(
            "stream: finished copying via 64KB chunks (peak memory stays flat)"
        );
    });
}

/*
fs.readFile loads the whole file into memory at once, so memory usage grows
with the size of the file. A stream processes the file in smaller chunks,
so it doesn't need to keep the entire file in memory and peak memory stays
roughly flat even for very large files.
*/

readWholeFile();
streamFile();