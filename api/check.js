module.exports = async function handler(req, res) {
  const urls = [
    "https://vegamoviez.im/search.php?q=inception&page=1&per_page=1",
    "https://nexdrive.beer/genxfm7847764143/",
    "https://fastdl.beer/",
    "https://vcloud.my/",
    "https://new.bollyflix.ng/wp-json/wp/v2/posts?search=inception&per_page=1",
    "https://new.bollyflix.ng/inception-2010-dual-audio-hindi-english-movie/",
    "https://dl.fastdlserver.site/",
    "https://new.gdflix.cfd/",
    "https://hubcloud.ist/",
    "https://new5.gdflix.io/"
  ];
  const out = await Promise.all(urls.map(async (url) => {
    try {
      const r = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        },
        signal: AbortSignal.timeout(8000)
      });
      const text = await r.text();
      return {
        url,
        status: r.status,
        finalUrl: r.url,
        cfMitigated: r.headers.get("cf-mitigated"),
        sample: text.slice(0, 100).replace(/\s+/g, " ")
      };
    } catch (e) {
      return { url, error: e.message };
    }
  }));
  res.status(200).json(out);
};
