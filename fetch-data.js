import fs from "fs";
import path from "node:path";

const url = "https://data.cityofnewyork.us/resource/ebb7-mvp5.json?$limit=50000";
const response = await fetch(url);
const tonnageData = await response.json();
console.log(`Fetched ${tonnageData.length} records.`);

const dataDir = path.join("src", "lib", "data");
fs.mkdirSync(dataDir, { recursive: true });

const outputPath = path.join(dataDir, "tonnage.json");
fs.writeFileSync(outputPath, JSON.stringify(tonnageData, null, 2));
console.log(`Saved to ${outputPath}`);