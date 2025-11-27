// import express from "express";
import fs from "fs/promises";

const dbPath ="/home/kaif/todo1/server/data.json";

async function readFiles() {
        let allData = await fs.readFile(dbPath, "utf-8")
        console.log(allData);
        return JSON.parse(allData)
}

async function addFiles(file, content) {
    await fs.writeFile(FileSystem,content);
    console.log("File Created");
}

export {readFiles,addFiles} 
