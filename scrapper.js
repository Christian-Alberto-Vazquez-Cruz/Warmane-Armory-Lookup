const axios = require('axios');
const cheerio = require('cheerio');

async function scrapeData(player) {
  try {
    const url = `https://armory.warmane.com/character/${player}/Lordaeron/summary`;
    
    const response = await axios.get(url);
    const html = response.data;
    const $ = cheerio.load(html);

    const characterName = $(".information-left .name")
      .clone()
      .children()
      .remove()
      .end()
      .text()
      .trim();
    const guildName = $(".information-left .guild-name a").text().trim();

    const items = [];
    $(".item-slot a").each((i, el) => {
      const href = $(el).attr("href") || null;
      const img = $(el).find("img").attr("src") || null;
      if (href && img) items.push({ link: href, icon: img });
    });

    return { name: characterName, guild: guildName, gear: items };
  } catch (error) {
    console.error(`Error obtaining: ${player} information:`, error.message);
    return `${player} information unretrieved`;
  }
}

module.exports = { scrapeData };
