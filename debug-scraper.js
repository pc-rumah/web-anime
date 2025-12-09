const axios = require('axios');
const cheerio = require('cheerio');

async function main() {
    const headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    };

    try {
        // Stream
        // The previous output was truncated, but I saw ".../episode/isqrt-s3-episode-9-sub-indo/"
        const streamUrl = 'https://otakudesu.best/episode/isqrt-s3-episode-9-sub-indo/';
        console.log(`\n--- Fetching Stream: ${streamUrl} ---`);
        const { data: streamData } = await axios.get(streamUrl, { headers });
        const $stream = cheerio.load(streamData);

        // Check for mirror stream links
        console.log('Stream title:', $stream('.venutama h1').text().trim());

        // Usually in a select box or list
        const mirrors = $stream('.mirrorstream ul li');
        console.log(`Mirrors found: ${mirrors.length}`);
        mirrors.each((i, el) => {
            console.log(`Mirror ${i}:`, $stream(el).find('a').text().trim(), $stream(el).find('a').attr('data-content'));
        });

        const downloads = $stream('.download ul li');
        console.log(`Downloads found: ${downloads.length}`);

    } catch (error) {
        console.log('Error fetching stream:', error.message);
    }
}
main();
