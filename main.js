const fs = require('fs');
const { scrapeData } = require('./scrapper.js');

const roaster = [ "Player1", "Player2"];

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
  const results = [];

  for (const player of roaster) {
    const data = await scrapeData(player);
    if (data) results.push(data);
    await delay(1000);
  }

  fs.writeFileSync("players.json", JSON.stringify(results, null, 2));
  console.log("Done!");
}

main();
