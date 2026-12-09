const YT_API_BASE = "https://www.googleapis.com/youtube/v3";

module.exports = async function handler(req, res) {
    if (req.method && req.method !== "GET") {
        res.statusCode = 405;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Method not allowed" }));
        return;
    }

    const apiKey = process.env.YOUTUBE_API_KEY || process.env.VITE_YOUTUBE_API_KEY;
    if (!apiKey) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "YOUTUBE_API_KEY is not configured on the server" }));
        return;
    }

    const urlObj = new URL(req.url, "http://localhost");
    const query = (urlObj.searchParams.get("q") || "").trim();
    const videoId = (urlObj.searchParams.get("id") || "").trim();

    res.setHeader("Content-Type", "application/json");

    try {
        if (videoId) {
            const detailsUrl = `${YT_API_BASE}/videos?part=snippet&id=${encodeURIComponent(videoId)}&key=${encodeURIComponent(apiKey)}`;
            const detailsRes = await fetch(detailsUrl);
            const detailsData = await detailsRes.json();

            if (!detailsRes.ok) {
                res.statusCode = detailsRes.status;
                res.end(JSON.stringify({ error: detailsData.error?.message || "YouTube API error" }));
                return;
            }

            const snippet = detailsData.items?.[0]?.snippet;
            const langCode = snippet?.defaultAudioLanguage || snippet?.defaultLanguage || "";
            res.statusCode = 200;
            res.end(JSON.stringify({ langCode }));
            return;
        }

        if (!query) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: "Missing search query parameter 'q'" }));
            return;
        }

        const searchUrl = `${YT_API_BASE}/search?part=snippet&type=video&videoCategoryId=10&maxResults=5&q=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`;
        const searchRes = await fetch(searchUrl);
        const searchData = await searchRes.json();

        if (!searchRes.ok) {
            res.statusCode = searchRes.status;
            res.end(JSON.stringify({ error: searchData.error?.message || "YouTube search failed" }));
            return;
        }

        const rawItems = searchData.items || [];
        const videoIds = rawItems.map((item) => item.id?.videoId).filter(Boolean);
        const langMap = {};

        if (videoIds.length > 0) {
            try {
                const detailsUrl = `${YT_API_BASE}/videos?part=snippet&id=${encodeURIComponent(videoIds.join(","))}&key=${encodeURIComponent(apiKey)}`;
                const detailsRes = await fetch(detailsUrl);
                if (detailsRes.ok) {
                    const detailsData = await detailsRes.json();
                    (detailsData.items || []).forEach((v) => {
                        langMap[v.id] = v.snippet?.defaultAudioLanguage || v.snippet?.defaultLanguage || "";
                    });
                }
            } catch {
                // Ignore language lookup failure and fall back to title/others
            }
        }

        const items = rawItems.slice(0, 5).map((item) => {
            const id = item.id?.videoId;
            return {
                youtubeId: id,
                title: item.snippet?.title || "",
                artist: item.snippet?.channelTitle || "YouTube",
                langCode: langMap[id] || ""
            };
        });

        res.statusCode = 200;
        res.end(JSON.stringify({ items }));
    } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "Failed to reach YouTube Data API" }));
    }
};
